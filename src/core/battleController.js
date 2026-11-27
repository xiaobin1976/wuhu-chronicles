// -------------------- 8. 战棋核心算法：寻路、ZOC、克制与伤害公式 --------------------
      function getUnitById(uid) {
        return State.units.find(u => u.uid === uid) || null;
      }
      function getUnitAt(gx, gz) {
        return State.units.find(u => u.hp > 0 && u.x === gx && u.z === gz) || null;
      }

      function getMoveCost(unit, gx, gz) {
        const tId = State.grid[gz][gx];
        const t = TERRAINS[tId] || TERRAINS[0];
        if (unit.unitClass === 'ninja') return t.ninjaCost;
        if (unit.isMounted) return t.cavCost;
        return t.cost;
      }

      function isAdjacentToEnemyZOC(unit, gx, gz) {
        if (unit.unitClass === 'ninja') return false; // 影刃无视敌军ZOC！
        const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
        return dirs.some(([dx, dz]) => {
          const nx = gx + dx, nz = gz + dz;
          const occ = getUnitAt(nx, nz);
          return occ && occ.team !== unit.team;
        });
      }

      function computeReachableAndAttackable(unit) {
        const reachable = new Map();
        const attackable = new Set();
        const queue = [{ x: unit.x, z: unit.z, rem: unit.move }];
        reachable.set(`${unit.x},${unit.z}`, 0);

        const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
        while (queue.length > 0) {
          const cur = queue.shift();
          dirs.forEach(([dx, dz]) => {
            const nx = cur.x + dx, nz = cur.z + dz;
            if (nx < 0 || nx >= State.gridW || nz < 0 || nz >= State.gridH) return;
            const occ = getUnitAt(nx, nz);
            if (occ && occ.team !== unit.team) return; // 不能穿过敌军
            const stepCost = getMoveCost(unit, nx, nz);
            if (stepCost >= 99) return;
            let nextRem = cur.rem - stepCost;
            if (nextRem < 0) return;
            // 进入敌军ZOC停步
            if (isAdjacentToEnemyZOC(unit, nx, nz)) nextRem = 0;

            const key = `${nx},${nz}`;
            const spent = unit.move - nextRem;
            if (!reachable.has(key) || spent < reachable.get(key)) {
              // 友军占据格可穿过但最终落点校验在点击时判断
              reachable.set(key, spent);
              if (nextRem > 0) queue.push({ x: nx, z: nz, rem: nextRem });
            }
          });
        }

        // 移除有其他友军站立的落点（保留自身起点）
        Array.from(reachable.keys()).forEach(k => {
          const [gx, gz] = k.split(',').map(Number);
          const occ = getUnitAt(gx, gz);
          if (occ && occ.uid !== unit.uid) reachable.delete(k);
        });

        // 计算所有可达格辐射出的最大攻击范围
        reachable.forEach((_, k) => {
          const [rx, rz] = k.split(',').map(Number);
          const rangeBounds = getUnitAttackRangeAt(unit, rx, rz);
          for (let z = 0; z < State.gridH; z++) {
            for (let x = 0; x < State.gridW; x++) {
              const dist = Math.abs(x - rx) + Math.abs(z - rz);
              if (dist >= rangeBounds.min && dist <= rangeBounds.max) {
                attackable.add(`${x},${z}`);
              }
            }
          }
        });
        return { reachable, attackable };
      }

      function getUnitAttackRangeAt(unit, gx, gz) {
        const tId = State.grid[gz][gx];
        const t = TERRAINS[tId] || TERRAINS[0];
        let bonus = (unit.unitClass === 'archer' && t.bonusRange) ? t.bonusRange : 0;
        return { min: unit.minRange, max: unit.maxRange + bonus };
      }

      // 严明兵种与神兵相克体系（长枪克铁骑、铁骑冲弓法、剑刺斩脆皮、重兵破重甲！）
      function getClassAdvantage(att, def) {
        if ((att.unitClass === 'lancer' || att.unitClass === 'berserker') && def.isMounted) {
          return { mult: 1.42, label: '长枪克骑+42%' };
        }
        if (att.isMounted && (def.unitClass === 'archer' || def.unitClass === 'mage')) {
          return { mult: 1.28, label: '铁骑踏弓法+28%' };
        }
        if (att.isMounted && def.unitClass === 'sword' && !def.isMounted) {
          return { mult: 1.18, label: '骑兵压步+18%' };
        }
        if ((att.unitClass === 'sword' || att.unitClass === 'ninja') && (def.unitClass === 'archer' || def.unitClass === 'mage')) {
          return { mult: 1.24, label: '近身斩弓法+24%' };
        }
        if (att.unitClass === 'sword' && def.unitClass === 'ninja') {
          return { mult: 1.18, label: '剑法制刺+18%' };
        }
        if (att.unitClass === 'archer' && (def.unitClass === 'ninja' || def.unitClass === 'mage')) {
          return { mult: 1.20, label: '劲矢攒射+20%' };
        }
        return { mult: 1.0, label: '' };
      }

      // 战棋核心策略推演：整合【前后夹击】【侧翼合围】【盾阵相护】【神兵破甲】【地形高低差】！
      function evaluateCombat(attacker, defender, skill = null) {
        const attT = TERRAINS[State.grid[attacker.z][attacker.x]] || TERRAINS[0];
        const defT = TERRAINS[State.grid[defender.z][defender.x]] || TERRAINS[0];
        const adv = getClassAdvantage(attacker, defender);
        const attWep = (typeof getUnitWeaponProfile === 'function') ? getUnitWeaponProfile(attacker) : { visualKind: 'sword', element: 'phys' };

        const dist = Math.abs(attacker.x - defender.x) + Math.abs(attacker.z - defender.z);
        let mult = skill ? (skill.mult || 1.35) : 1.0;
        mult *= adv.mult;
        const tags = [];
        if (adv.label) tags.push(adv.label);

        if (skill && skill.aoe > 0 && skill.aoeLabel) {
          tags.push(skill.aoeLabel);
        }

        // 1. 走位配合判定：【前后夹击】与【侧翼合围】！
        let pincerHitBonus = 0, flankCritBonus = 0, isPincered = false;
        const oppX = defender.x * 2 - attacker.x;
        const oppZ = defender.z * 2 - attacker.z;
        const oppUnit = (dist === 1) ? getUnitAt(oppX, oppZ) : null;
        if (oppUnit && oppUnit.team === attacker.team && oppUnit.uid !== attacker.uid) {
          isPincered = true;
          mult *= 1.26;
          pincerHitBonus = 18;
          flankCritBonus = 12;
          tags.push('前后夹击+26%');
        } else {
          const adjAllies = State.units.filter(u =>
            u.hp > 0 && u.team === attacker.team && u.uid !== attacker.uid &&
            (Math.abs(u.x - defender.x) + Math.abs(u.z - defender.z) === 1)
          );
          if (adjAllies.length > 0) {
            mult *= 1.14;
            pincerHitBonus = 10;
            flankCritBonus = 15;
            tags.push('友军合围+14%');
          }
        }

        // 弓箭手远射近刀区分
        if (attacker.unitClass === 'archer' && !skill) {
          if (dist === 1) {
            mult *= 0.85;
            tags.push('贴身小刀连戳');
          } else {
            tags.push('弯弓远射');
          }
        }

        // 高低差压制
        if (attT.height > defT.height + 0.3) {
          const hBonus = attacker.unitClass === 'archer' ? 1.24 : 1.16;
          mult *= hBonus;
          tags.push('居高临下');
        } else if (defT.height > attT.height + 0.3 && !attacker.magicAttack && (!skill || !skill.aoe)) {
          mult *= 0.88;
          tags.push('仰攻受阻-12%');
        }

        // 骑兵/刘琨助跑冲锋劲力
        if ((attacker.id === 'liukun' || attacker.isMounted) && State.undoSnapshot && attacker.team === 'ally') {
          const moved = Math.abs(attacker.x - State.undoSnapshot.x) + Math.abs(attacker.z - State.undoSnapshot.z);
          if (moved >= 2) {
            const cPct = attacker.id === 'liukun' ? moved * 6 : moved * 4;
            mult *= (1 + cPct * 0.01);
            tags.push(`冲阵+${cPct}%`);
          }
        }

        // 统帅将旗光环（祖逖/冉闵周身2格提振士气）
        let auraHit = 0, auraCrit = 0;
        if (attacker.team === 'ally') {
          const leaderU = State.units.find(u => u.hp > 0 && (u.id === 'zuti' || u.id === 'ranmin'));
          if (leaderU && leaderU.uid !== attacker.uid && (Math.abs(leaderU.x - attacker.x) + Math.abs(leaderU.z - attacker.z) <= 2)) {
            auraHit = 15;
            auraCrit = 14;
            tags.push('帅旗鼓舞');
          }
        }

        // 判定本次是否触发【天命无双·超绝大招】（每约3次交锋攒满100%天命，或高阶终极奥义>=65%天命时触发超然法相大特写！）
        const isTranscendentReady = !!(
          attacker.team === 'ally' && skill && skill.type !== 'heal' && skill.type !== 'mp_heal' &&
          ((State.awakeningGauge || 0) >= 100 || (((skill.unlockLv || 1) >= 11) && (State.awakeningGauge || 0) >= 65))
        );
        if (isTranscendentReady) {
          mult *= 1.32;
          tags.unshift('🌌天命超绝+32%');
        }

        // 2. 敌我通用【盾阵相护】与敌帅【亲卫护驾结界】！（逼迫玩家先清护卫、走位夹击或攒超绝群攻破阵，彻底告别无脑莽主帅！）
        const isHeavyBreaker = (attWep.visualKind === 'mace' || attWep.visualKind === 'battleaxe' || attWep.visualKind === 'halberd' || attWep.visualKind === 'greatsword' || attWep.visualKind === 'crossbow');
        const adjDefVanguards = State.units.filter(u =>
          u.hp > 0 && u.team === defender.team && u.uid !== defender.uid &&
          (u.unitClass === 'sword' || u.unitClass === 'lancer' || u.unitClass === 'cavalry' || u.unitClass === 'berserker') &&
          (Math.abs(u.x - defender.x) + Math.abs(u.z - defender.z) === 1)
        );
        let shieldWallDef = 0;
        if (adjDefVanguards.length > 0 && !isPincered && !isTranscendentReady && !attacker.magicAttack && !(skill && skill.aoe > 0) && !isHeavyBreaker) {
          shieldWallDef = 4;
          mult *= 0.84;
          tags.push('敌结盾阵(宜夹击/群攻破之)');
        }

        const curCampObj = CAMPAIGNS[State.campaignIdx] || CAMPAIGNS[0];
        if (defender.isBoss && defender.team === 'enemy' && !curCampObj.isTutorial && !isTranscendentReady && !isPincered) {
          const bossGuards = State.units.filter(u =>
            u.hp > 0 && u.team === 'enemy' && u.uid !== defender.uid &&
            (Math.abs(u.x - defender.x) + Math.abs(u.z - defender.z) <= 2)
          );
          if (bossGuards.length > 0) {
            shieldWallDef += 5;
            mult *= 0.72;
            tags.push(`👑亲卫护驾-28%(剩${bossGuards.length}卫)`);
          }
        }

        // 3. 武器配装破甲深度
        let defFactor = 1.0;
        if (attacker.magicAttack) defFactor = 0.52;
        if (isHeavyBreaker && defender.def >= 14) {
          defFactor = Math.min(defFactor, 0.68);
          tags.push('重兵破甲');
        }
        if (attacker.id === 'linong') defFactor = Math.min(defFactor, 0.74);
        if (skill && skill.ignoreDef) defFactor = Math.min(defFactor, 1 - skill.ignoreDef);

        const hanqianGarrison = (defender.id === 'hanqian' && (defT.id === 4 || defT.id === 5)) ? 5 : 0;
        const effectiveDef = Math.max(0, (defender.def + defT.def + shieldWallDef + hanqianGarrison + (defender.buffDef || 0)) * defFactor);

        const rawAtk = attacker.atk + (attacker.buffAtk || 0);
        let estDmg = Math.round(Math.max(5, rawAtk * mult - effectiveDef * 0.80));

        // 命中与暴击
        let hit = Math.min(100, Math.max(50, 92 + (attacker.agi - defender.agi) * 2 - defT.eva + auraHit + pincerHitBonus));
        if (skill) hit = Math.min(100, hit + (isTranscendentReady ? 35 : 14));

        let crit = Math.max(0, Math.min(100, attacker.crit + auraCrit + flankCritBonus - Math.floor(defender.agi * 0.3)));
        if (attacker.unitClass === 'ninja' && attT.id === 1) {
          crit = Math.min(100, crit + 32);
          tags.push('林影奇袭');
        }
        if (attacker.id === 'ranmin' && attacker.hp < attacker.maxHp * 0.65) {
          crit = Math.min(100, crit + 25);
          tags.push('血怒狂战');
        }
        if (isTranscendentReady) crit = Math.min(100, crit + 25);
        if (skill && skill.critBonus) crit = Math.min(100, crit + skill.critBonus);
        if (skill && skill.guaranteedCrit) { crit = 100; tags.push('必杀暴击'); }

        // 守方反击测算
        const defRange = getUnitAttackRangeAt(defender, defender.x, defender.z);
        const canCounter = !skill && (defender.hp - estDmg > 0) && (dist >= defRange.min && dist <= defRange.max);

        let counterDmg = 0, counterHit = 0, counterCrit = 0;
        if (canCounter) {
          const defAdv = getClassAdvantage(defender, attacker);
          const cDef = Math.max(0, attacker.def + attT.def + (attacker.buffDef || 0));
          counterDmg = Math.round(Math.max(4, (defender.atk + (defender.buffAtk || 0)) * 0.88 * defAdv.mult - cDef * 0.78));
          counterHit = Math.min(100, Math.max(45, 90 + (defender.agi - attacker.agi) * 2 - attT.eva));
          counterCrit = Math.max(0, Math.min(60, defender.crit));
        }

        return { estDmg, hit, crit, canCounter, counterDmg, counterHit, counterCrit, tags, isTranscendentReady };
      }

