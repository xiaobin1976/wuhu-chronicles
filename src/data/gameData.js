// -------------------- 3. 地形（含三大奇关互动机关）、八大名将五阶成长武学树与十六卷大型史诗战役 --------------------
      const TERRAINS = {
        0:  { id: 0,  name: '黄土平原', height: 0.32, cost: 1, ninjaCost: 1, cavCost: 1, def: 0,  eva: 0,   color: 0x4a3e30, topColor: 0x615240 },
        1:  { id: 1,  name: '幽燕密林', height: 0.44, cost: 2, ninjaCost: 1, cavCost: 3, def: 2,  eva: 30,  color: 0x243823, topColor: 0x2f472d },
        2:  { id: 2,  name: '激流寒水', height: 0.08, cost: 99, ninjaCost: 2, cavCost: 99, def: -2, eva: -15, color: 0x102a3a, topColor: 0x194259 },
        3:  { id: 3,  name: '渡口栈桥', height: 0.40, cost: 1, ninjaCost: 1, cavCost: 1, def: 0,  eva: 5,   color: 0x4f3620, topColor: 0x6b4b2e },
        4:  { id: 4,  name: '军屯营寨', height: 0.56, cost: 2, ninjaCost: 1, cavCost: 2, def: 4,  eva: 20,  color: 0x473c31, topColor: 0x5e5041, healPct: 0.16, mpRegen: 18 },
        5:  { id: 5,  name: '城垣高地', height: 1.38, cost: 2, ninjaCost: 1, cavCost: 3, def: 5,  eva: 15,  color: 0x3e424a, topColor: 0x585d68, bonusRange: 1 },
        6:  { id: 6,  name: '烽火狼烟', height: 1.12, cost: 2, ninjaCost: 1, cavCost: 3, def: 3,  eva: 15,  color: 0x4f3628, topColor: 0x6b4835, isBeacon: true },
        7:  { id: 7,  name: '烈焰焦土', height: 0.30, cost: 2, ninjaCost: 1, cavCost: 2, def: -2, eva: -10, color: 0x3d1611, topColor: 0x5c2017, burnDmg: 20 },
        8:  { id: 8,  name: '猛火油坛', height: 0.48, cost: 1, ninjaCost: 1, cavCost: 1, def: 0,  eva: 0,   color: 0x5c2314, topColor: 0x7c2d12, isOilBarrel: true },
        9:  { id: 9,  name: '奇门雷坛', height: 0.96, cost: 2, ninjaCost: 1, cavCost: 2, def: 4,  eva: 20,  color: 0x312e81, topColor: 0x4338ca, isThunderAltar: true, mpRegen: 25 },
        10: { id: 10, name: '军粮辎重', height: 0.52, cost: 1, ninjaCost: 1, cavCost: 1, def: 2,  eva: 10,  color: 0x713f12, topColor: 0xa16207, isSupplyCart: true }
      };

      // 构造带解锁等级(unlockLv)与三阶成长潜力的人物本命武学
      function _mkHeroSkill(id, unlockLv, name, mpCost, range, aoe, mult, animType, element, type, quote, desc, extra = {}) {
        return Object.assign({
          id, unlockLv, name, mpCost, range, aoe, mult, animType, element, type, quote, desc
        }, extra);
      }

      const HERO_TEMPLATES = {
        zuti: {
          id: 'zuti', name: '祖逖', courtesy: '字士稚（前期统帅）', unitClass: 'sword', classLabel: '轻装剑卒',
          avatar: PORTRAITS.zuti, lv: 1, exp: 0, maxHp: 145, maxMp: 110, atk: 35, def: 20, agi: 16, crit: 20, move: 4, minRange: 1, maxRange: 1,
          weaponId: 'w_huanshou', relicId: 'r_mingguang', skillRanks: {},
          passiveName: '闻鸡起舞', passiveDesc: '周身2格内友军命中率+15%、暴击率+15%，每回合恢复14点真气',
          bio: '范阳遒县人，少与刘琨闻鸡起舞。永嘉南渡后变卖家产自铸铁剑，渡江中流击楫立誓收复河南失地；后遭东晋朝廷猜忌夺权，忧愤病逝于军中。',
          skills: [
            _mkHeroSkill('sk_zt_1', 1, '闻鸡快剑', 20, 1, 0, 1.30, 'sword_combo', 'phys', 'damage', '“鸡鸣拔剑起，寒光破晓云！”', '消耗20真气：迅捷连环剑术斩击，随招式升阶大幅提高暴击与破甲！', { critBonus: 15 }),
            _mkHeroSkill('sk_jiji', 1, '中流击楫', 36, 1, 1, 1.48, 'sword_tsunami', 'water', 'damage_buff', '“我祖逖今日过江北伐，不救回中原百姓，绝不活着回来！”', '消耗36真气：引黄河怒涛剑气劈斩十字敌阵，并鼓舞周身友军攻击提升！'),
            _mkHeroSkill('sk_zt_3', 5, '朔风卷云斩', 44, 2, 1, 1.60, 'gale_tornado', 'wind', 'damage', '“大风起兮云飞扬，剑气横秋扫胡尘！”', '消耗44真气（Lv.5领悟）：挥出龙卷罡风剑气远袭2格十字敌军！'),
            _mkHeroSkill('sk_zt_4', 8, '中岳崩山剑', 54, 2, 1, 1.76, 'earth_tectonic', 'phys', 'damage', '“嵩岳千仞，随我一剑崩裂！”', '消耗54真气（Lv.8领悟）：重剑劈地震起连环巨岩刺穿重甲（无视45%防御）！', { ignoreDef: 0.45 }),
            _mkHeroSkill('sk_zt_5', 11, '太阿万剑归宗', 68, 3, 1, 1.98, 'flying_sword_array', 'holy', 'damage_buff', '“九州英魂听令——万剑归宗，诛灭胡虏！”', '消耗68真气（Lv.11终极奥义）：召唤漫天金光神剑如暴雨倾泻，毁天灭地并振奋全军！', { ignoreDef: 0.55 })
          ]
        },
        moying: {
          id: 'moying', name: '墨影', courtesy: '幽燕游侠', unitClass: 'ninja', classLabel: '夜行轻卒',
          avatar: PORTRAITS.moying, lv: 1, exp: 0, maxHp: 112, maxMp: 110, atk: 34, def: 14, agi: 26, crit: 32, move: 5, minRange: 1, maxRange: 1,
          weaponId: 'w_dg_01', relicId: null, skillRanks: {},
          passiveName: '暗影奇袭', passiveDesc: '无视敌军ZOC阻挡，穿林仅耗1移动，林地出击暴击+35%',
          bio: '出身洛阳武库令门下的年轻刺客，善使双短刃、锁镰与猛火油火攻奇谋。自洛阳陷落起追随祖逖北伐，守护遗剑三十载唤醒冉闵。',
          skills: [
            _mkHeroSkill('sk_my_1', 1, '淬毒影刺', 18, 1, 0, 1.28, 'venom_miasma', 'poison', 'damage', '“见血封喉，一步莫动！”', '消耗18真气：鬼魅毒刃快刺，削弱目标攻防属性！', { debuff: true }),
            _mkHeroSkill('sk_huoji', 1, '夜袭火计', 30, 2, 1, 1.35, 'fire_bombard', 'fire', 'damage', '“猛火油准备——点火投掷，烧穿敌营！”', '消耗30真气：跃起飞掷猛火油瓮引爆冲天火海，将十字区域化为烈焰焦土！', { setFire: true }),
            _mkHeroSkill('sk_shibu', 5, '十步一杀', 38, 2, 0, 1.65, 'ninja_backstab', 'blood', 'damage', '“烟遁无踪——看清楚了，我在你身后！”', '消耗38真气（Lv.5领悟）：掷烟玉隐身瞬移至敌军背后，双刃必杀封喉（100%暴击）！', { guaranteedCrit: true }),
            _mkHeroSkill('sk_my_4', 8, '九幽锁魂旋镰', 48, 2, 1, 1.72, 'chain_reaper', 'blood', 'damage', '“铁索勾魂，血镰收命！”', '消耗48真气（Lv.8领悟）：甩出旋转血镰绞杀十字敌阵，并吸取30%生命！', { lifesteal: 0.30 }),
            _mkHeroSkill('sk_my_5', 11, '幻影五绝杀阵', 64, 3, 1, 1.96, 'phantom_clones', 'star', 'damage', '“真亦假时假亦真——奥义·五影绝杀阵！”', '消耗64真气（Lv.11终极奥义）：瞬间分化五具暗影分身从四面八方同时绞杀敌帅（必暴）！', { guaranteedCrit: true, ignoreDef: 0.50 })
          ]
        },
        suruolan: {
          id: 'suruolan', name: '苏若兰', courtesy: '神弓校尉', unitClass: 'archer', classLabel: '乡勇弓手',
          avatar: PORTRAITS.suruolan, lv: 1, exp: 0, maxHp: 106, maxMp: 110, atk: 33, def: 13, agi: 21, crit: 26, move: 4, minRange: 1, maxRange: 3,
          weaponId: 'w_bw_01', relicId: null, skillRanks: {},
          passiveName: '远射近匕', passiveDesc: '2-3格弯弓射箭免反击（高台射程+1）；贴身1格自动拔防身小刀连戳两下',
          bio: '墨影同门师妹，精通反曲强弓、机括连弩与火矢齐射之术；远可百步穿杨压制骑兵，近身遇袭亦可拔小刀迅捷刺敌。',
          skills: [
            _mkHeroSkill('sk_sr_1', 1, '穿云破甲箭', 20, 3, 0, 1.32, 'archer_bow_shot', 'phys', 'damage', '“看箭！专射铁甲咽喉缝！”', '消耗20真气：满弦劲射洞穿重甲，无视敌方40%防御！', { ignoreDef: 0.40 }),
            _mkHeroSkill('sk_liuxing', 1, '流星火雨', 38, 3, 1, 1.44, 'fire_arrow_rain', 'fire', 'damage', '“引燃火矢，仰天满弦——漫天火箭，给我烧！”', '消耗38真气：点燃赤焰火箭射向苍穹，召唤漫天火箭雨倾泻化作熊熊火海！', { setFire: true }),
            _mkHeroSkill('sk_sr_3', 5, '冰魄封脉箭', 42, 3, 1, 1.56, 'frost_glacier', 'ice', 'damage', '“寒星坠地，冻住他们的马蹄！”', '消耗42真气（Lv.5领悟）：寒冰神箭炸起尖锐冰川，造成范围冰伤并降低敌军攻防！', { debuff: true }),
            _mkHeroSkill('sk_sr_4', 8, '暴雨梨花百连射', 52, 4, 1, 1.74, 'crossbow_storm', 'wind', 'damage', '“神机连弩全开——万箭穿心！”', '消耗52真气（Lv.8领悟）：4格超远倾泻数十支破空劲矢，席卷敌阵！'),
            _mkHeroSkill('sk_sr_5', 11, '天狼星陨灭世箭', 66, 4, 1, 1.98, 'starfall_meteors', 'star', 'damage', '“一箭碎星辰——天外陨火，给我砸平敌营！”', '消耗66真气（Lv.11终极奥义）：一箭引落九天燃烧陨石群轰炸敌阵，毁天灭地！', { setFire: true, ignoreDef: 0.50 })
          ]
        },
        gehong: {
          id: 'gehong', name: '葛洪', courtesy: '字稚川·丹仙', unitClass: 'mage', classLabel: '青囊道长',
          avatar: PORTRAITS.gehong, lv: 4, exp: 0, maxHp: 112, maxMp: 140, atk: 35, def: 15, agi: 17, crit: 18, move: 4, minRange: 1, maxRange: 2, magicAttack: true,
          weaponId: 'w_mg_01', relicId: null, skillRanks: {},
          passiveName: '丹鼎阴阳', passiveDesc: '奇门法术无视敌方45%重甲，每回合自动恢复24点真气',
          bio: '东晋著名道教学者与医药大家，著《抱朴子》《肘后备急方》。随军悬壶济世、恢复将士真气，并能布设八卦大阵召引天雷星陨。',
          skills: [
            _mkHeroSkill('sk_qingnang', 1, '青囊济世', 24, 3, 1, 1.65, 'heal_elixir', 'holy', 'heal', '“悬壶济苍生，金丹起沉疴！”', '消耗24真气：为3格内目标及相邻友军大幅恢复兵力并提升防御。'),
            _mkHeroSkill('sk_gh_mp', 2, '醍醐聚灵阵', 18, 3, 1, 1.0, 'mp_restore', 'holy', 'mp_heal', '“天地灵气归元——诸将真气速速充盈！”', '消耗18真气：为3格内目标及十字友军瞬间恢复 +48 点真气并小幅回血！'),
            _mkHeroSkill('sk_leihuo', 4, '九天雷火', 40, 3, 1, 1.68, 'heaven_thunder_fire', 'thunder', 'damage', '“乾坤借法，天雷勾动地火——轰碎敌铠！”', '消耗40真气：展开八卦金阵，九天紫金狂雷勾动地火喷发，无视72%护甲！', { ignoreDef: 0.72 }),
            _mkHeroSkill('sk_gh_4', 7, '玄冥千里冰封', 50, 3, 1, 1.76, 'frost_glacier', 'ice', 'damage', '“阴阳逆转，万里河山皆成寒冰！”', '消耗50真气（Lv.7领悟）：召唤极寒暴风雪与擎天冰柱冻结十字敌军！', { debuff: true }),
            _mkHeroSkill('sk_gh_5', 11, '紫微星陨天罚', 68, 4, 1, 2.02, 'starfall_meteors', 'star', 'damage', '“北斗移位，群星坠世——天罚降临！”', '消耗68真气（Lv.11终极奥义）：引动苍穹巨大火流星接连砸落，无视75%护甲毁天灭地！', { ignoreDef: 0.75, setFire: true })
          ]
        },
        liukun: {
          id: 'liukun', name: '刘琨', courtesy: '字越石（晋阳孤忠）', unitClass: 'lancer', classLabel: '并州枪神',
          avatar: PORTRAITS.liukun, lv: 5, exp: 0, maxHp: 155, maxMp: 115, atk: 39, def: 21, agi: 19, crit: 24, move: 5, minRange: 1, maxRange: 1, isMounted: true,
          weaponId: 'w_yinqiang', relicId: null, skillRanks: {},
          passiveName: '铁蹄破虏', passiveDesc: '长枪克制骑兵（+35%伤害）；每移动1格本次冲锋伤害提升6%',
          bio: '西晋并州刺史，少与祖逖闻鸡起舞。独守晋阳抗胡十余载，月夜登楼吹奏胡笳退敌；解围后坚持留守北方牵制鲜卑，终以身殉国。',
          skills: [
            _mkHeroSkill('sk_lk_1', 1, '白马迎风刺', 20, 1, 0, 1.34, 'spear_charge', 'phys', 'damage', '“白马亮银枪，破阵在今朝！”', '消耗20真气：疾驰挺枪直贯敌胸，无视30%护甲！', { ignoreDef: 0.30 }),
            _mkHeroSkill('sk_hujia', 3, '胡笳悲歌', 35, 2, 1, 1.48, 'sonic_lance_charge', 'wind', 'damage', '“塞外胡笳动四野——并州儿郎，随我挺枪破阵！”', '消耗35真气：吹响胡笳音波震慑敌胆，策白马挺银枪化龙贯阵，降低范围敌军攻防！', { debuff: true }),
            _mkHeroSkill('sk_lk_3', 5, '晋阳风雪破军枪', 44, 2, 1, 1.62, 'frost_glacier', 'ice', 'damage', '“晋阳十载风雪寒，尽化枪尖一点霜！”', '消耗44真气（Lv.5领悟）：卷起漫天暴雪冰棱刺穿十字重骑！', { debuff: true }),
            _mkHeroSkill('sk_lk_4', 8, '奔雷裂甲银龙槊', 54, 2, 1, 1.78, 'heaven_thunder_fire', 'thunder', 'damage', '“银枪引惊雷，铁甲如纸碎！”', '消耗54真气（Lv.8领悟）：雷电缠枪轰落，无视60%重甲！', { ignoreDef: 0.60 }),
            _mkHeroSkill('sk_lk_5', 11, '忠魂贯日破千军', 66, 3, 1, 1.98, 'holy_judgement', 'holy', 'damage', '“纵使马革裹尸还，亦要挑翻胡虏天！”', '消耗66真气（Lv.11终极奥义）：化作通天皇道银龙光柱贯穿敌阵！', { ignoreDef: 0.65 })
          ]
        },
        hanqian: {
          id: 'hanqian', name: '韩潜', courtesy: '乞活虎将（守关先锋）', unitClass: 'lancer', classLabel: '东台枪骑',
          avatar: PORTRAITS.hanqian, lv: 5, exp: 0, maxHp: 162, maxMp: 115, atk: 40, def: 23, agi: 17, crit: 22, move: 5, minRange: 1, maxRange: 1, isMounted: true,
          weaponId: 'w_sp_01', relicId: null, skillRanks: {},
          passiveName: '死守雄关', passiveDesc: '长枪克制骑兵（+35%伤害）；据守营寨或关隘时防御额外+5',
          bio: '《晋书·祖逖传》载北伐名将，据守东台与后赵桃豹激战四十昼夜并截获汴水千头运粮队。在祖逖病危时死守虎牢关并断后掩护全军。',
          skills: [
            _mkHeroSkill('sk_hq_1', 1, '拒马断蹄槊', 20, 1, 0, 1.34, 'spear_charge', 'phys', 'damage', '“撞上老子的拒马枪，人马俱碎！”', '消耗20真气：刚猛重槊突刺，对骑兵伤害极高！'),
            _mkHeroSkill('sk_polu', 3, '破虏连环槊', 35, 2, 1, 1.48, 'sonic_lance_charge', 'phys', 'damage', '“虎牢关一步不退！长槊营，捅穿敌阵！”', '消耗35真气：连环暴雨重槊穿刺十字范围并震慑敌军！', { debuff: true }),
            _mkHeroSkill('sk_hq_3', 5, '东台崩岩裂地击', 44, 2, 1, 1.62, 'earth_tectonic', 'phys', 'damage', '“撼山易，撼我东台铁军难！”', '消耗44真气（Lv.5领悟）：重槊砸地掀起巨岩尖柱轰飞十字敌军！', { ignoreDef: 0.45 }),
            _mkHeroSkill('sk_hq_4', 8, '汴水火龙燎原枪', 52, 2, 1, 1.76, 'fire_phoenix', 'fire', 'damage', '“火烧敌粮，赤焰冲霄！”', '消耗52真气（Lv.8领悟）：舞动赤火长槊化作火凤焚烧敌营！', { setFire: true }),
            _mkHeroSkill('sk_hq_5', 11, '镇关明王破天槊', 66, 2, 1, 1.96, 'holy_judgement', 'holy', 'damage', '“一夫当关万夫莫开——破天金光槊！”', '消耗66真气（Lv.11终极奥义）：召唤通天金甲神光轰碎一切强敌！', { ignoreDef: 0.60 })
          ]
        },
        ranmin: {
          id: 'ranmin', name: '冉闵', courtesy: '武悼天王（卅年后觉醒）', unitClass: 'berserker', classLabel: '天王双戟',
          avatar: PORTRAITS.ranmin, lv: 8, exp: 0, maxHp: 195, maxMp: 130, atk: 49, def: 25, agi: 22, crit: 34, move: 5, minRange: 1, maxRange: 1, isMounted: true,
          weaponId: 'w_shuangji', relicId: null, skillRanks: {},
          passiveName: '浴血连斩', passiveDesc: '击杀敌军后立即重置行动（每回合可再动1次）！兵力越低暴击越高',
          bio: '魏郡内黄人。十岁于虎牢关获救，隐忍石氏军中二十九载。三十九岁于邺城起兵反正，跨朱龙宝马、左双刃矛右钩戟，廉台十战十捷，威震塞北。',
          skills: [
            _mkHeroSkill('sk_rm_1', 1, '双刃矛裂甲斩', 22, 1, 0, 1.38, 'heavy_cleave', 'blood', 'damage', '“挡我者连人带甲劈作两段！”', '消耗22真气：左手双刃矛配合右手钩戟凶猛破甲（无视40%防御）！', { ignoreDef: 0.40 }),
            _mkHeroSkill('sk_rm_2', 3, '狂风钩戟横扫', 34, 1, 1, 1.52, 'gale_tornado', 'wind', 'damage', '“八方胡骑一起上，看我一戟扫平！”', '消耗34真气：策马旋身掀起腥风血雨横扫十字敌阵！'),
            _mkHeroSkill('sk_rm_3', 5, '霸王崩山碎地戟', 44, 2, 1, 1.68, 'earth_tectonic', 'blood', 'damage', '“大地给我裂开——死！！”', '消耗44真气（Lv.5领悟）：重戟轰裂大地迸出万钧巨岩，吸取25%伤害回血！', { lifesteal: 0.25, ignoreDef: 0.45 }),
            _mkHeroSkill('sk_zhulong', 8, '朱龙噬天', 54, 2, 1, 1.85, 'crimson_dragon_apocalypse', 'fire', 'damage', '“天道不公，我便劈开这苍天！赤焰朱龙，给我吞尽胡虏！”', '消耗54真气（Lv.8招牌绝学）：召唤百丈赤焰朱龙战魂咆哮吞噬十字敌阵，吸取35%伤害恢复兵力！', { lifesteal: 0.35, setFire: true }),
            _mkHeroSkill('sk_rm_5', 11, '武悼灭世·万雷赤龙劫', 70, 2, 1, 2.15, 'crimson_dragon_apocalypse', 'fire', 'damage', '“神州不灭，华夏永昌——万雷赤龙，灭世天劫！！”', '消耗70真气（Lv.11终极神技）：百丈赤龙携九天紫雷与冲天火海毁天灭地（215%倍率·无视55%护甲·吸血45%）！', { lifesteal: 0.45, ignoreDef: 0.55, setFire: true })
          ]
        },
        linong: {
          id: 'linong', name: '李农', courtesy: '冉魏太宰（辅政重将）', unitClass: 'lancer', classLabel: '玄甲枪帅',
          avatar: PORTRAITS.linong, lv: 8, exp: 0, maxHp: 178, maxMp: 120, atk: 44, def: 25, agi: 19, crit: 25, move: 5, minRange: 1, maxRange: 1, isMounted: true,
          weaponId: 'w_yinqiang', relicId: null, skillRanks: {},
          passiveName: '铁骑破甲', passiveDesc: '长槊专破连环铁骑（对骑兵+35%伤害），冲锋无视敌方25%护甲',
          bio: '后赵末年手握重兵的汉人名将，于邺城与冉闵联手诛灭叛将孙伏都，拜冉魏太宰。麾下玄甲长槊精骑专克鲜卑慕容氏铁甲连环马。',
          skills: [
            _mkHeroSkill('sk_ln_1', 1, '玄甲迎面槊', 20, 1, 0, 1.35, 'spear_charge', 'phys', 'damage', '“玄甲精骑，冲锋陷阵！”', '消耗20真气：重装铁骑迎头猛刺！'),
            _mkHeroSkill('sk_pojia', 3, '玄甲破阵枪', 35, 2, 1, 1.50, 'sonic_lance_charge', 'phys', 'damage', '“管他什么铁甲连环马！玄甲长槊，凿穿敌阵！”', '消耗35真气：摧枯拉朽的十字破甲枪阵突击，震碎敌军护甲！', { debuff: true, ignoreDef: 0.40 }),
            _mkHeroSkill('sk_ln_3', 5, '朔北寒狱破骑槊', 44, 2, 1, 1.64, 'frost_glacier', 'ice', 'damage', '“玄冰锁铁蹄，寸步难行！”', '消耗44真气（Lv.5领悟）：枪出冰川突起，冻结范围连环马！', { debuff: true }),
            _mkHeroSkill('sk_ln_4', 8, '紫电奔雷破浮屠', 54, 2, 1, 1.80, 'heaven_thunder_fire', 'thunder', 'damage', '“雷霆万钧，轰碎铁浮屠！”', '消耗54真气（Lv.8领悟）：引九天狂雷贯入长槊轰炸十字重甲（无视65%防御）！', { ignoreDef: 0.65 }),
            _mkHeroSkill('sk_ln_5', 11, '太宰星河坠地枪', 66, 3, 1, 2.00, 'starfall_meteors', 'star', 'damage', '“星河倾覆，万骑灰飞烟灭！”', '消耗66真气（Lv.11终极奥义）：召唤漫天陨星配合铁骑枪阵轰平敌营！', { ignoreDef: 0.60, setFire: true })
          ]
        }
      };

      // 敌军精英偏将与主帅专属技能池（让敌阵真正具备威胁与压迫感！）
      const ENEMY_BOSS_SKILLS = {
        cav_charge: { id: 'esk_cav', name: '塞北铁蹄踏阵', mpCost: 40, range: 1, aoe: 1, mult: 1.32, animType: 'sonic_lance_charge', element: 'blood', type: 'damage', quote: '“铁骑踏平中原——杀！！”' },
        fire_volley: { id: 'esk_bow', name: '胡骑火矢齐射', mpCost: 38, range: 3, aoe: 1, mult: 1.28, animType: 'fire_arrow_rain', element: 'fire', type: 'damage', quote: '“万箭齐发，射穿晋军阵脚！”', setFire: true },
        dark_thunder: { id: 'esk_mage', name: '血月妖雷咒', mpCost: 40, range: 3, aoe: 1, mult: 1.35, animType: 'heaven_thunder_fire', element: 'thunder', type: 'damage', quote: '“长生天震怒，降下血雷轰碎他们！”', ignoreDef: 0.50 },
        giant_smash: { id: 'esk_heavy', name: '漠北碎岳重击', mpCost: 42, range: 2, aoe: 1, mult: 1.38, animType: 'earth_tectonic', element: 'blood', type: 'damage', quote: '“连环铁浮屠——碾碎一切！！”' }
      };

      // 阶梯式耐玩升级经验曲线（告别一刀一级，越往高阶越需精妙配合与硬仗积累！）
      function getExpRequiredForLv(lv) {
        const l = Math.max(1, lv || 1);
        return 100 + (l - 1) * 35;
      }

      // 判定战技在 3D 沙盘上的真实群攻几何范围（单点 / 贯通3格 / 横扫3格 / 十字5格 / 九宫9格 / 大阵13格！）
      function resolveSkillAoeMeta(rawSk, upgradedAoe, rank) {
        if (!upgradedAoe || upgradedAoe <= 0) {
          return { aoeShape: 'single', aoeLabel: '单体破敌' };
        }
        if (rawSk.aoeShape) {
          const mapLbl = { cross_1: '十字5格群攻', line_3: '贯通3格群攻', sweep_3: '横扫3格群攻', square_1: '九宫9格群攻', diamond_2: '大阵13格群攻' };
          return { aoeShape: rawSk.aoeShape, aoeLabel: mapLbl[rawSk.aoeShape] || '十字5格群攻' };
        }
        const at = rawSk.animType || '';
        const ulv = rawSk.unlockLv || 1;
        if (ulv >= 11 || (rawSk.isWeaponSkill && rank >= 3 && (at === 'starfall_meteors' || at === 'flying_sword_array' || at === 'crimson_dragon_apocalypse'))) {
          return { aoeShape: 'diamond_2', aoeLabel: '大阵13格群攻' };
        }
        if (at === 'fire_arrow_rain' || at === 'crossbow_storm' || at === 'heaven_thunder_fire' || at === 'starfall_meteors' || at === 'flying_sword_array' || at === 'fire_phoenix' || at === 'crimson_dragon_apocalypse' || at === 'chain_reaper' || ulv >= 8) {
          return { aoeShape: 'square_1', aoeLabel: '九宫9格群攻' };
        }
        if (at === 'sonic_lance_charge' || at === 'holy_judgement') {
          return { aoeShape: 'line_3', aoeLabel: '贯通3格群攻' };
        }
        if (at === 'earth_tectonic' || at === 'heavy_cleave') {
          return { aoeShape: 'sweep_3', aoeLabel: '横扫3格群攻' };
        }
        return { aoeShape: 'cross_1', aoeLabel: '十字5格群攻' };
      }

      function getSkillBlastCoords(skill, attX, attZ, cx, cz) {
        const inB = (x, z) => x >= 0 && x < State.gridW && z >= 0 && z < State.gridH;
        if (!skill || !skill.aoe || skill.aoe <= 0) {
          return inB(cx, cz) ? [{ x: cx, z: cz }] : [];
        }
        const shape = skill.aoeShape || resolveSkillAoeMeta(skill, skill.aoe, skill.rank || 1).aoeShape;
        const out = [];
        const pushIf = (x, z) => {
          if (inB(x, z) && !out.some(p => p.x === x && p.z === z)) out.push({ x, z });
        };
        pushIf(cx, cz); // 中心首格恒为第0项主目标格

        if (shape === 'diamond_2') {
          for (let dz = -2; dz <= 2; dz++) {
            for (let dx = -2; dx <= 2; dx++) {
              if (Math.abs(dx) + Math.abs(dz) <= 2) pushIf(cx + dx, cz + dz);
            }
          }
        } else if (shape === 'square_1') {
          for (let dz = -1; dz <= 1; dz++) {
            for (let dx = -1; dx <= 1; dx++) pushIf(cx + dx, cz + dz);
          }
        } else if (shape === 'line_3') {
          const vx = cx - attX, vz = cz - attZ;
          const sx = Math.abs(vx) >= Math.abs(vz) ? (vx >= 0 ? 1 : -1) : 0;
          const sz = sx === 0 ? (vz >= 0 ? 1 : -1) : 0;
          pushIf(cx + sx, cz + sz);
          pushIf(cx + sx * 2, cz + sz * 2);
        } else if (shape === 'sweep_3') {
          const vx = cx - attX, vz = cz - attZ;
          const px = Math.abs(vx) >= Math.abs(vz) ? 0 : 1;
          const pz = px === 0 ? 1 : 0;
          pushIf(cx + px, cz + pz);
          pushIf(cx - px, cz - pz);
        } else {
          // 默认十字5格
          [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx, dz]) => pushIf(cx + dx, cz + dz));
        }
        return out;
      }

      // 计算武将当前等级下某个招式的阶位(1~3阶)及强化后实战参数
      function computeScaledSkill(heroObj, rawSk) {
        const lv = heroObj.lv || 1;
        const manualRank = (heroObj.skillRanks && heroObj.skillRanks[rawSk.id]) || 1;
        const autoRank = lv >= (rawSk.unlockLv || 1) + 7 ? 3 : (lv >= (rawSk.unlockLv || 1) + 4 ? 2 : 1);
        const rank = rawSk.isWeaponSkill ? Math.min(3, Math.max(1, Math.floor((lv - 1) / 5) + 1)) : Math.min(3, Math.max(manualRank, autoRank));
        const rankLabels = { 1: '壹阶', 2: '贰阶·精纯', 3: '叁阶·化境' };
        const multBonus = rank === 3 ? 0.36 : (rank === 2 ? 0.18 : 0);
        const costAdd = rank === 3 ? 6 : (rank === 2 ? 3 : 0);
        const upgradedAoe = (rank === 3 && rawSk.type === 'damage') ? Math.max(1, rawSk.aoe || 0) : (rawSk.aoe || 0);
        const aoeMeta = resolveSkillAoeMeta(rawSk, upgradedAoe, rank);
        return Object.assign({}, rawSk, {
          rank,
          rankLabel: rankLabels[rank],
          baseName: rawSk.name,
          name: rawSk.isWeaponSkill ? `器魂·${rawSk.name}` : `${rawSk.name}${rank > 1 ? (rank === 3 ? '·极' : '·贰') : ''}`,
          mult: Number(((rawSk.mult || 1.3) + multBonus).toFixed(2)),
          mpCost: rawSk.mpCost + (rawSk.isWeaponSkill ? 0 : costAdd),
          aoe: upgradedAoe,
          aoeShape: aoeMeta.aoeShape,
          aoeLabel: aoeMeta.aoeLabel,
          vfxScale: rank === 3 ? 1.55 : (rank === 2 ? 1.25 : 1.0)
        });
      }

      // 获取武将当前【已解锁本命招式（随等级成长） + 当前佩戴武器的器魂专属绝技】！
      function getHeroActiveSkills(heroObj) {
        const baseTemplate = HERO_TEMPLATES[heroObj.id];
        const rawList = baseTemplate ? baseTemplate.skills : (heroObj.skills || []);
        const lv = heroObj.lv || 3;
        const unlocked = rawList
          .filter(sk => lv >= (sk.unlockLv || 1))
          .map(sk => computeScaledSkill(heroObj, sk));

        // 换武器变招核心：若佩戴了带 weaponSkill 的武器，自动注入该武器的专属器魂绝技！
        if (heroObj.weaponId && typeof ARMORY_ITEMS !== 'undefined') {
          const wep = (State.armory || ARMORY_ITEMS).find(a => a.id === heroObj.weaponId);
          if (wep && wep.weaponSkill) {
            unlocked.push(computeScaledSkill(heroObj, wep.weaponSkill));
          }
        }
        return unlocked;
      }

      // 获取武将全量武学树（包含尚未解锁的高阶招式，供军帐面板展示升级目标）
      function getHeroFullSkillTree(heroObj) {
        const baseTemplate = HERO_TEMPLATES[heroObj.id];
        if (!baseTemplate) return [];
        return baseTemplate.skills.map(sk => {
          const scaled = computeScaledSkill(heroObj, sk);
          scaled.unlocked = (heroObj.lv || 3) >= (sk.unlockLv || 1);
          return scaled;
        });
      }

      // 获取武将当前装备武器的外观、元素与攻速配置（换不同武器，人物手里武器、攻速、光效全变！）
      function getUnitWeaponProfile(u) {
        const wid = u.weaponId || (State.roster && State.roster[u.id] && State.roster[u.id].weaponId);
        if (wid && typeof ARMORY_ITEMS !== 'undefined') {
          const wep = (State.armory || ARMORY_ITEMS).find(a => a.id === wid);
          if (wep) {
            return {
              visualKind: wep.visualKind || 'sword',
              element: wep.element || 'phys',
              spdMult: wep.spdMult || 1.0,
              weaponName: wep.name
            };
          }
        }
        return { visualKind: null, element: 'phys', spdMult: 1.0, weaponName: '制式兵刃' };
      }

      // ==================== 大型战略地图与奇关机关生成器（支持 16x12 至 22x16 宏大沙盘！） ====================
      function _buildStrategicMap(w, h, recipe) {
        const g = Array.from({ length: h }, () => Array(w).fill(0));
        const setT = (x, z, v) => { if (x >= 0 && x < w && z >= 0 && z < h) g[z][x] = v; };
        const fillRect = (x1, z1, x2, z2, v) => {
          for (let z = z1; z <= z2; z++) for (let x = x1; x <= x2; x++) setT(x, z, v);
        };

        // 四周边塞山林与城垛装点
        for (let x = 0; x < w; x++) { if (x % 3 === 0) { setT(x, 0, 1); setT(x, h - 1, 1); } }
        for (let z = 0; z < h; z++) { if (z % 3 === 1) { setT(0, z, 1); setT(w - 1, z, 1); } }

        if (recipe === 'river_twin_bridges') {
          const rz = Math.floor(h * 0.44);
          fillRect(0, rz, w - 1, rz + 1, 2);
          const b1 = Math.floor(w * 0.30), b2 = Math.floor(w * 0.68);
          fillRect(b1, rz, b1 + 1, rz + 1, 3);
          fillRect(b2, rz, b2 + 1, rz + 1, 3);
          setT(b1 - 1, rz + 2, 5); setT(b1 + 2, rz + 2, 5);
          setT(b2 - 1, rz + 2, 5); setT(b2 + 2, rz + 2, 5);
          setT(2, rz + 3, 6); setT(w - 3, rz - 2, 6);
          setT(Math.floor(w * 0.5), 1, 4); setT(Math.floor(w * 0.5), h - 3, 4);
        } else if (recipe === 'forest_ambush_supply') {
          for (let z = 1; z < h - 1; z++) {
            for (let x = 1; x < w - 1; x++) {
              if ((x + z * 2) % 3 === 0 && Math.abs(x - Math.floor(w / 2)) > 1) setT(x, z, 1);
            }
          }
          // 中央粮道与敌军粮车(10) + 猛火油坛(8)！
          setT(Math.floor(w * 0.35), Math.floor(h * 0.38), 10);
          setT(Math.floor(w * 0.65), Math.floor(h * 0.38), 10);
          setT(Math.floor(w * 0.45), Math.floor(h * 0.48), 8);
          setT(Math.floor(w * 0.58), Math.floor(h * 0.48), 8);
          setT(2, h - 3, 6); setT(w - 3, 2, 4);
        } else if (recipe === 'sandbag_fort_raid') {
          // 东台与西台对峙奇关 + 汴水运粮道
          fillRect(2, 2, 5, 4, 5); setT(3, 3, 4);
          fillRect(w - 6, h - 5, w - 3, h - 3, 5); setT(w - 4, h - 4, 4);
          for (let x = 0; x < w; x++) if (x < 6 || x > w - 6) setT(x, Math.floor(h * 0.5), 2);
          fillRect(4, Math.floor(h * 0.5), 5, Math.floor(h * 0.5), 3);
          fillRect(w - 6, Math.floor(h * 0.5), w - 5, Math.floor(h * 0.5), 3);
          setT(Math.floor(w * 0.5), 3, 10); setT(Math.floor(w * 0.5) + 2, 4, 10);
          setT(Math.floor(w * 0.5) - 2, 5, 8); setT(w - 3, 3, 6);
        } else if (recipe === 'snow_citadel') {
          const cx = Math.floor(w * 0.5), cz = Math.floor(h * 0.58);
          fillRect(cx - 4, cz - 2, cx + 4, cz + 2, 5);
          fillRect(cx - 2, cz - 1, cx + 2, cz + 1, 0);
          setT(cx, cz, 4); setT(cx - 4, cz, 0); setT(cx + 4, cz, 0); setT(cx, cz - 2, 0);
          fillRect(0, cz - 4, w - 1, cz - 4, 2);
          setT(cx - 3, cz - 4, 3); setT(cx, cz - 4, 3); setT(cx + 3, cz - 4, 3);
          setT(2, 3, 6); setT(w - 3, 3, 9);
        } else if (recipe === 'canyon_oil_traps') {
          // 太行一线天峡谷：两侧高耸绝壁城垣(5)，中间蜿蜒谷道布满猛火油坛(8)！
          for (let z = 1; z < h - 1; z++) {
            fillRect(0, z, 3, z, 5);
            fillRect(w - 4, z, w - 1, z, 5);
          }
          [[6, 3], [9, 4], [11, 5], [7, 6], [10, 7], [8, 8]].forEach(([ox, oz]) => setT(ox, oz, 8));
          setT(5, h - 3, 4); setT(w - 6, h - 3, 6); setT(Math.floor(w / 2), 2, 4);
        } else if (recipe === 'hulao_grand_pass') {
          for (let z = 0; z < h; z++) {
            if (z >= 3 && z <= h - 4) {
              fillRect(0, z, 3, z, 5);
              fillRect(w - 4, z, w - 1, z, 5);
            }
          }
          setT(4, 6, 5); setT(w - 5, 6, 5);
          setT(Math.floor(w / 2) - 2, 5, 8); setT(Math.floor(w / 2) + 2, 5, 8);
          setT(Math.floor(w / 2), 8, 6);
          setT(Math.floor(w / 2) - 1, 9, 4); setT(Math.floor(w / 2) + 1, 9, 4);
        } else if (recipe === 'bagua_thunder_maze') {
          // 奇门八阵图：四座奇门雷坛(9)环绕中央阵心！
          const mx = Math.floor(w / 2), mz = Math.floor(h / 2);
          [[mx - 4, mz - 2], [mx + 4, mz - 2], [mx - 4, mz + 2], [mx + 4, mz + 2]].forEach(([ax, az]) => {
            setT(ax, az, 9);
            setT(ax - 1, az, 5); setT(ax + 1, az, 5);
          });
          setT(mx, mz, 6);
          for (let x = 2; x < w - 2; x += 3) { setT(x, 2, 1); setT(x, h - 3, 1); }
        } else if (recipe === 'imperial_gates') {
          // 邺城三重宫门瓮城
          [3, 7, 11].forEach(gz => {
            fillRect(1, gz, w - 2, gz, 5);
            fillRect(Math.floor(w / 2) - 2, gz, Math.floor(w / 2) + 2, gz, 0);
            setT(3, gz, 0); setT(w - 4, gz, 0);
          });
          setT(Math.floor(w / 2), 5, 6); setT(4, 9, 8); setT(w - 5, 9, 8);
          setT(Math.floor(w / 2), 1, 4);
        } else if (recipe === 'three_towers_mechanism') {
          // 铜雀、金虎、冰井三座相连巨型高台奇关！
          fillRect(2, 2, 6, 5, 5); setT(4, 3, 9);
          fillRect(Math.floor(w / 2) - 2, 1, Math.floor(w / 2) + 2, 4, 5); setT(Math.floor(w / 2), 2, 10);
          fillRect(w - 7, 2, w - 3, 5, 5); setT(w - 5, 3, 9);
          setT(6, 7, 8); setT(w - 7, 7, 8); setT(Math.floor(w / 2), 9, 6);
        } else if (recipe === 'seven_star_camps') {
          // 襄国北斗七星连营火攻奇关：7座大营(4)旁皆配猛火油坛(8)！
          const stars = [[4,2],[8,3],[11,4],[13,6],[12,9],[16,8],[15,5]];
          stars.forEach(([sx, sz]) => {
            setT(sx, sz, 4);
            setT(sx - 1, sz + 1, 8);
          });
          setT(3, h - 3, 6); setT(w - 4, 2, 10);
        } else if (recipe === 'marsh_island_causeways') {
          // 淮阴/寿春芦苇泽国水寨：纵横水道与三座栈桥孤岛堡垒 + 油坛
          for (let z = 3; z <= h - 4; z++) {
            for (let x = 1; x < w - 1; x++) {
              if ((z === 4 || z === 5 || z === h - 5) && x % 4 !== 2) setT(x, z, 2);
            }
          }
          for (let x = 2; x < w - 2; x++) {
            if (g[4][x] === 2 && (x === 3 || x === Math.floor(w / 2) || x === w - 4)) {
              setT(x, 4, 3); setT(x, 5, 3); setT(x, h - 5, 3);
            }
          }
          setT(Math.floor(w / 2), 6, 4); setT(Math.floor(w / 2) - 2, 6, 8); setT(Math.floor(w / 2) + 2, 6, 8);
          setT(3, 2, 5); setT(w - 4, 2, 5); setT(Math.floor(w / 2), 2, 6);
        } else if (recipe === 'great_wall_beacons') {
          // 塞北万里长城关城与五座连环烽火雷坛
          const wz = Math.floor(h * 0.42);
          fillRect(0, wz, w - 1, wz + 1, 5);
          setT(4, wz, 0); setT(4, wz + 1, 0);
          setT(Math.floor(w / 2), wz, 0); setT(Math.floor(w / 2), wz + 1, 0);
          setT(w - 5, wz, 0); setT(w - 5, wz + 1, 0);
          setT(2, wz, 6); setT(w - 3, wz, 6); setT(Math.floor(w / 2) - 3, wz, 9); setT(Math.floor(w / 2) + 3, wz, 9);
          setT(5, wz + 2, 8); setT(w - 6, wz + 2, 8); setT(Math.floor(w / 2), 2, 4);
        } else if (recipe === 'frozen_river_glacier') {
          // 滹沱河/黄河冰封奇关：寒水冰桥交错 + 雷坛 + 粮车
          const rz = Math.floor(h * 0.46);
          fillRect(0, rz - 1, w - 1, rz + 1, 2);
          [3, 7, 11, w - 4].forEach(bx => { if (bx < w - 1) fillRect(bx, rz - 1, bx + 1, rz + 1, 3); });
          setT(5, rz - 2, 9); setT(w - 6, rz - 2, 9); setT(Math.floor(w / 2), 2, 10);
          setT(4, rz + 3, 4); setT(w - 5, rz + 3, 6);
        } else if (recipe === 'liantai_apocalypse') {
          // 22x16 廉台史诗终战巨型战场：高台、雷坛、烽火台、油坛、拒马交错！
          fillRect(2, 1, 5, 3, 5); fillRect(w - 6, 1, w - 3, 3, 5);
          setT(Math.floor(w / 2), 1, 4); setT(Math.floor(w / 2) - 2, 2, 5); setT(Math.floor(w / 2) + 2, 2, 5);
          setT(4, 6, 9); setT(w - 5, 6, 9);
          setT(7, 5, 8); setT(w - 8, 5, 8); setT(Math.floor(w / 2), 6, 8);
          setT(3, 10, 6); setT(w - 4, 10, 6);
          setT(Math.floor(w / 2) - 3, 11, 4); setT(Math.floor(w / 2) + 3, 11, 4);
          for (let x = 2; x < w - 2; x += 4) setT(x, 8, 1);
        }
        return g;
      }

      function _mkEnemy(name, unitClass, classLabel, x, z, hp, atk, def, agi, crit, move, minR, maxR, opts = {}) {
        return Object.assign({
          name, unitClass, classLabel, x, z, hp, atk, def, agi, crit, move,
          minRange: minR, maxRange: maxR
        }, opts);
      }

      // -------------------- 4. 十六大史诗战役（含6座奇关、宏大地图、10~18名强敌军阵与严密编年剧情！） --------------------
      const CAMPAIGNS = [
        // ===== 第0关（序章 · 新手演武） =====
        {
          id: 0, isTutorial: true, commanderId: 'zuti',
          mapCoords: { x: 0.20, y: 0.68, city: '洛阳·演武营' },
          title: '序章：初入沙场·山营练兵',
          era: '西晋永嘉五年（公元311年春）· 洛阳城外义军营地',
          weather: 'embers', weatherLabel: '新手演武 · 手把手教学',
          bossName: '胡骑前哨探马', heroesText: '在队2人：祖逖 · 墨影',
          synopsis: '【新手必玩第一站】西晋王爷内战把兵力拼光，匈奴大军杀奔京城洛阳。此时营中只有【祖逖】与【墨影】两人，花1分钟跟着聚光灯指引学会选人、走位、放绝招与回真气！',
          storyIntro: [
            '一千七百年前的西晋末年，皇族王爷们为了抢皇位打了十几年内战，把国家的精锐部队全拼光了。',
            '北边的匈奴、羯族、鲜卑等游牧铁骑趁虚南下，一路攻城掠地杀奔首都洛阳——这就是历史上山河破碎的“五胡乱华”。',
            '洛阳城外的自卫义军大营里，目前只有使环首长剑的领头大哥【祖逖】和使短刃火器的游侠【墨影】两人。今天刚好有两个敌军探子摸到了营门前，咱们就拿他们练练手！注意：放招会消耗【真气】，真气用完后可通过普攻、待机调息或灵丹恢复！'
          ],
          objective: '跟着屏幕亮圈提示，指挥祖逖与墨影击败眼前的敌军探子！',
          rewardGold: 320,
          map: [
            [1, 1, 5, 5, 5, 5, 1, 1],
            [1, 0, 0, 4, 4, 0, 0, 1],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [1, 0, 0, 4, 4, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 1, 1]
          ],
          allies: [{ heroId: 'zuti', x: 3, z: 4 }, { heroId: 'moying', x: 4, z: 4 }],
          enemies: [
            _mkEnemy('敌军前哨探子', 'sword', '练手靶子兵', 3, 2, 52, 16, 6, 10, 0, 3, 1, 1),
            _mkEnemy('胡骑掠阵斥候', 'cavalry', '敌军探马', 4, 1, 78, 20, 8, 12, 5, 4, 1, 1, { isBoss: true, isMounted: true })
          ],
          introDialogue: [
            { speaker: '祖逖', title: '义军领头大哥', avatar: PORTRAITS.zuti, text: '墨影兄弟，两个敌军探子摸到了营门口！记住，每次放大招都会消耗【真气】，真气空了可以靠普通砍杀或者【待机调息】聚气恢复，咱们上！' },
            { speaker: '墨影', title: '年轻刺客游侠', avatar: PORTRAITS.moying, text: '明白！打完再去【军帐·百兵阁】瞧瞧，听说里面有上百种神兵利器，换把不一样的兵器连咱们的绝招都会跟着变！' }
          ],
          epilogueDialogue: [
            { speaker: '墨影', title: '年轻刺客游侠', avatar: PORTRAITS.moying, text: '不好了祖大哥！审问探子得知匈奴大军已经攻破洛阳北门了！我的同门师妹、神弓校尉【苏若兰】正守在城南洛水双桥掩护百姓过河，派人来求援了！' },
            { speaker: '祖逖', title: '义军统帅', avatar: PORTRAITS.zuti, text: '立刻拔营驰援洛水大桥，接应苏若兰姑娘和满城百姓！' }
          ]
        },

        // ===== 第1关（卷一 · 16x12 大地图双桥阻击战） =====
        {
          id: 1, commanderId: 'zuti',
          mapCoords: { x: 0.27, y: 0.64, city: '洛阳·洛水双桥' },
          title: '第一卷：京城陷落·血战断桥',
          era: '公元311年夏 · 洛阳城南洛水双木桥（16×12大型战场）',
          weather: 'embers', weatherLabel: '苏若兰入队 · 双桥阻击十敌',
          bossName: '呼延铁骑督统', heroesText: '在队3人：祖逖 · 墨影 · 苏若兰（新加入！）',
          synopsis: '洛阳陷落燃起大火，神弓校尉【苏若兰】正式入队！本关地图扩大为洛水东西双桥，敌军十支精锐分两路扑向木桥。善用苏若兰隔河弯弓远射（贴身拔小刀）与【流星火雨】封锁桥面！',
          storyIntro: [
            '洛阳城破起火，数千百姓正从城南洛水的东西两座木桥往南逃命。祖逖与墨影赶到桥头，与正在高台张弓断后的师妹【苏若兰】（本关正式入队！）成功会合。',
            '北岸烟尘滚滚，匈奴先锋【呼延铁骑督统】率领整整十队精锐骑步弓大军分东西两路杀奔桥头！一旦两座木桥失守，身后的百姓将被屠戮殆尽！'
          ],
          objective: '卡住东西两座木桥，击败北岸十队敌军及主帅【呼延铁骑督统】！',
          rewardGold: 420,
          map: _buildStrategicMap(16, 12, 'river_twin_bridges'),
          allies: [{ heroId: 'zuti', x: 5, z: 7 }, { heroId: 'moying', x: 10, z: 7 }, { heroId: 'suruolan', x: 6, z: 8 }],
          enemies: [
            _mkEnemy('匈奴劫城先锋', 'cavalry', '前锋轻骑', 4, 4, 82, 24, 11, 14, 8, 5, 1, 1, { isMounted: true }),
            _mkEnemy('匈奴破阵刀手', 'sword', '披甲步卒', 5, 4, 78, 23, 11, 12, 8, 4, 1, 1),
            _mkEnemy('东桥突袭骑', 'cavalry', '塞北突骑', 11, 4, 84, 24, 11, 14, 8, 5, 1, 1, { isMounted: true }),
            _mkEnemy('东桥巨斧手', 'berserker', '破门狂兵', 12, 4, 90, 26, 10, 11, 12, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('北岸控弦手', 'archer', '远程弓手', 3, 3, 70, 23, 8, 14, 12, 4, 1, 3),
            _mkEnemy('北岸控弦手', 'archer', '远程弓手', 13, 3, 70, 23, 8, 14, 12, 4, 1, 3),
            _mkEnemy('夜枭鬼影刺客', 'ninja', '渡水暗哨', 7, 3, 74, 24, 9, 19, 18, 5, 1, 1),
            _mkEnemy('王庭长矛卫', 'lancer', '护卫矛兵', 6, 2, 88, 25, 13, 13, 10, 4, 1, 1),
            _mkEnemy('呼延左翼偏将', 'cavalry', '铁骑副统领', 10, 2, 110, 28, 14, 15, 14, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('呼延铁骑督统', 'cavalry', '追兵主帅', 8, 1, 158, 33, 16, 16, 18, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'cav_charge' })
          ],
          introDialogue: [
            { speaker: '苏若兰（新入队）', title: '雕翎神射', avatar: PORTRAITS.suruolan, text: '祖大哥、墨师兄！洛水上有东西两座木桥，敌人有十队人马！我站桥南高台上射程能到4格，用【流星火雨】直接把桥头烧成火海！' },
            { speaker: '祖逖', title: '义军统帅', avatar: PORTRAITS.zuti, text: '好！每升几级咱们都能领悟全新的高阶绝学，杀敌攒经验升级，死守双桥！' }
          ],
          epilogueDialogue: [
            { speaker: '祖逖', title: '义军统帅', avatar: PORTRAITS.zuti, text: '打退呼延追兵了！南撤路上乡亲们缺粮少药，探子回报前面芒砀密林里有一支敌军的运粮车队经过，咱们去设伏劫粮！' }
          ]
        },

        // ===== 第2关（卷二 · 奇关①：芒砀迷林劫粮与油坛火伏战 16x13） =====
        {
          id: 2, commanderId: 'zuti',
          mapCoords: { x: 0.38, y: 0.72, city: '芒砀·迷林奇关' },
          title: '第二卷【奇关】：芒砀迷林·火劫敌粮',
          era: '公元312年春 · 豫东芒砀山九曲密林（机关劫粮奇关）',
          weather: 'rain', weatherLabel: '奇关机关：引爆油坛 + 夺取粮车',
          bossName: '押粮重锤督将', heroesText: '在队3人：祖逖 · 墨影 · 苏若兰',
          synopsis: '【战术奇关】敌军十二队护粮精兵穿行在九曲密林中！林道中央埋设了【猛火油坛】（走近可引爆3×3连环大火），敌军还押运着两辆【军粮辎重车】（夺取后全军回满真气并获重金赏赐）！',
          storyIntro: [
            '南撤途中数千逃难百姓断了口粮。墨影侦察发现，敌帅石勒的一支重兵押粮队正穿过地形复杂的芒砀山密林。',
            '这是一场以少胜多的伏击奇关！墨影提前在林间要道埋下了两处【猛火油坛】，只要派人贴近引爆就能炸起大片火海重创敌群；同时只要抢占敌军的两辆【军粮辎重车】，全军将士不仅能大口回血回真气，还能缴获丰厚黄金去百兵阁锻造神兵！'
          ],
          objective: '善用林地闪避、引爆【猛火油坛】并夺取【军粮车】，击杀【押粮重锤督将】！',
          rewardGold: 480,
          map: _buildStrategicMap(16, 13, 'forest_ambush_supply'),
          allies: [{ heroId: 'zuti', x: 6, z: 10 }, { heroId: 'moying', x: 9, z: 10 }, { heroId: 'suruolan', x: 7, z: 11 }],
          enemies: [
            _mkEnemy('护粮刀盾兵', 'sword', '押运步兵', 5, 6, 86, 25, 12, 13, 8, 4, 1, 1),
            _mkEnemy('护粮刀盾兵', 'sword', '押运步兵', 10, 6, 86, 25, 12, 13, 8, 4, 1, 1),
            _mkEnemy('密林搜山忍卫', 'ninja', '敌军暗探', 3, 5, 80, 26, 10, 20, 20, 5, 1, 1),
            _mkEnemy('密林搜山忍卫', 'ninja', '敌军暗探', 12, 5, 80, 26, 10, 20, 20, 5, 1, 1),
            _mkEnemy('粮道长矛卫', 'lancer', '重甲护卫', 6, 4, 96, 27, 14, 13, 10, 4, 1, 1),
            _mkEnemy('粮道长矛卫', 'lancer', '重甲护卫', 9, 4, 96, 27, 14, 13, 10, 4, 1, 1),
            _mkEnemy('随军强弓手', 'archer', '护粮射手', 4, 3, 76, 25, 9, 15, 14, 4, 1, 3),
            _mkEnemy('随军强弓手', 'archer', '护粮射手', 11, 3, 76, 25, 9, 15, 14, 4, 1, 3),
            _mkEnemy('巡林恶狼骑', 'cavalry', '机动护骑', 7, 3, 104, 28, 14, 15, 12, 5, 1, 1, { isMounted: true }),
            _mkEnemy('黑风随军巫师', 'mage', '妖火祭司', 8, 2, 88, 29, 11, 14, 14, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('押粮重锤督将', 'berserker', '护粮主帅', 7, 1, 175, 35, 18, 14, 18, 4, 1, 1, { isBoss: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '墨影', title: '设伏奇谋', avatar: PORTRAITS.moying, text: '祖大哥看！林道中间那两个红褐色的圆桶就是我埋的【猛火油坛】，站在它上面或旁边点【引爆油坛】能炸翻一大片敌人；再冲上去占领金色的【军粮辎重】，全军真气直接回满！' }
          ],
          epilogueDialogue: [
            { speaker: '苏若兰', title: '神弓校尉', avatar: PORTRAITS.suruolan, text: '太棒了，抢到这批军粮和黄金，百姓有救了！而且江边渡口那位仙风道骨的医仙【葛洪】道长已经被咱们的义举打动，正式入营随咱们渡江北伐谯城！' }
          ]
        },

        // ===== 第3关（卷三 · 18x13 中流击楫·谯城水寨攻坚战） =====
        {
          id: 3, commanderId: 'zuti',
          mapCoords: { x: 0.52, y: 0.78, city: '淮水·谯城寨' },
          title: '第三卷：中流击楫·夜袭谯城',
          era: '公元313年 · 安徽谯城淮水双栈桥（18×13大型战场）',
          weather: 'rain', weatherLabel: '葛洪入队 · 丹仙回气+天雷破甲',
          bossName: '石虎先锋大将', heroesText: '在队4人：祖逖 · 墨影 · 苏若兰 · 葛洪（新加入！）',
          synopsis: '江南朝廷不发一兵一甲，祖逖变卖家产自铸百炼铁剑，中流击楫渡江北伐！医仙道长【葛洪】正式入队：不仅能群体回血、用【醍醐聚灵阵】给队友猛回真气，更能召引【九天雷火】轰碎重甲！',
          storyIntro: [
            '在江南苦等两年，朝廷权贵只顾清谈享乐，不肯给北伐军一副盔甲。祖逖愤而变卖全部家产买铁铸剑，在江心拍桨发誓收复中原！',
            '医仙道长【葛洪】（本关正式入队！）携金丹秘术加盟：谁要是放完大招真气空了，葛洪一招【醍醐聚灵阵】就能让队友瞬间真气充盈继续放大招！四人趁夜雨强渡淮水，猛攻石虎先锋把守的谯城大寨！'
          ],
          objective: '渡过淮水双桥攻克北岸大寨，击败十二队守军及【石虎先锋大将】！',
          rewardGold: 520,
          map: _buildStrategicMap(18, 13, 'river_twin_bridges'),
          allies: [
            { heroId: 'zuti', x: 5, z: 8 }, { heroId: 'gehong', x: 6, z: 9 },
            { heroId: 'suruolan', x: 11, z: 8 }, { heroId: 'moying', x: 12, z: 8 }
          ],
          enemies: [
            _mkEnemy('谯城重盾兵', 'sword', '前寨步卒', 5, 4, 96, 27, 14, 13, 8, 4, 1, 1),
            _mkEnemy('谯城重盾兵', 'sword', '前寨步卒', 12, 4, 96, 27, 14, 13, 8, 4, 1, 1),
            _mkEnemy('淮北突骑', 'cavalry', '精锐轻骑', 4, 3, 108, 29, 15, 16, 12, 5, 1, 1, { isMounted: true }),
            _mkEnemy('淮北突骑', 'cavalry', '精锐轻骑', 13, 3, 108, 29, 15, 16, 12, 5, 1, 1, { isMounted: true }),
            _mkEnemy('水寨强弩手', 'archer', '守桥射手', 6, 3, 84, 27, 10, 15, 15, 4, 1, 3),
            _mkEnemy('水寨强弩手', 'archer', '守桥射手', 11, 3, 84, 27, 10, 15, 15, 4, 1, 3),
            _mkEnemy('夜雨鬼影忍', 'ninja', '涉水死士', 8, 4, 88, 28, 11, 21, 22, 5, 1, 1),
            _mkEnemy('夜雨鬼影忍', 'ninja', '涉水死士', 9, 4, 88, 28, 11, 21, 22, 5, 1, 1),
            _mkEnemy('玄甲长矛督', 'lancer', '守门枪卫', 7, 2, 118, 31, 18, 13, 12, 4, 1, 1),
            _mkEnemy('玄甲长矛督', 'lancer', '守门枪卫', 10, 2, 118, 31, 18, 13, 12, 4, 1, 1),
            _mkEnemy('赤发妖术师', 'mage', '随军萨满', 8, 1, 96, 32, 12, 15, 15, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('石虎先锋大将', 'cavalry', '羯赵猛将·主帅', 9, 1, 195, 38, 20, 17, 20, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'cav_charge' })
          ],
          introDialogue: [
            { speaker: '葛洪（新入队）', title: '青囊丹仙道长', avatar: PORTRAITS.gehong, text: '诸位将军尽管放手施展绝技！若真气耗尽，贫道的【醍醐聚灵阵】可顷刻为诸位补满真气；对付重甲骑兵，看贫道【九天雷火】劈他个外焦里嫩！' }
          ],
          epilogueDialogue: [
            { speaker: '祖逖', title: '北伐军主帅', avatar: PORTRAITS.zuti, text: '攻下谯城，咱们终于在北方站稳脚跟了！前线猛将【韩潜】正率一队枪骑在陈川故城东台与敌将桃豹对峙，咱们立刻北上与韩潜会师，用“沙袋充米”疑兵之计截断敌军粮道！' }
          ]
        },

        // ===== 第4关（卷四 · 奇关②：陈川故城·沙囊疑兵与汴水截粮战 18x14） =====
        {
          id: 4, commanderId: 'zuti',
          mapCoords: { x: 0.48, y: 0.65, city: '陈留·东台奇关' },
          title: '第四卷【奇关】：沙囊疑兵·汴水截粮',
          era: '公元315年 · 陈川故城东西二台与汴水粮道（历史名局奇关）',
          weather: 'embers', weatherLabel: '韩潜初入阵 · 截击汴水千驴粮队',
          bossName: '后赵运粮总管刘夜堂', heroesText: '在队5人：祖逖 · 韩潜（新参战！） · 墨影 · 苏若兰 · 葛洪',
          synopsis: '【正史奇谋关】《晋书·祖逖传》经典战役！猛将【韩潜】本关入阵镇守东台，与敌将桃豹同城死磕四十天。祖逖用布袋装沙土假充大米迷惑敌军，同时派兵抢夺汴水北路【刘夜堂】押运的千头军粮车！',
          storyIntro: [
            '《晋书》记载的传奇奇谋上演了：祖逖麾下猛将【韩潜】（本关入阵！）死守陈川故城东台，与敌军大将桃豹同城对峙了整整四十天，双方都快断粮了。',
            '祖逖心生一计，命士兵用上千个布袋装满黄沙假扮成运米队抬上东台，又故意丢下几担真米让敌兵抢走。敌军以为晋军粮草堆积如山，顿时军心动摇！',
            '果不其然，后赵急派大将【刘夜堂】押运千头毛驴粮车走汴水赶来救济桃豹。只要抢下场中央的【军粮辎重】并引爆粮道上的【猛火油坛】，桃豹与刘夜堂大军必将不战自溃！'
          ],
          objective: '与韩潜会师！夺取汴水【军粮车】断敌生路，击败【刘夜堂】与西台守敌！',
          rewardGold: 560,
          map: _buildStrategicMap(18, 14, 'sandbag_fort_raid'),
          allies: [
            { heroId: 'hanqian', x: 13, z: 10 }, { heroId: 'zuti', x: 12, z: 10 },
            { heroId: 'moying', x: 14, z: 9 }, { heroId: 'suruolan', x: 13, z: 11 }, { heroId: 'gehong', x: 11, z: 11 }
          ],
          enemies: [
            _mkEnemy('西台守城斧兵', 'berserker', '桃豹悍卒', 4, 4, 115, 31, 15, 13, 15, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('西台守城斧兵', 'berserker', '桃豹悍卒', 5, 5, 115, 31, 15, 13, 15, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('汴水护粮铁骑', 'cavalry', '襄国精骑', 8, 4, 118, 32, 17, 16, 14, 5, 1, 1, { isMounted: true }),
            _mkEnemy('汴水护粮铁骑', 'cavalry', '襄国精骑', 11, 4, 118, 32, 17, 16, 14, 5, 1, 1, { isMounted: true }),
            _mkEnemy('汴水强弓卫', 'archer', '押运神射', 7, 3, 90, 29, 11, 16, 16, 4, 1, 3),
            _mkEnemy('汴水强弓卫', 'archer', '押运神射', 12, 3, 90, 29, 11, 16, 16, 4, 1, 3),
            _mkEnemy('劫道鬼影死士', 'ninja', '后赵暗卫', 10, 6, 94, 30, 12, 22, 22, 5, 1, 1),
            _mkEnemy('西台副将桃豹', 'lancer', '西台守帅·副将', 3, 3, 158, 36, 20, 16, 18, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('重铠护粮长矛', 'lancer', '精锐重矛', 9, 2, 126, 33, 19, 14, 12, 4, 1, 1),
            _mkEnemy('随军祈火巫师', 'mage', '胡巫祭司', 10, 2, 98, 33, 13, 15, 16, 4, 1, 2, { magicAttack: true }),
            _mkEnemy('运粮总管刘夜堂', 'cavalry', '汴水督粮主帅', 9, 1, 210, 40, 21, 17, 20, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '韩潜（东台虎将）', title: '长槊抗骑先锋', avatar: PORTRAITS.hanqian, text: '大帅妙计！敌兵抢了咱们几袋米，真以为咱们东台粮草吃不完！趁现在刘夜堂的运粮队刚过汴水，看末将挺破虏重槊冲上去夺粮斩将！' }
          ],
          epilogueDialogue: [
            { speaker: '祖逖', title: '留镇河南防线', avatar: PORTRAITS.zuti, text: '桃豹粮绝连夜逃跑了！但山西太原刚送来血书——我结拜兄弟【刘琨】被匈奴王刘虎几万铁骑围困，旦夕可危！我和韩潜必须留守河南防备石虎反扑，墨影、若兰、稚川道长，烦请你们三人连夜翻太行山救出刘琨！（※祖逖与韩潜留镇河南，下一关不随队出战）' }
          ]
        },

        // ===== 第5关（卷五 · 18x14 风雪晋阳内外夹击战） =====
        {
          id: 5, commanderId: 'liukun',
          mapCoords: { x: 0.43, y: 0.24, city: '山西·晋阳孤城' },
          title: '第五卷：千里救友·风雪晋阳',
          era: '公元316年冬 · 山西太原（晋阳）风雪瓮城（18×14大型战场）',
          weather: 'snow', weatherLabel: '祖逖韩潜留守河南 · 刘琨白马参战',
          bossName: '匈奴铁骑王刘虎', heroesText: '在队4人：刘琨（本关主帅！） · 墨影 · 苏若兰 · 葛洪',
          synopsis: '祖逖与韩潜留守河南，墨影三人冒暴风雪驰援晋阳！并州刺史【刘琨】月夜登城吹响胡笳动摇匈奴军心，黎明跨白马挺银枪杀出孤城，还可催动东北角【奇门雷坛】天雷轰击铁骑！',
          storyIntro: [
            '遵照军令，祖逖与韩潜留守河南牵制石虎，墨影、苏若兰、葛洪三人翻越冰封的太行山赶赴山西晋阳。',
            '城内主帅正是祖逖少时“闻鸡起舞”的挚友【刘琨】（本关作为主帅参战！）。面对匈奴王刘虎的重重铁骑，刘琨昨夜登楼吹奏胡笳瓦解敌军斗志，此刻开城门跃马挺枪冲阵，与城外赶到的墨影三人里应外合！'
          ],
          objective: '内外夹击！善用刘琨抗骑长枪与城外【奇门雷坛】，击败十三队胡骑及【匈奴王刘虎】！',
          rewardGold: 600,
          map: _buildStrategicMap(18, 14, 'snow_citadel'),
          allies: [
            { heroId: 'liukun', x: 8, z: 8 }, { heroId: 'suruolan', x: 10, z: 7 },
            { heroId: 'moying', x: 3, z: 10 }, { heroId: 'gehong', x: 14, z: 10 }
          ],
          enemies: [
            _mkEnemy('铁弗重甲骑', 'cavalry', '重铠突骑', 5, 5, 126, 34, 19, 15, 14, 5, 1, 1, { isMounted: true }),
            _mkEnemy('铁弗重甲骑', 'cavalry', '重铠突骑', 12, 5, 126, 34, 19, 15, 14, 5, 1, 1, { isMounted: true }),
            _mkEnemy('朔方恶狼骑', 'cavalry', '疾风掠骑', 7, 3, 122, 33, 18, 17, 15, 5, 1, 1, { isMounted: true }),
            _mkEnemy('朔方恶狼骑', 'cavalry', '疾风掠骑', 10, 3, 122, 33, 18, 17, 15, 5, 1, 1, { isMounted: true }),
            _mkEnemy('鲜卑神弓骑', 'archer', '游骑射手', 4, 3, 96, 30, 12, 18, 16, 5, 1, 3),
            _mkEnemy('鲜卑神弓骑', 'archer', '游骑射手', 13, 3, 96, 30, 12, 18, 16, 5, 1, 3),
            _mkEnemy('破城巨锤兵', 'berserker', '攻城猛士', 8, 5, 134, 36, 16, 13, 18, 4, 1, 1),
            _mkEnemy('破城巨锤兵', 'berserker', '攻城猛士', 9, 5, 134, 36, 16, 13, 18, 4, 1, 1),
            _mkEnemy('雪原鬼影刺客', 'ninja', '夜袭死士', 2, 6, 98, 32, 12, 23, 24, 5, 1, 1),
            _mkEnemy('雪原鬼影刺客', 'ninja', '夜袭死士', 15, 6, 98, 32, 12, 23, 24, 5, 1, 1),
            _mkEnemy('黑风大萨满', 'mage', '妖雷祭司', 8, 2, 106, 35, 13, 16, 16, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('刘虎左贤偏将', 'lancer', '王帐重矛副帅', 7, 1, 155, 37, 21, 16, 18, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('匈奴王刘虎', 'cavalry', '围城铁骑主帅', 9, 1, 225, 42, 23, 18, 22, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '刘琨（并州枪神）', title: '白马银枪 · 孤城主帅', avatar: PORTRAITS.liukun, text: '好兄弟，风雪千里来援，刘某感激不尽！东北角有一座上古【奇门雷坛】，派人站上去催动就能引落天雷轰炸全图强敌！随我挺枪破阵！' }
          ],
          epilogueDialogue: [
            { speaker: '刘琨（留守告别）', title: '誓守并州北疆', avatar: PORTRAITS.liukun, text: '晋阳解围了！墨影，我身为并州牧必须留守北方拖住鲜卑主力，不能随你们回河南了。前头太行山峡谷有敌军追兵拦截，韩潜已率军赶到谷口接应你们，保重！（※刘琨留守并州正式离队）' }
          ]
        },

        // ===== 第6关（卷六 · 奇关③：太行天险·连环猛火油坛绝谷伏击战 18x14） =====
        {
          id: 6, commanderId: 'moying',
          mapCoords: { x: 0.46, y: 0.40, city: '太行·绝谷奇关' },
          title: '第六卷【奇关】：太行天险·烈火绝谷',
          era: '公元317年春 · 太行山一线天狭谷（连环油坛火攻奇关）',
          weather: 'embers', weatherLabel: '刘琨留守离队 · 韩潜接应引爆火谷',
          bossName: '鲜卑追击万夫长', heroesText: '在队4人：墨影 · 韩潜 · 苏若兰 · 葛洪',
          synopsis: '【峡谷火攻奇关】告别留守山西的刘琨后，墨影一行南归途经太行一线天，遭遇鲜卑铁骑尾随追杀！前来接应的【韩潜】已在狭长山谷连埋六口【猛火油坛】，诱敌深入引爆连环火海，把十余队追兵烧个人仰马翻！',
          storyIntro: [
            '挥别孤守山西的刘琨，墨影、苏若兰、葛洪踏上南归河南之路，不料鲜卑万夫长率大批轻重铁骑紧追不舍，企图在太行山道截杀援军。',
            '危急时刻，奉祖逖之命北上接应的猛将【韩潜】已在太行山“一线天”绝谷两侧埋下了整整六座【猛火油坛】！两边是高不可攀的悬崖峭壁，敌军骑兵只能挤在中间谷道推进——正是关门放火的绝佳奇关！'
          ],
          objective: '引诱追兵进入太行狭谷，连续引爆【猛火油坛】火烧铁骑，斩杀【鲜卑追击万夫长】！',
          rewardGold: 620,
          map: _buildStrategicMap(18, 14, 'canyon_oil_traps'),
          allies: [
            { heroId: 'moying', x: 8, z: 10 }, { heroId: 'hanqian', x: 9, z: 10 },
            { heroId: 'suruolan', x: 7, z: 11 }, { heroId: 'gehong', x: 10, z: 11 }
          ],
          enemies: [
            _mkEnemy('追风先锋骑', 'cavalry', '鲜卑轻骑', 7, 5, 124, 34, 18, 17, 14, 5, 1, 1, { isMounted: true }),
            _mkEnemy('追风先锋骑', 'cavalry', '鲜卑轻骑', 10, 5, 124, 34, 18, 17, 14, 5, 1, 1, { isMounted: true }),
            _mkEnemy('峡谷重斧兵', 'berserker', '破甲狂兵', 8, 4, 136, 37, 17, 14, 18, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('峡谷重斧兵', 'berserker', '破甲狂兵', 9, 4, 136, 37, 17, 14, 18, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('崖顶狙击弓手', 'archer', '强弓神射', 5, 3, 102, 33, 13, 18, 18, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('崖顶狙击弓手', 'archer', '强弓神射', 12, 3, 102, 33, 13, 18, 18, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('塞北长槊骑', 'lancer', '精锐枪骑', 6, 2, 132, 36, 20, 16, 15, 5, 1, 1, { isMounted: true }),
            _mkEnemy('塞北长槊骑', 'lancer', '精锐枪骑', 11, 2, 132, 36, 20, 16, 15, 5, 1, 1, { isMounted: true }),
            _mkEnemy('暗夜追魂忍', 'ninja', '索命死士', 8, 2, 108, 35, 14, 24, 25, 5, 1, 1),
            _mkEnemy('黑水巫祭', 'mage', '咒术师', 10, 2, 106, 36, 14, 16, 16, 4, 1, 2, { magicAttack: true }),
            _mkEnemy('鲜卑追击万夫长', 'berserker', '追击主帅', 9, 1, 232, 43, 23, 18, 24, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '韩潜', title: '设伏接应', avatar: PORTRAITS.hanqian, text: '墨兄弟，刘琨将军高义留守山西，咱们绝不能辜负他！你看谷道里那六口红油坛，等鲜卑骑兵一扎堆，咱们引爆油坛配合若兰的火箭，叫这山谷变成炼狱火海！' }
          ],
          epilogueDialogue: [
            { speaker: '墨影', title: '班师回豫', avatar: PORTRAITS.moying, text: '烧得痛快！追兵全灭，快赶回河南大营与祖逖大帅会合，准备饮马黄河！' }
          ]
        },

        // ===== 第7关（卷七 · 18x14 黄河古渡·浚仪会师大捷） =====
        {
          id: 7, commanderId: 'zuti',
          mapCoords: { x: 0.49, y: 0.52, city: '开封·浚仪古渡' },
          title: '第七卷：饮马黄河·浚仪破阵',
          era: '公元319年 · 河南开封（浚仪）黄河大渡口（祖逖五将全盛之战）',
          weather: 'rain', weatherLabel: '祖逖全盛北伐 · 五虎饮马黄河',
          bossName: '石虎帐下大都督', heroesText: '在队5人：祖逖 · 韩潜 · 墨影 · 苏若兰 · 葛洪',
          synopsis: '墨影与韩潜凯旋归建，祖逖北伐军迎来最辉煌的全盛时刻！五将齐出猛攻黄河古渡，大破石虎五万主力，将黄河以南失地尽数收复！（这也是祖逖病倒前的最后一战，珍惜统帅上阵荣光！）',
          storyIntro: [
            '墨影小队从太行山凯旋归来，与坐镇河南的祖逖正式合兵一处！经过数年苦战，祖逖劝课农桑、爱兵如子，黄河以南百姓争相参军，北伐大军士气如虹。',
            '石虎不甘心失败，亲派麾下大都督率领五万重甲大军压向浚仪黄河渡口。祖逖、韩潜、墨影、苏若兰、葛洪五将全员披挂上阵，誓要一战荡平河南群寇，兵临黄河南岸！'
          ],
          objective: '五将全盛出击！突破黄河渡口敌阵，斩杀【石虎帐下大都督】！',
          rewardGold: 660,
          map: _buildStrategicMap(18, 14, 'river_twin_bridges'),
          allies: [
            { heroId: 'zuti', x: 5, z: 9 }, { heroId: 'hanqian', x: 6, z: 8 },
            { heroId: 'moying', x: 12, z: 8 }, { heroId: 'suruolan', x: 11, z: 9 }, { heroId: 'gehong', x: 8, z: 10 }
          ],
          enemies: [
            _mkEnemy('襄国铁甲步兵', 'sword', '精锐重步', 5, 5, 118, 33, 17, 14, 12, 4, 1, 1),
            _mkEnemy('襄国铁甲步兵', 'sword', '精锐重步', 12, 5, 118, 33, 17, 14, 12, 4, 1, 1),
            _mkEnemy('羯赵具装骑', 'cavalry', '重铠铁骑', 4, 4, 136, 36, 20, 16, 15, 5, 1, 1, { isMounted: true }),
            _mkEnemy('羯赵具装骑', 'cavalry', '重铠铁骑', 13, 4, 136, 36, 20, 16, 15, 5, 1, 1, { isMounted: true }),
            _mkEnemy('渡口床弩手', 'archer', '破甲强弩', 6, 3, 106, 34, 13, 18, 18, 4, 1, 3),
            _mkEnemy('渡口床弩手', 'archer', '破甲强弩', 11, 3, 106, 34, 13, 18, 18, 4, 1, 3),
            _mkEnemy('碎甲巨锤手', 'berserker', '狂战力士', 8, 4, 145, 38, 18, 14, 20, 4, 1, 1),
            _mkEnemy('碎甲巨锤手', 'berserker', '狂战力士', 9, 4, 145, 38, 18, 14, 20, 4, 1, 1),
            _mkEnemy('暗河水鬼刺客', 'ninja', '渡水杀手', 7, 2, 112, 36, 14, 24, 25, 5, 1, 1),
            _mkEnemy('暗河水鬼刺客', 'ninja', '渡水杀手', 10, 2, 112, 36, 14, 24, 25, 5, 1, 1),
            _mkEnemy('护帅重矛偏将', 'lancer', '中军副将', 7, 1, 165, 39, 22, 16, 18, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('血祭大巫师', 'mage', '随军国师', 10, 1, 118, 38, 15, 16, 18, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('石虎帐下大都督', 'berserker', '河南敌军总帅', 8, 1, 248, 45, 24, 18, 24, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '祖逖', title: '收复河南失地', avatar: PORTRAITS.zuti, text: '将士们，打赢这一仗，黄河以南便尽归汉土！明年开春，咱们便渡过黄河直捣洛阳与河北！' }
          ],
          epilogueDialogue: [
            { speaker: '葛洪', title: '不祥急报', avatar: PORTRAITS.gehong, text: '大帅慢喜……北方刚传来噩耗，孤守山西的刘琨将军终因弹尽粮绝殉国了；更可恨的是，江南皇帝司马睿竟派外行京官戴渊来强夺大帅的兵权！！' },
            { speaker: '祖逖（悲愤吐血）', title: '急怒攻心病倒', avatar: PORTRAITS.zuti, text: '越石兄走了……朝廷又要自毁长城……噗——！！（祖逖急火攻心口吐鲜血，重病卧床于雍丘后营，再也无法披甲上阵！）' }
          ]
        },

        // ===== 第8关（卷八 · 20x14 虎牢托孤与救下十岁孩童小冉闵） =====
        {
          id: 8, commanderId: 'moying',
          mapCoords: { x: 0.40, y: 0.56, city: '成皋·虎牢雄关' },
          title: '第八卷：自毁长城·虎牢托孤',
          era: '公元321年秋 · 河南虎牢关险道（救下十岁孤儿小冉闵）',
          weather: 'embers', weatherLabel: '祖逖病卧后营逝世 · 救十岁小冉闵',
          bossName: '石虎亲卫大统领', heroesText: '在队4人：墨影 · 韩潜 · 苏若兰 · 葛洪',
          synopsis: '刘琨已殉国，祖逖遭夺权吐血卧床后营无法上阵！石虎趁机猛扑虎牢关，墨影与韩潜代掌帅印死守雄关，并在关外乱军死人堆里救下了年仅十岁的孤儿【小冉闵】（孩童形象登场，绝不提前变大将）！',
          storyIntro: [
            '公元321年秋，刘琨已牺牲于北方，而五十六岁的祖逖因东晋朝廷猜忌夺权、加上朝廷内乱将起，悲愤吐血重病卧床于雍丘后营（本关祖逖卧病在床，不在战场上）。',
            '石虎闻讯大喜，倾巢猛扑战略咽喉虎牢关！墨影含泪接过帅印，率韩潜、苏若兰、葛洪四人死守关隘。开战前，韩潜在关外难民死人堆里救起了一个攥着断矛一声不吭的十岁小男孩——【小冉闵】，将他安置在后营帐篷里保护起来。'
          ],
          objective: '死守虎牢关峡谷（可引爆关前油坛），击退十四队精兵并斩杀【石虎亲卫大统领】！',
          rewardGold: 700,
          map: _buildStrategicMap(20, 14, 'hulao_grand_pass'),
          allies: [
            { heroId: 'moying', x: 9, z: 9 }, { heroId: 'hanqian', x: 10, z: 9 },
            { heroId: 'suruolan', x: 4, z: 7 }, { heroId: 'gehong', x: 9, z: 10 }
          ],
          enemies: [
            _mkEnemy('后赵破关巨斧兵', 'berserker', '重甲狂兵', 7, 5, 142, 38, 19, 14, 18, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('后赵破关巨斧兵', 'berserker', '重甲狂兵', 12, 5, 142, 38, 19, 14, 18, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('石氏金帐重骑', 'cavalry', '精锐具装骑', 8, 4, 146, 38, 21, 16, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('石氏金帐重骑', 'cavalry', '精锐具装骑', 11, 4, 146, 38, 21, 16, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('襄国神臂弩手', 'archer', '破甲强弩', 5, 3, 112, 35, 14, 18, 20, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('襄国神臂弩手', 'archer', '破甲强弩', 14, 3, 112, 35, 14, 18, 20, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('虎牢攀崖死士', 'ninja', '越城暗卫', 4, 4, 116, 37, 15, 24, 25, 5, 1, 1),
            _mkEnemy('虎牢攀崖死士', 'ninja', '越城暗卫', 15, 4, 116, 37, 15, 24, 25, 5, 1, 1),
            _mkEnemy('黑甲长槊营将', 'lancer', '前锋偏将', 9, 3, 168, 40, 22, 16, 18, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('黑甲长槊营将', 'lancer', '前锋偏将', 10, 3, 168, 40, 22, 16, 18, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('赤炼妖火国师', 'mage', '随军祭司', 8, 2, 122, 39, 15, 16, 18, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('赤炼妖火国师', 'mage', '随军祭司', 11, 2, 122, 39, 15, 16, 18, 4, 1, 2, { magicAttack: true }),
            _mkEnemy('石虎亲卫大统领', 'lancer', '攻关总指挥·主帅', 9, 1, 265, 46, 25, 19, 24, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '韩潜', title: '守关枪骑猛将', avatar: PORTRAITS.hanqian, text: '墨兄弟，祖大帅病倒在后营起不来床，这虎牢雄关全靠咱们四个顶住了！刚才我在关外救回一个十岁的小娃叫冉闵，手攥着断木矛死不松手！' },
            { speaker: '十岁少年·小冉闵', title: '关外获救的十岁孤儿', avatar: PORTRAITS.youngRanmin, text: '叔叔，我不哭！等我长大了，我要拿最重的双刃大戟把害死乡亲们的强盗统统杀光！' },
            { speaker: '墨影', title: '代掌前线帅剑', avatar: PORTRAITS.moying, text: '好孩子，先去后营帐篷躲好！韩大哥、师妹、道长，咱们誓死守住虎牢关！' }
          ],
          midBattleTrigger: {
            turn: 2, buffAllies: true,
            lines: [
              { speaker: '苏若兰', title: '悲痛急报', avatar: PORTRAITS.suruolan, text: '墨师兄……后方雍丘大营传来噩耗……祖大帅望着北方黄河，含恨病逝了！！中原百姓如丧考妣啊！！' },
              { speaker: '墨影', title: '血泪怒吼', avatar: PORTRAITS.moying, text: '祖大帅——！！全军听令，化悲痛为雷霆，杀尽眼前敌寇祭奠大帅在天之灵！（※全军战意与真气瞬间回满、攻击暴涨！）' }
            ]
          },
          epilogueDialogue: [
            { speaker: '墨影', title: '护民撤退', avatar: PORTRAITS.moying, text: '守住虎牢关了！可恨江南朝廷见大帅去世，竟强令大军撤回淮南……石虎大军趁机疯狂反扑，咱们必须在淮水布下奇门石阵掩护十万百姓南撤！' }
          ]
        },

        // ===== 第9关（卷九 · 奇关④：淮水悲歌·八卦奇门雷阵断后战 18x14） =====
        {
          id: 9, commanderId: 'moying',
          mapCoords: { x: 0.54, y: 0.68, city: '淮北·八阵奇关' },
          title: '第九卷【奇关】：淮水悲歌·奇门断后',
          era: '公元322年 · 淮北古战场八卦石阵（韩潜壮烈断后谢幕·上部完）',
          weather: 'rain', weatherLabel: '奇关：四方八卦雷坛 + 韩潜断后离队',
          bossName: '后赵追剿铁浮屠帅', heroesText: '在队4人：墨影 · 韩潜（本关后断后离队） · 苏若兰 · 葛洪',
          synopsis: '【上部终章奇关】为掩护河南百姓安全退过淮水，葛洪在古战场布下四座【奇门雷坛】！只要派人踏上雷坛催动阵眼，就能连续降下天雷重创追兵！战后猛将【韩潜】主动留下断后谢幕，十岁小冉闵接过剑穗失散北方……',
          storyIntro: [
            '祖逖病逝后，北伐大局急转直下，后赵铁骑全线南压。为了给十万扶老携幼渡淮河的百姓争取最后一天时间，墨影、韩潜、苏若兰、葛洪四人主动留在北岸断后！',
            '葛洪依武侯遗法布下了四座泛着紫电蓝光的【奇门雷坛】——派任意武将站上雷坛点击【催动雷坛】，即可引下天雷无视距离轰炸全场血量最高的三名强敌！善用四座雷坛击溃追兵！'
          ],
          objective: '抢占四方【奇门雷坛】天雷破敌，击退追兵主帅【后赵追剿铁浮屠帅】掩护百姓渡河！',
          rewardGold: 750,
          map: _buildStrategicMap(18, 14, 'bagua_thunder_maze'),
          allies: [
            { heroId: 'moying', x: 8, z: 9 }, { heroId: 'hanqian', x: 9, z: 9 },
            { heroId: 'gehong', x: 8, z: 10 }, { heroId: 'suruolan', x: 9, z: 10 }
          ],
          enemies: [
            _mkEnemy('追剿铁甲骑', 'cavalry', '后赵精骑', 4, 4, 148, 39, 21, 16, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('追剿铁甲骑', 'cavalry', '后赵精骑', 13, 4, 148, 39, 21, 16, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('追剿铁甲骑', 'cavalry', '后赵精骑', 7, 3, 148, 39, 21, 16, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('追剿铁甲骑', 'cavalry', '后赵精骑', 10, 3, 148, 39, 21, 16, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('破阵开山斧', 'berserker', '重甲斧手', 6, 5, 152, 40, 19, 14, 18, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('破阵开山斧', 'berserker', '重甲斧手', 11, 5, 152, 40, 19, 14, 18, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('强弩压制手', 'archer', '远程重弩', 3, 3, 116, 36, 14, 19, 20, 4, 1, 3),
            _mkEnemy('强弩压制手', 'archer', '远程重弩', 14, 3, 116, 36, 14, 19, 20, 4, 1, 3),
            _mkEnemy('破阵暗影卫', 'ninja', '后赵刺客', 2, 6, 120, 38, 15, 25, 26, 5, 1, 1),
            _mkEnemy('破阵暗影卫', 'ninja', '后赵刺客', 15, 6, 120, 38, 15, 25, 26, 5, 1, 1),
            _mkEnemy('妖雷破阵师', 'mage', '随军国师', 8, 2, 126, 40, 16, 17, 18, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('铁骑副督统', 'lancer', '先锋副帅', 10, 2, 175, 42, 23, 17, 20, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('后赵追剿铁浮屠帅', 'berserker', '南征铁骑主帅', 9, 1, 278, 48, 26, 19, 25, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '葛洪', title: '奇门八阵', avatar: PORTRAITS.gehong, text: '东西南北四座蓝光高台便是贫道布下的【奇门雷坛】！快分兵占领雷坛引天雷轰炸重骑，为渡河百姓争取生机！' }
          ],
          epilogueDialogue: [
            { speaker: '韩潜（断后诀别）', title: '横槊断桥掩护', avatar: PORTRAITS.hanqian, text: '百姓们全都平安过河了！墨兄弟，敌军后续十万大军到了，我韩潜是祖大帅带出来的兵，今天我就死守这座北岸石堡替你们断后——快走，把北伐的火种留下去！！（※韩潜壮烈断后离队，佩兵自动传承归库）' },
            { speaker: '墨影', title: '赠剑穗诀别小冉闵', avatar: PORTRAITS.moying, text: '韩大哥——！！……乱兵冲断了浮桥，小冉闵，接住这枚祖大帅的剑穗！不管将来流落何方，忍辱负重活下去、练出一身惊天本事，我一定去北方找你！' },
            { speaker: '十岁少年·小冉闵', title: '死死攥紧剑穗的孤儿', avatar: PORTRAITS.youngRanmin, text: '恩公叔叔！我冉闵对天发誓，只要我不死，将来定叫这帮强盗血债血偿！！' }
          ]
        },

        // ===== 第10关（卷十 · 廿九年后 · 20x15 邺城凤阳门惊雷起义） =====
        {
          id: 10, commanderId: 'ranmin',
          mapCoords: { x: 0.56, y: 0.42, city: '河北·邺城惊雷' },
          title: '第十卷：隐忍卅年·邺城惊雷',
          era: '公元350年（二十九年后）· 河北邺城三重宫门（20×15大型巷战）',
          weather: 'rain', weatherLabel: '39岁成年冉闵觉醒 · 太宰李农入队',
          bossName: '叛军统领孙伏都', heroesText: '在队5人：冉闵（成年战神！）· 李农（新加入！）· 墨影 · 苏若兰 · 葛洪',
          synopsis: '【下部开启·二十九年后】祖逖、刘琨、韩潜早已化作千古忠魂；当年虎牢关的十岁孤儿【冉闵】，如今已长成三十九岁、跨朱龙马执双刃戟的盖世战神！他联手汉人太宰【李农】与白发墨影，夜破邺城三重宫门！',
          storyIntro: [
            '整整二十九年过去了！前辈英雄祖逖、刘琨、韩潜早已长眠九泉；当年的青年游侠墨影，如今也成了两鬓斑白的老剑客。',
            '而当年那个攥着断木矛的十岁孤儿【冉闵】，在仇人石虎军中隐忍二十九年，终于长成了身高八尺、勇冠三军的第一战神（成年冉闵本关正式参战，自带杀敌再动神技【浴血连斩】与毁天灭地【朱龙噬天】！）。',
            '公元350年暴君石虎死后诸子内乱，禁军统领孙伏都密谋夜袭屠杀冉闵与汉人将士。白发墨影、苏若兰、葛洪夜入邺城送来祖逖遗剑，重将【李农】（本关同步入队！）率玄甲枪骑响应，五人连破凤阳门三重瓮城！'
          ],
          objective: '操控觉醒战神【冉闵】与【李农】连破三重宫门，斩杀禁军叛首【孙伏都】！',
          rewardGold: 820,
          map: _buildStrategicMap(20, 15, 'imperial_gates'),
          allies: [
            { heroId: 'ranmin', x: 9, z: 12 }, { heroId: 'linong', x: 10, z: 12 },
            { heroId: 'moying', x: 8, z: 13 }, { heroId: 'suruolan', x: 11, z: 13 }, { heroId: 'gehong', x: 9, z: 13 }
          ],
          enemies: [
            _mkEnemy('凤阳门重矛卫', 'lancer', '第一重门卫', 8, 10, 155, 40, 22, 16, 16, 4, 1, 1),
            _mkEnemy('凤阳门重矛卫', 'lancer', '第一重门卫', 11, 10, 155, 40, 22, 16, 16, 4, 1, 1),
            _mkEnemy('王城巡逻铁骑', 'cavalry', '禁卫突骑', 5, 8, 158, 41, 22, 17, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('王城巡逻铁骑', 'cavalry', '禁卫突骑', 14, 8, 158, 41, 22, 17, 16, 5, 1, 1, { isMounted: true }),
            _mkEnemy('宫墙神臂弩手', 'archer', '瓮城强弩', 6, 7, 124, 38, 15, 19, 20, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('宫墙神臂弩手', 'archer', '瓮城强弩', 13, 7, 124, 38, 15, 19, 20, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('禁宫暗影死士', 'ninja', '贴身暗卫', 3, 6, 128, 40, 16, 26, 28, 5, 1, 1),
            _mkEnemy('禁宫暗影死士', 'ninja', '贴身暗卫', 16, 6, 128, 40, 16, 26, 28, 5, 1, 1),
            _mkEnemy('金殿巨斧力士', 'berserker', '宫门悍将', 8, 5, 168, 43, 21, 15, 20, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('金殿巨斧力士', 'berserker', '宫门悍将', 11, 5, 168, 43, 21, 15, 20, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('羯族大巫师', 'mage', '宫廷妖师', 7, 2, 134, 42, 16, 17, 18, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('孙伏都副统领呼延盛', 'cavalry', '禁军副帅', 12, 2, 192, 44, 24, 18, 22, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('叛军统领孙伏都', 'berserker', '禁军总管·主帅', 9, 1, 295, 50, 27, 20, 26, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '墨影（白发老剑客）', title: '守剑二十九载', avatar: PORTRAITS.moying, text: '二十九年了！当年虎牢关那个十岁娃娃，如今果真长成了威震天下的盖世猛将！冉闵，祖大帅留下的太阿剑穗今日物归原主！' },
            { speaker: '冉闵（成年战神）', title: '武悼天王 · 浴血连斩', avatar: PORTRAITS.ranmin, text: '恩公！！这二十九年我日夜磨砺双刃矛与钩戟，就等今夜掀翻这人间地狱！李农兄，随我撞碎三重宫门，诛杀孙伏都！' },
            { speaker: '李农（新入队）', title: '冉魏太宰 · 玄甲枪帅', avatar: PORTRAITS.linong, text: '末将玄甲枪骑愿为天王前驱！杀进内城！' }
          ],
          epilogueDialogue: [
            { speaker: '李农', title: '急报残敌据守三台', avatar: PORTRAITS.linong, text: '孙伏都伏诛了！但他的余党逃上了城西北固若金汤的【铜雀、金虎、冰井三台】，居高临下架起机关连弩负隅顽抗，咱们必须一鼓作气拔掉三台！' }
          ]
        },

        // ===== 第11关（卷十一 · 奇关⑤：血战铜雀·三台雷枢机关城 20x15） =====
        {
          id: 11, commanderId: 'ranmin',
          mapCoords: { x: 0.54, y: 0.36, city: '邺北·铜雀三台' },
          title: '第十一卷【奇关】：血战铜雀·火海破机',
          era: '公元350年春 · 邺城西北铜雀三台机关要塞（攻台夺枢奇关）',
          weather: 'embers', weatherLabel: '奇关：东西两台雷枢 + 中央铜雀宝库',
          bossName: '铜雀台死士统帅张贺度', heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
          synopsis: '【攻城机关奇关】曹操当年修建的铜雀、金虎、冰井三座巨型高台被叛军改造成连环机关城！东西两台设有【奇门雷坛】，中央铜雀台藏有【皇家武库辎重】——先引爆台下油坛烧毁鹿角，再派奇兵登台反客为主！',
          storyIntro: [
            '孙伏都残部联合石氏死忠将领【张贺度】，据守邺城西北险峻无比的铜雀、金虎、冰井三座高台，企图居高临下用强弓劲弩射杀义军。',
            '墨影夜探发现：金虎台与冰井台顶各设有一座【奇门雷坛】，一旦派轻功高强的刺客或骑兵冲上两侧高台反控雷坛，就能用天雷反过来轰炸中央铜雀台；夺下中央铜雀台的【皇家武库辎重】更能大发横财购买传世神兵！'
          ],
          objective: '攻占东西高台反控【雷坛】并夺取中央【铜雀辎重】，斩杀【张贺度】！',
          rewardGold: 880,
          map: _buildStrategicMap(20, 15, 'three_towers_mechanism'),
          allies: [
            { heroId: 'ranmin', x: 9, z: 12 }, { heroId: 'linong', x: 10, z: 12 },
            { heroId: 'moying', x: 4, z: 11 }, { heroId: 'suruolan', x: 15, z: 11 }, { heroId: 'gehong', x: 9, z: 13 }
          ],
          enemies: [
            _mkEnemy('金虎台神射督', 'archer', '西台强弩', 4, 4, 132, 41, 16, 20, 22, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('金虎台重盾卫', 'lancer', '守台重矛', 5, 5, 162, 42, 24, 15, 16, 4, 1, 1),
            _mkEnemy('冰井台神射督', 'archer', '东台强弩', 15, 4, 132, 41, 16, 20, 22, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('冰井台重盾卫', 'lancer', '守台重矛', 14, 5, 162, 42, 24, 15, 16, 4, 1, 1),
            _mkEnemy('台下铁甲突骑', 'cavalry', '巡城重骑', 7, 7, 165, 43, 23, 17, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('台下铁甲突骑', 'cavalry', '巡城重骑', 12, 7, 165, 43, 23, 17, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('铜雀飞檐刺客', 'ninja', '暗影死士', 3, 7, 135, 42, 16, 27, 28, 5, 1, 1),
            _mkEnemy('铜雀飞檐刺客', 'ninja', '暗影死士', 16, 7, 135, 42, 16, 27, 28, 5, 1, 1),
            _mkEnemy('护台碎石锤兵', 'berserker', '巨锤力士', 8, 5, 175, 45, 22, 15, 20, 4, 1, 1),
            _mkEnemy('护台碎石锤兵', 'berserker', '巨锤力士', 11, 5, 175, 45, 22, 15, 20, 4, 1, 1),
            _mkEnemy('冰井玄冥妖师', 'mage', '寒冰萨满', 10, 4, 140, 44, 17, 18, 20, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('铜雀副帅石冲', 'cavalry', '叛军王族副帅', 8, 2, 205, 46, 25, 18, 22, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('死士统帅张贺度', 'berserker', '铜雀三台主帅', 10, 1, 315, 52, 28, 20, 26, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '墨影（白发老剑客）', title: '洞察机关', avatar: PORTRAITS.moying, text: '天王请看！左右两座高台上各有【奇门雷坛】，我轻功穿高台只耗1点移动力，让我先绕上去夺下雷坛，用天雷劈烂中台守军！' }
          ],
          epilogueDialogue: [
            { speaker: '冉闵', title: '威震河北', avatar: PORTRAITS.ranmin, text: '铜雀三台荡平，正式建号大魏！探马急报——襄国伪帝刘显亲率十万铁骑围攻常山郡，常山太守苏彦派人血书求救，咱们立刻点齐精骑驰援常山！' }
          ]
        },

        // ===== 第12关（卷十二 · 20x15 常山旷野铁骑大对决） =====
        {
          id: 12, commanderId: 'ranmin',
          mapCoords: { x: 0.50, y: 0.28, city: '河北·常山郡' },
          title: '第十二卷：千里驰援·常山破围',
          era: '公元351年 · 河北正定（常山）苍茫平野（20×15铁骑野战）',
          weather: 'snow', weatherLabel: '八千救常山 · 旷野硬撼十四队铁骑',
          bossName: '襄国大司马王朗', heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
          synopsis: '《十六国春秋》名战！伪帝刘显遣大司马王朗率重兵猛攻常山，冉闵与李农率八千精骑顶风冒雪星夜驰援，在常山城下与十四支敌军铁骑展开硬碰硬的野战大冲杀！',
          storyIntro: [
            '建国之初百废待兴，盘踞在襄国的刘显趁机称帝，派大司马【王朗】率领铺天盖地的铁骑围攻北边的常山郡。',
            '冉闵二话不说，留太子守邺城，亲率八千铁骑与李农、墨影、苏若兰、葛洪顶着寒风疾驰百里赶到常山城外！正面十四队强悍敌骑列成雁行大阵，正是检验全军神兵与高阶绝招的大战！'
          ],
          objective: '正面击穿十四队敌军铁骑雁行阵，斩杀敌军主帅【襄国大司马王朗】！',
          rewardGold: 940,
          map: _buildStrategicMap(20, 15, 'snow_citadel'),
          allies: [
            { heroId: 'ranmin', x: 9, z: 11 }, { heroId: 'linong', x: 11, z: 11 },
            { heroId: 'moying', x: 7, z: 11 }, { heroId: 'suruolan', x: 10, z: 9 }, { heroId: 'gehong', x: 9, z: 10 }
          ],
          enemies: [
            _mkEnemy('襄国铁鹰先锋', 'cavalry', '前锋重骑', 5, 5, 168, 44, 23, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('襄国铁鹰先锋', 'cavalry', '前锋重骑', 14, 5, 168, 44, 23, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('雁行左翼枪骑', 'lancer', '精锐长槊', 7, 4, 172, 45, 24, 17, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('雁行右翼枪骑', 'lancer', '精锐长槊', 12, 4, 172, 45, 24, 17, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('塞外雕弓骑', 'archer', '重弓骑射', 4, 3, 136, 42, 16, 20, 22, 5, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('塞外雕弓骑', 'archer', '重弓骑射', 15, 3, 136, 42, 16, 20, 22, 5, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('破城重锤狂士', 'berserker', '巨锤猛将', 8, 5, 182, 47, 22, 15, 22, 4, 1, 1),
            _mkEnemy('破城重锤狂士', 'berserker', '巨锤猛将', 11, 5, 182, 47, 22, 15, 22, 4, 1, 1),
            _mkEnemy('雪夜鬼面刺客', 'ninja', '索命暗卫', 2, 6, 140, 44, 16, 28, 28, 5, 1, 1),
            _mkEnemy('雪夜鬼面刺客', 'ninja', '索命暗卫', 17, 6, 140, 44, 16, 28, 28, 5, 1, 1),
            _mkEnemy('黑帐天雷巫师', 'mage', '大祭司', 8, 2, 146, 46, 18, 18, 20, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('黑帐天雷巫师', 'mage', '大祭司', 11, 2, 146, 46, 18, 18, 20, 4, 1, 2, { magicAttack: true }),
            _mkEnemy('副帅张举', 'lancer', '襄国太尉·副将', 7, 1, 220, 48, 26, 19, 22, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('襄国大司马王朗', 'berserker', '围城十万主帅', 10, 1, 338, 54, 29, 21, 28, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '冉闵', title: '救兵如火', avatar: PORTRAITS.ranmin, text: '王朗小儿敢动常山百姓一根汗毛，我叫他十万大军有来无回！李农护住两翼，看我跨朱龙马直取中军帅旗！' }
          ],
          epilogueDialogue: [
            { speaker: '冉闵', title: '乘胜追击直捣襄国', avatar: PORTRAITS.ranmin, text: '常山之围已解！趁刘显败兵逃回老巢襄国惊魂未定，全军衔枚疾走，今夜直接火烧他的襄国七星连营！' }
          ]
        },

        // ===== 第13关（卷十三 · 奇关⑥：火烧襄国·北斗七星连营奇关 20x15） =====
        {
          id: 13, commanderId: 'ranmin',
          mapCoords: { x: 0.53, y: 0.32, city: '邢台·襄国奇关' },
          title: '第十三卷【奇关】：火烧襄国·七星连营',
          era: '公元352年春 · 河北邢台（襄国）城外七星大营（连营火攻奇关）',
          weather: 'embers', weatherLabel: '奇关：引爆七座油库摧毁敌军回血连营',
          bossName: '襄国伪帝刘显', heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
          synopsis: '【夜袭火攻奇关】伪帝刘显在襄国城外摆下“北斗七星连营”，敌兵站在营寨上每回合大幅回血！但墨影发现每座大营旁都堆放着【猛火油坛】——挨个引爆七座油坛把敌营全烧成烈焰焦土，彻底焚毁襄国老巢！',
          storyIntro: [
            '冉闵大军追奔至后赵旧都襄国城下。伪帝【刘显】依仗七座首尾相连的坚固营寨死守，守军依托营寨每回合源源不断恢复兵力。',
            '墨影与苏若兰趁夜摸清了敌营死穴：每一座营寨旁边都囤积着【猛火油坛】，东北角还藏着刘显搜刮的【皇室军粮宝库】！只要引爆油坛配合火攻绝招，就能将回血营寨周遭统统化为烈焰焦土，一战焚灭刘显政权！'
          ],
          objective: '引爆七星连营旁的【猛火油坛】破敌回血大阵，诛灭伪帝【刘显】！',
          rewardGold: 1020,
          map: _buildStrategicMap(20, 15, 'seven_star_camps'),
          allies: [
            { heroId: 'ranmin', x: 4, z: 12 }, { heroId: 'linong', x: 6, z: 12 },
            { heroId: 'moying', x: 3, z: 11 }, { heroId: 'suruolan', x: 5, z: 13 }, { heroId: 'gehong', x: 7, z: 13 }
          ],
          enemies: [
            _mkEnemy('天枢营守将', 'lancer', '七星营卫', 4, 2, 165, 45, 24, 16, 18, 4, 1, 1),
            _mkEnemy('天璇营守将', 'sword', '七星营卫', 8, 3, 162, 44, 23, 17, 18, 4, 1, 1),
            _mkEnemy('天玑营铁骑', 'cavalry', '护营精骑', 11, 4, 174, 46, 24, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('天权营重锤将', 'berserker', '狂战猛士', 13, 6, 186, 48, 23, 15, 22, 4, 1, 1),
            _mkEnemy('玉衡营强弩督', 'archer', '守营神射', 12, 9, 142, 44, 17, 20, 22, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('开阳营暗影统领', 'ninja', '夜卫首领', 16, 8, 148, 46, 17, 28, 30, 5, 1, 1),
            _mkEnemy('瑶光营大祭司', 'mage', '护国妖师', 15, 5, 150, 47, 18, 18, 20, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('襄国禁卫重骑', 'cavalry', '王城铁骑', 7, 7, 170, 45, 24, 17, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('襄国禁卫重骑', 'cavalry', '王城铁骑', 10, 7, 170, 45, 24, 17, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('御前金瓜武士', 'berserker', '护驾狂兵', 14, 2, 188, 48, 24, 16, 22, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('御前神弓侍卫', 'archer', '王帐神射', 17, 3, 142, 45, 17, 21, 24, 4, 1, 3),
            _mkEnemy('殿前太尉曹伏驹', 'lancer', '襄国副帅', 15, 2, 228, 49, 27, 19, 22, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('襄国伪帝刘显', 'berserker', '僭号伪主·主帅', 16, 1, 355, 56, 30, 21, 28, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '苏若兰', title: '火攻破连营', avatar: PORTRAITS.suruolan, text: '七座敌营旁边全堆着猛火油桶！看我和墨师兄冲过去引爆油桶、倾泻【流星火雨】，今天把襄国七星连营烧成灰烬！' }
          ],
          epilogueDialogue: [
            { speaker: '李农', title: '紧急军情', avatar: PORTRAITS.linong, text: '攻克襄国、诛灭刘显，北方残敌肃清了！但最可怕的强敌来了——辽东鲜卑燕王慕容儁派第一名将【慕容恪】，统率二十万铁甲连环马越过漳水南下了！' }
          ]
        },

        // ===== 第14关（卷十四 · 22x15 漳水争锋·阻击鲜卑先锋三督） =====
        {
          id: 14, commanderId: 'ranmin',
          mapCoords: { x: 0.61, y: 0.34, city: '冀州·漳水古渡' },
          title: '第十四卷：漳水争锋·先挫燕锋',
          era: '公元352年三月 · 冀州漳水双桥渡口（22×15超大型前哨决战）',
          weather: 'rain', weatherLabel: '决战前夕 · 痛击鲜卑三大铁骑先锋',
          bossName: '前燕先锋都督慕容霸', heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
          synopsis: '终局前哨血战！鲜卑少年猛将【慕容霸（慕容垂）】率领十五支精锐前锋强渡漳水。利用22×15巨型河防地形卡住渡桥，先折断鲜卑大军的先锋锐气，攒足黄金打造终极传世神兵迎接廉台决战！',
          storyIntro: [
            '焚毁襄国后将士尚未休整，北边鲜卑前燕的二十万主力已浩浩荡荡杀奔冀州！打头阵的正是年少骁勇的前燕先锋都督【慕容霸】。',
            '漳水湍急，唯有东西两座宽桥可容重骑通行。冉闵与李农当机立断，率军抢占漳水南岸高台，迎头截击慕容霸的十五支先锋精锐——打赢此战整备终极神兵，迎接最后的廉台宿命对决！'
          ],
          objective: '据守漳水双桥，击溃鲜卑十五支先锋军团及都督【慕容霸】！',
          rewardGold: 1150,
          map: _buildStrategicMap(22, 15, 'river_twin_bridges'),
          allies: [
            { heroId: 'ranmin', x: 6, z: 9 }, { heroId: 'linong', x: 7, z: 9 },
            { heroId: 'moying', x: 15, z: 9 }, { heroId: 'suruolan', x: 14, z: 10 }, { heroId: 'gehong', x: 10, z: 10 }
          ],
          enemies: [
            _mkEnemy('龙城具装先锋', 'cavalry', '鲜卑重骑', 6, 5, 178, 47, 25, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('龙城具装先锋', 'cavalry', '鲜卑重骑', 7, 5, 178, 47, 25, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('辽东铁槊骑', 'lancer', '破甲枪骑', 15, 5, 180, 47, 25, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('辽东铁槊骑', 'lancer', '破甲枪骑', 16, 5, 180, 47, 25, 18, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('鲜卑神弓手', 'archer', '控弦精锐', 5, 4, 146, 45, 17, 21, 24, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('鲜卑神弓手', 'archer', '控弦精锐', 17, 4, 146, 45, 17, 21, 24, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('燕王暗影卫', 'ninja', '索命刺客', 10, 5, 152, 46, 18, 28, 30, 5, 1, 1),
            _mkEnemy('燕王暗影卫', 'ninja', '索命刺客', 11, 5, 152, 46, 18, 28, 30, 5, 1, 1),
            _mkEnemy('碎盾开山斧兵', 'berserker', '狂战重兵', 8, 3, 192, 49, 24, 16, 22, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('碎盾开山斧兵', 'berserker', '狂战重兵', 13, 3, 192, 49, 24, 16, 22, 4, 1, 1, { weaponSub: 'axe' }),
            _mkEnemy('白山萨满国师', 'mage', '玄冰巫师', 9, 2, 155, 48, 19, 19, 22, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('白山萨满国师', 'mage', '玄冰巫师', 12, 2, 155, 48, 19, 19, 22, 4, 1, 2, { magicAttack: true }),
            _mkEnemy('左翼都督慕容评', 'lancer', '前燕王叔·副帅', 7, 2, 240, 50, 28, 19, 24, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('右翼都督阳骛', 'cavalry', '前燕宿将·副帅', 14, 2, 240, 50, 28, 19, 24, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('先锋都督慕容霸', 'berserker', '鲜卑少年战神·主帅', 11, 1, 375, 58, 31, 23, 30, 5, 1, 1, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '冉闵', title: '横戟漳水', avatar: PORTRAITS.ranmin, text: '鲜卑小儿以为人多就能吓住我大魏儿郎？打残这支先锋，再去【军帐】把最好的传世神兵全都披挂上，去廉台跟慕容恪决一死战！' }
          ],
          epilogueDialogue: [
            { speaker: '冉闵', title: '奔赴廉台终极决战', avatar: PORTRAITS.ranmin, text: '慕容霸败退！前方河北廉台旷野，慕容恪已经用粗铁索把五千重甲铁骑锁成“铁甲连环马”摆开了决战大阵——诸位生死兄弟，随我迎战最后一关！' }
          ]
        },

        // ===== 第15关（卷十五 · 大结局 · 22x16 决战廉台·十八军团逆天改命！） =====
        {
          id: 15, commanderId: 'ranmin',
          mapCoords: { x: 0.72, y: 0.25, city: '河北·廉台终战' },
          title: '第十五卷【终章】：决战廉台·逆天改命',
          era: '公元352年四月 · 河北廉台旷野史诗大决战（22×16巨型终局战场）',
          weather: 'embers', weatherLabel: '终极十八敌阵 · 雷坛火油齐发逆天改命',
          bossName: '漠北连环铁骑大统帅', heroesText: '终章五虎：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
          synopsis: '【史诗大结局】22×16超巨型决战沙盘！敌帅摆出整整十八支精锐军团与刀枪不入的“铁索连环铁浮屠”合围廉台！活用两侧【奇门雷坛】、中路【猛火油坛】、满级五阶终极奥义与百兵阁传世神兵，彻底砸碎连环马，改写神州历史！',
          storyIntro: [
            '公元352年四月，河北廉台旷野。这是决定北方苍生命运的终极一战。',
            '对面的统帅摆出了震古烁今的绝杀大阵：用精钢锁链将数千匹具装重骑锁成刀枪不入的“铁甲连环马”，配合两翼神弓、暗影死士、玄冥国师与三大副帅，整整十八支强悍敌军将廉台围得铁桶一般！',
            '正史之中，冉闵十战十捷却因坐骑朱龙马力竭而抱憾千古；但今天，你麾下的冉闵、李农、墨影、苏若兰、葛洪已练成毁天灭地的高阶绝学、手握百兵阁传世神兵，战场上更有两座【奇门雷坛】与三处【猛火油坛】助阵！杀穿十八重敌阵，亲手打出山河重光的圆满结局！'
          ],
          objective: '终极决战！善用雷坛、油坛与传世神兵击破十八支敌军，斩杀【漠北连环铁骑大统帅】！',
          rewardGold: 2000,
          map: _buildStrategicMap(22, 16, 'liantai_apocalypse'),
          allies: [
            { heroId: 'ranmin', x: 10, z: 12 }, { heroId: 'linong', x: 8, z: 12 },
            { heroId: 'moying', x: 13, z: 12 }, { heroId: 'suruolan', x: 12, z: 13 }, { heroId: 'gehong', x: 10, z: 13 }
          ],
          enemies: [
            _mkEnemy('连环铁浮屠·一营', 'cavalry', '铁索连环重骑', 5, 7, 192, 49, 28, 16, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('连环铁浮屠·二营', 'cavalry', '铁索连环重骑', 8, 7, 192, 49, 28, 16, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('连环铁浮屠·三营', 'cavalry', '铁索连环重骑', 13, 7, 192, 49, 28, 16, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('连环铁浮屠·四营', 'cavalry', '铁索连环重骑', 16, 7, 192, 49, 28, 16, 18, 5, 1, 1, { isMounted: true }),
            _mkEnemy('燕山重槊铁骑', 'lancer', '中军破阵骑', 9, 5, 195, 50, 27, 18, 20, 5, 1, 1, { isMounted: true }),
            _mkEnemy('燕山重槊铁骑', 'lancer', '中军破阵骑', 12, 5, 195, 50, 27, 18, 20, 5, 1, 1, { isMounted: true }),
            _mkEnemy('金帐射雕神弓', 'archer', '高台重弓', 3, 3, 155, 47, 18, 22, 25, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('金帐射雕神弓', 'archer', '高台重弓', 18, 3, 155, 47, 18, 22, 25, 4, 1, 3, { bossSkill: 'fire_volley' }),
            _mkEnemy('王庭鬼面死士', 'ninja', '绝影杀手', 2, 8, 160, 48, 18, 30, 32, 5, 1, 1),
            _mkEnemy('王庭鬼面死士', 'ninja', '绝影杀手', 19, 8, 160, 48, 18, 30, 32, 5, 1, 1),
            _mkEnemy('裂地金锤狂卫', 'berserker', '巨锤猛士', 7, 4, 205, 52, 25, 16, 24, 4, 1, 1),
            _mkEnemy('裂地金锤狂卫', 'berserker', '巨锤猛士', 14, 4, 205, 52, 25, 16, 24, 4, 1, 1),
            _mkEnemy('血月天雷大祭司', 'mage', '塞北妖师', 9, 3, 168, 50, 20, 19, 22, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('幽冥冰狱大祭司', 'mage', '极北国师', 12, 3, 168, 50, 20, 19, 22, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
            _mkEnemy('左军大都督慕容霸', 'lancer', '连环左翼副帅', 6, 2, 265, 54, 30, 21, 26, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('右军大都督慕舆根', 'cavalry', '连环右翼副帅', 15, 2, 265, 54, 30, 21, 26, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
            _mkEnemy('王帐铁卫统领', 'berserker', '御前巨斧统领', 10, 2, 250, 53, 29, 19, 25, 4, 1, 1, { weaponSub: 'axe', bossSkill: 'giant_smash' }),
            _mkEnemy('漠北连环铁骑大统帅', 'berserker', '二十万联军终极霸主', 11, 1, 450, 62, 33, 24, 32, 5, 1, 2, { isBoss: true, isMounted: true, bossSkill: 'giant_smash' })
          ],
          introDialogue: [
            { speaker: '漠北连环铁骑大统帅', title: '十八重连环铁骑大阵', avatar: PORTRAITS.boss, text: '冉闵！十八支精锐军团加五千铁索连环马已把廉台围死，就算你是天神下凡，今天也插翅难飞！' },
            { speaker: '冉闵', title: '武悼天王 · 逆天改命', avatar: PORTRAITS.ranmin, text: '我冉闵偏要破了你这天命！两翼夺下【奇门雷坛】、中路引爆【猛火油坛】——全军倾尽毕生绝学，随我杀穿廉台！！' }
          ],
          midBattleTrigger: {
            turn: 2, buffAllies: true,
            lines: [
              { speaker: '墨影（白发老剑客）', title: '四十年薪火相传', avatar: PORTRAITS.moying, text: '祖大帅、刘将军、韩大哥在天有灵看着咱们呢！全军真气贯通、神兵觉醒——今天一定要活着赢下来！！（※全军真气瞬间回满、全属性激增！）' }
            ]
          },
          epilogueDialogue: [
            { speaker: '冉闵 & 李农 & 墨影', title: '山河重光 · 十六卷史诗圆满大结局', avatar: PORTRAITS.ranmin, text: '十八路连环铁骑灰飞烟灭！朱龙宝马昂首嘶鸣，廉台万里晴空！整整四十一载两代英雄前赴后继，终于荡平乱世烽烟，还天下苍生一个锦绣太平人间！！' }
          ]
        }
      ];

            // ==================== 三十六卷五大历史篇章完整编年扩编（含14座奇关 + 12大横版战场主题！） ====================
      const CAMPAIGN_ACTS = [
        { actIdx: 0, name: '第一篇：渡江铸剑', rangeLabel: '序~七卷' },
        { actIdx: 1, name: '第二篇：黄河收复', rangeLabel: '八~十五卷' },
        { actIdx: 2, name: '第三篇：江淮薪火', rangeLabel: '十六~廿二卷' },
        { actIdx: 3, name: '第四篇：天王举义', rangeLabel: '廿三~廿九卷' },
        { actIdx: 4, name: '第五篇：决战塞北', rangeLabel: '三十~卅五卷' }
      ];

      function _buildSquadEnemies(tierBase, bossName, bossCls, w, h, extraCount = 0) {
        const hpB = 82 + tierBase * 9.5;
        const atkB = 24 + tierBase * 1.65;
        const defB = 12 + tierBase * 0.95;
        const agiB = 13 + Math.floor(tierBase * 0.45);
        const cx = Math.floor(w / 2);
        const list = [
          // 前排铁盾枪步军阵（相邻结成盾阵，逼迫玩家走位夹击或群攻破阵！）
          _mkEnemy('前阵玄甲盾卫', 'sword', '结阵重盾兵', Math.max(2, cx - 3), 5, Math.round(hpB * 1.06), Math.round(atkB * 0.96), Math.round(defB * 1.18), agiB, 12, 4, 1, 1),
          _mkEnemy('前阵钩镰枪卫', 'lancer', '抗骑重矛手', Math.max(2, cx - 2), 5, Math.round(hpB * 1.08), Math.round(atkB), Math.round(defB * 1.15), agiB, 14, 4, 1, 1),
          _mkEnemy('前阵钩镰枪卫', 'lancer', '抗骑重矛手', Math.min(w - 3, cx + 2), 5, Math.round(hpB * 1.08), Math.round(atkB), Math.round(defB * 1.15), agiB, 14, 4, 1, 1),
          _mkEnemy('前阵玄甲盾卫', 'sword', '结阵重盾兵', Math.min(w - 3, cx + 3), 5, Math.round(hpB * 1.06), Math.round(atkB * 0.96), Math.round(defB * 1.18), agiB, 12, 4, 1, 1),
          // 两翼机动重骑与破甲狂斧
          _mkEnemy('左翼掠阵铁骑', 'cavalry', '具装突骑', 3, 4, Math.round(hpB * 1.12), Math.round(atkB * 1.05), Math.round(defB * 1.08), agiB + 2, 16, 5, 1, 1, { isMounted: true }),
          _mkEnemy('右翼掠阵铁骑', 'cavalry', '具装突骑', w - 4, 4, Math.round(hpB * 1.12), Math.round(atkB * 1.05), Math.round(defB * 1.08), agiB + 2, 16, 5, 1, 1, { isMounted: true }),
          _mkEnemy('碎甲开山斧手', 'berserker', '破盾重兵', cx - 1, 4, Math.round(hpB * 1.16), Math.round(atkB * 1.10), Math.round(defB * 0.96), agiB - 1, 20, 4, 1, 1, { weaponSub: 'axe' }),
          _mkEnemy('碎甲金瓜锤手', 'berserker', '碎甲力士', cx + 1, 4, Math.round(hpB * 1.16), Math.round(atkB * 1.10), Math.round(defB * 0.96), agiB - 1, 20, 4, 1, 1),
          // 后排高地强弩与奇袭死士
          _mkEnemy('神臂破甲弩手', 'archer', '远程压制', Math.max(2, cx - 4), 3, Math.round(hpB * 0.85), Math.round(atkB * 1.02), Math.round(defB * 0.78), agiB + 3, 20, 4, 1, 3, { bossSkill: tierBase >= 8 ? 'fire_volley' : undefined }),
          _mkEnemy('神臂破甲弩手', 'archer', '远程压制', Math.min(w - 3, cx + 4), 3, Math.round(hpB * 0.85), Math.round(atkB * 1.02), Math.round(defB * 0.78), agiB + 3, 20, 4, 1, 3, { bossSkill: tierBase >= 12 ? 'fire_volley' : undefined }),
          _mkEnemy('暗夜索命死士', 'ninja', '绕后刺客', 2, 6, Math.round(hpB * 0.88), Math.round(atkB * 1.04), Math.round(defB * 0.80), agiB + 8, 26, 5, 1, 1),
          // 护卫主帅的随军妖师与亲卫副将（触发主帅【亲卫护驾】减伤结界！）
          _mkEnemy('玄冥祈雷祭司', 'mage', '随军妖师', cx - 1, 2, Math.round(hpB * 0.92), Math.round(atkB * 1.08), Math.round(defB * 0.85), agiB + 1, 18, 4, 1, 2, { magicAttack: true, bossSkill: 'dark_thunder' }),
          _mkEnemy('王帐护驾副统领', 'lancer', '亲卫重骑副帅', cx + 1, 2, Math.round(hpB * 1.42), Math.round(atkB * 1.14), Math.round(defB * 1.20), agiB + 2, 22, 5, 1, 1, { isMounted: true, bossSkill: 'cav_charge' }),
          _mkEnemy(bossName, bossCls, '敌军坐镇主帅', cx, 1, Math.round(hpB * 2.15), Math.round(atkB * 1.28), Math.round(defB * 1.28), agiB + 3, 26, 5, 1, bossCls === 'archer' ? 3 : 1, { isBoss: true, isMounted: bossCls !== 'mage', bossSkill: bossCls === 'mage' ? 'dark_thunder' : (bossCls === 'archer' ? 'fire_volley' : 'giant_smash') })
        ];
        for (let k = 0; k < extraCount; k++) {
          const ex = k % 2 === 0 ? Math.max(2, cx - 5 + k) : Math.min(w - 3, cx + 5 - k);
          list.splice(list.length - 1, 0, _mkEnemy('精锐铁浮屠卫', 'cavalry', '王庭重骑', ex, 3, Math.round(hpB * 1.18), Math.round(atkB * 1.08), Math.round(defB * 1.16), agiB + 2, 18, 5, 1, 1, { isMounted: true }));
        }
        return list;
      }

      (function expandTo36GrandChapters() {
        const orig = CAMPAIGNS.slice(); // 原精修 0..15 共16章
        // 为原16章绑定专属横版战场主题 bgTheme
        const origThemes = [
          'camp_dusk', 'luoshui_burning_bridge', 'bamboo_mist_forest', 'yellow_river_storm',
          'luoshui_burning_bridge', 'jinyang_blizzard_wall', 'taihang_red_canyon', 'yellow_river_storm',
          'taihang_red_canyon', 'bagua_thunder_ruins', 'yecheng_imperial_palace', 'tongque_sky_towers',
          'jinyang_blizzard_wall', 'camp_dusk', 'yellow_river_storm', 'liantai_blood_eclipse'
        ];
        orig.forEach((c, i) => { c.bgTheme = origThemes[i] || 'camp_dusk'; });

        const mkNewStage = (cfg) => ({
          id: 0,
          commanderId: cfg.allies[0].heroId,
          bgTheme: cfg.bgTheme,
          mapCoords: cfg.mapCoords,
          title: cfg.title,
          era: cfg.era,
          weather: cfg.weather,
          weatherLabel: cfg.weatherLabel,
          bossName: cfg.bossName,
          heroesText: cfg.heroesText,
          synopsis: cfg.synopsis,
          storyIntro: cfg.storyIntro,
          objective: cfg.objective,
          rewardGold: cfg.rewardGold,
          map: _buildStrategicMap(cfg.w, cfg.h, cfg.recipe),
          allies: cfg.allies,
          enemies: _buildSquadEnemies(cfg.tier, cfg.bossName, cfg.bossCls || 'berserker', cfg.w, cfg.h, cfg.extraE || 0),
          introDialogue: cfg.introDialogue,
          epilogueDialogue: cfg.epilogueDialogue
        });

        // 修正原第2关结尾文案以自然衔接新增的淮阴与京口铸剑关
        orig[2].epilogueDialogue = [
          { speaker: '苏若兰', title: '神弓校尉', avatar: PORTRAITS.suruolan, text: '夺下芒砀军粮，百姓总算有饭吃了！但匈奴水陆追兵已咬上淮阴古渡，咱们必须再设一道芦苇伏击线掩护渡江！' }
        ];

        const full36 = [
          orig[0], // 0: 序章 山营练兵
          orig[1], // 1: 洛水双桥
          orig[2], // 2: 芒砀迷林奇关
          mkNewStage({
            bgTheme: 'reed_marsh_rain', mapCoords: { x: 0.58, y: 0.74, city: '淮阴·芦苇泽' },
            title: '第三卷：淮阴古渡·芦荡阻敌', era: '公元312年秋 · 淮阴芦苇水道泽国（16×13水陆阻击战）',
            weather: 'rain', weatherLabel: '三水道栈桥 · 严防敌骑合围', bossName: '刘聪水陆先锋督', bossCls: 'cavalry',
            heroesText: '在队3人：祖逖 · 墨影 · 苏若兰',
            synopsis: '南渡大江前的咽喉水战！敌军十余队精锐沿三条芦苇栈桥猛扑渡船。注意敌军前排重盾与长矛手会结成【盾阵相护】，需用走位夹击或苏若兰火雨群攻破阵！',
            storyIntro: ['队伍护送流民抵达淮阴芦苇泽国，对岸匈奴先锋督率十四支精兵分三路栈桥追来。', '从本关起敌军前排懂得结成紧密【盾阵】，单人正面硬砍会被大幅减伤，务必善用两人【前后夹击】与范围群攻绝招撕开缺口！'],
            objective: '扼守芦苇水道栈桥，击破敌军盾阵并斩杀【刘聪水陆先锋督】！', rewardGold: 380, w: 16, h: 13, recipe: 'marsh_island_causeways', tier: 2,
            allies: [{ heroId: 'zuti', x: 7, z: 9 }, { heroId: 'moying', x: 8, z: 9 }, { heroId: 'suruolan', x: 8, z: 10 }],
            introDialogue: [{ speaker: '祖逖', title: '义军统帅', avatar: PORTRAITS.zuti, text: '敌军前排盾矛相连互为掩护！墨影绕侧翼与我前后夹击，若兰站高处用九宫火箭雨轰散他们！' }],
            epilogueDialogue: [{ speaker: '祖逖', title: '渡江南下京口', avatar: PORTRAITS.zuti, text: '挡住追兵了！渡过长江便是京口，咱们在京口设炉铸剑，招兵买马准备北伐！' }]
          }),
          mkNewStage({
            bgTheme: 'beacon_fortress', mapCoords: { x: 0.68, y: 0.82, city: '京口·铸剑台' },
            title: '第四卷【奇关】：京口铸剑·炉火试锋', era: '公元313年春 · 江南京口大营铸剑谷（葛洪入队·火油奇关）',
            weather: 'embers', weatherLabel: '葛洪入队 · 奇关炉火油坛破敌', bossName: '江北夜袭水贼大统领', bossCls: 'berserker',
            heroesText: '在队4人：祖逖 · 墨影 · 苏若兰 · 葛洪（新加入！）',
            synopsis: '祖逖于京口变卖家产自铸百炼环首剑，医仙【葛洪】慕义入营！盘踞江北的石勒附庸水贼趁夜偷袭铸剑炉，引爆炉旁【猛火油坛】让来犯之敌有来无回！',
            storyIntro: ['渡江抵达京口后，祖逖倾尽家财在山谷日夜开炉锻造百炼钢剑。云游江南的医仙道长【葛洪】被祖逖气节折服，携丹鼎雷法正式入队！', '今夜江北敌军派大批死士偷袭铸剑营，善用葛洪的群疗聚气与谷中油坛大破敌军！'],
            objective: '保卫京口铸剑营，善用葛洪雷法与油坛击败【江北夜袭水贼大统领】！', rewardGold: 410, w: 17, h: 13, recipe: 'canyon_oil_traps', tier: 3,
            allies: [{ heroId: 'zuti', x: 8, z: 10 }, { heroId: 'gehong', x: 9, z: 11 }, { heroId: 'moying', x: 7, z: 10 }, { heroId: 'suruolan', x: 10, z: 10 }],
            introDialogue: [{ speaker: '葛洪（新入队）', title: '丹鼎方仙', avatar: PORTRAITS.gehong, text: '士稚兄毁家纾难铸剑北伐，贫道岂能袖手旁观！看贫道以九天雷火助阵！' }],
            epilogueDialogue: [{ speaker: '祖逖', title: '击楫誓师', avatar: PORTRAITS.zuti, text: '新剑出炉，锋芒毕露！全军登船北渡，直取淮北重镇谯城！' }]
          }),
          orig[3], // 5: 中流击楫·夜袭谯城
          mkNewStage({
            bgTheme: 'reed_marsh_rain', mapCoords: { x: 0.50, y: 0.72, city: '涡水·铁锁寨' },
            title: '第六卷：涡水铁寨·破盾攻坚', era: '公元314年 · 豫东涡水连环水寨（18×13攻坚战）',
            weather: 'rain', weatherLabel: '强敌重盾铁阵 · 需破甲神兵与夹击', bossName: '石虎涡水镇将支雄', bossCls: 'lancer',
            heroesText: '在队4人：祖逖 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '攻克谯城后北上必经涡水铁寨！敌将【支雄】麾下重甲枪盾兵防高血厚，若无重锤巨斧破甲或奇门法术群攻极难正面啃动，考验武器搭配与夹击走位！',
            storyIntro: ['北伐军沿涡水向中原腹地推进，后赵名将【支雄】率重甲精兵据守涡水三桥铁寨。', '敌帅身边有亲卫副将贴身护驾（自带减伤结界），切忌孤军冒进，先剪除两翼护卫再合力斩将！'],
            objective: '攻破涡水三桥铁寨，先破亲卫结界再斩杀主帅【支雄】！', rewardGold: 440, w: 18, h: 13, recipe: 'marsh_island_causeways', tier: 4,
            allies: [{ heroId: 'zuti', x: 8, z: 10 }, { heroId: 'moying', x: 10, z: 10 }, { heroId: 'suruolan', x: 7, z: 11 }, { heroId: 'gehong', x: 9, z: 11 }],
            introDialogue: [{ speaker: '墨影', title: '洞察敌阵', avatar: PORTRAITS.moying, text: '小心！敌帅身边2格内只要有护卫在，主帅就会获得【亲卫护驾】大幅减伤，先把他身边的副将和祭司清掉！' }],
            epilogueDialogue: [{ speaker: '祖逖', title: '会师东台', avatar: PORTRAITS.zuti, text: '涡水既通，前方便是陈川故城，猛将【韩潜】正在东台苦战桃豹，速往会合！' }]
          }),
          orig[4], // 7: 沙囊疑兵·汴水截粮 (韩潜入队)

          // ===== 第二篇：黄河收复 (8..15) =====
          mkNewStage({
            bgTheme: 'beacon_fortress', mapCoords: { x: 0.46, y: 0.60, city: '陈留·东台血守' },
            title: '第八卷：陈留血守·东台烽烟', era: '公元315年冬 · 陈留东台石堡（18×14反围剿硬仗）',
            weather: 'embers', weatherLabel: '点燃烽火回气 · 五虎同守东台', bossName: '后赵征南大将夔安', bossCls: 'berserker',
            heroesText: '在队5人：祖逖 · 韩潜 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '刘夜堂粮队被劫后，后赵派征南大将【夔安】率十五队精兵疯狂反扑东台！依托城垣高地与烽火台居高临下迎敌，第3回合更要提防敌军侧翼伏兵！',
            storyIntro: ['汴水丢粮令石勒暴跳如雷，急调悍将【夔安】率十五支重兵猛扑陈留东台。', '韩潜熟悉东台每一寸城垛（站城垣与营寨额外加防），卡住山口狠狠痛击敌军！'],
            objective: '依托东台高地击溃十五支反扑敌军，斩杀【夔安】！', rewardGold: 470, w: 18, h: 14, recipe: 'hulao_grand_pass', tier: 5, extraE: 1,
            allies: [{ heroId: 'zuti', x: 8, z: 9 }, { heroId: 'hanqian', x: 9, z: 9 }, { heroId: 'moying', x: 7, z: 10 }, { heroId: 'suruolan', x: 10, z: 10 }, { heroId: 'gehong', x: 9, z: 10 }],
            introDialogue: [{ speaker: '韩潜', title: '死守雄关', avatar: PORTRAITS.hanqian, text: '夔安老贼想夺回东台？先问过我手中破虏重槊！小心第3回合两侧山林可能有敌骑包抄后排！' }],
            epilogueDialogue: [{ speaker: '祖逖', title: '驰援并州血书', avatar: PORTRAITS.zuti, text: '东台稳如泰山！但山西太原送来十万火急血书——刘琨兄被围晋阳！墨影、若兰、道长，快替我北上救友！' }]
          }),
          orig[5], // 9: 千里救友·风雪晋阳 (刘琨参战)
          mkNewStage({
            bgTheme: 'jinyang_blizzard_wall', mapCoords: { x: 0.41, y: 0.17, city: '雁门·雪谷奇关' },
            title: '第十卷【奇关】：雁门雪谷·冰河破骑', era: '公元317年正月 · 并州北境雁门冰河（冰桥雷坛奇关）',
            weather: 'snow', weatherLabel: '刘琨并州绝唱 · 冰桥雷坛阻鲜卑', bossName: '拓跋铁骑左贤王', bossCls: 'cavalry',
            heroesText: '在队4人：刘琨 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '【并州冰河奇关】解晋阳之围后，刘琨率墨影三人追击北虏至雁门冰河，重创拓跋鲜卑主力以保并州三年安宁！战后刘琨洒泪留守北疆，与众人永别。',
            storyIntro: ['为替刘琨彻底扫清晋阳外围威胁，四人顶着鹅毛大雪追击至雁门冰河渡口。', '冰河之上仅有四座狭窄冰桥通行，两岸设有上古【奇门雷坛】，善用刘琨抗骑银枪封桥破敌！'],
            objective: '封锁雁门四道冰桥并催动雷坛，击败【拓跋铁骑左贤王】！', rewardGold: 500, w: 18, h: 14, recipe: 'frozen_river_glacier', tier: 6, extraE: 1,
            allies: [{ heroId: 'liukun', x: 7, z: 9 }, { heroId: 'moying', x: 11, z: 9 }, { heroId: 'suruolan', x: 8, z: 10 }, { heroId: 'gehong', x: 10, z: 10 }],
            introDialogue: [{ speaker: '刘琨', title: '白马银枪', avatar: PORTRAITS.liukun, text: '再破这股鲜卑主力，并州百姓便能喘口气了！诸位随我守住冰桥，痛饮胡虏血！' }],
            epilogueDialogue: [{ speaker: '刘琨（留守挥别）', title: '孤臣留镇塞北', avatar: PORTRAITS.liukun, text: '大恩不言谢！我就送到这雁门关下了，并州不可无主，替我向祖士稚问好——来生再与他闻鸡起舞！（※刘琨留守并州离队）' }]
          }),
          orig[6], // 11: 太行天险·烈火绝谷
          mkNewStage({
            bgTheme: 'sunset_steppe', mapCoords: { x: 0.45, y: 0.56, city: '陈留·平叛旷野' },
            title: '第十二卷：讨平叛逆·血靖内奸', era: '公元318年 · 豫州蓬关旷野（19×14野战攻坚）',
            weather: 'embers', weatherLabel: '五虎重聚 · 痛剿叛将陈川与石虎援骑', bossName: '叛军接应大将石瞻', bossCls: 'cavalry',
            heroesText: '在队5人：祖逖 · 韩潜 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '《晋书》史实之战！地方军阀陈川背叛北伐军投靠石虎，引石虎大将【石瞻】五万铁骑掠夺豫州。祖逖五将重聚于蓬关旷野，摆开鹤翼阵正面迎头痛击！',
            storyIntro: ['墨影与韩潜自太行山归来，恰逢驻守陈留的军阀陈川勾结石虎叛乱，引狼入室劫掠百姓。', '石虎派骁将【石瞻】率精骑赶来接应叛军。旷野无险可守，必须靠韩潜长槊顶在阵前抗骑，后排集火群攻破敌！'],
            objective: '旷野排阵迎击敌骑冲锋，斩杀后赵援军主帅【石瞻】！', rewardGold: 530, w: 19, h: 14, recipe: 'sandbag_fort_raid', tier: 7, extraE: 1,
            allies: [{ heroId: 'zuti', x: 9, z: 10 }, { heroId: 'hanqian', x: 8, z: 9 }, { heroId: 'moying', x: 11, z: 10 }, { heroId: 'suruolan', x: 9, z: 11 }, { heroId: 'gehong', x: 10, z: 11 }],
            introDialogue: [{ speaker: '祖逖', title: '怒讨叛逆', avatar: PORTRAITS.zuti, text: '吃里扒外的叛徒引胡骑残害乡亲，今日定叫石瞻有来无回！韩潜顶住中路铁骑！' }],
            epilogueDialogue: [{ speaker: '韩潜', title: '乘胜追击', avatar: PORTRAITS.hanqian, text: '石瞻败逃！前面黄河岸边的黎阳仓囤积着石虎南侵的全部军粮，咱们一鼓作气拿下它！' }]
          }),
          mkNewStage({
            bgTheme: 'bagua_thunder_ruins', mapCoords: { x: 0.51, y: 0.47, city: '黎阳·古仓奇关' },
            title: '第十三卷【奇关】：黎阳古仓·奇门夺粟', era: '公元319年春 · 黄河南岸黎阳古粮仓（雷坛粮车奇关）',
            weather: 'rain', weatherLabel: '奇关：四方雷坛轰敌 + 抢夺双粮仓', bossName: '黎阳镇仓重甲统领', bossCls: 'berserker',
            heroesText: '在队5人：祖逖 · 韩潜 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '黎阳古仓外设有石虎巫师布置的雷电石阵！反客为主抢占四座【奇门雷坛】轰碎重甲守卫，再将满载黄金的粮车收入囊中！',
            storyIntro: ['北伐大军逼近黄河重镇黎阳仓。守将倚仗重锤铁甲兵把守粮道，四周更立有四座古祭坛。', '只要分兵夺下【奇门雷坛】，即可借天雷之力劈穿敌军铁桶重甲！'],
            objective: '夺取黎阳古仓雷坛与军粮，击杀【黎阳镇仓重甲统领】！', rewardGold: 560, w: 19, h: 14, recipe: 'bagua_thunder_maze', tier: 8, extraE: 2,
            allies: [{ heroId: 'zuti', x: 9, z: 10 }, { heroId: 'hanqian', x: 10, z: 10 }, { heroId: 'moying', x: 8, z: 10 }, { heroId: 'suruolan', x: 9, z: 11 }, { heroId: 'gehong', x: 10, z: 11 }],
            introDialogue: [{ speaker: '葛洪', title: '看破阵眼', avatar: PORTRAITS.gehong, text: '敌军虽甲厚盾坚，却不知这四座古雷坛正是破甲利器，速派轻骑游侠抢占坛位！' }],
            epilogueDialogue: [{ speaker: '祖逖', title: '剑指黄河浚仪', avatar: PORTRAITS.zuti, text: '黎阳既下，石虎派大都督率五万主力在浚仪黄河渡口做最后反扑——随我迎战！' }]
          }),
          orig[7], // 14: 饮马黄河·浚仪破阵 (祖逖绝唱，战后吐血卧床)
          orig[8], // 15: 自毁长城·虎牢托孤 (救十岁小冉闵，祖逖病逝)

          // ===== 第三篇：江淮薪火 (16..22) =====
          mkNewStage({
            bgTheme: 'beacon_fortress', mapCoords: { x: 0.44, y: 0.61, city: '雍丘·护灵孤营' },
            title: '第十六卷：雍丘泣血·护灵南撤', era: '公元321年冬 · 河南雍丘大营外围（19×14悲壮阻击战）',
            weather: 'snow', weatherLabel: '护送祖帅灵柩与十万百姓南撤', bossName: '后赵先锋大将桃豹', bossCls: 'lancer',
            heroesText: '在队4人：墨影 · 韩潜 · 苏若兰 · 葛洪',
            synopsis: '祖逖病逝于雍丘，全城百姓缟素痛哭。宿敌【桃豹】趁丧率铁骑猛扑雍丘企图惊扰灵柩，韩潜与墨影四人浴血横刀营门之外，寸步不退！',
            storyIntro: ['祖逖大帅含恨离世，十万中原父老扶灵痛哭南撤。老对手【桃豹】闻讯率大批精骑趁雪掩杀而来。', '本关仅四人迎战十六支敌军精锐，务必卡住营寨拒马（每回合回血加防）稳扎稳打！'],
            objective: '据守雍丘营门拒马防线，击溃来犯宿敌【桃豹】！', rewardGold: 600, w: 19, h: 14, recipe: 'snow_citadel', tier: 9, extraE: 2,
            allies: [{ heroId: 'hanqian', x: 9, z: 8 }, { heroId: 'moying', x: 8, z: 8 }, { heroId: 'suruolan', x: 10, z: 7 }, { heroId: 'gehong', x: 9, z: 7 }],
            introDialogue: [{ speaker: '韩潜', title: '缟素横槊', avatar: PORTRAITS.hanqian, text: '大帅尸骨未寒，桃豹匹夫敢来犯境，我韩潜今日拼却性命也要挑翻他！' }],
            epilogueDialogue: [{ speaker: '墨影', title: '退往淮北古阵', avatar: PORTRAITS.moying, text: '灵柩和百姓已退到淮水岸边，后面还有后赵铁浮屠主力追来，去淮北古石阵布防断后！' }]
          }),
          orig[9], // 17: 淮水悲歌·奇门断后 (韩潜断后谢幕，小冉闵失散北方)
          mkNewStage({
            bgTheme: 'reed_marsh_rain', mapCoords: { x: 0.56, y: 0.76, city: '寿春·淮南孤垒' },
            title: '第十八卷：寿春孤垒·三人守淮', era: '公元326年 · 淮南重镇寿春水城（18×14三人精兵硬仗）',
            weather: 'rain', weatherLabel: '韩潜谢幕后 · 三侠独撑江淮防线', bossName: '石聪南征铁骑帅', bossCls: 'cavalry',
            heroesText: '在队3人：墨影 · 苏若兰 · 葛洪',
            synopsis: '【高难精兵关】前辈名将相继凋零，朝廷软弱避战，唯剩墨影、苏若兰、葛洪三人驻守寿春水城！面对后赵大将石聪的渡河铁骑，必须把卡桥、火海与葛洪雷法发挥到极致！',
            storyIntro: ['祖逖与韩潜走后的岁月里，后赵年年南侵江淮。此时队中只有墨影、苏若兰、葛洪三人坚守寿春孤城。', '人少更要讲战术：用墨影闪避卡住窄桥，苏若兰与葛洪在桥后倾泻九宫火雨与九天雷火群攻灭敌！'],
            objective: '以三人之力死守寿春双桥，击退【石聪南征铁骑帅】！', rewardGold: 640, w: 18, h: 14, recipe: 'river_twin_bridges', tier: 10, extraE: 1,
            allies: [{ heroId: 'moying', x: 5, z: 8 }, { heroId: 'suruolan', x: 11, z: 9 }, { heroId: 'gehong', x: 6, z: 9 }],
            introDialogue: [{ speaker: '苏若兰', title: '独当一面', avatar: PORTRAITS.suruolan, text: '如今只剩咱们师兄妹和道长三人，更不能丢了祖大帅北伐军的威风！用九宫群攻把敌骑堵在桥头烧！' }],
            epilogueDialogue: [{ speaker: '葛洪', title: '江防告急', avatar: PORTRAITS.gehong, text: '寿春守住了，但东面合肥巢湖水道又现大批敌军战船与火油营，速往合肥设伏！' }]
          }),
          mkNewStage({
            bgTheme: 'luoshui_burning_bridge', mapCoords: { x: 0.60, y: 0.80, city: '合肥·雷池奇关' },
            title: '第十九卷【奇关】：合肥雷池·火烧战船', era: '公元332年 · 合肥古逍遥津水寨（连环火油奇关）',
            weather: 'embers', weatherLabel: '奇关：引爆水道油坛火烧敌军连舟', bossName: '后赵水陆都督刘征', bossCls: 'berserker',
            heroesText: '在队3人：墨影 · 苏若兰 · 葛洪',
            synopsis: '敌帅刘征将战船连成浮桥强攻合肥！水寨栈桥旁布满油坛，用火箭或贴身引爆油坛即可掀起冲天火海，烧断敌军攻势！',
            storyIntro: ['数载寒暑更替，墨影三人转战江淮各地保境安民。后赵都督刘征率水陆大军猛扑合肥水道。', '水寨中囤有敌军攻城火油，正是以火攻破众敌的大好时机！'],
            objective: '引爆水寨油坛焚毁敌军浮桥，斩杀【后赵水陆都督刘征】！', rewardGold: 680, w: 18, h: 14, recipe: 'marsh_island_causeways', tier: 11, extraE: 1,
            allies: [{ heroId: 'moying', x: 8, z: 9 }, { heroId: 'suruolan', x: 9, z: 10 }, { heroId: 'gehong', x: 8, z: 10 }],
            introDialogue: [{ speaker: '墨影', title: '江淮剑侠', avatar: PORTRAITS.moying, text: '不管过了多少年，胡骑休想越雷池一步！点火烧寨！' }],
            epilogueDialogue: [{ speaker: '墨影', title: '北方秘讯', avatar: PORTRAITS.moying, text: '刚收到河北义士密信——当年咱们在虎牢关救下的那个孤儿冉闵，如今已在后赵军中屡立战功，暗中保护了无数汉家百姓！' }]
          }),
          mkNewStage({
            bgTheme: 'bamboo_mist_forest', mapCoords: { x: 0.46, y: 0.74, city: '义阳·大别竹海' },
            title: '第二十卷：大别幽篁·夜猎铁骑', era: '公元339年 · 荆豫交界大别山苍竹林（19×14林战伏击）',
            weather: 'rain', weatherLabel: '苍竹迷林高闪避 · 智取敌军重装军团', bossName: '夔安帐下铁骑督', bossCls: 'cavalry',
            heroesText: '在队3人：墨影 · 苏若兰 · 葛洪',
            synopsis: '后赵大军南掠荆豫山区，墨影三人在漫山翠竹迷林中展开游击猎杀！借助密林 +30% 闪避与墨影林地必暴特性，在竹海中逐一剪除强敌！',
            storyIntro: ['公元339年，石虎再遣大军南掠义阳山林。墨影已步入中年，剑法愈发老辣凌厉。', '切记不要站在平地与重骑硬拼，全员依托密林高闪避地形与粮车补给周旋杀敌！'],
            objective: '依托大别山竹林地形闪避反击，击破【夔安帐下铁骑督】！', rewardGold: 710, w: 19, h: 14, recipe: 'forest_ambush_supply', tier: 12, extraE: 1,
            allies: [{ heroId: 'moying', x: 8, z: 10 }, { heroId: 'suruolan', x: 10, z: 10 }, { heroId: 'gehong', x: 9, z: 11 }],
            introDialogue: [{ speaker: '墨影', title: '竹海潜龙', avatar: PORTRAITS.moying, text: '进竹林！骑兵在林子里跑不动，正是咱们暗影奇袭的猎场！' }],
            epilogueDialogue: [{ speaker: '葛洪', title: '北上时机渐近', avatar: PORTRAITS.gehong, text: '暴君石虎年老昏聩、诸子相残在即，咱们先上嵩山少室古刹取出当年封存的北伐遗剑与兵书！' }]
          }),
          mkNewStage({
            bgTheme: 'bagua_thunder_ruins', mapCoords: { x: 0.39, y: 0.60, city: '嵩山·少室奇关' },
            title: '第二十一卷【奇关】：嵩山古刹·雷阵护剑', era: '公元346年 · 中岳嵩山少室石阵（四雷坛护剑奇关）',
            weather: 'snow', weatherLabel: '奇关：催动嵩山四雷坛护卫祖帅遗剑', bossName: '石虎暗卫搜山统领', bossCls: 'ninja',
            heroesText: '在队3人：墨影 · 苏若兰 · 葛洪',
            synopsis: '三人重返中原嵩山取出祖逖遗剑，却遭石虎麾下最精锐的暗卫军团包围！迅速分头踏上嵩山四座【奇门雷坛】，以天雷破除暗卫合围！',
            storyIntro: ['阔别中原二十余载，两鬓渐霜的墨影、苏若兰与葛洪潜回嵩山绝顶，挖出当年埋藏的北伐帅剑。', '石虎的搜山暗卫闻风而至，高速刺客极善绕后，务必抢占雷坛先发制人！'],
            objective: '催动嵩山奇门雷坛击溃搜山暗卫，斩杀【石虎暗卫搜山统领】！', rewardGold: 740, w: 19, h: 14, recipe: 'bagua_thunder_maze', tier: 13, extraE: 2,
            allies: [{ heroId: 'moying', x: 9, z: 9 }, { heroId: 'suruolan', x: 10, z: 9 }, { heroId: 'gehong', x: 9, z: 10 }],
            introDialogue: [{ speaker: '苏若兰', title: '霜华神弓', avatar: PORTRAITS.suruolan, text: '太阿遗剑还在！谁也别想从咱们手里抢走大帅的遗物！' }],
            epilogueDialogue: [{ speaker: '墨影（两鬓染霜）', title: '仗剑渡河北上', avatar: PORTRAITS.moying, text: '遗剑在手！石虎老贼快咽气了，河北天下大乱在即——走，渡过黄河潜入邺城，去见长大了的冉闵！' }]
          }),
          mkNewStage({
            bgTheme: 'yecheng_imperial_palace', mapCoords: { x: 0.53, y: 0.46, city: '邺南·武库密道' },
            title: '第二十二卷：潜入邺城·夜闯武库', era: '公元349年冬 · 邺城外城皇家武库（19×14夜战突破）',
            weather: 'embers', weatherLabel: '起义前夜 · 夺取朱龙马铠与双刃神戟', bossName: '邺城武库重甲监军', bossCls: 'berserker',
            heroesText: '在队3人：墨影 · 苏若兰 · 葛洪',
            synopsis: '起义前夜的关键一战！白发墨影三人潜入邺城外城武库，为即将举义的冉闵夺回绝世重兵与军资，杀开通往北门王府的血路！',
            storyIntro: ['公元349年冬，暴君石虎毙命，邺城皇宫血雨腥风。白发墨影三人趁夜杀入守备森严的邺城武库。', '只要攻破这座三重院落的皇家武库，下一幕三十九岁的盖世战神【冉闵】与太宰【李农】就将正式披挂上阵！'],
            objective: '突破邺城皇家武库三重防线，击杀【邺城武库重甲监军】！', rewardGold: 780, w: 19, h: 14, recipe: 'imperial_gates', tier: 14, extraE: 2,
            allies: [{ heroId: 'moying', x: 9, z: 12 }, { heroId: 'suruolan', x: 8, z: 12 }, { heroId: 'gehong', x: 10, z: 12 }],
            introDialogue: [{ speaker: '墨影（白发剑客）', title: '潜入王城', avatar: PORTRAITS.moying, text: '冲破前面这道武库宫墙，就能把神兵送到冉闵府上了！一鼓作气杀进去！' }],
            epilogueDialogue: [{ speaker: '墨影（白发剑客）', title: '风云际会', avatar: PORTRAITS.moying, text: '武库已破！听，北门凤阳门方向战鼓震天——冉闵和李农已经起兵了，快过去会师！' }]
          }),

          // ===== 第四篇：天王举义 (23..29) =====
          orig[10], // 23: 隐忍卅年·邺城惊雷 (成年冉闵 + 李农正式入队！)
          orig[11], // 24: 铜雀三台·雷火焚魔
          mkNewStage({
            bgTheme: 'yellow_river_storm', mapCoords: { x: 0.52, y: 0.50, city: '枋头·淇水古渡' },
            title: '第二十五卷：枋头夜渡·痛击羌骑', era: '公元350年夏 · 豫北枋头淇水双桥（20×15五虎迎敌）',
            weather: 'rain', weatherLabel: '冉闵五虎成军 · 阻击姚弋仲精锐羌骑', bossName: '羌部先锋大将姚襄', bossCls: 'cavalry',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '冉闵建号大魏后，盘踞关东的姚氏羌骑猛将【姚襄】率劲旅猛扑枋头渡口！冉闵双刃戟配李农抗骑长槊，在淇水双桥痛击骁勇羌骑！',
            storyIntro: ['荡平邺城叛军后，各方胡族势力纷纷出兵围攻新生的冉魏政权。骁勇善战的羌族少帅【姚襄】亲率铁骑猛攻枋头渡口。', '姚襄骑兵冲锋极猛且有亲卫随行，善用李农抗骑克制与冉闵杀敌再动连斩破敌！'],
            objective: '扼守枋头渡桥，击败羌骑少帅【姚襄】率领的十六支劲旅！', rewardGold: 860, w: 20, h: 15, recipe: 'river_twin_bridges', tier: 16, extraE: 2,
            allies: [{ heroId: 'ranmin', x: 6, z: 9 }, { heroId: 'linong', x: 7, z: 9 }, { heroId: 'moying', x: 13, z: 9 }, { heroId: 'suruolan', x: 12, z: 10 }, { heroId: 'gehong', x: 9, z: 10 }],
            introDialogue: [{ speaker: '冉闵', title: '武悼天王', avatar: PORTRAITS.ranmin, text: '姚襄自诩骁勇？今天我便叫他见识见识我大魏儿郎的钩戟与玄甲长槊！' }],
            epilogueDialogue: [{ speaker: '李农', title: '冉魏太宰', avatar: PORTRAITS.linong, text: '姚襄负伤败走！北面石氏残党盘踞在赵国古都邯郸负隅顽抗，咱们挥师北上拔掉邯郸！' }]
          }),
          mkNewStage({
            bgTheme: 'yecheng_imperial_palace', mapCoords: { x: 0.54, y: 0.37, city: '邯郸·赵王奇关' },
            title: '第二十六卷【奇关】：邯郸瓮城·烈焰破甲', era: '公元350年秋 · 河北邯郸三重瓮城（瓮城火油奇关）',
            weather: 'embers', weatherLabel: '奇关：瓮城引爆火油轰碎重甲铁盾阵', bossName: '后赵镇守亲王石冲', bossCls: 'berserker',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '【瓮城攻坚奇关】石氏亲王石冲在邯郸摆下三重铁盾瓮城！城门通道内埋有【猛火油坛】，用火攻烧穿重甲盾墙，直捣王府内殿！',
            storyIntro: ['大军兵临古都邯郸城下。守帅石冲将重盾兵与强弩手层层塞满三道瓮城门洞。', '硬冲城门伤亡不小，诱敌挤入油坛范围一把火引爆，配合天命超绝大招一举轰开城防！'],
            objective: '引爆邯郸瓮城油坛破除重盾阵，斩杀守帅【石冲】！', rewardGold: 900, w: 20, h: 15, recipe: 'imperial_gates', tier: 17, extraE: 3,
            allies: [{ heroId: 'ranmin', x: 9, z: 12 }, { heroId: 'linong', x: 10, z: 12 }, { heroId: 'moying', x: 8, z: 13 }, { heroId: 'suruolan', x: 11, z: 13 }, { heroId: 'gehong', x: 9, z: 13 }],
            introDialogue: [{ speaker: '苏若兰', title: '火矢破城', avatar: PORTRAITS.suruolan, text: '瓮城门洞里刚好有油桶，等我一记流星火雨连人带城门一块儿轰开！' }],
            epilogueDialogue: [{ speaker: '冉闵', title: '急援常山', avatar: PORTRAITS.ranmin, text: '邯郸既下！北面常山太守发来急报，伪帝刘显派大司马王朗十万大军围攻常山，全军星夜驰援！' }]
          }),
          orig[12], // 27: 千里驰援·常山破围
          mkNewStage({
            bgTheme: 'sunset_steppe', mapCoords: { x: 0.56, y: 0.30, city: '巨鹿·苍茫旷野' },
            title: '第二十八卷：巨鹿旷野·血碎重锤', era: '公元351年秋 · 河北巨鹿古战场（20×15铁血野战）',
            weather: 'embers', weatherLabel: '硬碰硬铁血会战 · 迎击襄国重甲锤骑', bossName: '襄国铁壁大将刘宁', bossCls: 'berserker',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '逼近襄国老巢前最惨烈的旷野大会战！古战场巨鹿黄沙漫天，敌帅【刘宁】率十七支重锤铁骑正面压上，极其考验走位合围与真气续战调配！',
            storyIntro: ['常山大捷后，冉闵大军一路追杀至秦末破釜沉舟的古战场——巨鹿旷野。', '襄国最后的名将【刘宁】率领重甲金瓜锤军团背水列阵，打穿这道铁壁便是刘显的皇城襄国！'],
            objective: '在巨鹿古战场击破十七支重甲锤骑，击败猛将【刘宁】！', rewardGold: 960, w: 20, h: 15, recipe: 'hulao_grand_pass', tier: 19, extraE: 3,
            allies: [{ heroId: 'ranmin', x: 9, z: 11 }, { heroId: 'linong', x: 10, z: 11 }, { heroId: 'moying', x: 8, z: 11 }, { heroId: 'suruolan', x: 9, z: 12 }, { heroId: 'gehong', x: 10, z: 12 }],
            introDialogue: [{ speaker: '冉闵', title: '破釜沉舟', avatar: PORTRAITS.ranmin, text: '当年霸王在巨鹿破釜沉舟，今日我冉闵亦在巨鹿砸碎胡虏最后的脊梁！杀！！' }],
            epilogueDialogue: [{ speaker: '冉闵', title: '兵临襄国', avatar: PORTRAITS.ranmin, text: '巨鹿铁壁已碎！前面就是伪帝刘显的七星连营，今夜火烧襄国！' }]
          }),
          orig[13], // 29: 火烧襄国·七星连营奇关

          // ===== 第五篇：决战塞北 (30..35) =====
          mkNewStage({
            bgTheme: 'jinyang_blizzard_wall', mapCoords: { x: 0.58, y: 0.24, city: '滹沱·冰河奇关' },
            title: '第三十卷【奇关】：滹沱冰河·寒狱断流', era: '公元352年正月 · 冀北滹沱河冰川渡口（双雷坛冰河奇关）',
            weather: 'snow', weatherLabel: '奇关：冰河四桥阻敌 + 双雷坛轰击鲜卑前哨', bossName: '前燕镇南将军慕容评', bossCls: 'lancer',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '【塞北终篇开启】焚灭襄国后，辽东前燕二十万铁骑大举南侵！王叔【慕容评】率前部重骑踏过冰封的滹沱河，依托冰桥与雷坛迎头痛击！',
            storyIntro: ['消灭后赵残余政权后，北方最强大的对手——辽东鲜卑前燕倾全国二十万精锐南下争霸！', '寒冬腊月滹沱河结起厚冰，前燕王叔【慕容评】率十八支重装铁骑抢渡冰桥，严守桥头寸土不让！'],
            objective: '封锁滹沱河四道冰桥并善用奇门雷坛，击退前燕统帅【慕容评】！', rewardGold: 1050, w: 21, h: 15, recipe: 'frozen_river_glacier', tier: 21, extraE: 4,
            allies: [{ heroId: 'ranmin', x: 9, z: 10 }, { heroId: 'linong', x: 11, z: 10 }, { heroId: 'moying', x: 7, z: 10 }, { heroId: 'suruolan', x: 10, z: 11 }, { heroId: 'gehong', x: 9, z: 11 }],
            introDialogue: [{ speaker: '李农', title: '玄甲枪帅', avatar: PORTRAITS.linong, text: '鲜卑慕容氏的具装铁骑甲厚马壮，全军卡住四座冰桥口，绝不放一骑过河！' }],
            epilogueDialogue: [{ speaker: '冉闵', title: '转战漳水', avatar: PORTRAITS.ranmin, text: '慕容评败退，但鲜卑第一猛将慕容霸已率主力绕往漳水双桥，立刻回师迎击！' }]
          }),
          orig[14], // 31: 漳水争锋·先挫燕锋
          mkNewStage({
            bgTheme: 'bagua_thunder_ruins', mapCoords: { x: 0.64, y: 0.28, city: '中山·迷谷奇关' },
            title: '第三十二卷【奇关】：中山迷谷·八门金锁', era: '公元352年二月 · 定州中山古八门石阵（四雷坛反包围奇关）',
            weather: 'rain', weatherLabel: '奇关：破除鲜卑八门包围网 + 四雷坛齐鸣', bossName: '前燕太宰慕舆根', bossCls: 'cavalry',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '前燕宿将【慕舆根】在中山古石阵设下四面埋伏！我军虽处阵心，但四周恰有四座【奇门雷坛】，分兵夺坛天雷齐发，反将十八路伏兵一网打尽！',
            storyIntro: ['北进中山途中，前燕悍将【慕舆根】依托古石阵设下重重伏兵企图困死冉闵主力。', '葛洪一眼识破石阵玄机：四方高台雷坛正是破局关键，配合大阵13格终极奥义横扫千军！'],
            objective: '夺取中山古阵四座【奇门雷坛】，粉碎【慕舆根】的十八路伏兵！', rewardGold: 1180, w: 21, h: 15, recipe: 'bagua_thunder_maze', tier: 23, extraE: 4,
            allies: [{ heroId: 'ranmin', x: 10, z: 9 }, { heroId: 'linong', x: 11, z: 9 }, { heroId: 'moying', x: 9, z: 9 }, { heroId: 'suruolan', x: 10, z: 10 }, { heroId: 'gehong', x: 11, z: 10 }],
            introDialogue: [{ speaker: '葛洪', title: '奇门破局', avatar: PORTRAITS.gehong, text: '慕舆根想困死我军，殊不知四座雷坛连成一线便可引九霄神雷反噬敌阵！' }],
            epilogueDialogue: [{ speaker: '墨影', title: '北望长城', avatar: PORTRAITS.moying, text: '破阵而出！北面燕山长城烽火台有鲜卑大股后续骑兵集结，咱们先拔掉长城烽燧断其耳目！' }]
          }),
          mkNewStage({
            bgTheme: 'greatwall_watchtower', mapCoords: { x: 0.66, y: 0.16, city: '幽州·长城烽燧' },
            title: '第三十三卷【奇关】：万里长城·烽火连城', era: '公元352年三月 · 燕山古长城关隘（长城烽火雷坛奇关）',
            weather: 'embers', weatherLabel: '奇关：横亘全图古长城关口 + 烽火雷坛齐燃', bossName: '鲜卑龙城大都督阳骛', bossCls: 'lancer',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '【燕山长城奇关】雄伟的秦汉古长城横亘沙盘中央，仅有三道关门可通！夺取长城垛口上的【烽火台】与【奇门雷坛】，居高临下俯射关外十九支龙城铁骑！',
            storyIntro: ['冉闵率精骑千里奔袭直抵燕山古长城脚下！这是自永嘉乱起四十年来，汉家军旗第一次重新插上万里长城！', '前燕名将【阳骛】率十九支精兵反扑长城三关，守住关口高台，叫胡骑撞碎在长城砖石之下！'],
            objective: '据守燕山古长城三道关门并点燃烽火台，击破【阳骛】十九支大军！', rewardGold: 1280, w: 22, h: 16, recipe: 'great_wall_beacons', tier: 25, extraE: 5,
            allies: [{ heroId: 'ranmin', x: 11, z: 9 }, { heroId: 'linong', x: 4, z: 9 }, { heroId: 'moying', x: 17, z: 9 }, { heroId: 'suruolan', x: 10, z: 10 }, { heroId: 'gehong', x: 12, z: 10 }],
            introDialogue: [{ speaker: '冉闵', title: '剑指长城', avatar: PORTRAITS.ranmin, text: '四十年了！今天咱们的战旗终于重新插上万里长城！守住三座关门，谁敢越长城一步，杀无赦！！' }],
            epilogueDialogue: [{ speaker: '李农', title: '慕容恪主力合围', avatar: PORTRAITS.linong, text: '天王小心！慕容恪亲率二十万大军在南归必经之地魏昌设下了口袋阵，咱们必须先杀透魏昌重围！' }]
          }),
          mkNewStage({
            bgTheme: 'sunset_steppe', mapCoords: { x: 0.68, y: 0.22, city: '魏昌·百骑裂阵' },
            title: '第三十四卷：魏昌血路·十战十捷', era: '公元352年四月初 · 河北魏昌荒原（22×16决死突围战）',
            weather: 'embers', weatherLabel: '廉台前夕十战十捷 · 迎战二十路鲜卑精锐', bossName: '前燕中军先锋慕容尘', bossCls: 'cavalry',
            heroesText: '在队5人：冉闵 · 李农 · 墨影 · 苏若兰 · 葛洪',
            synopsis: '《晋书》载冉闵以步卒精骑与慕容恪前部“十战皆败之”！二十支鲜卑精锐层层堵截魏昌荒原，善用六阶武神变身与天命超绝大招杀开通往廉台终战的血路！',
            storyIntro: ['南旋至河北魏昌旷野，慕容恪前锋统帅【慕容尘】率领整整二十支鲜卑精锐重重拦截。', '这是终章决战前的最后试炼：攒满军资换上最强传世神兵、晋升六阶武神形态，一鼓作气杀向廉台！'],
            objective: '重现“十战十捷”神威，杀穿魏昌二十支鲜卑阻截军团斩杀【慕容尘】！', rewardGold: 1450, w: 22, h: 16, recipe: 'canyon_oil_traps', tier: 27, extraE: 6,
            allies: [{ heroId: 'ranmin', x: 10, z: 12 }, { heroId: 'linong', x: 11, z: 12 }, { heroId: 'moying', x: 9, z: 12 }, { heroId: 'suruolan', x: 10, z: 13 }, { heroId: 'gehong', x: 11, z: 13 }],
            introDialogue: [{ speaker: '冉闵', title: '十战十捷', avatar: PORTRAITS.ranmin, text: '二十队鲜卑铁骑算什么？我手中双刃矛与钩戟还未饮饱血——随我正面凿穿他们！' }],
            epilogueDialogue: [{ speaker: '冉闵', title: '廉台宿命终战开启', avatar: PORTRAITS.ranmin, text: '魏昌已破！前方廉台血月当空，慕容恪的五千铁索连环铁浮屠已经全部压上来了——兄弟们，随我迎战最后一关，逆天改命！！' }]
          }),
          orig[15] // 35: 第三十五卷【大结局】：决战廉台·逆天改命 (第36关超巨型终局之战！)
        ];

        // 升级第35关终章为 24x18 超巨型沙盘 + 22支顶级铁浮屠大军！
        const fin = full36[35];
        fin.title = '第三十五卷【大结局】：决战廉台·补天绝响';
        fin.era = '公元352年四月 · 河北廉台旷野终极决战（第36关 · 24×18巨型战场）';
        fin.weatherLabel = '三十六关终极大决战 · 廿二路铁浮屠合围';
        fin.map = _buildStrategicMap(24, 18, 'liantai_apocalypse');
        fin.allies = [
          { heroId: 'ranmin', x: 11, z: 14 }, { heroId: 'linong', x: 9, z: 14 },
          { heroId: 'moying', x: 13, z: 14 }, { heroId: 'suruolan', x: 12, z: 15 }, { heroId: 'gehong', x: 10, z: 15 }
        ];
        fin.enemies.push(
          _mkEnemy('连环铁浮屠·五营', 'cavalry', '铁索连环重骑', 4, 6, 215, 53, 30, 17, 20, 5, 1, 1, { isMounted: true }),
          _mkEnemy('连环铁浮屠·六营', 'cavalry', '铁索连环重骑', 19, 6, 215, 53, 30, 17, 20, 5, 1, 1, { isMounted: true }),
          _mkEnemy('龙城金甲神射督', 'archer', '王帐重弓', 6, 3, 175, 51, 20, 23, 26, 4, 1, 3, { bossSkill: 'fire_volley' }),
          _mkEnemy('龙城金甲神射督', 'archer', '王帐重弓', 17, 3, 175, 51, 20, 23, 26, 4, 1, 3, { bossSkill: 'fire_volley' })
        );

        // 统一编号 0..35 并标记所属五大历史篇章 actIdx
        const actBounds = [7, 15, 22, 29, 35];
        full36.forEach((c, idx) => {
          c.id = idx;
          c.actIdx = actBounds.findIndex(b => idx <= b);
          if (c.actIdx < 0) c.actIdx = 4;
        });

        CAMPAIGNS.length = 0;
        full36.forEach(c => CAMPAIGNS.push(c));
      })();

      // 自动安全检查：确保16关所有出生点均不为水面(2)，防止地形阻隔
      CAMPAIGNS.forEach(c => {
        [...(c.allies || []), ...(c.enemies || [])].forEach(u => {
          if (c.map[u.z] && (c.map[u.z][u.x] === 2 || c.map[u.z][u.x] === 8)) {
            c.map[u.z][u.x] = 0;
          }
        });
      });

      // -------------------- 5. 全局核心状态 (GAME STATE) --------------------
      const State = {
        difficulty: 'normal',
        campaignIdx: 0,
        gold: 680,
        qiPills: 3,
        promoSeals: 5, // 随军【将星转职兵符】（初始赠5枚，可直接在军帐将武将直升下一变身阶位！）
        campPreviewTier: null, // 军帐实时预览1~6阶变身形态
        roster: {},
        armory: JSON.parse(JSON.stringify(ARMORY_ITEMS)),
        selectedCampHero: 'zuti',
        armoryFilterCat: 'all',

        inBattle: false,
        turn: 1,
        phase: 'player',
        cutinEnabled: true,
        cutinActive: false,
        battleSpeed: 1.0,
        aoePreviewTiles: [],
        awakeningGauge: 72,
        camTopDown: false,
        camAngleIdx: 0,
        gridW: 16,
        gridH: 12,
        grid: [],
        units: [],
        selectedUnitId: null,
        undoSnapshot: null,
        mode: 'idle',
        reachableTiles: new Map(),
        targetableTiles: new Set(),
        activeSkill: null,
        pendingTargetUnit: null,
        pendingTargetPos: null,
        beaconLit: new Set(),
        altarUsed: new Set(),

        dialogueQueue: [],
        onDialogueFinish: null
      };

      
      const SPEED_TIERS = [
        { mult: 1.0, lbl: '常速1.0x' },
        { mult: 1.4, lbl: '轻快1.4x' },
        { mult: 2.0, lbl: '疾风2.0x' }
      ];
      function getGameSpeed() {
        const v = Number(State.battleSpeed);
        return (v === 1.0 || v === 1.4 || v === 2.0) ? v : 1.0;
      }
      function syncSpeedButtonsUI() {
        const cur = getGameSpeed();
        const entry = SPEED_TIERS.find(t => Math.abs(t.mult - cur) < 0.05) || SPEED_TIERS[0];
        State.battleSpeed = entry.mult;
        const b1 = document.getElementById('speedModeLabel');
        const b2 = document.getElementById('btnCutinSpeed');
        if (b1) b1.textContent = entry.lbl;
        if (b2) b2.textContent = '⚡ ' + entry.lbl;
      }
      function setGameSpeed(mult) {
        const entry = SPEED_TIERS.find(t => Math.abs(t.mult - mult) < 0.05) || SPEED_TIERS[0];
        State.battleSpeed = entry.mult;
        try { localStorage.setItem('wuhu_speed_pref_v1', String(entry.mult)); } catch (e) {}
        syncSpeedButtonsUI();
        return entry;
      }
      function loadSavedSpeedPref() {
        try {
          const raw = localStorage.getItem('wuhu_speed_pref_v1');
          if (raw) {
            const v = parseFloat(raw);
            if (v === 1.0 || v === 1.4 || v === 2.0) State.battleSpeed = v;
          }
        } catch (e) {}
        syncSpeedButtonsUI();
      }

      function getActiveHeroIdsForChapter(idx) {
        const camp = CAMPAIGNS[idx] || CAMPAIGNS[0];
        return camp.allies.map(a => a.heroId);
      }

      function syncRosterForChapter(idx) {
        const activeIds = new Set(getActiveHeroIdsForChapter(idx));
        Object.keys(State.roster).forEach(hid => {
          if (!activeIds.has(hid)) {
            const oldH = State.roster[hid];
            if (oldH.weaponId || oldH.relicId) {
              const successor = Array.from(activeIds)
                .map(id => State.roster[id])
                .find(nh => nh && nh.unitClass === oldH.unitClass) || State.roster[Array.from(activeIds)[0]];
              if (oldH.weaponId) {
                if (successor && !successor.weaponId) successor.weaponId = oldH.weaponId;
                oldH.weaponId = null;
              }
              if (oldH.relicId) {
                if (successor && !successor.relicId) successor.relicId = oldH.relicId;
                oldH.relicId = null;
              }
            }
          }
        });
        // 时代跨越自动保底成长：保障进入后半部二十九年后关卡时老队员等级与招式自然进阶！
        const minChapLv = idx <= 1 ? 1 : Math.min(19, 1 + Math.floor(idx * 0.52));
        activeIds.forEach(hid => {
          const h = State.roster[hid];
          if (h && h.lv < minChapLv) h.lv = minChapLv;
        });
        if (State.roster.moying) {
          State.roster.moying.courtesy = idx >= 21 ? '白发剑客（守剑卅载）' : '幽燕游侠';
        }
        if (!activeIds.has(State.selectedCampHero)) {
          State.selectedCampHero = getActiveHeroIdsForChapter(idx)[0] || 'zuti';
        }
      }

      function initRoster() {
        State.roster = {};
        Object.keys(HERO_TEMPLATES).forEach(k => {
          State.roster[k] = JSON.parse(JSON.stringify(HERO_TEMPLATES[k]));
        });
        State.armory = JSON.parse(JSON.stringify(ARMORY_ITEMS));
        State.gold = 680;
        State.qiPills = 3;
        State.promoSeals = 2;
        State.campPreviewTier = null;
        State.selectedCampHero = 'zuti';
      }

      function saveGameToStorage() {
        try {
          const payload = {
            difficulty: State.difficulty,
            campaignIdx: State.campaignIdx,
            gold: State.gold,
            qiPills: State.qiPills,
            promoSeals: State.promoSeals,
            roster: State.roster,
            armory: State.armory
          };
          localStorage.setItem('wuhu_burai_save_v3', JSON.stringify(payload));
          showToast('军档已安全铭刻保存！');
          checkSaveButton();
        } catch (err) {
          showToast('当前环境暂不支持持久存储，已在内存保留进度');
        }
      }

      function loadGameFromStorage() {
        try {
          const raw = localStorage.getItem('wuhu_burai_save_v3') || localStorage.getItem('wuhu_burai_save_v2');
          if (!raw) return false;
          const data = JSON.parse(raw);
          if (data && data.roster) {
            State.difficulty = data.difficulty || 'normal';
            State.campaignIdx = Math.min(CAMPAIGNS.length - 1, typeof data.campaignIdx === 'number' ? data.campaignIdx : 0);
            State.gold = typeof data.gold === 'number' ? data.gold : 680;
            State.qiPills = typeof data.qiPills === 'number' ? data.qiPills : 3;
            State.promoSeals = typeof data.promoSeals === 'number' ? data.promoSeals : 5;
            Object.keys(HERO_TEMPLATES).forEach(k => {
              State.roster[k] = data.roster[k]
                ? Object.assign(JSON.parse(JSON.stringify(HERO_TEMPLATES[k])), data.roster[k], { skills: HERO_TEMPLATES[k].skills, avatar: HERO_TEMPLATES[k].avatar })
                : JSON.parse(JSON.stringify(HERO_TEMPLATES[k]));
            });
            // 合并百兵阁存档拥有状态
            State.armory = JSON.parse(JSON.stringify(ARMORY_ITEMS));
            if (Array.isArray(data.armory)) {
              const ownedSet = new Set(data.armory.filter(x => x.owned).map(x => x.id));
              State.armory.forEach(item => { if (ownedSet.has(item.id)) item.owned = true; });
            }
            syncRosterForChapter(State.campaignIdx);
            return true;
          }
        } catch (err) {
          return false;
        }
        return false;
      }

      function checkSaveButton() {
        try {
          const raw = localStorage.getItem('wuhu_burai_save_v3') || localStorage.getItem('wuhu_burai_save_v2');
          const btn = document.getElementById('btnContinueSave');
          const lbl = document.getElementById('continueLabel');
          if (raw && btn) {
            const d = JSON.parse(raw);
            btn.classList.remove('hidden');
            const ch = CAMPAIGNS[Math.min(CAMPAIGNS.length - 1, d.campaignIdx || 0)];
            if (lbl && ch) lbl.textContent = '继续：' + ch.title.split('：')[1];
          }
        } catch (e) {}
      }

      function getHeroEffectiveStats(heroObj) {
        const lv = Math.max(1, heroObj.lv || 1);
        const tierInfo = (typeof getUnitClassTierInfo === 'function') ? getUnitClassTierInfo(heroObj) : { tier: 1, title: heroObj.classLabel, atkB: 0, defB: 0, hpB: 0, moveB: 0, rangeB: 0, mounted: !!heroObj.isMounted, levitate: false };
        let maxHp = heroObj.maxHp + (lv - 1) * 11 + (tierInfo.hpB || 0);
        let maxMp = (heroObj.maxMp || 110) + (lv - 1) * 5 + (tierInfo.tier - 1) * 10;
        let atk = heroObj.atk + (lv - 1) * 2.5 + (tierInfo.atkB || 0);
        let def = heroObj.def + (lv - 1) * 1.6 + (tierInfo.defB || 0);
        let agi = heroObj.agi + Math.floor((lv - 1) * 0.9) + (tierInfo.tier - 1);
        let crit = heroObj.crit + (tierInfo.tier - 1) * 2;
        let move = Math.max(3, heroObj.move + (tierInfo.moveB || 0));
        let maxRange = heroObj.maxRange + (tierInfo.rangeB || 0);

        [heroObj.weaponId, heroObj.relicId].forEach(itemId => {
          if (!itemId) return;
          const item = (State.armory || ARMORY_ITEMS).find(a => a.id === itemId);
          if (item) {
            if (item.hp) maxHp += item.hp;
            if (item.mpBonus) maxMp += item.mpBonus;
            if (item.atk) atk += item.atk;
            if (item.def) def += item.def;
            if (item.agi) agi += item.agi;
            if (item.crit) crit += item.crit;
            if (item.move) move += item.move;
          }
        });
        return {
          maxHp: Math.round(maxHp),
          maxMp: Math.round(maxMp),
          atk: Math.round(atk),
          def: Math.round(def),
          agi: Math.round(agi),
          crit: Math.round(crit),
          move,
          maxRange,
          tier: tierInfo.tier,
          classLabel: tierInfo.title,
          isMounted: !!tierInfo.mounted,
          levitate: !!tierInfo.levitate
        };
      }
