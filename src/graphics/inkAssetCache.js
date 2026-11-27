// -------------------- 1. 高清国风角色立绘与百种神兵手绘图标渲染器 (IconPainter) --------------------
      const PORTRAITS = {
        keyArt:      "assets/key_art/yellow_river_keyart.jpg",
        zuti:        "assets/portraits/zuti.jpg",
        ranmin:      "assets/portraits/ranmin.jpg",
        youngRanmin: "assets/portraits/young_ranmin.jpg",
        liukun:      "assets/portraits/liukun.jpg",
        hanqian:     "assets/portraits/hanqian.jpg",
        linong:      "assets/portraits/linong.jpg",
        moying:      "assets/portraits/moying.jpg",
        suruolan:    "assets/portraits/suruolan.jpg",
        gehong:      "assets/portraits/gehong.jpg",
        boss:        "assets/portraits/northern_warlord_boss.jpg"
      };

      // 为武库100种神兵、重甲、名驹、兵书实时手绘 64x64 高精金属与元素辉光图标！
      const _iconCache = {};
      function getEquipmentIconDataUrl(item) {
        if (!item) return '';
        if (_iconCache[item.id]) return _iconCache[item.id];

        const c = document.createElement('canvas');
        c.width = 64; c.height = 64;
        const ctx = c.getContext('2d');

        // 1. 稀有度底框渐变 (1:凡铁灰, 2:百炼青绿, 3:玄金紫电, 4:传世赤金)
        const rarityPalettes = {
          1: ['#1c1917', '#44403c', '#a8a29e'],
          2: ['#06281e', '#115e59', '#34d399'],
          3: ['#24123b', '#581c87', '#c084fc'],
          4: ['#3b0d0c', '#991b1b', '#facc15']
        };
        const pal = rarityPalettes[item.rarity || 1] || rarityPalettes[1];
        const bg = ctx.createRadialGradient(32, 32, 4, 32, 32, 44);
        bg.addColorStop(0, pal[1]);
        bg.addColorStop(1, pal[0]);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 64, 64);

        // 2. 元素能量背光光晕
        const elemColors = {
          fire: 'rgba(249, 115, 22, 0.45)',
          ice: 'rgba(56, 189, 248, 0.45)',
          thunder: 'rgba(192, 132, 252, 0.48)',
          wind: 'rgba(52, 211, 153, 0.42)',
          poison: 'rgba(163, 230, 53, 0.40)',
          blood: 'rgba(220, 38, 38, 0.50)',
          star: 'rgba(250, 204, 21, 0.48)',
          holy: 'rgba(253, 224, 71, 0.52)'
        };
        const glowCol = elemColors[item.element] || 'rgba(212, 168, 83, 0.20)';
        const eg = ctx.createRadialGradient(32, 32, 2, 32, 32, 26);
        eg.addColorStop(0, glowCol);
        eg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.arc(32, 32, 26, 0, Math.PI * 2); ctx.fill();

        // 金属刃色与点缀色
        const bladeTone = item.element === 'fire' ? '#fed7aa' :
                          item.element === 'ice' ? '#bae6fd' :
                          item.element === 'thunder' ? '#f3e8ff' :
                          item.element === 'poison' ? '#d9f99d' :
                          item.element === 'blood' ? '#fecaca' :
                          item.element === 'holy' || item.element === 'star' ? '#fef08a' : '#f1f5f9';
        const edgeTone = item.element === 'fire' ? '#ea580c' :
                         item.element === 'ice' ? '#0284c7' :
                         item.element === 'thunder' ? '#9333ea' :
                         item.element === 'poison' ? '#65a30d' :
                         item.element === 'blood' ? '#b91c1c' : '#94a3b8';

        ctx.save();
        ctx.translate(32, 32);
        const vk = item.visualKind || item.cat || 'sword';

        if (vk === 'sword' || vk === 'greatsword' || vk === 'twin_sword') {
          ctx.rotate(-Math.PI / 4);
          const w = vk === 'greatsword' ? 7 : 4.2;
          if (vk === 'twin_sword') {
            [-7, 7].forEach(ox => {
              ctx.fillStyle = bladeTone;
              ctx.beginPath(); ctx.moveTo(ox - 2.5, 12); ctx.lineTo(ox, -22); ctx.lineTo(ox + 2.5, 12); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#d4a853';
              ctx.fillRect(ox - 6, 11, 12, 3);
              ctx.fillStyle = '#78350f';
              ctx.fillRect(ox - 2, 14, 4, 8);
            });
          } else {
            ctx.fillStyle = bladeTone;
            ctx.strokeStyle = edgeTone;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(-w, 12); ctx.lineTo(-w * 0.7, -18); ctx.lineTo(0, -25); ctx.lineTo(w * 0.7, -18); ctx.lineTo(w, 12);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            // 血槽与剑格
            ctx.strokeStyle = edgeTone;
            ctx.beginPath(); ctx.moveTo(0, 9); ctx.lineTo(0, -16); ctx.stroke();
            ctx.fillStyle = '#d4a853';
            ctx.fillRect(-10, 11, 20, 4);
            ctx.fillStyle = '#78350f';
            ctx.fillRect(-2.5, 15, 5, 9);
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.arc(0, 25, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        } else if (vk === 'spear' || vk === 'snake_spear') {
          ctx.rotate(-Math.PI / 4);
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -8); ctx.stroke();
          // 红缨枪穗
          ctx.fillStyle = '#dc2626';
          ctx.beginPath(); ctx.arc(0, -7, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = bladeTone;
          ctx.strokeStyle = edgeTone;
          ctx.lineWidth = 1.2;
          if (vk === 'snake_spear') {
            ctx.beginPath();
            ctx.moveTo(-3, -8); ctx.quadraticCurveTo(-6, -15, 2, -19); ctx.lineTo(0, -27); ctx.lineTo(5, -18); ctx.quadraticCurveTo(-1, -13, 3, -8);
            ctx.closePath(); ctx.fill(); ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(0, -27); ctx.lineTo(-6, -9); ctx.lineTo(0, -12); ctx.lineTo(6, -9);
            ctx.closePath(); ctx.fill(); ctx.stroke();
          }
        } else if (vk === 'halberd' || vk === 'battleaxe' || vk === 'mace') {
          ctx.rotate(-Math.PI / 4);
          ctx.strokeStyle = '#57361a';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -20); ctx.stroke();
          ctx.fillStyle = bladeTone;
          ctx.strokeStyle = edgeTone;
          ctx.lineWidth = 1.3;
          if (vk === 'mace') {
            ctx.beginPath(); ctx.arc(0, -15, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            for (let a = 0; a < 8; a++) {
              const ang = (Math.PI * 2 * a) / 8;
              ctx.beginPath();
              ctx.moveTo(Math.cos(ang) * 9, -15 + Math.sin(ang) * 9);
              ctx.lineTo(Math.cos(ang) * 14, -15 + Math.sin(ang) * 14);
              ctx.stroke();
            }
          } else if (vk === 'battleaxe') {
            [-1, 1].forEach(side => {
              ctx.beginPath();
              ctx.moveTo(0, -18);
              ctx.quadraticCurveTo(side * 18, -24, side * 16, -6);
              ctx.quadraticCurveTo(side * 12, -2, 0, -6);
              ctx.closePath(); ctx.fill(); ctx.stroke();
            });
          } else {
            // 方天/月牙双刃戟
            ctx.beginPath(); ctx.moveTo(0, -27); ctx.lineTo(-4.5, -12); ctx.lineTo(4.5, -12); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.arc(3, -12, 11, -1.1, 1.1, false); ctx.lineTo(3, -7); ctx.closePath(); ctx.fill(); ctx.stroke();
          }
        } else if (vk === 'warbow' || vk === 'crossbow') {
          ctx.rotate(-Math.PI / 6);
          if (vk === 'crossbow') {
            ctx.fillStyle = '#78350f';
            ctx.fillRect(-3, -16, 6, 34);
            ctx.strokeStyle = '#d4a853';
            ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(0, -4, 18, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
            ctx.strokeStyle = '#e5e7eb';
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(0, 6); ctx.lineTo(16, -12); ctx.stroke();
          } else {
            ctx.strokeStyle = '#d4a853';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(-10, -22); ctx.quadraticCurveTo(14, 0, -10, 22);
            ctx.stroke();
            ctx.strokeStyle = '#e5e7eb';
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(-10, -22); ctx.lineTo(-10, 22); ctx.stroke();
            // 搭弦羽箭
            ctx.strokeStyle = bladeTone;
            ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(18, 0); ctx.stroke();
            ctx.fillStyle = edgeTone;
            ctx.beginPath(); ctx.moveTo(23, 0); ctx.lineTo(14, -4); ctx.lineTo(14, 4); ctx.closePath(); ctx.fill();
          }
        } else if (vk === 'dagger' || vk === 'chain_sickle') {
          ctx.rotate(-Math.PI / 4);
          if (vk === 'chain_sickle') {
            ctx.strokeStyle = '#9ca3af';
            ctx.lineWidth = 2;
            ctx.setLineDash([3, 2]);
            ctx.beginPath(); ctx.arc(-4, 8, 12, 0, Math.PI * 1.3); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#78350f';
            ctx.fillRect(-2, -10, 4, 20);
            ctx.fillStyle = bladeTone;
            ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(18, -14, 15, 2); ctx.quadraticCurveTo(9, -5, 0, -5); ctx.closePath(); ctx.fill();
          } else {
            [-5, 5].forEach((ox, idx) => {
              ctx.save();
              ctx.translate(ox, idx === 0 ? -2 : 4);
              ctx.fillStyle = bladeTone;
              ctx.beginPath(); ctx.moveTo(-3, 8); ctx.quadraticCurveTo(-4, -8, 2, -16); ctx.lineTo(3, 8); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#d4a853';
              ctx.fillRect(-5, 8, 10, 2.5);
              ctx.fillStyle = '#27272a';
              ctx.fillRect(-2, 10.5, 4, 7);
              ctx.restore();
            });
          }
        } else if (vk === 'talisman' || vk === 'feather_fan' || vk === 'shaman_staff') {
          if (vk === 'feather_fan') {
            ctx.rotate(-0.3);
            ctx.fillStyle = bladeTone;
            ctx.strokeStyle = '#d4a853';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, 14);
            ctx.bezierCurveTo(-20, 2, -18, -22, 0, -24);
            ctx.bezierCurveTo(18, -22, 20, 2, 0, 14);
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#78350f';
            ctx.fillRect(-2, 12, 4, 12);
          } else {
            ctx.fillStyle = '#fef08a';
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 2;
            ctx.fillRect(-11, -18, 22, 36);
            ctx.strokeRect(-9, -16, 18, 32);
            ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(-5, 0); ctx.lineTo(5, 4); ctx.lineTo(0, 12); ctx.stroke();
          }
        } else if (item.subIcon === 'horse') {
          // 汗血名驹金鞍图标
          ctx.fillStyle = item.rarity >= 4 ? '#dc2626' : '#d6d3d1';
          ctx.beginPath();
          ctx.moveTo(-12, 18); ctx.quadraticCurveTo(-14, -8, -2, -20); ctx.lineTo(14, -10); ctx.lineTo(10, -2); ctx.quadraticCurveTo(2, -4, 4, 18);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.arc(4, -12, 2.5, 0, Math.PI * 2); ctx.fill();
        } else if (item.subIcon === 'scroll') {
          // 传世兵书竹简
          ctx.fillStyle = '#d6c7a9';
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 2;
          ctx.fillRect(-16, -13, 32, 26);
          ctx.strokeRect(-16, -13, 32, 26);
          [-8, 0, 8].forEach(lx => { ctx.beginPath(); ctx.moveTo(lx, -13); ctx.lineTo(lx, 13); ctx.stroke(); });
          ctx.strokeStyle = '#b91c1c';
          ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke();
        } else if (item.subIcon === 'elixir') {
          // 紫金丹葫芦
          ctx.fillStyle = '#eab308';
          ctx.beginPath(); ctx.arc(0, -8, 8, 0, Math.PI * 2); ctx.arc(0, 8, 12, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#dc2626';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(-8, -1); ctx.lineTo(8, -1); ctx.stroke();
        } else {
          // 玄铁重铠护心镜图标
          ctx.fillStyle = '#334155';
          ctx.strokeStyle = '#d4a853';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-18, -14); ctx.lineTo(-10, -20); ctx.lineTo(10, -20); ctx.lineTo(18, -14);
          ctx.lineTo(14, 18); ctx.lineTo(0, 22); ctx.lineTo(-14, 18);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.arc(0, -3, 6.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // 3. 金石包角边框
        ctx.strokeStyle = pal[2];
        ctx.lineWidth = 2.5;
        ctx.strokeRect(2, 2, 60, 60);

        const url = c.toDataURL('image/png');
        _iconCache[item.id] = url;
        return url;
      }