// -------------------- 10. 战场流程、点击交互与敌方 AI --------------------
      function startCampaign(idx) {
        State.campaignIdx = idx;
        syncRosterForChapter(idx);
        const camp = CAMPAIGNS[idx];
        State.grid = camp.map.map(row => row.slice());
        State.gridH = State.grid.length;
        State.gridW = State.grid[0].length;
        State.turn = 1;
        State.phase = 'player';
        State.units = [];
        State.selectedUnitId = null;
        State.undoSnapshot = null;
        State.mode = 'idle';
        State.aoePreviewTiles = [];
        State.beaconLit.clear();
        State.altarUsed.clear();
        State._midTriggered = false;
        State._ambushSpawned = false;
        document.getElementById('unitHudLayer').innerHTML = '';

        // 生成我方参战武将
        let uidSeq = 1;
        camp.allies.forEach(a => {
          const base = State.roster[a.heroId] || HERO_TEMPLATES[a.heroId];
          const eff = getHeroEffectiveStats(base);
          State.units.push({
            uid: 'u_' + (uidSeq++),
            id: base.id,
            team: 'ally',
            name: base.name,
            courtesy: base.courtesy,
            unitClass: base.unitClass,
            classLabel: `${['零','一','二','三','四','五','六'][eff.tier || 1]}阶·${eff.classLabel}`,
            avatar: base.avatar,
            lv: base.lv,
            weaponId: base.weaponId || null,
            relicId: base.relicId || null,
            hp: eff.maxHp,
            maxHp: eff.maxHp,
            mp: Math.min(eff.maxMp, 68),
            maxMp: eff.maxMp,
            atk: eff.atk,
            def: eff.def,
            agi: eff.agi,
            crit: eff.crit,
            move: eff.move,
            minRange: base.minRange,
            maxRange: eff.maxRange,
            isMounted: !!eff.isMounted,
            magicAttack: !!base.magicAttack,
            passiveName: base.passiveName,
            passiveDesc: base.passiveDesc,
            skills: getHeroActiveSkills(base),
            x: a.x,
            z: a.z,
            acted: false,
            relentlessUsed: false,
            buffAtk: 0,
            buffDef: 0
          });
        });

        // 生成强敌编队（正式战役第1~15卷全面强化敌阵血防与战力，序章新手教学保持温和易上手！）
        const isTut = !!camp.isTutorial;
        const hpMult  = isTut ? 1.0 : (State.difficulty === 'hard' ? 1.52 : 1.26);
        const atkMult = isTut ? 1.0 : (State.difficulty === 'hard' ? 1.26 : 1.14);
        const defMult = isTut ? 1.0 : (State.difficulty === 'hard' ? 1.34 : 1.22);
        camp.enemies.forEach(e => {
          const maxHp = Math.round(e.hp * hpMult);
          State.units.push({
            uid: 'u_' + (uidSeq++),
            id: e.isBoss ? 'boss_' + idx : 'enemy_' + uidSeq,
            team: 'enemy',
            isBoss: !!e.isBoss,
            name: e.name,
            unitClass: e.unitClass,
            weaponSub: e.weaponSub || null,
            classLabel: e.classLabel,
            avatar: PORTRAITS.boss,
            lv: Math.max(1, Math.round(idx * 1.05) + 1 + (e.isBoss ? 3 : (e.bossSkill ? 2 : 0))),
            hp: maxHp,
            maxHp: maxHp,
            mp: e.isBoss ? 75 : 62,
            maxMp: 100,
            atk: Math.round(e.atk * atkMult),
            def: Math.round(e.def * defMult),
            agi: e.agi,
            crit: e.crit,
            move: e.move,
            minRange: e.minRange,
            maxRange: e.maxRange,
            isMounted: !!e.isMounted,
            magicAttack: !!e.magicAttack,
            passiveName: e.isBoss ? '塞北霸体' : '凶悍掠阵',
            passiveDesc: e.isBoss ? '统帅威压：蓄满真气可施展塞北绝技' : (e.bossSkill ? '精锐偏将：掌握破阵绝技' : '精锐胡骑，善于机动作战'),
            skills: (e.bossSkill && ENEMY_BOSS_SKILLS[e.bossSkill]) ? [ENEMY_BOSS_SKILLS[e.bossSkill]] : [],
            x: e.x,
            z: e.z,
            acted: false,
            buffAtk: 0,
            buffDef: 0
          });
        });

        // 切换界面显示
        document.getElementById('titleScreen').classList.add('hidden');
        document.getElementById('resultModal').classList.add('hidden');
        document.getElementById('resultModal').classList.remove('flex');
        document.getElementById('battleScreen').classList.remove('hidden');
        State.inBattle = true;

        ThreeBoard.buildStage(camp);
        ThreeBoard.onResize();
        syncSpeedButtonsUI();
        updateTopHud();

        // 默认选中主帅显示信息卡
        const leader = State.units.find(u => u.team === 'ally');
        if (leader) populateUnitCard(leader);

        SoundEngine.startBgm('battle');

        // 先展示通俗大白话【章回故事背景前情】，再进入人物对话与新手教学引导！
        openChapterStoryIntro(camp, () => {
          startStoryDialogue(camp.era, camp.introDialogue, () => {
            showPhaseBanner('第 1 回合', '汉家义军 · 进击');
            if (camp.isTutorial) {
              setTimeout(() => TutorialSystem.start(), 600);
            } else {
              TutorialSystem.stop();
            }
          });
        });
      }

      function updateTopHud() {
        const camp = CAMPAIGNS[State.campaignIdx];
        document.getElementById('hudChapterTitle').textContent = camp.title;
        document.getElementById('hudWeatherBadge').textContent = camp.weatherLabel;
        document.getElementById('hudObjective').textContent = '战果目标：' + camp.objective;
        document.getElementById('hudTurnText').textContent = `第 ${State.turn} 回合`;
        const pb = document.getElementById('hudPhaseBadge');
        if (State.phase === 'player') {
          pb.textContent = '义军行动';
          pb.className = 'text-[10px] px-1.5 py-0.2 rounded bg-emerald-900/80 text-emerald-200 border border-emerald-500/40';
        } else {
          pb.textContent = '敌军行动';
          pb.className = 'text-[10px] px-1.5 py-0.2 rounded bg-rose-900/80 text-rose-200 border border-rose-500/40';
        }
        document.getElementById('hudAllyCount').textContent = State.units.filter(u => u.team === 'ally' && u.hp > 0).length;
        document.getElementById('hudEnemyCount').textContent = State.units.filter(u => u.team === 'enemy' && u.hp > 0).length;
        document.getElementById('hudGold').textContent = State.gold;
        document.getElementById('btnEndTurn').disabled = (State.phase !== 'player');
        syncSpeedButtonsUI();
      }

      function populateUnitCard(unit) {
        if (!unit) return;
        const t = TERRAINS[State.grid[unit.z][unit.x]] || TERRAINS[0];
        document.getElementById('uiUnitAvatar').src = unit.avatar;
        document.getElementById('uiUnitAvatar').className = `w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover border-2 shadow-lg ${unit.team === 'ally' ? 'border-amber-400' : 'border-rose-500'}`;
        document.getElementById('uiUnitLv').textContent = 'Lv.' + unit.lv;
        document.getElementById('uiUnitName').textContent = unit.name;
        document.getElementById('uiUnitClass').textContent = unit.classLabel;
        document.getElementById('uiTerrainBadge').textContent = `${t.name} · 防${t.def >= 0 ? '+' + t.def : t.def} 闪${t.eva >= 0 ? '+' + t.eva : t.eva}%`;

        document.getElementById('uiHpBar').style.width = Math.max(0, (unit.hp / unit.maxHp) * 100) + '%';
        document.getElementById('uiHpText').textContent = `${unit.hp}/${unit.maxHp}`;
        document.getElementById('uiMpBar').style.width = Math.max(0, (unit.mp / unit.maxMp) * 100) + '%';
        document.getElementById('uiMpText').textContent = `${unit.mp}/${unit.maxMp}`;
        const awkEl = document.getElementById('uiAwakenBar');
        const awkTxt = document.getElementById('uiAwakenText');
        const awkVal = Math.min(100, Math.round(State.awakeningGauge || 0));
        if (awkEl) awkEl.style.width = awkVal + '%';
        if (awkTxt) awkTxt.textContent = awkVal >= 100 ? '已满·超绝!' : (awkVal + '%');

        document.getElementById('uiAtk').textContent = unit.atk + (unit.buffAtk || 0);
        document.getElementById('uiDef').textContent = unit.def + (unit.buffDef || 0);
        document.getElementById('uiAgi').textContent = unit.agi;
        document.getElementById('uiCrit').textContent = unit.crit + '%';
        document.getElementById('uiMove').textContent = unit.move;
        document.getElementById('uiPassiveDesc').textContent = `特性【${unit.passiveName}】：${unit.passiveDesc}`;
      }

      function onGridClicked(gx, gz) {
        document.getElementById('forecastPanel').classList.add('hidden');
        const clickedUnit = getUnitAt(gx, gz);

        // 1. 若处于目标瞄准状态（普通攻击或单/群体战技）
        if (State.mode === 'target_attack' || State.mode === 'target_skill') {
          const sel = getUnitById(State.selectedUnitId);
          if (!sel) return;
          const key = `${gx},${gz}`;
          if (!State.targetableTiles.has(key)) {
            State.aoePreviewTiles = [];
            showActionMenuFor(sel);
            return;
          }
          const sk = State.mode === 'target_skill' ? State.activeSkill : null;
          if (sk && (sk.type === 'heal' || sk.type === 'mp_heal')) {
            const blast = getSkillBlastCoords(sk, sel.x, sel.z, gx, gz);
            const hitAllies = blast.map(p => getUnitAt(p.x, p.z)).filter(u => u && u.team === 'ally');
            if (clickedUnit && clickedUnit.team === 'ally') {
              openForecastPanel(sel, clickedUnit, sk);
            } else if (hitAllies.length > 0) {
              openForecastPanel(sel, hitAllies[0], sk);
            } else {
              showToast('请选择我方将士所在范围施展支援奇术');
            }
            return;
          }
          if (clickedUnit && clickedUnit.team === 'enemy') {
            openForecastPanel(sel, clickedUnit, sk);
          } else if (sk && sk.aoe > 0) {
            // 群攻绝招贴心支持：点两敌之间的空地若群攻范围覆盖到敌军，自动锁定波及敌军打开群攻推演！
            const blast = getSkillBlastCoords(sk, sel.x, sel.z, gx, gz);
            const caught = blast.map(p => getUnitAt(p.x, p.z)).filter(u => u && u.team === 'enemy');
            if (caught.length > 0) {
              openForecastPanel(sel, caught[0], sk);
            } else {
              showToast('该落点群攻范围内没有敌军，请点选敌军密集处');
            }
          } else {
            showToast('请点击红框内的敌军单位发起攻击');
          }
          return;
        }

        // 2. 若处于已选武将待移动阶段
        if (State.mode === 'move') {
          const sel = getUnitById(State.selectedUnitId);
          if (TutorialSystem.active && TutorialSystem.step === 2 && (gx !== 3 || gz !== 3)) {
            gx = 3; gz = 3; // 新手引导第2步自动吸附至靶子兵正前方 (3,3)，防止点偏导致够不着敌人！
          }
          const key = `${gx},${gz}`;
          if (sel && State.reachableTiles.has(key)) {
            SoundEngine.playSfx('step');
            const prevX = sel.x, prevZ = sel.z;
            State.undoSnapshot = { x: prevX, z: prevZ };
            sel.x = gx;
            sel.z = gz;
            ThreeBoard.animateUnitMove(sel, prevX, prevZ, gx, gz, () => {
              populateUnitCard(sel);
              showActionMenuFor(sel);
            });
            return;
          }
          // 若直接点击了在当前位置可直接攻击的敌军
          if (sel && clickedUnit && clickedUnit.team === 'enemy') {
            const dist = Math.abs(sel.x - gx) + Math.abs(sel.z - gz);
            const r = getUnitAttackRangeAt(sel, sel.x, sel.z);
            if (dist >= r.min && dist <= r.max) {
              State.undoSnapshot = { x: sel.x, z: sel.z };
              openForecastPanel(sel, clickedUnit, null);
              return;
            }
          }
        }

        // 3. 默认空闲选人或查看敌军
        hideActionMenu();
        if (clickedUnit) {
          SoundEngine.playSfx('select');
          populateUnitCard(clickedUnit);
          if (clickedUnit.team === 'ally' && !clickedUnit.acted) {
            selectAllyUnit(clickedUnit);
          } else if (clickedUnit.team === 'enemy') {
            // 预览敌军威胁范围
            State.selectedUnitId = clickedUnit.uid;
            const { reachable, attackable } = computeReachableAndAttackable(clickedUnit);
            State.reachableTiles = new Map();
            State.targetableTiles = attackable;
            State.mode = 'move';
            ThreeBoard.refreshTileHighlights();
            State.selectedUnitId = null;
            State.mode = 'idle';
          } else {
            State.selectedUnitId = null;
            State.mode = 'idle';
            ThreeBoard.refreshTileHighlights();
          }
        } else {
          State.selectedUnitId = null;
          State.mode = 'idle';
          ThreeBoard.refreshTileHighlights();
        }
      }

      function selectAllyUnit(unit) {
        State.selectedUnitId = unit.uid;
        State.undoSnapshot = null;
        State.activeSkill = null;
        State.aoePreviewTiles = [];
        const { reachable, attackable } = computeReachableAndAttackable(unit);
        State.reachableTiles = reachable;
        State.targetableTiles = attackable;
        State.mode = 'move';
        ThreeBoard.updateUnitVisualState(unit);
        ThreeBoard.refreshTileHighlights();
        TutorialSystem.onEvent('unit_selected', unit);
      }

      function showActionMenuFor(unit) {
        State.mode = 'action_menu';
        State.aoePreviewTiles = [];
        State.reachableTiles = new Map();
        State.targetableTiles = new Set();
        ThreeBoard.refreshTileHighlights();

        const menu = document.getElementById('actionMenu');
        menu.classList.remove('hidden');
        menu.classList.add('flex');
        document.getElementById('actionHintPos').textContent = `(${unit.x}, ${unit.z})`;

        // 检查射程内有无敌人，并按当前武将本命兵器动态显示攻击按钮文案！
        const r = getUnitAttackRangeAt(unit, unit.x, unit.z);
        const enemiesInRange = State.units.filter(e => e.hp > 0 && e.team === 'enemy' && (Math.abs(e.x - unit.x) + Math.abs(e.z - unit.z) >= r.min) && (Math.abs(e.x - unit.x) + Math.abs(e.z - unit.z) <= r.max));
        const hasEnemyInRange = enemiesInRange.length > 0;
        const atkBtn = document.getElementById('cmdAttack');
        atkBtn.disabled = !hasEnemyInRange;
        let atkTitle = '⚔️ 拔剑斩击';
        if (unit.unitClass === 'archer') {
          const hasFar = enemiesInRange.some(e => (Math.abs(e.x - unit.x) + Math.abs(e.z - unit.z)) >= 2);
          const hasNear = enemiesInRange.some(e => (Math.abs(e.x - unit.x) + Math.abs(e.z - unit.z)) === 1);
          atkTitle = (hasFar && hasNear) ? '🏹 射箭 / 拔刀' : (hasNear ? '🗡️ 拔小刀近戳' : '🏹 弯弓射箭');
        } else if (unit.unitClass === 'mage') {
          atkTitle = '☯️ 丹火灵符';
        } else if (unit.unitClass === 'ninja') {
          atkTitle = '🗡️ 双刃快刺';
        } else if (unit.unitClass === 'lancer' || unit.unitClass === 'cavalry') {
          atkTitle = '🔱 挺枪突刺';
        } else if (unit.unitClass === 'berserker') {
          atkTitle = '⚔️ 双戟狂斩';
        }
        const rangeTxt = r.min === r.max ? `射程${r.max}` : `射程${r.min}-${r.max}`;
        atkBtn.innerHTML = `<span>${atkTitle}</span><span id="cmdAtkRangeBadge" class="text-[10px] text-stone-300">${rangeTxt}</span>`;

        // 实时刷新本命成长招式 + 佩戴武器的器魂专属绝技！
        if (unit.team === 'ally' && State.roster[unit.id]) {
          unit.skills = getHeroActiveSkills(State.roster[unit.id]);
        }
        const skillBox = document.getElementById('cmdSkillList');
        skillBox.innerHTML = '';
        (unit.skills || []).forEach(sk => {
          const btn = document.createElement('button');
          const isSupport = (sk.type === 'heal' || sk.type === 'mp_heal');
          const enoughMp = unit.mp >= sk.mpCost;
          const hasTarget = State.units.some(t => t.hp > 0 && (isSupport ? t.team === 'ally' : t.team === 'enemy') && (Math.abs(t.x - unit.x) + Math.abs(t.z - unit.z) <= sk.range));
          const wepCls = sk.isWeaponSkill ? 'border-purple-400/70' : '';
          btn.className = `aaa-btn aaa-btn-crimson ${wepCls} px-2.5 py-1.5 rounded text-xs font-bold flex items-center justify-between gap-1`;
          btn.disabled = !enoughMp || !hasTarget;
          const costTag = enoughMp ? `${sk.mpCost}真气` : `缺真气(${sk.mpCost})`;
          const iconPre = sk.isWeaponSkill ? '🗡️' : (isSupport ? '💚' : (sk.aoe > 0 ? '💥' : '⚡'));
          const aoeMini = sk.aoe > 0 ? `<span class="text-[9px] text-amber-300/90 ml-0.5">[${(sk.aoeLabel || '群攻').replace('群攻','')}]</span>` : '';
          btn.innerHTML = `<span class="truncate">${iconPre} ${sk.name}${aoeMini}</span><span class="text-[10px] ${enoughMp ? 'text-amber-200' : 'text-rose-300'} shrink-0">${costTag}</span>`;
          btn.addEventListener('click', () => enterSkillTargetMode(unit, sk));
          skillBox.appendChild(btn);
        });

        // 检查三大奇关互动机关：猛火油坛(8，脚下或相邻可引爆) / 奇门雷坛(9) / 军粮辎重(10)
        const tId = State.grid[unit.z][unit.x];
        const bKey = `${unit.x},${unit.z}`;
        const mechBtn = document.getElementById('cmdMechanism');
        let foundOil = null;
        [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx, dz]) => {
          const ox = unit.x + dx, oz = unit.z + dz;
          if (ox >= 0 && ox < State.gridW && oz >= 0 && oz < State.gridH && State.grid[oz][ox] === 8) {
            foundOil = { x: ox, z: oz };
          }
        });
        if (foundOil) {
          mechBtn.classList.remove('hidden'); mechBtn.classList.add('flex');
          mechBtn.dataset.mtype = 'oil'; mechBtn.dataset.mx = foundOil.x; mechBtn.dataset.mz = foundOil.z;
          document.getElementById('cmdMechLabel').textContent = '💥 引爆猛火油坛';
          document.getElementById('cmdMechSub').textContent = '3×3火海炸敌';
        } else if (tId === 9 && !State.altarUsed.has(bKey)) {
          mechBtn.classList.remove('hidden'); mechBtn.classList.add('flex');
          mechBtn.dataset.mtype = 'altar';
          document.getElementById('cmdMechLabel').textContent = '⚡ 催动奇门雷坛';
          document.getElementById('cmdMechSub').textContent = '天雷轰三敌';
        } else if (tId === 10) {
          mechBtn.classList.remove('hidden'); mechBtn.classList.add('flex');
          mechBtn.dataset.mtype = 'supply';
          document.getElementById('cmdMechLabel').textContent = '💰 夺取军粮辎重';
          document.getElementById('cmdMechSub').textContent = '全军满气+220两';
        } else {
          mechBtn.classList.add('hidden'); mechBtn.classList.remove('flex');
        }

        // 检查随军【紫金回气丹】（真气耗尽时可不耗回合当场补气放大招！）
        const pillBtn = document.getElementById('cmdQiPill');
        if (State.qiPills > 0 && unit.mp < unit.maxMp) {
          pillBtn.classList.remove('hidden'); pillBtn.classList.add('flex');
          document.getElementById('cmdQiPillLabel').textContent = `🧪 服回气丹 (剩${State.qiPills})`;
        } else {
          pillBtn.classList.add('hidden'); pillBtn.classList.remove('flex');
        }

        // 检查是否站在未点燃的烽火台上
        const beaconBtn = document.getElementById('cmdBeacon');
        if (tId === 6 && !State.beaconLit.has(bKey)) {
          beaconBtn.classList.remove('hidden');
          beaconBtn.classList.add('flex');
        } else {
          beaconBtn.classList.add('hidden');
          beaconBtn.classList.remove('flex');
        }

        document.getElementById('cmdUndo').disabled = !State.undoSnapshot;
        TutorialSystem.onEvent('menu_opened', unit);
      }

      function hideActionMenu() {
        const menu = document.getElementById('actionMenu');
        menu.classList.add('hidden');
        menu.classList.remove('flex');
      }

      function enterAttackTargetMode(unit) {
        hideActionMenu();
        State.mode = 'target_attack';
        State.activeSkill = null;
        State.aoePreviewTiles = [];
        State.targetableTiles = new Set();
        const r = getUnitAttackRangeAt(unit, unit.x, unit.z);
        for (let z = 0; z < State.gridH; z++) {
          for (let x = 0; x < State.gridW; x++) {
            const d = Math.abs(x - unit.x) + Math.abs(z - unit.z);
            if (d >= r.min && d <= r.max) State.targetableTiles.add(`${x},${z}`);
          }
        }
        ThreeBoard.refreshTileHighlights();

        // 弓手优先默认锁定远程(>=2格)可白嫖目标，同时支持一键切换贴身小刀目标！
        const candidates = State.units
          .filter(e => e.hp > 0 && e.team === 'enemy' && State.targetableTiles.has(`${e.x},${e.z}`))
          .sort((a, b) => {
            if (unit.unitClass === 'archer') {
              const da = Math.abs(a.x - unit.x) + Math.abs(a.z - unit.z);
              const db = Math.abs(b.x - unit.x) + Math.abs(b.z - unit.z);
              if ((da >= 2) !== (db >= 2)) return da >= 2 ? -1 : 1;
            }
            return a.hp - b.hp;
          });

        if (candidates.length > 0) {
          openForecastPanel(unit, candidates[0], null, candidates);
        } else {
          showToast('当前射程内没有敌军，请先移动到敌人附近');
          showActionMenuFor(unit);
        }
      }

      function countSkillAoeTargets(attacker, centerUnit, skill) {
        if (!skill || !skill.aoe || skill.aoe <= 0) return 1;
        const isSupport = (skill.type === 'heal' || skill.type === 'mp_heal');
        const blast = getSkillBlastCoords(skill, attacker.x, attacker.z, centerUnit.x, centerUnit.z);
        return blast.reduce((acc, pt) => {
          const u = getUnitAt(pt.x, pt.z);
          return acc + ((u && (isSupport ? u.team === 'ally' : u.team === 'enemy')) ? 1 : 0);
        }, 0);
      }

      function enterSkillTargetMode(unit, skill) {
        hideActionMenu();
        State.mode = 'target_skill';
        State.activeSkill = skill;
        State.aoePreviewTiles = [];
        State.targetableTiles = new Set();
        const isSupport = (skill.type === 'heal' || skill.type === 'mp_heal');
        for (let z = 0; z < State.gridH; z++) {
          for (let x = 0; x < State.gridW; x++) {
            const d = Math.abs(x - unit.x) + Math.abs(z - unit.z);
            if (isSupport ? d <= skill.range : (d >= 1 && d <= skill.range)) {
              State.targetableTiles.add(`${x},${z}`);
            }
          }
        }

        // 群攻技能智能优先锁定能一次覆盖最多敌军的核心阵眼目标！
        const candidates = State.units
          .filter(t => t.hp > 0 && (isSupport ? t.team === 'ally' : t.team === 'enemy') && State.targetableTiles.has(`${t.x},${t.z}`))
          .sort((a, b) => {
            if (skill.aoe > 0) {
              const diffCnt = countSkillAoeTargets(unit, b, skill) - countSkillAoeTargets(unit, a, skill);
              if (diffCnt !== 0) return diffCnt;
            }
            return skill.type === 'mp_heal' ? (a.mp - b.mp) : ((a.hp / a.maxHp) - (b.hp / b.maxHp));
          });

        if (candidates.length > 0) {
          openForecastPanel(unit, candidates[0], skill, candidates);
        } else {
          ThreeBoard.refreshTileHighlights();
          showToast('施法范围内暂无有效目标');
          showActionMenuFor(unit);
        }
      }

      function openForecastPanel(attacker, defender, skill, candidateList) {
        State.pendingTargetUnit = defender;
        State.activeSkill = skill;
        const isHeal = !!(skill && (skill.type === 'heal' || skill.type === 'mp_heal'));

        // 在 3D 沙盘上实时点亮当前招式波及的全部橙金群攻格！
        State.aoePreviewTiles = (skill && skill.aoe > 0)
          ? getSkillBlastCoords(skill, attacker.x, attacker.z, defender.x, defender.z)
          : [{ x: defender.x, z: defender.z }];
        ThreeBoard.refreshTileHighlights();

        const candidates = candidateList || State.units.filter(t =>
          t.hp > 0 &&
          (isHeal ? t.team === 'ally' : t.team === 'enemy') &&
          State.targetableTiles.has(`${t.x},${t.z}`)
        );

        const switchBar = document.getElementById('fcTargetSwitchBar');
        switchBar.innerHTML = '';
        document.getElementById('fcTargetHintLabel').textContent = (skill && skill.aoe > 0)
          ? `💥 【${skill.aoeLabel || '沙盘群攻'}】地面橙格内敌人全部受伤（点下方目标可切换群攻落点）：`
          : (candidates.length > 1 ? `🎯 射程内共 ${candidates.length} 个目标（点名字可切换打谁）：` : `🎯 已自动锁定眼前目标：`);

        candidates.forEach(cand => {
          const btn = document.createElement('button');
          const active = cand.uid === defender.uid;
          btn.className = `px-2.5 py-1 text-xs font-bold border transition-all flex items-center gap-1.5 ${
            active
              ? 'bg-red-800/90 border-yellow-300 text-white'
              : 'bg-stone-900/90 border-stone-600 text-stone-300 hover:border-amber-400 hover:text-white'
          }`;
          const cDist = Math.abs(cand.x - attacker.x) + Math.abs(cand.z - attacker.z);
          const aoeCnt = (skill && skill.aoe > 0) ? countSkillAoeTargets(attacker, cand, skill) : 1;
          const modeTag = (skill && skill.aoe > 0)
            ? `·波及${aoeCnt}人`
            : ((!skill && attacker.unitClass === 'archer') ? (cDist === 1 ? '·近身小刀' : '·远射') : '');
          btn.innerHTML = `<span>${active ? '🎯' : '○'} ${cand.name}</span><span class="text-[10px] text-amber-300">(${cand.hp}血${modeTag})</span>`;
          btn.addEventListener('click', () => {
            SoundEngine.playSfx('select');
            openForecastPanel(attacker, cand, skill, candidates);
          });
          switchBar.appendChild(btn);
        });

        document.getElementById('fcAttImg').src = attacker.avatar;
        document.getElementById('fcAttName').textContent = attacker.name;
        document.getElementById('fcDefImg').src = defender.avatar;
        document.getElementById('fcDefName').textContent = defender.name;

        const confirmLbl = document.getElementById('fcConfirmBtnLabel');

        if (isHeal) {
          if (skill.type === 'mp_heal') {
            const afterMp = Math.min(defender.maxMp, defender.mp + 48);
            document.getElementById('forecastSkillName').innerHTML = `<span>💠 奇门聚气 · ${skill.name}</span>`;
            document.getElementById('forecastAdvTags').innerHTML = `<span class="px-1.5 py-0.5 bg-sky-900/80 border border-sky-400/50 text-[10px] text-sky-200">十字群体回真气+48</span>`;
            document.getElementById('fcAttHp').textContent = `消耗 ${skill.mpCost} 真气`;
            document.getElementById('fcAttDmg').textContent = '+48真气';
            document.getElementById('fcAttHit').textContent = '100%';
            document.getElementById('fcAttCrit').textContent = '--';
            document.getElementById('fcDefHp').textContent = `真气 ${defender.mp} → ${afterMp}`;
          } else {
            const healAmt = Math.round(attacker.atk * (skill.mult || 1.5) + 18);
            const afterHp = Math.min(defender.maxHp, defender.hp + healAmt);
            document.getElementById('forecastSkillName').innerHTML = `<span>💚 施展医术 · ${skill.name}</span>`;
            document.getElementById('forecastAdvTags').innerHTML = `<span class="px-1.5 py-0.5 bg-emerald-900/80 border border-emerald-400/50 text-[10px] text-emerald-200">群体回血+加防</span>`;
            document.getElementById('fcAttHp').textContent = `消耗 ${skill.mpCost} 真气`;
            document.getElementById('fcAttDmg').textContent = '+' + healAmt;
            document.getElementById('fcAttHit').textContent = '100%';
            document.getElementById('fcAttCrit').textContent = '--';
            document.getElementById('fcDefHp').textContent = `兵力 ${defender.hp} → ${afterHp}`;
          }
          document.getElementById('fcDefDmg').textContent = '友军支援';
          document.getElementById('fcDefHit').textContent = '--';
          document.getElementById('fcDefCrit').textContent = '--';
          if (confirmLbl) confirmLbl.textContent = '立即施法！';
        } else {
          const fc = evaluateCombat(attacker, defender, skill);
          const fDist = Math.abs(attacker.x - defender.x) + Math.abs(attacker.z - defender.z);
          let actionTitle = skill ? `🔥 绝技确认 · 【${skill.name}】` : '⚔️ 剑术交锋 · 拔剑斩击';
          let confirmActionText = skill ? `释放【${skill.name}】！` : '拔剑开战！';
          if (!skill) {
            if (attacker.unitClass === 'archer') {
              actionTitle = fDist === 1 ? '🗡️ 贴身肉搏 · 拔防身小刀连戳两下' : '🏹 远程压制 · 弯弓搭箭劲射';
              confirmActionText = fDist === 1 ? '拔小刀近刺！' : '弯弓射箭！';
            } else if (attacker.unitClass === 'mage') {
              actionTitle = '☯️ 奇门法术 · 丹鼎真火符';
              confirmActionText = '催符轰击！';
            } else if (attacker.unitClass === 'ninja') {
              actionTitle = '🗡️ 影刃近战 · 双短刀快刺';
              confirmActionText = '欺身快刺！';
            } else if (attacker.unitClass === 'lancer' || attacker.unitClass === 'cavalry') {
              actionTitle = '🔱 铁骑枪术 · 挺长枪突刺';
              confirmActionText = '挺枪冲锋！';
            } else if (attacker.unitClass === 'berserker') {
              actionTitle = '⚔️ 重兵猛击 · 双刃戟狂斩';
              confirmActionText = '挥戟狂斩！';
            }
          }
          document.getElementById('forecastSkillName').innerHTML = `<span>${actionTitle}</span>`;
          const tagBox = document.getElementById('forecastAdvTags');
          tagBox.innerHTML = fc.tags.map(t => `<span class="px-1.5 py-0.2 bg-amber-900/80 border border-amber-400/50 text-[10px] text-amber-200">${t}</span>`).join('');

          const estAttAfter = Math.max(0, attacker.hp - (fc.canCounter ? fc.counterDmg : 0));
          document.getElementById('fcAttHp').textContent = `兵力 ${attacker.hp} → ${estAttAfter}`;
          document.getElementById('fcAttDmg').textContent = fc.estDmg;
          document.getElementById('fcAttHit').textContent = fc.hit + '%';
          document.getElementById('fcAttCrit').textContent = fc.crit + '%';

          const estDefAfter = Math.max(0, defender.hp - fc.estDmg);
          document.getElementById('fcDefHp').textContent = `兵力 ${defender.hp} → ${estDefAfter}`;

          if (fc.canCounter) {
            document.getElementById('fcDefDmg').textContent = fc.counterDmg;
            document.getElementById('fcDefHit').textContent = fc.counterHit + '%';
            document.getElementById('fcDefCrit').textContent = fc.counterCrit + '%';
          } else {
            document.getElementById('fcDefDmg').textContent = '无法还手';
            document.getElementById('fcDefHit').textContent = '--';
            document.getElementById('fcDefCrit').textContent = '--';
          }
          if (confirmLbl) confirmLbl.textContent = confirmActionText;
        }

        const aoeBox = document.getElementById('fcAoeSummaryBox');
        if (aoeBox) {
          if (skill && skill.aoe > 0) {
            const blast = State.aoePreviewTiles || [];
            const affected = blast
              .map(pt => getUnitAt(pt.x, pt.z))
              .filter(u => u && (isHeal ? u.team === 'ally' : u.team === 'enemy'));
            if (isHeal) {
              aoeBox.innerHTML = `💚 <b>【${skill.aoeLabel || '群体支援'}】覆盖 ${blast.length} 格，共惠及 ${affected.length} 名友军：</b>` +
                affected.map(u => `${u.name}`).join('、');
            } else {
              const details = affected.map(u => {
                const subFc = evaluateCombat(attacker, u, skill);
                const dVal = u.uid === defender.uid ? subFc.estDmg : Math.max(8, Math.round(subFc.estDmg * 0.82));
                return `${u.name}(预计-${dVal}${u.hp <= dVal ? '·击破!' : ''})`;
              });
              aoeBox.innerHTML = `💥 <b>【${skill.aoeLabel || '沙盘群攻'}】覆盖沙盘 ${blast.length} 格，同时重创 ${affected.length} 名敌军：</b>` + details.join('、') +
                (State.cutinEnabled ? '' : ' <span class="text-yellow-300">（沙盘直接群攻）</span>') + (((State.awakeningGauge || 0) >= 100 || (((skill.unlockLv || 1) >= 11) && (State.awakeningGauge || 0) >= 65)) ? ' <b class="text-fuchsia-300">🌌【本次触发全屏超绝人物特写！】</b>' : '');
            }
            aoeBox.classList.remove('hidden');
          } else if (!isHeal && skill && ((State.awakeningGauge || 0) >= 100 || (((skill.unlockLv || 1) >= 11) && (State.awakeningGauge || 0) >= 65))) {
            aoeBox.innerHTML = `🌌 <b>【天命怒意盈满 · 超绝大招觉醒！】</b>本次绝招将触发<b>全屏超然法相人物特写</b>，威力额外 +32% 且直接贯穿敌帅亲卫结界！`;
            aoeBox.classList.remove('hidden');
          } else {
            aoeBox.classList.add('hidden');
          }
        }

        document.getElementById('forecastPanel').classList.remove('hidden');
        TutorialSystem.onEvent('forecast_opened');
      }

      // 正式结算一次战斗（支持单挑交锋 + 3D沙盘多形态真群攻轰炸！）
      function resolveBattleEngagement(attacker, defender, skill, afterDone) {
        document.getElementById('forecastPanel').classList.add('hidden');
        State.aoePreviewTiles = [];
        hideActionMenu();
        const fc = evaluateCombat(attacker, defender, skill);

        if (skill) attacker.mp = Math.max(0, attacker.mp - skill.mpCost);
        else attacker.mp = Math.min(attacker.maxMp, attacker.mp + 18);

        const startLeftHp = attacker.team === 'ally' ? attacker.hp : defender.hp;
        const startRightHp = attacker.team === 'ally' ? defender.hp : attacker.hp;

        const hit1 = (Math.random() * 100) <= fc.hit;
        const crit1 = hit1 && ((Math.random() * 100) <= fc.crit);
        const dmg1 = hit1 ? Math.round(fc.estDmg * (crit1 ? 1.52 : 1.0)) : 0;

        let lifestealHeal = 0;
        if (hit1 && skill && skill.lifesteal) {
          lifestealHeal = Math.round(dmg1 * skill.lifesteal);
        }

        const defAliveAfter = (defender.hp - dmg1) > 0;
        const dist = Math.abs(attacker.x - defender.x) + Math.abs(attacker.z - defender.z);
        const defRange = getUnitAttackRangeAt(defender, defender.x, defender.z);
        const didCounter = !skill && defAliveAfter && (dist >= defRange.min && dist <= defRange.max);

        let hit2 = false, crit2 = false, dmg2 = 0;
        if (didCounter) {
          hit2 = (Math.random() * 100) <= fc.counterHit;
          crit2 = hit2 && ((Math.random() * 100) <= fc.counterCrit);
          dmg2 = hit2 ? Math.round(fc.counterDmg * (crit2 ? 1.48 : 1.0)) : 0;
        }

        const blastTiles = (skill && skill.aoe > 0)
          ? getSkillBlastCoords(skill, attacker.x, attacker.z, defender.x, defender.z)
          : [{ x: defender.x, z: defender.z }];

        const isTranscendent = !!fc.isTranscendentReady;
        if (attacker.team === 'ally') {
          if (isTranscendent) {
            State.awakeningGauge = 0;
          } else {
            State.awakeningGauge = Math.min(100, (State.awakeningGauge || 0) + (skill ? 38 : 34));
          }
        } else if (dmg1 > 0) {
          State.awakeningGauge = Math.min(100, (State.awakeningGauge || 0) + 14);
        }
        const combatResult = { skill, isTranscendent, dist, blastTiles, startLeftHp, startRightHp, hit1, crit1, dmg1, lifestealHeal, didCounter, hit2, crit2, dmg2 };

        const attMesh = ThreeBoard.unitMeshes.get(attacker.uid);
        if (attMesh) attMesh.rotation.y = Math.atan2(defender.x - attacker.x, defender.z - attacker.z);

        CutinCinema.play(attacker, defender, combatResult, () => {
          defender.hp = Math.max(0, defender.hp - dmg1);
          if (lifestealHeal > 0) attacker.hp = Math.min(attacker.maxHp, attacker.hp + lifestealHeal);
          if (didCounter && dmg2 > 0) attacker.hp = Math.max(0, attacker.hp - dmg2);

          ThreeBoard.trigger3DShake(crit1 || skill ? 0.36 : 0.18);
          ThreeBoard.spawn3DBurst(defender.x, defender.z, skill ? 0xf59e0b : (crit1 ? 0xfacc15 : 0xef4444), !!(crit1 || skill));
          spawnFloatingText(defender.x, defender.z, hit1 ? `${crit1 ? '暴击 ' : ''}-${dmg1}` : '闪避', crit1 ? 'text-yellow-300 text-2xl' : 'text-rose-400 text-xl');
          if (didCounter && dmg2 > 0) {
            spawnFloatingText(attacker.x, attacker.z, `-${dmg2}`, 'text-rose-300 text-lg');
          }

          // 3D 沙盘多格真实群攻结算：在群攻覆盖格内的全部敌军按各自防御独立结算群攻伤害、击破与地形引燃！
          let killedMain = defender.hp <= 0;
          let extraAoeKills = 0;
          let extraAoeHits = 0;
          if (skill) {
            if (skill.setFire) {
              blastTiles.forEach(pt => {
                if (State.grid[pt.z][pt.x] === 8) detonateOilBarrelAt(pt.x, pt.z);
                else if (State.grid[pt.z][pt.x] === 0) {
                  State.grid[pt.z][pt.x] = 7;
                  ThreeBoard.rebuildSingleTile(pt.x, pt.z);
                }
              });
            }
            if (skill.aoe > 0) {
              blastTiles.forEach(pt => {
                const splashU = getUnitAt(pt.x, pt.z);
                if (splashU && splashU.uid !== defender.uid && splashU.team !== attacker.team) {
                  const subFc = evaluateCombat(attacker, splashU, skill);
                  const sDmg = Math.max(8, Math.round(subFc.estDmg * 0.82));
                  splashU.hp = Math.max(0, splashU.hp - sDmg);
                  extraAoeHits++;
                  ThreeBoard.spawn3DBurst(splashU.x, splashU.z, 0xf97316, false);
                  spawnFloatingText(splashU.x, splashU.z, `群攻 -${sDmg}`, 'text-amber-300 text-lg');
                  if (skill.debuff) { splashU.buffAtk = -5; splashU.buffDef = -4; }
                  if (splashU.hp <= 0) { extraAoeKills++; handleUnitDeath(splashU); }
                }
              });
            }
            if (skill.debuff && defender.hp > 0) {
              defender.buffAtk = -6;
              defender.buffDef = -5;
            }
            if (skill.type === 'damage_buff') {
              State.units.forEach(ally => {
                if (ally.hp > 0 && ally.team === attacker.team && (Math.abs(ally.x - attacker.x) + Math.abs(ally.z - attacker.z) <= 2)) {
                  ally.buffAtk = 6;
                  spawnFloatingText(ally.x, ally.z, '鼓舞 攻+6', 'text-emerald-300 text-sm');
                }
              });
            }
          }

          const killedAny = killedMain || extraAoeKills > 0;
          if (defender.hp <= 0) handleUnitDeath(defender);
          if (attacker.hp <= 0) handleUnitDeath(attacker);

          // 耐玩阶梯经验结算（按敌我等级差缩放，杜绝两三刀直升满级，让每场胜仗的成长扎实耐玩！）
          if (attacker.hp > 0 && attacker.team === 'ally') {
            if (!skill) spawnFloatingText(attacker.x, attacker.z, `回气 +${killedAny ? 30 : 18}`, 'text-sky-300 text-sm');
            if (killedAny && !skill) attacker.mp = Math.min(attacker.maxMp, attacker.mp + 12);

            let rawExp = killedMain ? (defender.isBoss ? 68 : 38) : (hit1 ? 18 : 8);
            rawExp += Math.min(24, extraAoeKills * 10 + extraAoeHits * 4);
            const lvGap = (defender.lv || 1) - (attacker.lv || 1);
            const gapScale = lvGap < -1 ? Math.max(0.25, 1 + (lvGap + 1) * 0.18) : (lvGap > 0 ? Math.min(1.45, 1 + lvGap * 0.12) : 1.0);
            gainHeroExp(attacker, Math.max(6, Math.round(rawExp * gapScale)));

            if (attacker.id === 'ranmin' && killedAny && !attacker.relentlessUsed) {
              attacker.relentlessUsed = true;
              attacker.acted = false;
              showToast('🔥 武悼天王【浴血连斩】触发！冉闵可再次出击！');
              spawnFloatingText(attacker.x, attacker.z, '浴血连斩·再动！', 'text-amber-300 text-2xl');
            } else {
              attacker.acted = true;
            }
          } else if (attacker.hp > 0) {
            attacker.acted = true;
          }

          State.selectedUnitId = null;
          State.undoSnapshot = null;
          State.mode = 'idle';
          State.units.forEach(u => { if (u.hp > 0) ThreeBoard.updateUnitVisualState(u); });
          ThreeBoard.refreshTileHighlights();
          if (attacker.hp > 0) populateUnitCard(attacker);
          updateTopHud();

          if (!checkVictoryOrDefeat()) {
            if (afterDone) afterDone();
            else checkAutoEndPlayerTurn();
          }
        });
      }

      // 奇关猛火油坛3x3连环引爆函数
      function detonateOilBarrelAt(bx, bz) {
        if (State.grid[bz][bx] !== 8) return;
        State.grid[bz][bx] = 7;
        ThreeBoard.rebuildSingleTile(bx, bz);
        SoundEngine.playSfx('fire_roar');
        ThreeBoard.trigger3DShake(0.45);
        ThreeBoard.spawn3DBurst(bx, bz, 0xf97316, true);
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = bx + dx, nz = bz + dz;
            if (nx < 0 || nx >= State.gridW || nz < 0 || nz >= State.gridH) continue;
            if (State.grid[nz][nx] === 8) {
              detonateOilBarrelAt(nx, nz); // 连环引爆相邻油坛！
            } else if (State.grid[nz][nx] === 0 || State.grid[nz][nx] === 1) {
              State.grid[nz][nx] = 7;
              ThreeBoard.rebuildSingleTile(nx, nz);
            }
            const vic = getUnitAt(nx, nz);
            if (vic && vic.team === 'enemy') {
              const bDmg = 72;
              vic.hp = Math.max(0, vic.hp - bDmg);
              spawnFloatingText(vic.x, vic.z, `油坛轰炸 -${bDmg}`, 'text-orange-300 text-xl');
              if (vic.hp <= 0) handleUnitDeath(vic);
            }
          }
        }
      }

      function executeHealSkill(caster, target, skill) {
        State.aoePreviewTiles = [];
        hideActionMenu();
        SoundEngine.playSfx('heal');
        caster.mp = Math.max(0, caster.mp - skill.mpCost);
        const isMpRestore = skill.type === 'mp_heal';
        const healAmt = Math.round(caster.atk * (skill.mult || 1.5) + 18);

        const healCoords = getSkillBlastCoords(skill, caster.x, caster.z, target.x, target.z);
        healCoords.forEach((pt, idx) => {
          const dx = pt.x - target.x, dz = pt.z - target.z;
          const u = getUnitAt(pt.x, pt.z);
          if (u && u.team === caster.team) {
            if (isMpRestore) {
              const mpAdd = dx === 0 && dz === 0 ? 48 : 32;
              u.mp = Math.min(u.maxMp, u.mp + mpAdd);
              u.hp = Math.min(u.maxHp, u.hp + 20);
              ThreeBoard.spawn3DBurst(u.x, u.z, 0x38bdf8, true);
              spawnFloatingText(u.x, u.z, `真气 +${mpAdd}`, 'text-sky-300 text-xl');
            } else {
              const actual = dx === 0 && dz === 0 ? healAmt : Math.round(healAmt * 0.6);
              u.hp = Math.min(u.maxHp, u.hp + actual);
              u.buffDef = 4;
              ThreeBoard.spawn3DBurst(u.x, u.z, 0x10b981);
              spawnFloatingText(u.x, u.z, `+${actual}`, 'text-emerald-300 text-xl');
            }
          }
        });

        gainHeroExp(caster, 18);
        caster.acted = true;
        State.selectedUnitId = null;
        State.undoSnapshot = null;
        State.mode = 'idle';
        ThreeBoard.updateUnitVisualState(caster);
        ThreeBoard.refreshTileHighlights();
        populateUnitCard(target);
        updateTopHud();
        checkAutoEndPlayerTurn();
      }

      function checkAndAnnounceSkillGrowth(ros, oldSkills, unitOnBoard) {
        const newSkills = getHeroActiveSkills(ros);
        if (unitOnBoard) unitOnBoard.skills = newSkills;
        const oldMap = new Map((oldSkills || []).map(s => [s.id, s]));
        newSkills.forEach(ns => {
          if (ns.isWeaponSkill) return;
          if (!oldMap.has(ns.id)) {
            showToast(`🌟 ${ros.name} 晋升至 Lv.${ros.lv}，领悟全新绝学【${ns.baseName}】！`);
            if (unitOnBoard) spawnFloatingText(unitOnBoard.x, unitOnBoard.z - 0.2, `领悟【${ns.baseName}】！`, 'text-yellow-300 text-2xl');
          } else if (ns.rank > (oldMap.get(ns.id).rank || 1)) {
            showToast(`⚡ ${ros.name} 的招式【${ns.baseName}】随等级进阶至【${ns.rankLabel}】！`);
          }
        });
      }

      let _promoRaf = null;
      function openPromotionCeremonyModal(heroObj, oldTier, newTier) {
        const tree = CLASS_PROMOTION_TREES[heroObj.unitClass] || CLASS_PROMOTION_TREES.sword;
        const oldEntry = tree[Math.max(0, oldTier - 1)] || tree[0];
        const newEntry = tree[Math.min(tree.length - 1, newTier - 1)] || tree[0];
        const cnTiers = ['零','一','二','三','四','五','六'];

        SoundEngine.playSfx('victory');
        document.getElementById('promoHeroHeader').textContent = `${heroObj.name} · 转职晋升【${newEntry.title}】！`;
        document.getElementById('promoOldTitle').textContent = `晋升前：${cnTiers[oldEntry.tier]}阶 · ${oldEntry.title}`;
        document.getElementById('promoNewTitle').textContent = `新形态：${cnTiers[newEntry.tier]}阶 · ${newEntry.title}`;
        document.getElementById('promoBonusDesc').innerHTML =
          `<b>【${cnTiers[newEntry.tier]}阶形象蜕变】</b>${newEntry.desc}<br/>` +
          `<span class="text-emerald-300 font-bold">阶位总加成：兵力 +${newEntry.hpB} · 武力 +${newEntry.atkB} · 统御 +${newEntry.defB}` +
          `${newEntry.moveB > 0 ? ' · 移动力 +' + newEntry.moveB : ''}${newEntry.rangeB > 0 ? ' · 射程 +' + newEntry.rangeB : ''}！</span>`;

        const modal = document.getElementById('promoModal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        if (_promoRaf) cancelAnimationFrame(_promoRaf);
        const cBefore = document.getElementById('promoBeforeCanvas');
        const cAfter = document.getElementById('promoAfterCanvas');
        const t0 = performance.now();
        const animPromo = () => {
          if (modal.classList.contains('hidden')) return;
          const sec = (performance.now() - t0) * 0.001;
          CutinCinema.renderSinglePreviewFrame(cBefore, heroObj, oldEntry.tier, sec);
          CutinCinema.renderSinglePreviewFrame(cAfter, heroObj, newEntry.tier, sec + 0.5);
          _promoRaf = requestAnimationFrame(animPromo);
        };
        _promoRaf = requestAnimationFrame(animPromo);

        document.getElementById('btnClosePromo').onclick = () => {
          SoundEngine.playSfx('unsheathe');
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          if (_promoRaf) { cancelAnimationFrame(_promoRaf); _promoRaf = null; }
        };
      }

      function gainHeroExp(unit, amount) {
        const ros = State.roster[unit.id];
        if (!ros) return;
        const beforeSkills = getHeroActiveSkills(ros);
        const oldTier = getUnitClassTierInfo(ros).tier;
        ros.exp = (ros.exp || 0) + amount;
        let leveled = false;
        while (ros.exp >= 100) {
          ros.exp -= 100;
          ros.lv += 1;
          leveled = true;
        }
        if (leveled) {
          SoundEngine.playSfx('heal');
          syncBattleUnitsWithRoster(unit.id);
          unit.hp = Math.min(unit.maxHp, unit.hp + 28);
          unit.mp = Math.min(unit.maxMp, unit.mp + 30);
          spawnFloatingText(unit.x, unit.z, `晋升 Lv.${ros.lv}！`, 'text-amber-200 text-2xl');
          checkAndAnnounceSkillGrowth(ros, beforeSkills, unit);
          const newTier = getUnitClassTierInfo(ros).tier;
          if (newTier > oldTier) {
            setTimeout(() => openPromotionCeremonyModal(ros, oldTier, newTier), 320);
          }
        }
      }

      function handleUnitDeath(unit) {
        ThreeBoard.removeUnitMesh(unit.uid);
        const hudEl = document.getElementById('uhud_' + unit.uid);
        if (hudEl && hudEl.parentNode) hudEl.parentNode.removeChild(hudEl);
        if (unit.team === 'enemy') {
          const bounty = unit.isBoss ? 180 : 55;
          State.gold += bounty;
          showToast(`击破 ${unit.name}！缴获军资 +${bounty} 两`);
        } else {
          showToast(`⚠️ 我军名将 ${unit.name} 重伤败退！`);
        }
      }

      function checkVictoryOrDefeat() {
        const curCamp = CAMPAIGNS[State.campaignIdx] || CAMPAIGNS[0];
        const cmdId = curCamp.commanderId || 'zuti';
        const cmdDead = State.units.some(u => u.id === cmdId && u.hp <= 0);
        const alliesAlive = State.units.filter(u => u.team === 'ally' && u.hp > 0).length;

        if (cmdDead || alliesAlive === 0) {
          State.phase = 'ended';
          openResultModal(false);
          return true;
        }

        const bossAlive = State.units.some(u => u.team === 'enemy' && u.isBoss && u.hp > 0);
        const enemiesAlive = State.units.filter(u => u.team === 'enemy' && u.hp > 0).length;
        if (!bossAlive || enemiesAlive === 0) {
          State.phase = 'ended';
          const camp = CAMPAIGNS[State.campaignIdx];
          if (camp.epilogueDialogue && camp.epilogueDialogue.length > 0) {
            setTimeout(() => {
              startStoryDialogue(camp.era + ' · 卷末史笔', camp.epilogueDialogue, () => openResultModal(true));
            }, 450);
          } else {
            openResultModal(true);
          }
          return true;
        }
        return false;
      }

      function checkAutoEndPlayerTurn() {
        const anyReady = State.units.some(u => u.team === 'ally' && u.hp > 0 && !u.acted);
        if (!anyReady && State.phase === 'player') {
          setTimeout(() => startEnemyPhase(), Math.round(240 / getGameSpeed()));
        }
      }

      // 回合流转与敌军战术 AI
      function startEnemyPhase() {
        if (State.phase === 'ended') return;
        hideActionMenu();
        document.getElementById('forecastPanel').classList.add('hidden');
        State.selectedUnitId = null;
        State.mode = 'idle';
        ThreeBoard.refreshTileHighlights();

        State.phase = 'enemy';
        State.units.forEach(u => { if (u.team === 'enemy' && u.hp > 0) u.acted = false; });
        updateTopHud();
        showPhaseBanner(`第 ${State.turn} 回合`, '塞北敌军 · 突袭');

        setTimeout(() => {
          applyTurnStartTerrainEffects('enemy');
          const enemies = State.units.filter(u => u.team === 'enemy' && u.hp > 0);
          runNextEnemyAI(enemies, 0);
        }, Math.round(880 / getGameSpeed()));
      }

      function runNextEnemyAI(list, idx) {
        if (State.phase === 'ended') return;
        if (idx >= list.length) {
          startNextPlayerTurn();
          return;
        }
        const enemy = list[idx];
        if (!enemy || enemy.hp <= 0) {
          runNextEnemyAI(list, idx + 1);
          return;
        }

        ThreeBoard.focusOnGrid(enemy.x, enemy.z);
        populateUnitCard(enemy);

        const { reachable } = computeReachableAndAttackable(enemy);
        const allies = State.units.filter(u => u.team === 'ally' && u.hp > 0);
        if (allies.length === 0) {
          checkVictoryOrDefeat();
          return;
        }

        // 评估最佳（落点 + 攻击目标）组合
        let bestPlan = null;
        reachable.forEach((_, key) => {
          const [rx, rz] = key.split(',').map(Number);
          const tBonus = (TERRAINS[State.grid[rz][rx]] || TERRAINS[0]).def * 3;
          const rBounds = getUnitAttackRangeAt(enemy, rx, rz);

          const bossSk = (enemy.skills && enemy.skills[0] && enemy.mp >= enemy.skills[0].mpCost) ? enemy.skills[0] : null;
          allies.forEach(ally => {
            const d = Math.abs(ally.x - rx) + Math.abs(ally.z - rz);
            const canUseBossSk = bossSk && d >= 1 && d <= bossSk.range;
            if (canUseBossSk || (d >= rBounds.min && d <= rBounds.max)) {
              const chosenSk = canUseBossSk ? bossSk : null;
              const origX = enemy.x, origZ = enemy.z;
              enemy.x = rx; enemy.z = rz;
              const fc = evaluateCombat(enemy, ally, chosenSk);
              enemy.x = origX; enemy.z = origZ;
              // 强敌战棋战术评分：优先抢占高地林营、与同袍结成盾阵、集火残血脆皮、敌帅群攻优先轰炸扎堆我军！
              const adjComrades = list.filter(o => o.hp > 0 && o.uid !== enemy.uid && (Math.abs(o.x - rx) + Math.abs(o.z - rz) === 1)).length;
              let aoeClusterBonus = 0;
              if (chosenSk && chosenSk.aoe > 0) {
                const bCoords = getSkillBlastCoords(chosenSk, rx, rz, ally.x, ally.z);
                const hitCnt = bCoords.filter(pt => { const u = getUnitAt(pt.x, pt.z); return u && u.team === 'ally'; }).length;
                aoeClusterBonus = hitCnt * 36;
              }
              const pincerBonus = list.some(o => o.hp > 0 && o.uid !== enemy.uid && (Math.abs(o.x - ally.x) + Math.abs(o.z - ally.z) === 1)) ? 24 : 0;
              let score = fc.estDmg * 2.3 + tBonus * 1.4 + adjComrades * 14 + pincerBonus + (chosenSk ? 32 + aoeClusterBonus : 0) + (ally.hp <= fc.estDmg ? 130 : 0) - (fc.canCounter ? fc.counterDmg * 0.72 : -15);
              if (!bestPlan || score > bestPlan.score) {
                bestPlan = { x: rx, z: rz, target: ally, skill: chosenSk, score };
              }
            }
          });
        });

        if (bestPlan) {
          SoundEngine.playSfx('step');
          const ox = enemy.x, oz = enemy.z;
          enemy.x = bestPlan.x;
          enemy.z = bestPlan.z;
          ThreeBoard.animateUnitMove(enemy, ox, oz, bestPlan.x, bestPlan.z, () => {
            setTimeout(() => {
              resolveBattleEngagement(enemy, bestPlan.target, bestPlan.skill || null, () => {
                setTimeout(() => runNextEnemyAI(list, idx + 1), Math.round(210 / getGameSpeed()));
              });
            }, Math.round(120 / getGameSpeed()));
          });
        } else {
          // 无可直接攻击目标时，向最近我军推进
          let nearest = allies[0];
          let minDist = 999;
          allies.forEach(a => {
            const d = Math.abs(a.x - enemy.x) + Math.abs(a.z - enemy.z);
            if (d < minDist) { minDist = d; nearest = a; }
          });
          let moveX = enemy.x, moveZ = enemy.z, bestAdvanceScore = -9999;
          reachable.forEach((_, key) => {
            const [rx, rz] = key.split(',').map(Number);
            const d = Math.abs(nearest.x - rx) + Math.abs(nearest.z - rz);
            const ter = TERRAINS[State.grid[rz][rx]] || TERRAINS[0];
            const adjFriend = list.some(o => o.hp > 0 && o.uid !== enemy.uid && (Math.abs(o.x - rx) + Math.abs(o.z - rz) === 1)) ? 4 : 0;
            const advScore = (minDist - d) * 12 + ter.def * 2.5 - (ter.burnDmg ? 25 : 0) + adjFriend;
            if (advScore > bestAdvanceScore) { bestAdvanceScore = advScore; moveX = rx; moveZ = rz; }
          });
          const ox = enemy.x, oz = enemy.z;
          enemy.x = moveX;
          enemy.z = moveZ;
          enemy.acted = true;
          SoundEngine.playSfx('step');
          ThreeBoard.animateUnitMove(enemy, ox, oz, moveX, moveZ, () => {
            setTimeout(() => runNextEnemyAI(list, idx + 1), Math.round(160 / getGameSpeed()));
          });
        }
      }

      function startNextPlayerTurn() {
        if (State.phase === 'ended') return;
        State.turn += 1;
        State.phase = 'player';
        State.units.forEach(u => {
          u.acted = false;
          u.relentlessUsed = false;
          if (u.team === 'ally' && u.hp > 0) {
            u.mp = Math.min(u.maxMp, u.mp + (u.id === 'gehong' ? 24 : 14));
          }
        });
        applyTurnStartTerrainEffects('ally');

        // 第2关起第3回合触发【敌军侧翼奇袭伏兵】，检验玩家前后排阵型保护与控场策略！
        const curCampForAmbush = CAMPAIGNS[State.campaignIdx] || CAMPAIGNS[0];
        const aliveEnemiesCnt = State.units.filter(u => u.team === 'enemy' && u.hp > 0).length;
        if (!curCampForAmbush.isTutorial && State.campaignIdx >= 2 && State.turn === 3 && !State._ambushSpawned && aliveEnemiesCnt >= 2) {
          State._ambushSpawned = true;
          const isHard = State.difficulty === 'hard';
          const tierScale = 1 + State.campaignIdx * 0.085;
          const ambushSpots = [
            { x: 1, z: Math.min(State.gridH - 3, 6), cls: 'cavalry', name: '塞北奇袭突骑', mounted: true },
            { x: State.gridW - 2, z: Math.min(State.gridH - 3, 6), cls: 'ninja', name: '暗夜劫营死士', mounted: false }
          ];
          let spawnedCnt = 0;
          ambushSpots.forEach((sp, sIdx) => {
            let sx = sp.x, sz = sp.z;
            for (let dz = -1; dz <= 2; dz++) {
              const tz = Math.max(1, Math.min(State.gridH - 2, sp.z + dz));
              if (State.grid[tz][sx] !== 2 && !getUnitAt(sx, tz)) { sz = tz; break; }
            }
            if (State.grid[sz][sx] !== 2 && !getUnitAt(sx, sz)) {
              const aHp = Math.round((88 * tierScale) * (isHard ? 1.35 : 1.12));
              const aAtk = Math.round((25 + State.campaignIdx * 1.15) * (isHard ? 1.2 : 1.08));
              const aDef = Math.round((13 + State.campaignIdx * 0.65) * (isHard ? 1.2 : 1.08));
              const ambUnit = {
                uid: 'u_amb_' + State.turn + '_' + sIdx,
                id: 'ambush_' + sIdx,
                team: 'enemy',
                isBoss: false,
                name: sp.name,
                unitClass: sp.cls,
                classLabel: sp.mounted ? '侧翼伏骑' : '劫营暗卫',
                avatar: PORTRAITS.boss,
                lv: Math.max(2, Math.round(State.campaignIdx * 0.6) + 2),
                hp: aHp, maxHp: aHp, mp: 50, maxMp: 100,
                atk: aAtk, def: aDef, agi: sp.mounted ? 18 : 24, crit: 20, move: 5,
                minRange: 1, maxRange: 1, isMounted: sp.mounted, magicAttack: false,
                passiveName: '侧翼奇袭', passiveDesc: '第3回合自两翼包抄突袭敌后排',
                skills: [], x: sx, z: sz, acted: false, buffAtk: 0, buffDef: 0
              };
              State.units.push(ambUnit);
              ThreeBoard.createUnitMesh(ambUnit);
              ThreeBoard.spawn3DBurst(sx, sz, 0xef4444, true);
              spawnedCnt++;
            }
          });
          if (spawnedCnt > 0) {
            SoundEngine.playSfx('dragon_roar');
            showToast(`⚠️ 警报：两翼杀出 ${spawnedCnt} 支敌军伏兵，注意保护后排弓手与方士！`);
          }
        }

        State.units.forEach(u => { if (u.hp > 0) ThreeBoard.updateUnitVisualState(u); });
        updateTopHud();
        const camp = CAMPAIGNS[State.campaignIdx];
        if (camp.midBattleTrigger && camp.midBattleTrigger.turn === State.turn && !State._midTriggered) {
          State._midTriggered = true;
          startStoryDialogue(camp.era + ' · 战局突变', camp.midBattleTrigger.lines, () => {
            if (camp.midBattleTrigger.buffAllies) {
              SoundEngine.playSfx('skill');
              State.units.forEach(u => {
                if (u.team === 'ally' && u.hp > 0) {
                  u.mp = u.maxMp;
                  u.buffAtk = (u.buffAtk || 0) + 8;
                  ThreeBoard.spawn3DBurst(u.x, u.z, 0xf59e0b, true);
                  spawnFloatingText(u.x, u.z, '忠魂觉醒·战意盈满!', 'text-amber-300 text-lg');
                }
              });
            }
            showPhaseBanner(`第 ${State.turn} 回合`, '汉家义军 · 进击');
          });
        } else {
          showPhaseBanner(`第 ${State.turn} 回合`, '汉家义军 · 进击');
        }

        const leader = State.units.find(u => u.team === 'ally' && u.hp > 0);
        if (leader) {
          ThreeBoard.focusOnGrid(leader.x, leader.z);
          populateUnitCard(leader);
        }
      }

      function applyTurnStartTerrainEffects(team) {
        State.units.forEach(u => {
          if (u.hp <= 0 || u.team !== team) return;
          const t = TERRAINS[State.grid[u.z][u.x]] || TERRAINS[0];
          if (t.healPct && u.hp < u.maxHp) {
            const h = Math.max(8, Math.round(u.maxHp * t.healPct));
            u.hp = Math.min(u.maxHp, u.hp + h);
            spawnFloatingText(u.x, u.z, `营寨休整 +${h}`, 'text-emerald-300 text-base');
          }
          if (t.mpRegen && u.mp < u.maxMp) {
            u.mp = Math.min(u.maxMp, u.mp + t.mpRegen);
            spawnFloatingText(u.x, u.z, `灵脉聚气 +${t.mpRegen}`, 'text-sky-300 text-sm');
          }
          if (t.burnDmg) {
            u.hp = Math.max(1, u.hp - t.burnDmg);
            spawnFloatingText(u.x, u.z, `烈焰灼烧 -${t.burnDmg}`, 'text-orange-400 text-base');
          }
        });
      }

      // -------------------- 11. 剧情演出、横幅、军帐武库与结算 UI --------------------
      function showPhaseBanner(sub, main) {
        const b = document.getElementById('phaseBanner');
        document.getElementById('phaseBannerSub').textContent = sub;
        document.getElementById('phaseBannerMain').textContent = main;
        b.classList.remove('hidden', 'phase-banner-anim');
        void b.offsetWidth;
        b.classList.add('flex', 'phase-banner-anim');
        SoundEngine.playDrum(62, 0.38, 0.25);
        setTimeout(() => {
          b.classList.add('hidden');
          b.classList.remove('flex');
        }, 1750);
      }

      let toastTimer = null;
      function showToast(msg) {
        const el = document.getElementById('toastBanner');
        document.getElementById('toastText').textContent = msg;
        el.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
      }

      function openChapterStoryIntro(camp, onProceed) {
        if (!camp.storyIntro || camp.storyIntro.length === 0) {
          if (onProceed) onProceed();
          return;
        }
        const modal = document.getElementById('chapterIntroModal');
        document.getElementById('ciStoryEra').textContent = camp.era;
        document.getElementById('ciStoryTitle').textContent = camp.title;
        document.getElementById('ciStoryBody').innerHTML = camp.storyIntro
          .map(p => `<p class="indent-8 text-stone-200 leading-relaxed">${p}</p>`)
          .join('');
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        const closeAndGo = () => {
          SoundEngine.playSfx('select');
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          if (onProceed) onProceed();
        };
        document.getElementById('btnEnterFromStory').onclick = closeAndGo;
        document.getElementById('btnSkipStoryIntro').onclick = closeAndGo;
      }

      // ==================== 黑灰半透明挖空聚光灯新手训练营引导系统 ====================
      const TutorialSystem = {
        active: false,
        step: 0,
        rafId: null,
        start() {
          this.active = true;
          this.step = 1;
          const ov = document.getElementById('tutorialOverlay');
          ov.classList.remove('hidden');
          document.getElementById('btnSkipTutorial').onclick = () => this.stop();
          document.getElementById('btnTutAck').onclick = () => this.stop();
          this.applyStepUI();
          if (!this.rafId) this.trackLoop();
        },
        stop() {
          this.active = false;
          this.step = 0;
          if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
          }
          const ov = document.getElementById('tutorialOverlay');
          if (ov) ov.classList.add('hidden');
        },
        projectGridRect(gx, gz, padW = 92, padH = 105) {
          if (!ThreeBoard.camera || !ThreeBoard.renderer) return { left: 300, top: 250, width: 100, height: 100 };
          const dom = ThreeBoard.renderer.domElement;
          const r = dom.getBoundingClientRect();
          const wp = ThreeBoard.gridToWorld(gx, gz);
          wp.y += 0.35;
          wp.project(ThreeBoard.camera);
          const cx = r.left + (wp.x * 0.5 + 0.5) * r.width;
          const cy = r.top + (-wp.y * 0.5 + 0.5) * r.height;
          return { left: cx - padW * 0.5, top: cy - padH * 0.55, width: padW, height: padH };
        },
        getStepHoleRect() {
          if (this.step === 1) {
            // 第1步：挖空照亮场上的主将【祖逖 (3, 4)】
            const zuti = State.units.find(u => u.id === 'zuti' && u.hp > 0);
            return zuti ? this.projectGridRect(zuti.x, zuti.z, 98, 118) : this.projectGridRect(3, 4, 98, 118);
          } else if (this.step === 2) {
            // 第2步：挖空照亮正前方的蓝色移动格 (3, 3)（贴近位于 (3, 2) 的靶子兵！）
            return this.projectGridRect(3, 3, 94, 86);
          } else if (this.step === 3) {
            // 第3步：挖空照亮右下角弹出的招式菜单（重点照亮攻击与大招按钮！）
            const menu = document.getElementById('actionMenu');
            if (menu && !menu.classList.contains('hidden')) {
              const mr = menu.getBoundingClientRect();
              return { left: mr.left - 6, top: mr.top - 6, width: mr.width + 12, height: mr.height + 12 };
            }
            return { left: window.innerWidth - 250, top: window.innerHeight - 280, width: 230, height: 220 };
          } else if (this.step === 4) {
            // 第4步：挖空照亮中央对决面板的红色出招确认按钮！
            const btn = document.getElementById('btnConfirmForecast');
            if (btn) {
              const br = btn.getBoundingClientRect();
              return { left: br.left - 8, top: br.top - 8, width: br.width + 16, height: br.height + 16 };
            }
          }
          return null;
        },
        applyStepUI() {
          const badge = document.getElementById('tutStepBadge');
          const txt = document.getElementById('tutCoachText');
          const ackRow = document.getElementById('tutActionBtnRow');
          ackRow.classList.add('hidden');
          ackRow.classList.remove('flex');

          if (this.step === 1) {
            badge.textContent = '第 1 / 4 步 · 选中武将';
            txt.innerHTML = '欢迎来到新手演武营！周围黑灰遮罩已帮你挡住杂项，请直接用<b>鼠标左键点击亮圈里的主将【祖逖】</b>。';
          } else if (this.step === 2) {
            badge.textContent = '第 2 / 4 步 · 走位接敌';
            txt.innerHTML = '干得好！地上亮起的蓝格子就是他能走的地方。请<b>点击亮圈里正前方的蓝色格子</b>，走过去贴近对面的探子！';
          } else if (this.step === 3) {
            badge.textContent = '第 3 / 4 步 · 选择招数';
            txt.innerHTML = '走到敌人面前了！右下角是招式单：<b>【挥刃攻击】</b>是普通砍杀，红色的<b>【中流击楫】</b>是强力大招。请直接点击<b>【中流击楫】</b>或<b>【挥刃攻击】</b>！';
          } else if (this.step === 4) {
            badge.textContent = '第 4 / 4 步 · 锁定开打';
            txt.innerHTML = '看！点完招数后<b>系统会自动帮你锁定眼前的敌人</b>（如果周围有多个敌人，还可以在面板最顶上点名字换人打）。现在直接点击红框里的<b>【释放 / 立即挥刃开战！】</b>干掉他！';
          } else if (this.step === 5) {
            badge.textContent = '演武出师 · 自由实战';
            txt.innerHTML = '漂亮，一套招式干净利落！记住小窍门：<b>按住鼠标右键拖动</b>可360度旋转战场视角。现在遮罩全部解开，快用旁边的【墨影】把剩下的最后一个探马也收拾掉吧！';
            ackRow.classList.remove('hidden');
            ackRow.classList.add('flex');
          }
        },
        onEvent(evName, payload) {
          if (!this.active) return;
          if (this.step === 1 && evName === 'unit_selected' && payload && payload.id === 'zuti') {
            this.step = 2;
            this.applyStepUI();
          } else if (this.step === 2 && evName === 'menu_opened') {
            this.step = 3;
            this.applyStepUI();
          } else if (this.step === 3 && evName === 'forecast_opened') {
            this.step = 4;
            this.applyStepUI();
          } else if (this.step === 4 && evName === 'attack_confirmed') {
            this.step = 5;
            this.applyStepUI();
            // 第5步隐藏挖空遮罩，只留一个贴心提示卡3.5秒或点明白关闭
            ['tutMaskTop','tutMaskBottom','tutMaskLeft','tutMaskRight','tutHoleBox'].forEach(id => {
              document.getElementById(id).style.display = 'none';
            });
            setTimeout(() => { if (this.active && this.step === 5) this.stop(); }, 5500);
          }
        },
        trackLoop() {
          if (!this.active) return;
          if (this.step >= 1 && this.step <= 4) {
            ['tutMaskTop','tutMaskBottom','tutMaskLeft','tutMaskRight','tutHoleBox'].forEach(id => {
              document.getElementById(id).style.display = 'block';
            });
            const rect = this.getStepHoleRect();
            if (rect) {
              const W = window.innerWidth, H = window.innerHeight;
              const x1 = Math.max(0, Math.round(rect.left));
              const y1 = Math.max(0, Math.round(rect.top));
              const x2 = Math.min(W, Math.round(rect.left + rect.width));
              const y2 = Math.min(H, Math.round(rect.top + rect.height));

              const mTop = document.getElementById('tutMaskTop');
              const mBot = document.getElementById('tutMaskBottom');
              const mLeft = document.getElementById('tutMaskLeft');
              const mRight = document.getElementById('tutMaskRight');
              const hole = document.getElementById('tutHoleBox');
              const card = document.getElementById('tutCoachCard');

              mTop.style.height = y1 + 'px';
              mBot.style.top = y2 + 'px';
              mBot.style.height = Math.max(0, H - y2) + 'px';
              mLeft.style.top = y1 + 'px';
              mLeft.style.height = Math.max(0, y2 - y1) + 'px';
              mLeft.style.width = x1 + 'px';
              mRight.style.top = y1 + 'px';
              mRight.style.height = Math.max(0, y2 - y1) + 'px';
              mRight.style.left = x2 + 'px';
              mRight.style.width = Math.max(0, W - x2) + 'px';

              hole.style.left = x1 + 'px';
              hole.style.top = y1 + 'px';
              hole.style.width = Math.max(20, x2 - x1) + 'px';
              hole.style.height = Math.max(20, y2 - y1) + 'px';

              // 智能摆放教官讲解气泡，绝不遮挡挖空目标区
              let cardLeft = x2 + 18;
              if (cardLeft + 360 > W) cardLeft = Math.max(12, x1 - 375);
              let cardTop = Math.max(70, Math.min(H - 190, y1 - 10));
              card.style.left = cardLeft + 'px';
              card.style.top = cardTop + 'px';
            }
          }
          this.rafId = requestAnimationFrame(() => this.trackLoop());
        }
      };

      function startStoryDialogue(eraHeader, lines, onFinish) {
        if (!lines || lines.length === 0) {
          if (onFinish) onFinish();
          return;
        }
        State.dialogueQueue = lines.slice();
        State.onDialogueFinish = onFinish;
        document.getElementById('dlgStageHeader').textContent = eraHeader;
        const ov = document.getElementById('dialogueOverlay');
        ov.classList.remove('hidden');
        ov.classList.add('flex');
        advanceDialogueLine();
      }

      function advanceDialogueLine() {
        if (State.dialogueQueue.length === 0) {
          const ov = document.getElementById('dialogueOverlay');
          ov.classList.add('hidden');
          ov.classList.remove('flex');
          if (State.onDialogueFinish) State.onDialogueFinish();
          return;
        }
        const item = State.dialogueQueue.shift();
        SoundEngine.playSfx('select');
        document.getElementById('dlgPortrait').src = item.avatar;
        document.getElementById('dlgSpeaker').textContent = item.speaker;
        document.getElementById('dlgTitleTag').textContent = item.title;
        document.getElementById('dlgContent').textContent = item.text;
      }

      let _campPreviewRaf = null;
      function ensureCampFighterLoop() {
        if (_campPreviewRaf) cancelAnimationFrame(_campPreviewRaf);
        const modal = document.getElementById('campModal');
        const cvs = document.getElementById('campFighterPreviewCanvas');
        const t0 = performance.now();
        const tick = () => {
          if (!modal || modal.classList.contains('hidden')) { _campPreviewRaf = null; return; }
          const hero = State.roster[State.selectedCampHero];
          if (hero && cvs) {
            const curT = getUnitClassTierInfo(hero).tier;
            const showT = State.campPreviewTier || curT;
            CutinCinema.renderSinglePreviewFrame(cvs, hero, showT, (performance.now() - t0) * 0.001);
          }
          _campPreviewRaf = requestAnimationFrame(tick);
        };
        _campPreviewRaf = requestAnimationFrame(tick);
      }

      function openCampModal() {
        State.campPreviewTier = null;
        const modal = document.getElementById('campModal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        renderCampModal();
        ensureCampFighterLoop();
      }

      function renderCampModal() {
        syncRosterForChapter(State.campaignIdx);
        const curCamp = CAMPAIGNS[State.campaignIdx] || CAMPAIGNS[0];
        const activeIds = getActiveHeroIdsForChapter(State.campaignIdx);
        const hintEl = document.getElementById('campEraRosterBadge');
        if (hintEl) {
          hintEl.textContent = `当前时间线【${curCamp.title.split('：')[0]}】在营将领（共 ${activeIds.length} 人，离队老将装备自动传承归库）`;
        }
        document.getElementById('campGoldVal').textContent = State.gold;
        const tabs = document.getElementById('campHeroTabs');
        tabs.innerHTML = '';
        activeIds.forEach(hid => {
          const h = State.roster[hid];
          const active = State.selectedCampHero === hid;
          const btn = document.createElement('button');
          btn.className = `px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 shrink-0 border transition-all ${active ? 'bg-amber-800/60 border-amber-300 text-white' : 'bg-stone-900/80 border-stone-700 text-stone-300 hover:border-amber-500/50'}`;
          btn.innerHTML = `<img src="${h.avatar}" alt="${h.name}" class="w-6 h-6 rounded-full object-cover"/><span>${h.name}</span>`;
          btn.addEventListener('click', () => {
            State.selectedCampHero = hid;
            State.campPreviewTier = null;
            SoundEngine.playSfx('select');
            renderCampModal();
          });
          tabs.appendChild(btn);
        });

        const hero = State.roster[State.selectedCampHero];
        const eff = getHeroEffectiveStats(hero);
        document.getElementById('campHeroImg').src = hero.avatar;
        document.getElementById('campHeroName').textContent = hero.name;
        document.getElementById('campHeroCourtesy').textContent = hero.courtesy;
        const curTierObj = getUnitClassTierInfo(hero);
        const cnT = ['零','一','二','三','四','五','六'];
        document.getElementById('campHeroClass').textContent = `当前职阶：【${cnT[curTierObj.tier]}阶 · ${curTierObj.title}】${curTierObj.nextTierLv ? '（Lv.' + curTierObj.nextTierLv + ' 转职【' + curTierObj.nextTitle + '】）' : '（已臻六阶武神化境！）'}`;
        const sealEl = document.getElementById('campSealCount');
        if (sealEl) sealEl.textContent = State.promoSeals;
        const promoBtn = document.getElementById('btnPromoteClass');
        if (promoBtn) {
          promoBtn.disabled = !curTierObj.nextTierLv || State.promoSeals <= 0;
          promoBtn.title = curTierObj.nextTierLv ? `消耗1枚转职兵符直升 Lv.${curTierObj.nextTierLv} 解锁【${curTierObj.nextTitle}】变身形态！` : '已达最高六阶变身';
        }

        // 渲染6阶变身切换预览按钮组
        const previewT = State.campPreviewTier || curTierObj.tier;
        const treeList = CLASS_PROMOTION_TREES[hero.unitClass] || CLASS_PROMOTION_TREES.sword;
        const pEntry = treeList[previewT - 1] || treeList[0];
        document.getElementById('campFighterTierTag').textContent = `${cnT[pEntry.tier]}阶 · ${pEntry.title}`;
        document.getElementById('campPreviewTierDesc').textContent = previewT === curTierObj.tier
          ? `✅ 当前出战变身形态 (Lv.${hero.lv})`
          : (previewT < curTierObj.tier ? `已超越的早期形态` : `🔮 预览 Lv.${pEntry.minLv} 变身形态（可用转职兵符立即突破！）`);
        document.getElementById('campTierDetailBox').innerHTML =
          `<b>【${cnT[pEntry.tier]}阶·${pEntry.title}】(Lv.${pEntry.minLv}解锁)：</b>${pEntry.desc}` +
          `<div class="text-amber-300 mt-0.5">阶位加成：血+${pEntry.hpB} 攻+${pEntry.atkB} 防+${pEntry.defB}${pEntry.moveB > 0 ? ' 移+' + pEntry.moveB : ''}${pEntry.rangeB > 0 ? ' 射程+' + pEntry.rangeB : ''}</div>`;

        const stepBox = document.getElementById('campTierStepBtns');
        if (stepBox) {
          stepBox.innerHTML = '';
          treeList.forEach(tr => {
            const sb = document.createElement('button');
            const unlockedT = hero.lv >= tr.minLv;
            const isViewing = tr.tier === previewT;
            sb.className = `px-2 py-1 rounded text-[11px] font-bold border text-left truncate transition-all ${
              isViewing
                ? 'bg-amber-700/80 border-yellow-300 text-white shadow'
                : (unlockedT ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200' : 'bg-stone-900 border-stone-700 text-stone-400 hover:text-stone-200')
            }`;
            sb.textContent = `${unlockedT ? '★' : '○'}${cnT[tr.tier]}阶·${tr.title.slice(0,4)}`;
            sb.addEventListener('click', () => {
              State.campPreviewTier = tr.tier;
              SoundEngine.playSfx('select');
              renderCampModal();
            });
            stepBox.appendChild(sb);
          });
        }
        document.getElementById('campHeroBio').textContent = hero.bio;
        document.getElementById('chLv').textContent = `${hero.lv} (${hero.exp || 0}/${getExpRequiredForLv(hero.lv)})`;
        const trBtnSpan = document.querySelector('#btnTrainHero span');
        const drillCost = 140 + (hero.lv || 1) * 35;
        if (trBtnSpan) trBtnSpan.textContent = `演武历练(${drillCost}两)`;
        document.getElementById('chHp').textContent = eff.maxHp;
        document.getElementById('chAtk').textContent = eff.atk;
        document.getElementById('chDef').textContent = eff.def;
        document.getElementById('chAgi').textContent = eff.agi;
        document.getElementById('chMove').textContent = eff.move;

        const wObj = State.armory.find(a => a.id === hero.weaponId);
        const rObj = State.armory.find(a => a.id === hero.relicId);
        document.getElementById('slotWeaponName').textContent = wObj ? wObj.name : '未佩额外神兵（制式兵刃）';
        document.getElementById('slotRelicName').textContent = rObj ? rObj.name : '未佩额外宝甲兵书';

        const pillCntEl = document.getElementById('campQiPillCount');
        if (pillCntEl) pillCntEl.textContent = State.qiPills;

        // 渲染左侧：5阶成长武学树（可手动花120两精修升阶！） + 当前武器绑定的【器魂绝技】
        const skCards = document.getElementById('campSkillCards');
        skCards.innerHTML = '';
        const fullTree = getHeroFullSkillTree(hero);
        fullTree.forEach(sk => {
          const card = document.createElement('div');
          card.className = sk.unlocked
            ? 'bg-amber-950/35 border border-amber-500/40 rounded-lg p-2.5 flex flex-col justify-between'
            : 'bg-stone-950/75 border border-stone-700/60 rounded-lg p-2.5 opacity-65';
          const headerHtml = sk.unlocked
            ? `<div class="flex items-center justify-between gap-1 text-xs font-bold text-amber-300">
                 <span class="truncate">⚡ ${sk.name} <span class="text-[10px] px-1 bg-amber-800/70 text-amber-100 rounded">${sk.rankLabel}</span></span>
                 <span class="text-[10px] text-sky-300 shrink-0">${sk.mpCost}真气 · ${Math.round(sk.mult*100)}%</span>
               </div>`
            : `<div class="flex items-center justify-between text-xs font-bold text-stone-400">
                 <span>🔒 ${sk.baseName}</span>
                 <span class="text-[10px] text-amber-400">Lv.${sk.unlockLv} 升级领悟</span>
               </div>`;
          card.innerHTML = `${headerHtml}<div class="text-[11px] text-stone-300 mt-1 leading-snug">${sk.desc}</div>`;
          if (sk.unlocked && sk.rank < 3) {
            const upBtn = document.createElement('button');
            upBtn.className = 'aaa-btn mt-1.5 py-1 px-2 rounded text-[11px] w-full font-bold text-amber-200';
            upBtn.textContent = `精修升至${sk.rank === 1 ? '贰阶' : '叁阶·化境'} (120两)`;
            upBtn.disabled = State.gold < 120;
            upBtn.addEventListener('click', () => {
              if (State.gold < 120) return;
              State.gold -= 120;
              hero.skillRanks = hero.skillRanks || {};
              hero.skillRanks[sk.id] = sk.rank + 1;
              SoundEngine.playSfx('skill');
              syncBattleUnitsWithRoster();
              renderCampModal();
              updateTopHud();
              showToast(`⚡ 【${sk.baseName}】已精修突破至更高阶位，威力与特效全面进化！`);
            });
            card.appendChild(upBtn);
          }
          skCards.appendChild(card);
        });

        // 若佩戴了神兵，额外高亮显示当前武器赋予的专属【器魂绝技】！
        if (wObj && wObj.weaponSkill) {
          const wsk = computeScaledSkill(hero, wObj.weaponSkill);
          const wCard = document.createElement('div');
          wCard.className = 'bg-purple-950/45 border border-purple-400/70 rounded-lg p-2.5 sm:col-span-2';
          wCard.innerHTML = `
            <div class="flex items-center justify-between text-xs font-bold text-purple-200">
              <span>🗡️ 当前神兵专属绝技：【${wsk.name}】（攻速 ${wObj.spdMult || 1}x）</span>
              <span class="text-[10px] text-amber-200">${wsk.mpCost}真气 · ${Math.round(wsk.mult*100)}%倍率</span>
            </div>
            <div class="text-[11px] text-purple-100/85 mt-1">${wsk.desc}（更换右侧不同武器，将立即改变此绝技与战斗动作！）</div>
          `;
          skCards.appendChild(wCard);
        }

        // 渲染右侧百兵神机阁分类标签 (8大类共100件)
        const catTabs = document.getElementById('armoryCatTabs');
        if (catTabs) {
          catTabs.innerHTML = '';
          const cats = [
            { id: 'all', label: '全部(100)' },
            { id: 'sword', label: '刀剑(16)' },
            { id: 'spear', label: '枪槊(14)' },
            { id: 'heavy', label: '戟斧锤(14)' },
            { id: 'bow', label: '弓弩(14)' },
            { id: 'dagger', label: '短刃暗器(12)' },
            { id: 'magic', label: '奇门法器(10)' },
            { id: 'relic', label: '宝甲名驹兵书(20)' }
          ];
          cats.forEach(c => {
            const b = document.createElement('button');
            const act = State.armoryFilterCat === c.id;
            b.className = `px-2 py-0.5 rounded text-[11px] font-bold border ${act ? 'bg-amber-700/70 border-amber-300 text-white' : 'bg-stone-900 border-stone-700 text-stone-400 hover:text-stone-200'}`;
            b.textContent = c.label;
            b.addEventListener('click', () => {
              State.armoryFilterCat = c.id;
              renderCampModal();
            });
            catTabs.appendChild(b);
          });
        }

        // 渲染右侧100件带手绘图标的武器与宝甲列表
        const armList = document.getElementById('armoryList');
        armList.innerHTML = '';
        const rarityBadges = {
          1: ['凡品', 'bg-stone-800 text-stone-300 border-stone-600'],
          2: ['良工', 'bg-emerald-950 text-emerald-300 border-emerald-500/50'],
          3: ['玄金名器', 'bg-purple-950 text-purple-300 border-purple-400/60'],
          4: ['传世神兵', 'bg-red-950 text-yellow-300 border-yellow-400/80']
        };
        const filteredItems = State.armory.filter(it => State.armoryFilterCat === 'all' || it.cat === State.armoryFilterCat);

        filteredItems.forEach(item => {
          const equippedBy = Object.values(State.roster).find(r => r.weaponId === item.id || r.relicId === item.id);
          const isEquippedHere = equippedBy && equippedBy.id === hero.id;
          const statsStr = [
            item.atk ? `攻+${item.atk}` : '',
            item.def ? `防+${item.def}` : '',
            item.hp ? `兵力+${item.hp}` : '',
            item.mpBonus ? `真气+${item.mpBonus}` : '',
            item.agi ? `敏${item.agi > 0 ? '+' + item.agi : item.agi}` : '',
            item.crit ? `暴+${item.crit}%` : '',
            item.move ? `移+${item.move}` : '',
            item.spdMult ? `攻速${item.spdMult}x` : ''
          ].filter(Boolean).join(' ');

          const [rName, rCls] = rarityBadges[item.rarity || 1] || rarityBadges[1];
          const iconSrc = getEquipmentIconDataUrl(item);
          const skHint = item.weaponSkill ? `<div class="text-[10px] text-purple-300 font-semibold truncate">⚡ 绝技：【${item.weaponSkill.name}】(${item.weaponSkill.mpCost}气·射程${item.weaponSkill.range})</div>` : '';

          const row = document.createElement('div');
          row.className = 'bg-stone-900/90 border border-amber-500/25 rounded-lg p-2 flex items-center justify-between gap-2.5';
          row.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0">
              <img src="${iconSrc}" alt="${item.name}" class="w-12 h-12 rounded-lg shrink-0 shadow-md" />
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-[10px] px-1.5 py-0.2 rounded border ${rCls}">${rName}</span>
                  <span class="text-xs font-bold text-amber-100 truncate">${item.name}</span>
                </div>
                <div class="text-[11px] text-amber-300/95 mt-0.5">${statsStr}</div>
                ${skHint}
                <div class="text-[10px] text-stone-400 truncate">${item.desc}</div>
              </div>
            </div>
          `;
          const actBtn = document.createElement('button');
          if (!item.owned) {
            actBtn.className = 'aaa-btn px-2.5 py-1.5 rounded text-xs shrink-0';
            actBtn.textContent = `购置 ${item.price}两`;
            actBtn.disabled = State.gold < item.price;
            actBtn.addEventListener('click', () => {
              if (State.gold >= item.price) {
                State.gold -= item.price;
                item.owned = true;
                equipItemToHero(hero, item);
                SoundEngine.playSfx('unsheathe');
                syncBattleUnitsWithRoster(hero.id);
                renderCampModal();
                updateTopHud();
                if (item.weaponSkill) showToast(`🗡️ ${hero.name} 佩用【${item.name}】，解锁绝技【${item.weaponSkill.name}】！`);
              }
            });
          } else if (isEquippedHere) {
            actBtn.className = 'aaa-btn px-2.5 py-1.5 rounded text-xs shrink-0 border-emerald-400 text-emerald-200';
            actBtn.textContent = '已佩·卸下';
            actBtn.addEventListener('click', () => {
              if (item.slot === 'weapon') hero.weaponId = null;
              else hero.relicId = null;
              syncBattleUnitsWithRoster(hero.id);
              renderCampModal();
            });
          } else {
            actBtn.className = 'aaa-btn aaa-btn-crimson px-2.5 py-1.5 rounded text-xs shrink-0';
            actBtn.textContent = equippedBy ? `调配(${equippedBy.name})` : '换装佩用';
            actBtn.addEventListener('click', () => {
              equipItemToHero(hero, item);
              SoundEngine.playSfx('unsheathe');
              syncBattleUnitsWithRoster(hero.id);
              renderCampModal();
              if (item.weaponSkill) showToast(`🗡️ ${hero.name} 换装【${item.name}】，招式已切换为【${item.weaponSkill.name}】！`);
            });
          }
          row.appendChild(actBtn);
          armList.appendChild(row);
        });
      }

      function equipItemToHero(hero, item) {
        Object.values(State.roster).forEach(r => {
          if (item.slot === 'weapon' && r.weaponId === item.id) r.weaponId = null;
          if (item.slot === 'relic' && r.relicId === item.id) r.relicId = null;
        });
        if (item.slot === 'weapon') hero.weaponId = item.id;
        else hero.relicId = item.id;
      }

      function syncBattleUnitsWithRoster(changedHeroId = null) {
        if (!State.inBattle) return;
        State.units.forEach(u => {
          if (u.team === 'ally' && State.roster[u.id] && u.hp > 0) {
            const ros = State.roster[u.id];
            const eff = getHeroEffectiveStats(ros);
            const ratio = u.hp / u.maxHp;
            u.lv = ros.lv;
            u.classLabel = `${['零','一','二','三','四','五','六'][eff.tier || 1]}阶·${eff.classLabel}`;
            u.isMounted = !!eff.isMounted;
            u.maxRange = eff.maxRange;
            u.weaponId = ros.weaponId || null;
            u.relicId = ros.relicId || null;
            u.maxHp = eff.maxHp;
            u.hp = Math.max(1, Math.round(eff.maxHp * ratio));
            u.maxMp = eff.maxMp;
            u.mp = Math.min(u.maxMp, u.mp);
            u.atk = eff.atk;
            u.def = eff.def;
            u.agi = eff.agi;
            u.crit = eff.crit;
            u.move = eff.move;
            u.skills = getHeroActiveSkills(ros);
            if (!changedHeroId || changedHeroId === u.id) {
              ThreeBoard.removeUnitMesh(u.uid);
              ThreeBoard.createUnitMesh(u);
              ThreeBoard.updateUnitVisualState(u);
            }
          }
        });
        const sel = getUnitById(State.selectedUnitId) || State.units.find(u => u.team === 'ally' && u.hp > 0);
        if (sel) populateUnitCard(sel);
      }

      function openResultModal(isVictory) {
        const camp = CAMPAIGNS[State.campaignIdx];
        const modal = document.getElementById('resultModal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        if (isVictory) {
          SoundEngine.playSfx('victory');
          State.gold += camp.rewardGold;
          State.promoSeals = (State.promoSeals || 0) + 1;
          document.getElementById('resSubTag').textContent = '大捷 · 露布传捷';
          document.getElementById('resTitle').textContent = State.campaignIdx === CAMPAIGNS.length - 1 ? '重整河山 · 千古神武' : '大破胡骑 · 凯旋';
          document.getElementById('resDesc').textContent = State.campaignIdx === CAMPAIGNS.length - 1
            ? '廉台烽烟散尽！武悼天王冉闵与李农、墨影、苏若兰、葛洪同心协力击溃塞北铁甲连环马，彻底改写历史宿命！'
            : `义军将士上下一心，以少胜多打赢【${camp.title.split('：')[1]}】！缴获大批军资粮草。`;
          document.getElementById('resTurns').textContent = State.turn + ' 回合';
          document.getElementById('resGold').textContent = `+${camp.rewardGold}两 · 转职符+1`;
          document.getElementById('resRank').textContent = State.turn <= 6 ? '甲上 · 无双神将' : '甲等 · 破虏功臣';

          const nextBtn = document.getElementById('btnResNext');
          if (State.campaignIdx < CAMPAIGNS.length - 1) {
            nextBtn.textContent = '挥师下一幕 ▸';
            nextBtn.onclick = () => {
              State.campaignIdx += 1;
              saveGameToStorage();
              startCampaign(State.campaignIdx);
            };
          } else {
            nextBtn.textContent = '凯旋归朝（主菜单）';
            nextBtn.onclick = () => {
              saveGameToStorage();
              returnToTitle();
            };
          }
          saveGameToStorage();
        } else {
          document.getElementById('resSubTag').textContent = '受挫 · 鸣金收兵';
          document.getElementById('resTitle').textContent = '中军受挫 · 暂退重整';
          document.getElementById('resDesc').textContent = '主帅重伤败退，北伐大计不可轻折！请前往军帐锻造神兵、善用林地闪避与高地连弩克制重整旗鼓！';
          document.getElementById('resTurns').textContent = State.turn + ' 回合';
          document.getElementById('resGold').textContent = '+80 两抚恤';
          State.gold += 80;
          document.getElementById('resRank').textContent = '待雪前耻';
          const nextBtn = document.getElementById('btnResNext');
          nextBtn.textContent = '重振旗鼓再战 ▸';
          nextBtn.onclick = () => startCampaign(State.campaignIdx);
        }
        updateTopHud();
      }

      function returnToTitle() {
        State.inBattle = false;
        TutorialSystem.stop();
        document.getElementById('chapterIntroModal').classList.add('hidden');
        document.getElementById('battleScreen').classList.add('hidden');
        document.getElementById('resultModal').classList.add('hidden');
        document.getElementById('resultModal').classList.remove('flex');
        document.getElementById('titleScreen').classList.remove('hidden');
        checkSaveButton();
        SoundEngine.startBgm('title');
      }

      // -------------------- 12. 标题界面火星粒子与全部按钮事件绑定 --------------------
      function initTitleEmbers() {
        const canvas = document.getElementById('emberCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        resize();
        window.addEventListener('resize', resize);

        const birds = Array.from({ length: 5 }, (_, i) => ({
          x: Math.random() * canvas.width,
          y: canvas.height * (0.12 + i * 0.05),
          vx: 0.7 + Math.random() * 0.5,
          wing: i * 1.2
        }));
        const mists = Array.from({ length: 4 }, (_, i) => ({
          x: i * 400,
          y: canvas.height * (0.62 + i * 0.08),
          vx: 0.25 + i * 0.1
        }));
        const pts = Array.from({ length: 65 }, () => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2.4 + 0.8,
          vx: (Math.random() - 0.3) * 0.8,
          vy: -Math.random() * 1.4 - 0.4,
          a: Math.random() * 0.8 + 0.2
        }));

        // 预烘焙单张水墨雾气贴图，彻底消除每帧4次全屏 createRadialGradient 开销！
        const mistSprite = document.createElement('canvas');
        mistSprite.width = 256; mistSprite.height = 256;
        const mctx = mistSprite.getContext('2d');
        const mg0 = mctx.createRadialGradient(128, 128, 8, 128, 128, 124);
        mg0.addColorStop(0, 'rgba(185, 170, 148, 0.11)');
        mg0.addColorStop(1, 'rgba(0, 0, 0, 0)');
        mctx.fillStyle = mg0;
        mctx.fillRect(0, 0, 256, 256);

        const titleEl = document.getElementById('titleScreen');
        const loop = () => {
          if (!State.inBattle && titleEl && !titleEl.classList.contains('hidden')) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            mists.forEach(ms => {
              ms.x = (ms.x + ms.vx) % (canvas.width + 500);
              ctx.drawImage(mistSprite, ms.x - 520, ms.y - 320, 640, 640);
            });
            // 天际水墨孤鸦振翅掠过
            ctx.strokeStyle = 'rgba(15, 14, 13, 0.65)';
            ctx.lineWidth = 1.8;
            birds.forEach(bd => {
              bd.x = (bd.x + bd.vx) % (canvas.width + 80);
              bd.wing += 0.12;
              const wy = Math.sin(bd.wing) * 5;
              ctx.beginPath();
              ctx.moveTo(bd.x - 8, bd.y - wy);
              ctx.quadraticCurveTo(bd.x - 3, bd.y - 4, bd.x, bd.y);
              ctx.quadraticCurveTo(bd.x + 3, bd.y - 4, bd.x + 8, bd.y - wy);
              ctx.stroke();
            });
            pts.forEach(p => {
              p.x += p.vx; p.y += p.vy;
              if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(251, 146, 60, ${p.a})`;
              ctx.fill();
            });
          }
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);

        // 标题底部名将画廊
        const strip = document.getElementById('titleHeroStrip');
        strip.innerHTML = Object.values(HERO_TEMPLATES).map(h => `
          <div class="flex items-center gap-2 bg-black/65 border border-amber-500/35 rounded-lg px-2.5 py-1.5 shrink-0">
            <img src="${h.avatar}" alt="${h.name}" class="w-9 h-9 rounded object-cover border border-amber-400/70" />
            <div>
              <div class="text-xs font-bold text-amber-200 font-serif-cn">${h.name}</div>
              <div class="text-[10px] text-stone-400">${h.classLabel}</div>
            </div>
          </div>
        `).join('');
      }

      function bindAllUIEvents() {
        // 标题按钮
        document.getElementById('diffNormalBtn').addEventListener('click', () => {
          State.difficulty = 'normal';
          document.getElementById('diffNormalBtn').className = 'px-2.5 py-0.5 rounded bg-amber-600/40 border border-amber-400 text-amber-100 font-bold';
          document.getElementById('diffHardBtn').className = 'px-2.5 py-0.5 rounded bg-transparent border border-stone-600 text-stone-400';
        });
        document.getElementById('diffHardBtn').addEventListener('click', () => {
          State.difficulty = 'hard';
          document.getElementById('diffHardBtn').className = 'px-2.5 py-0.5 rounded bg-red-800/50 border border-red-400 text-red-100 font-bold';
          document.getElementById('diffNormalBtn').className = 'px-2.5 py-0.5 rounded bg-transparent border border-stone-600 text-stone-400';
        });

        let selectedMapChapter = 0;
        let selectedMapAct = 0;

        function idxToCnVol(idx) {
          if (idx === 0) return '序章';
          const d = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
          if (idx < 10) return '卷' + d[idx];
          if (idx === 10) return '卷十';
          if (idx < 20) return '卷十' + d[idx % 10];
          if (idx === 20) return '卷二十';
          if (idx < 30) return '卷廿' + d[idx % 10];
          if (idx === 30) return '卷三十';
          return '卷卅' + d[idx % 10];
        }

        function renderWorldMapScroll() {
          const camp = CAMPAIGNS[selectedMapChapter] || CAMPAIGNS[0];
          selectedMapAct = camp.actIdx !== undefined ? camp.actIdx : 0;

          document.getElementById('wmEraBadge').textContent = camp.era;
          document.getElementById('wmChapterTitle').textContent = camp.title;
          document.getElementById('wmStorySynopsis').textContent = camp.synopsis;
          document.getElementById('wmHeroesList').textContent = camp.heroesText;
          document.getElementById('wmBossName').textContent = camp.bossName;
          document.getElementById('wmTerrainHint').textContent = camp.weatherLabel;
          document.getElementById('chapterSelect').value = String(selectedMapChapter);

          // 五大历史篇章切换栏
          const actBox = document.getElementById('wmActTabs');
          if (actBox && typeof CAMPAIGN_ACTS !== 'undefined') {
            actBox.innerHTML = '';
            CAMPAIGN_ACTS.forEach(act => {
              const ab = document.createElement('button');
              const isAct = act.actIdx === selectedMapAct;
              ab.className = `px-1.5 py-1 text-[11px] font-serif-cn border transition-all truncate ${
                isAct ? 'bg-amber-800/80 border-yellow-300 text-white font-bold' : 'bg-stone-950/90 border-stone-700 text-stone-400 hover:text-amber-200'
              }`;
              ab.textContent = act.name.split('：')[0] + '·' + act.name.split('：')[1];
              ab.addEventListener('click', () => {
                selectedMapAct = act.actIdx;
                const firstInAct = CAMPAIGNS.findIndex(c => c.actIdx === act.actIdx);
                if (firstInAct >= 0) selectedMapChapter = firstInAct;
                SoundEngine.playSfx('select');
                renderWorldMapScroll();
              });
              actBox.appendChild(ab);
            });
          }

          // 当前篇章下的战役竹简列表（支持快速检阅全部36关）
          const scrollBox = document.getElementById('wmScrollList');
          scrollBox.innerHTML = '';
          CAMPAIGNS.forEach((c, idx) => {
            if (c.actIdx !== selectedMapAct) return;
            const b = document.createElement('button');
            const active = idx === selectedMapChapter;
            b.className = `px-2 py-1.5 text-xs font-serif-cn border transition-all truncate ${
              active ? 'bg-red-950/85 border-amber-400 text-amber-200 font-bold' : 'bg-stone-900/75 border-stone-700 text-stone-300 hover:border-amber-500/50'
            }`;
            const oddStar = c.title.indexOf('奇关') >= 0 ? '★' : '';
            b.textContent = `${oddStar}${idxToCnVol(idx)}·${c.mapCoords.city.split('·')[1]}`;
            b.addEventListener('click', () => {
              selectedMapChapter = idx;
              SoundEngine.playSfx('select');
              renderWorldMapScroll();
            });
            scrollBox.appendChild(b);
          });

          // 绘制古宣水墨九州山河行军舆图 Canvas
          const cvs = document.getElementById('worldMapCanvas');
          const W = cvs.width = cvs.clientWidth || 560;
          const H = cvs.height = cvs.clientHeight || 400;
          const ctx = cvs.getContext('2d');

          const pg = ctx.createRadialGradient(W * 0.5, H * 0.5, 30, W * 0.5, H * 0.5, W * 0.72);
          pg.addColorStop(0, '#d4c7ae');
          pg.addColorStop(0.7, '#aa997d');
          pg.addColorStop(1, '#5e5240');
          ctx.fillStyle = pg;
          ctx.fillRect(0, 0, W, H);

          ctx.strokeStyle = 'rgba(45, 36, 26, 0.12)';
          ctx.lineWidth = 1;
          for (let gx = 40; gx < W; gx += 52) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
          for (let gy = 40; gy < H; gy += 52) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

          const drawMtn = (mx, my, sc) => {
            ctx.fillStyle = 'rgba(42, 35, 28, 0.34)';
            ctx.beginPath(); ctx.moveTo(mx - 22 * sc, my); ctx.lineTo(mx, my - 18 * sc); ctx.lineTo(mx + 22 * sc, my); ctx.closePath(); ctx.fill();
          };
          [[0.48, 0.32, 1.2], [0.49, 0.42, 1.1], [0.46, 0.18, 1.3], [0.24, 0.64, 1.2], [0.30, 0.70, 1.0], [0.64, 0.14, 1.25]].forEach(([rx, ry, sc]) => drawMtn(W * rx, H * ry, sc));

          // 黄河、淮水与长江水系
          ctx.strokeStyle = 'rgba(30, 58, 76, 0.58)';
          ctx.lineWidth = 5.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(W * 0.10, H * 0.56); ctx.quadraticCurveTo(W * 0.25, H * 0.20, W * 0.36, H * 0.54); ctx.quadraticCurveTo(W * 0.52, H * 0.58, W * 0.85, H * 0.36); ctx.stroke();
          ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(W * 0.32, H * 0.76); ctx.quadraticCurveTo(W * 0.58, H * 0.74, W * 0.88, H * 0.70); ctx.stroke();
          ctx.lineWidth = 4.2;
          ctx.beginPath(); ctx.moveTo(W * 0.28, H * 0.88); ctx.quadraticCurveTo(W * 0.60, H * 0.86, W * 0.92, H * 0.80); ctx.stroke();

          ctx.fillStyle = 'rgba(45, 36, 26, 0.42)';
          ctx.font = 'bold 15px "STKaiti", "KaiTi", serif';
          ctx.fillText('黄 河', W * 0.66, H * 0.43);
          ctx.fillText('淮 水', W * 0.72, H * 0.72);
          ctx.fillText('长 江', W * 0.76, H * 0.85);
          ctx.fillText('燕山长城', W * 0.55, H * 0.13);

          // 先淡墨绘制全36关城池底点
          CAMPAIGNS.forEach((c) => {
            if (c.actIdx === selectedMapAct) return;
            const px = c.mapCoords.x * W, py = c.mapCoords.y * H;
            ctx.fillStyle = 'rgba(41, 37, 36, 0.32)';
            ctx.beginPath(); ctx.arc(px, py, 4.2, 0, Math.PI * 2); ctx.fill();
          });

          // 高亮绘制当前所选篇章的行军朱砂轨迹与城池名号（清晰不重叠！）
          const actChaps = CAMPAIGNS.map((c, idx) => ({ c, idx })).filter(x => x.c.actIdx === selectedMapAct);
          ctx.save();
          ctx.strokeStyle = '#991b1b';
          ctx.lineWidth = 2.8;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          actChaps.forEach(({ c }, i) => {
            const px = c.mapCoords.x * W, py = c.mapCoords.y * H;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
          ctx.restore();

          actChaps.forEach(({ c, idx }) => {
            const px = c.mapCoords.x * W, py = c.mapCoords.y * H;
            const isSel = idx === selectedMapChapter;
            if (isSel) {
              ctx.strokeStyle = 'rgba(185, 28, 28, 0.72)';
              ctx.lineWidth = 3;
              ctx.beginPath(); ctx.arc(px, py, 19, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.fillStyle = isSel ? '#991b1b' : '#1f1b16';
            ctx.strokeStyle = isSel ? '#fde047' : '#d6c7ae';
            ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(px, py, isSel ? 10.5 : 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

            ctx.font = isSel ? '900 14px "STKaiti", "KaiTi", serif' : 'bold 12px "STKaiti", "KaiTi", serif';
            ctx.fillStyle = isSel ? '#7f1d1d' : '#1c1917';
            ctx.textAlign = 'center';
            const oddTag = c.title.indexOf('奇关') >= 0 ? '★' : '';
            ctx.fillText(`${oddTag}${idxToCnVol(idx)}·${c.mapCoords.city.split('·')[1]}`, px, py - 13);
          });
        }

        document.getElementById('worldMapCanvas').addEventListener('click', (e) => {
          const cvs = e.currentTarget;
          const rect = cvs.getBoundingClientRect();
          const mx = (e.clientX - rect.left) * (cvs.width / rect.width);
          const my = (e.clientY - rect.top) * (cvs.height / rect.height);
          let bestIdx = -1, bestD = 28;
          CAMPAIGNS.forEach((c, idx) => {
            const px = c.mapCoords.x * cvs.width, py = c.mapCoords.y * cvs.height;
            const d = Math.hypot(mx - px, my - py) - (c.actIdx === selectedMapAct ? 8 : 0);
            if (d < bestD) { bestD = d; bestIdx = idx; }
          });
          if (bestIdx >= 0) {
            selectedMapChapter = bestIdx;
            SoundEngine.playSfx('select');
            renderWorldMapScroll();
          }
        });

        document.getElementById('btnStartTutorial').addEventListener('click', () => {
          SoundEngine.init();
          SoundEngine.playSfx('unsheathe');
          initRoster();
          startCampaign(0);
        });

        document.getElementById('btnStartNew').addEventListener('click', () => {
          SoundEngine.init();
          SoundEngine.playSfx('unsheathe');
          const m = document.getElementById('worldMapModal');
          m.classList.remove('hidden');
          m.classList.add('flex');
          setTimeout(renderWorldMapScroll, 20);
        });

        document.getElementById('btnCloseWorldMap').addEventListener('click', () => {
          const m = document.getElementById('worldMapModal');
          m.classList.add('hidden');
          m.classList.remove('flex');
        });

        document.getElementById('btnLaunchCampaign').addEventListener('click', () => {
          SoundEngine.init();
          SoundEngine.playSfx('skill');
          const m = document.getElementById('worldMapModal');
          m.classList.add('hidden');
          m.classList.remove('flex');
          initRoster();
          startCampaign(selectedMapChapter);
        });

        document.getElementById('btnContinueSave').addEventListener('click', () => {
          SoundEngine.init();
          if (loadGameFromStorage()) {
            startCampaign(State.campaignIdx);
          }
        });

        document.getElementById('btnTitleCamp').addEventListener('click', () => {
          SoundEngine.init();
          openCampModal();
        });
        document.getElementById('btnTitleAudio').addEventListener('click', () => SoundEngine.toggle());
        document.getElementById('btnBattleAudio').addEventListener('click', () => SoundEngine.toggle());

        const openCodex = () => {
          const m = document.getElementById('codexModal');
          m.classList.remove('hidden');
          m.classList.add('flex');
        };
        document.getElementById('btnTitleCodex').addEventListener('click', openCodex);
        document.getElementById('btnOpenHelp').addEventListener('click', openCodex);
        document.getElementById('btnCloseCodex').addEventListener('click', () => {
          const m = document.getElementById('codexModal');
          m.classList.add('hidden');
          m.classList.remove('flex');
        });

        // 战场顶部工具栏
        document.getElementById('btnRotLeft').addEventListener('click', () => {
          ThreeBoard.rotateByStep(-1);
        });
        document.getElementById('btnRotRight').addEventListener('click', () => {
          ThreeBoard.rotateByStep(1);
        });
        document.getElementById('btnToggleCam').addEventListener('click', () => {
          State.camTopDown = !State.camTopDown;
          document.getElementById('camModeLabel').textContent = State.camTopDown ? '战略俯视' : '立体沙盘';
          ThreeBoard.updateCameraTransform();
        });
        document.getElementById('btnToggleCutin').addEventListener('click', () => {
          State.cutinEnabled = !State.cutinEnabled;
          document.getElementById('cutinModeLabel').textContent = State.cutinEnabled ? '特写:开' : '特写:关';
          showToast(State.cutinEnabled ? '已开启交锋特写演出' : '已切换为沙盘直接交锋（支持沙盘大范围群攻直发）');
        });
        const cycleBattleSpeed = () => {
          const cur = getGameSpeed();
          const idx = SPEED_TIERS.findIndex(t => Math.abs(t.mult - cur) < 0.05);
          const next = SPEED_TIERS[(idx + 1) % SPEED_TIERS.length];
          setGameSpeed(next.mult);
          SoundEngine.playSfx('select');
          showToast('已设定全局速率为：' + next.lbl + '（跨关卡自动保持）');
        };
        const spBtn1 = document.getElementById('btnToggleSpeed');
        const spBtn2 = document.getElementById('btnCutinSpeed');
        if (spBtn1) spBtn1.addEventListener('click', cycleBattleSpeed);
        if (spBtn2) spBtn2.addEventListener('click', cycleBattleSpeed);
        document.getElementById('btnOpenCamp').addEventListener('click', openCampModal);
        document.getElementById('btnCloseCamp').addEventListener('click', () => {
          const m = document.getElementById('campModal');
          m.classList.add('hidden');
          m.classList.remove('flex');
        });
        document.getElementById('btnSaveGame').addEventListener('click', saveGameToStorage);
        document.getElementById('btnTrainHero').addEventListener('click', () => {
          const hero = State.roster[State.selectedCampHero];
          const maxDrillLv = Math.max(3, Math.round(State.campaignIdx * 1.1) + 3);
          if (hero.lv >= maxDrillLv) {
            showToast(`当前篇章军帐演武上限为 Lv.${maxDrillLv}，更高境界请赴沙场实战突破！`);
            return;
          }
          const drillCost = 140 + (hero.lv || 1) * 35;
          if (State.gold < drillCost) {
            showToast(`军资不足 ${drillCost} 两，可通过击破敌军或夺取粮车缴获`);
            return;
          }
          const beforeSkills = getHeroActiveSkills(hero);
          const oldTier = getUnitClassTierInfo(hero).tier;
          State.gold -= drillCost;
          hero.exp = (hero.exp || 0) + 65;
          let leveledUp = false;
          while (hero.exp >= getExpRequiredForLv(hero.lv)) {
            hero.exp -= getExpRequiredForLv(hero.lv);
            hero.lv += 1;
            leveledUp = true;
          }
          State.campPreviewTier = null;
          SoundEngine.playSfx('heal');
          const uBoard = State.units.find(x => x.team === 'ally' && x.id === hero.id && x.hp > 0);
          if (leveledUp) checkAndAnnounceSkillGrowth(hero, beforeSkills, uBoard);
          syncBattleUnitsWithRoster(hero.id);
          renderCampModal();
          updateTopHud();
          const newTier = getUnitClassTierInfo(hero).tier;
          if (newTier > oldTier) {
            openPromotionCeremonyModal(hero, oldTier, newTier);
          } else if (leveledUp) {
            showToast(`${hero.name} 演武突破至 Lv.${hero.lv}！`);
          } else {
            showToast(`${hero.name} 演武精进 +65 经验（距升级还差 ${getExpRequiredForLv(hero.lv) - hero.exp} 经验）`);
          }
        });

        // 《火焰纹章》式兵符一键转职突破至下一变身阶位！
        document.getElementById('btnPromoteClass').addEventListener('click', () => {
          const hero = State.roster[State.selectedCampHero];
          const curInfo = getUnitClassTierInfo(hero);
          if (!curInfo.nextTierLv) {
            showToast(`${hero.name} 已达最高六阶武神形态！`);
            return;
          }
          if (State.promoSeals <= 0) {
            showToast('转职兵符已用完，可在右侧百兵阁购置或通关获赠！');
            return;
          }
          const beforeSkills = getHeroActiveSkills(hero);
          const oldTier = curInfo.tier;
          State.promoSeals -= 1;
          hero.lv = curInfo.nextTierLv;
          State.campPreviewTier = null;
          const uBoard = State.units.find(x => x.team === 'ally' && x.id === hero.id && x.hp > 0);
          checkAndAnnounceSkillGrowth(hero, beforeSkills, uBoard);
          syncBattleUnitsWithRoster(hero.id);
          renderCampModal();
          updateTopHud();
          openPromotionCeremonyModal(hero, oldTier, getUnitClassTierInfo(hero).tier);
        });

        document.getElementById('btnBuySeal').addEventListener('click', () => {
          if (State.gold < 240) {
            showToast('军资不足 240 两');
            return;
          }
          State.gold -= 240;
          State.promoSeals += 1;
          SoundEngine.playSfx('unsheathe');
          renderCampModal();
          updateTopHud();
          showToast(`已购置【将星转职兵符】，当前存量 ${State.promoSeals} 枚！`);
        });

        document.getElementById('btnBuyQiPill').addEventListener('click', () => {
          if (State.gold < 60) {
            showToast('军资不足 60 两');
            return;
          }
          State.gold -= 60;
          State.qiPills += 1;
          SoundEngine.playSfx('heal');
          renderCampModal();
          updateTopHud();
          showToast(`已购置【紫金回气丹】，当前随军存量 ${State.qiPills} 颗！`);
        });

        document.getElementById('btnBackTitle').addEventListener('click', returnToTitle);
        document.getElementById('btnEndTurn').addEventListener('click', () => {
          if (State.phase === 'player') startEnemyPhase();
        });

        // 战棋指令菜单按钮
        document.getElementById('cmdAttack').addEventListener('click', () => {
          const u = getUnitById(State.selectedUnitId);
          if (u) enterAttackTargetMode(u);
        });
        document.getElementById('cmdBeacon').addEventListener('click', () => {
          const u = getUnitById(State.selectedUnitId);
          if (!u) return;
          const bKey = `${u.x},${u.z}`;
          State.beaconLit.add(bKey);
          SoundEngine.playSfx('skill');
          ThreeBoard.spawn3DBurst(u.x, u.z, 0xf97316);
          State.units.forEach(ally => {
            if (ally.team === 'ally' && ally.hp > 0) {
              ally.mp = Math.min(ally.maxMp, ally.mp + 40);
              ally.buffAtk = 6;
              spawnFloatingText(ally.x, ally.z, '烽火振奋 真气+40', 'text-amber-300 text-base');
            }
          });
          showToast('🔥 狼烟升腾！全军将士真气暴涨 +40，攻击提升！');
          u.acted = true;
          hideActionMenu();
          State.selectedUnitId = null;
          State.undoSnapshot = null;
          State.mode = 'idle';
          ThreeBoard.updateUnitVisualState(u);
          ThreeBoard.refreshTileHighlights();
          populateUnitCard(u);
          checkAutoEndPlayerTurn();
        });

        // 奇关互动机关按钮（引爆油坛 / 催动雷坛 / 夺取粮车）
        document.getElementById('cmdMechanism').addEventListener('click', (ev) => {
          const u = getUnitById(State.selectedUnitId);
          if (!u) return;
          const btn = ev.currentTarget;
          const mtype = btn.dataset.mtype;
          if (mtype === 'oil') {
            const ox = Number(btn.dataset.mx), oz = Number(btn.dataset.mz);
            detonateOilBarrelAt(ox, oz);
            showToast('💥 猛火油坛轰然引爆！3×3范围化作炼狱火海重创敌群！');
          } else if (mtype === 'altar') {
            State.altarUsed.add(`${u.x},${u.z}`);
            SoundEngine.playSfx('thunder');
            ThreeBoard.trigger3DShake(0.42);
            const topEnemies = State.units.filter(e => e.team === 'enemy' && e.hp > 0).sort((a, b) => b.hp - a.hp).slice(0, 3);
            topEnemies.forEach(en => {
              en.hp = Math.max(0, en.hp - 62);
              ThreeBoard.spawn3DBurst(en.x, en.z, 0xc084fc, true);
              spawnFloatingText(en.x, en.z, '奇门天雷 -62', 'text-purple-300 text-xl');
              if (en.hp <= 0) handleUnitDeath(en);
            });
            showToast('⚡ 奇门雷坛发动！三道九天紫雷精准轰击全场最强敌军！');
          } else if (mtype === 'supply') {
            State.grid[u.z][u.x] = 0;
            ThreeBoard.rebuildSingleTile(u.x, u.z);
            State.gold += 220;
            SoundEngine.playSfx('victory');
            State.units.forEach(ally => {
              if (ally.team === 'ally' && ally.hp > 0) {
                ally.hp = Math.min(ally.maxHp, ally.hp + 45);
                ally.mp = Math.min(ally.maxMp, ally.mp + 55);
                ally.buffAtk = (ally.buffAtk || 0) + 5;
                ThreeBoard.spawn3DBurst(ally.x, ally.z, 0xfacc15);
                spawnFloatingText(ally.x, ally.z, '夺粮 满气+45血', 'text-yellow-300 text-base');
              }
            });
            showToast('💰 夺取敌军粮车！缴获黄金 +220 两，全军真气与兵力大增！');
          }
          u.acted = true;
          hideActionMenu();
          State.selectedUnitId = null;
          State.undoSnapshot = null;
          State.mode = 'idle';
          ThreeBoard.updateUnitVisualState(u);
          ThreeBoard.refreshTileHighlights();
          populateUnitCard(u);
          updateTopHud();
          if (!checkVictoryOrDefeat()) checkAutoEndPlayerTurn();
        });

        // 服用随军【紫金回气丹】（瞬间恢复 +55 真气，不消耗行动回合，吃完立刻能放绝招！）
        document.getElementById('cmdQiPill').addEventListener('click', () => {
          const u = getUnitById(State.selectedUnitId);
          if (!u || State.qiPills <= 0) return;
          State.qiPills -= 1;
          u.mp = Math.min(u.maxMp, u.mp + 55);
          SoundEngine.playSfx('heal');
          ThreeBoard.spawn3DBurst(u.x, u.z, 0x38bdf8);
          spawnFloatingText(u.x, u.z, '服丹 真气+55！', 'text-sky-300 text-xl');
          populateUnitCard(u);
          showActionMenuFor(u);
        });

        document.getElementById('cmdWait').addEventListener('click', () => {
          const u = getUnitById(State.selectedUnitId);
          if (!u) return;
          SoundEngine.playSfx('heal');
          u.mp = Math.min(u.maxMp, u.mp + 28);
          u.hp = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * 0.08));
          ThreeBoard.spawn3DBurst(u.x, u.z, 0x38bdf8);
          spawnFloatingText(u.x, u.z, '调息 真气+28', 'text-sky-300 text-base');
          u.acted = true;
          hideActionMenu();
          State.selectedUnitId = null;
          State.undoSnapshot = null;
          State.mode = 'idle';
          ThreeBoard.updateUnitVisualState(u);
          ThreeBoard.refreshTileHighlights();
          populateUnitCard(u);
          checkAutoEndPlayerTurn();
        });
        document.getElementById('cmdUndo').addEventListener('click', () => {
          const u = getUnitById(State.selectedUnitId);
          if (u && State.undoSnapshot) {
            u.x = State.undoSnapshot.x;
            u.z = State.undoSnapshot.z;
            State.undoSnapshot = null;
            hideActionMenu();
            selectAllyUnit(u);
            populateUnitCard(u);
          }
        });

        // 战果推演确认与取消
        document.getElementById('btnCancelForecast').addEventListener('click', () => {
          State.aoePreviewTiles = [];
          document.getElementById('forecastPanel').classList.add('hidden');
          const u = getUnitById(State.selectedUnitId);
          if (u) showActionMenuFor(u);
        });
        document.getElementById('btnConfirmForecast').addEventListener('click', () => {
          const att = getUnitById(State.selectedUnitId);
          const def = State.pendingTargetUnit;
          if (!att || !def) return;
          TutorialSystem.onEvent('attack_confirmed');
          if (State.activeSkill && (State.activeSkill.type === 'heal' || State.activeSkill.type === 'mp_heal')) {
            document.getElementById('forecastPanel').classList.add('hidden');
            executeHealSkill(att, def, State.activeSkill);
          } else {
            resolveBattleEngagement(att, def, State.activeSkill, null);
          }
        });

        // 剧情按钮
        document.getElementById('btnNextDialogue').addEventListener('click', advanceDialogueLine);
        document.getElementById('btnSkipDialogue').addEventListener('click', () => {
          State.dialogueQueue = [];
          advanceDialogueLine();
        });

        // 结算窗按钮
        document.getElementById('btnResCamp').addEventListener('click', openCampModal);
        document.getElementById('btnResRetry').addEventListener('click', () => startCampaign(State.campaignIdx));

        // 键盘快捷键 Q/E/Space/Esc
        window.addEventListener('keydown', (e) => {
          if (!State.inBattle) return;
          if (e.key === 'q' || e.key === 'Q') {
            ThreeBoard.rotateByStep(-1);
          } else if (e.key === 'e' || e.key === 'E') {
            ThreeBoard.rotateByStep(1);
          } else if (e.key === ' ') {
            const leader = State.units.find(u => u.team === 'ally' && u.hp > 0 && !u.acted) || State.units.find(u => u.team === 'ally' && u.hp > 0);
            if (leader) {
              ThreeBoard.focusOnGrid(leader.x, leader.z);
              populateUnitCard(leader);
            }
          } else if (e.key === 'Escape') {
            State.aoePreviewTiles = [];
            document.getElementById('forecastPanel').classList.add('hidden');
            const u = getUnitById(State.selectedUnitId);
            if (u && State.undoSnapshot) {
              u.x = State.undoSnapshot.x;
              u.z = State.undoSnapshot.z;
              State.undoSnapshot = null;
              ThreeBoard.updateUnitVisualState(u);
            }
            hideActionMenu();
            State.selectedUnitId = null;
            State.mode = 'idle';
            ThreeBoard.refreshTileHighlights();
          }
        });
      }

      const PORTRAIT_IMGS = {};
      function preloadPortraits() {
        document.getElementById('heroBgImg').src = PORTRAITS.keyArt;
        document.getElementById('uiUnitAvatar').src = PORTRAITS.zuti;
        document.getElementById('dlgPortrait').src = PORTRAITS.zuti;
        Object.keys(PORTRAITS).forEach(k => {
          const im = new Image();
          im.src = PORTRAITS[k];
          PORTRAIT_IMGS[PORTRAITS[k]] = im;
        });
      }

      window.onload = function() {
        preloadPortraits();
        if (window.lucide) window.lucide.createIcons();
        initRoster();
        loadSavedSpeedPref();
        initTitleEmbers();
        bindAllUIEvents();
        checkSaveButton();
      };
