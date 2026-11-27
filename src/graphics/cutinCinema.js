// -------------------- 9. 20倍招式特效矩阵横版演出引擎（换武器变模型变攻速 + 随招式升阶进化 + 18类毁天灭地奇观！） --------------------
      const MartialPoses = {
        sheathed_ready: { pelvisY: -52, lean: 0.08, lHip: 2.05, lKnee: 1.45, rHip: 1.12, rKnee: 1.52, lSh: 1.35, lEl: 0.55, rSh: 2.15, rEl: 0.95, wepAng: 2.75, inSheath: 1, bowDraw: 0 },
        unsheathe_crouch: { pelvisY: -43, lean: 0.36, lHip: 2.28, lKnee: 1.35, rHip: 0.85, rKnee: 1.48, lSh: 1.55, lEl: 0.72, rSh: 2.38, rEl: 1.15, wepAng: 2.82, inSheath: 0.55, bowDraw: 0 },
        iaijutsu_draw_slash: { pelvisY: -48, lean: 0.28, lHip: 2.32, lKnee: 1.42, rHip: 0.76, rKnee: 1.34, lSh: 2.55, lEl: 2.75, rSh: -0.62, rEl: -0.45, wepAng: -0.58, inSheath: 0, bowDraw: 0 },
        lunge_thrust_prep: { pelvisY: -46, lean: 0.16, lHip: 1.95, lKnee: 1.40, rHip: 1.05, rKnee: 1.50, lSh: 0.35, lEl: -0.25, rSh: 2.48, rEl: 1.88, wepAng: 0.02, inSheath: 0, bowDraw: 0 },
        lunge_thrust_pierce: { pelvisY: -41, lean: 0.48, lHip: 2.50, lKnee: 1.45, rHip: 0.55, rKnee: 1.26, lSh: 2.72, lEl: 2.85, rSh: 0.03, rEl: 0.01, wepAng: 0.01, inSheath: 0, bowDraw: 0 },
        dagger_stab_1: { pelvisY: -40, lean: 0.52, lHip: 2.48, lKnee: 1.42, rHip: 0.58, rKnee: 1.28, lSh: 2.40, lEl: 2.15, rSh: 0.08, rEl: -0.04, wepAng: 0.04, inSheath: 0, bowDraw: 0 },
        dagger_stab_2: { pelvisY: -42, lean: 0.44, lHip: 2.36, lKnee: 1.40, rHip: 0.68, rKnee: 1.35, lSh: 0.12, lEl: 0.02, rSh: -0.48, rEl: -0.22, wepAng: -0.32, inSheath: 0, bowDraw: 0 },
        ninja_ready: { pelvisY: -42, lean: 0.38, lHip: 2.35, lKnee: 1.32, rHip: 0.78, rKnee: 1.42, lSh: 2.25, lEl: 2.55, rSh: 2.05, rEl: 2.65, wepAng: 2.65, inSheath: 0, bowDraw: 0 },
        ninja_leap_throw: { pelvisY: -86, lean: -0.22, lHip: 1.75, lKnee: 2.30, rHip: 1.10, rKnee: 2.15, lSh: -0.95, lEl: -1.35, rSh: -2.15, rEl: -2.55, wepAng: -2.20, inSheath: 0, bowDraw: 0 },
        spear_ready: { pelvisY: -50, lean: 0.12, lHip: 2.05, lKnee: 1.46, rHip: 1.08, rKnee: 1.50, lSh: 0.55, lEl: -0.15, rSh: 1.85, rEl: 0.85, wepAng: -0.18, inSheath: 0, bowDraw: 0 },
        spear_charge_couch: { pelvisY: -45, lean: 0.42, lHip: 2.42, lKnee: 1.40, rHip: 0.65, rKnee: 1.32, lSh: 0.25, lEl: 0.05, rSh: 0.15, rEl: 0.02, wepAng: 0.0, inSheath: 0, bowDraw: 0 },
        heavy_ready: { pelvisY: -50, lean: 0.10, lHip: 2.08, lKnee: 1.45, rHip: 1.05, rKnee: 1.50, lSh: 0.65, lEl: -0.10, rSh: -0.85, rEl: -1.45, wepAng: -1.25, inSheath: 0, bowDraw: 0 },
        aerial_high_raise: { pelvisY: -88, lean: -0.16, lHip: 1.85, lKnee: 2.35, rHip: 1.15, rKnee: 2.15, lSh: -1.88, lEl: -2.28, rSh: -2.08, rEl: -2.38, wepAng: -2.22, inSheath: 0, bowDraw: 0 },
        cleave_slam_down: { pelvisY: -42, lean: 0.46, lHip: 2.45, lKnee: 1.36, rHip: 0.65, rKnee: 1.34, lSh: 0.72, lEl: 0.85, rSh: 0.68, rEl: 0.82, wepAng: 0.72, inSheath: 0, bowDraw: 0 },
        guard_parry: { pelvisY: -48, lean: -0.22, lHip: 2.15, lKnee: 1.45, rHip: 0.95, rKnee: 1.48, lSh: -0.35, lEl: -1.15, rSh: -0.45, rEl: -1.35, wepAng: -1.52, inSheath: 0, bowDraw: 0 },
        hit_stagger: { pelvisY: -49, lean: -0.44, lHip: 1.92, lKnee: 1.48, rHip: 1.05, rKnee: 1.55, lSh: -0.85, lEl: 0.35, rSh: 0.95, rEl: 1.65, wepAng: 1.35, inSheath: 0, bowDraw: 0 },
        bow_stand_ready: { pelvisY: -48, lean: 0.04, lHip: 2.18, lKnee: 1.48, rHip: 1.02, rKnee: 1.52, lSh: 0.12, lEl: 0.05, rSh: 0.35, rEl: 0.85, wepAng: 0.0, inSheath: 0, bowDraw: 0.15 },
        bow_full_draw: { pelvisY: -47, lean: -0.06, lHip: 2.25, lKnee: 1.48, rHip: 0.96, rKnee: 1.52, lSh: 0.0, lEl: 0.0, rSh: 2.65, rEl: 0.25, wepAng: 0.0, inSheath: 0, bowDraw: 1.0 },
        bow_release: { pelvisY: -47, lean: -0.10, lHip: 2.25, lKnee: 1.48, rHip: 0.96, rKnee: 1.52, lSh: -0.05, lEl: -0.05, rSh: 2.85, rEl: 2.45, wepAng: -0.04, inSheath: 0, bowDraw: 0.0 },
        bow_sky_draw: { pelvisY: -46, lean: -0.24, lHip: 2.28, lKnee: 1.48, rHip: 0.92, rKnee: 1.54, lSh: -0.68, lEl: -0.68, rSh: 2.15, rEl: -0.35, wepAng: -0.68, inSheath: 0, bowDraw: 1.0 },
        bow_sky_release: { pelvisY: -46, lean: -0.28, lHip: 2.28, lKnee: 1.48, rHip: 0.92, rKnee: 1.54, lSh: -0.72, lEl: -0.72, rSh: 2.55, rEl: 1.85, wepAng: -0.72, inSheath: 0, bowDraw: 0.0 },
        mage_seal: { pelvisY: -54, lean: 0.08, lHip: 2.02, lKnee: 1.50, rHip: 1.15, rKnee: 1.52, lSh: -0.15, lEl: -0.85, rSh: -0.55, rEl: -0.25, wepAng: -0.45, inSheath: 0, bowDraw: 0 },
        mage_sky_call: { pelvisY: -68, lean: -0.14, lHip: 1.95, lKnee: 1.65, rHip: 1.18, rKnee: 1.68, lSh: -1.75, lEl: -2.15, rSh: -1.85, rEl: -2.25, wepAng: -1.65, inSheath: 0, bowDraw: 0 },
        mage_palm_push: { pelvisY: -50, lean: 0.26, lHip: 2.28, lKnee: 1.45, rHip: 0.88, rKnee: 1.48, lSh: 0.15, lEl: 0.05, rSh: 0.02, rEl: 0.0, wepAng: 0.05, inSheath: 0, bowDraw: 0 }
      };

      const POSE_KEYS = ['pelvisY', 'lean', 'lHip', 'lKnee', 'rHip', 'rKnee', 'lSh', 'lEl', 'rSh', 'rEl', 'wepAng', 'inSheath', 'bowDraw'];
      function lerpVal(a, b, t) { return a + (b - a) * t; }
      function copyPose(srcP, dstP) {
        const out = dstP || {};
        for (let i = 0; i < POSE_KEYS.length; i++) {
          const k = POSE_KEYS[i];
          out[k] = srcP[k];
        }
        return out;
      }
      function blendMartialPose(pA, pB, rawT, dstP) {
        const t = rawT <= 0 ? 0 : (rawT >= 1 ? 1 : rawT);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const out = dstP || {};
        for (let i = 0; i < POSE_KEYS.length; i++) {
          const k = POSE_KEYS[i];
          out[k] = k === 'inSheath' ? (t < 0.5 ? pA[k] : pB[k]) : (pA[k] + (pB[k] - pA[k]) * ease);
        }
        return out;
      }

      // ==================== 预烘焙光晕精灵图与绢本水墨远山舞台缓存（零实时模糊/渐变开销，帧率与质感百倍跃升！） ====================
      const _cutinGlowCache = {};
      function getCutinGlowSprite(colHex) {
        if (_cutinGlowCache[colHex]) return _cutinGlowCache[colHex];
        const c = document.createElement('canvas');
        c.width = 96; c.height = 96;
        const gctx = c.getContext('2d');
        const gd = gctx.createRadialGradient(48, 48, 2, 48, 48, 46);
        gd.addColorStop(0, '#ffffff');
        gd.addColorStop(0.28, colHex);
        gd.addColorStop(1, 'rgba(0,0,0,0)');
        gctx.fillStyle = gd;
        gctx.fillRect(0, 0, 96, 96);
        _cutinGlowCache[colHex] = c;
        return c;
      }

      // ==================== 十二大古战场主题 × 四层真视差(天穹/远山城郭/中景古建林木/虚焦近景)预烘焙引擎 ====================
      const STAGE_THEME_CONFIGS = {
        camp_dusk:              { sky: ['#1a1310', '#573624', '#b87648', '#e6c89c'], moon: '#fff7ed', glow: 'rgba(251,191,36,0.34)', far: '#362821', mid: '#1f1815', ground: '#151210', horizon: '#d4a853', arch: 'camp' },
        luoshui_burning_bridge: { sky: ['#1c0707', '#69150e', '#c2410c', '#f59e0b'], moon: '#fef08a', glow: 'rgba(239,68,68,0.52)',  far: '#3b110e', mid: '#210a08', ground: '#140908', horizon: '#f97316', arch: 'bridge' },
        bamboo_mist_forest:     { sky: ['#0c1a17', '#1d3b34', '#4b7a6c', '#b7d4c8'], moon: '#ecfdf5', glow: 'rgba(110,231,183,0.28)',far: '#1e3830', mid: '#11241e', ground: '#0b1411', horizon: '#6ee7b7', arch: 'bamboo' },
        reed_marsh_rain:        { sky: ['#111827', '#334155', '#64748b', '#cbd5e1'], moon: '#f1f5f9', glow: 'rgba(148,163,184,0.30)',far: '#263345', mid: '#17212e', ground: '#0d131c', horizon: '#93c5fd', arch: 'marsh' },
        yellow_river_storm:     { sky: ['#1f1912', '#5c4528', '#a67c46', '#dfd0b4'], moon: '#fef3c7', glow: 'rgba(245,158,11,0.36)', far: '#3d2e1e', mid: '#261c12', ground: '#14100c', horizon: '#fbbf24', arch: 'river' },
        jinyang_blizzard_wall:  { sky: ['#0f172a', '#293b56', '#6b85a6', '#e2e8f0'], moon: '#ffffff', glow: 'rgba(186,230,253,0.40)',far: '#2c3e57', mid: '#1b283b', ground: '#111824', horizon: '#bae6fd', arch: 'snow_wall' },
        taihang_red_canyon:     { sky: ['#240c0a', '#6e2318', '#b85335', '#e8b28e'], moon: '#fde68a', glow: 'rgba(249,115,22,0.40)', far: '#471a13', mid: '#2b100c', ground: '#170b09', horizon: '#fb923c', arch: 'canyon' },
        bagua_thunder_ruins:    { sky: ['#130d26', '#2e1d59', '#61439e', '#c4b5fd'], moon: '#f3e8ff', glow: 'rgba(192,132,252,0.46)',far: '#271a47', mid: '#170f2e', ground: '#0d091a', horizon: '#c084fc', arch: 'ruins' },
        yecheng_imperial_palace:{ sky: ['#170b12', '#4a1525', '#99293b', '#e5a99e'], moon: '#fef08a', glow: 'rgba(244,63,94,0.40)',  far: '#33111c', mid: '#1c0a10', ground: '#12080c', horizon: '#facc15', arch: 'palace' },
        tongque_sky_towers:     { sky: ['#141624', '#313856', '#7c6f8c', '#e8d5b7'], moon: '#fef9c3', glow: 'rgba(253,224,71,0.44)', far: '#292d45', mid: '#181b2b', ground: '#0f111c', horizon: '#fde047', arch: 'towers' },
        sunset_steppe:          { sky: ['#261008', '#7c2d12', '#d97706', '#fde68a'], moon: '#fef08a', glow: 'rgba(245,158,11,0.48)', far: '#451a08', mid: '#291005', ground: '#170a05', horizon: '#f59e0b', arch: 'steppe' },
        greatwall_watchtower:   { sky: ['#1c110d', '#542c1d', '#a85b3b', '#e6be9a'], moon: '#ffedd5', glow: 'rgba(251,146,60,0.42)', far: '#382017', mid: '#21130e', ground: '#120b09', horizon: '#f59e0b', arch: 'greatwall' },
        liantai_blood_eclipse:  { sky: ['#0d0406', '#450a0a', '#991b1b', '#f87171'], moon: '#180404', glow: 'rgba(220,38,38,0.75)',  far: '#290707', mid: '#170404', ground: '#0c0304', horizon: '#ef4444', arch: 'eclipse' }
      };

      function resolveBattleStageTheme(camp, terrainId) {
        if (terrainId === 1) return 'bamboo_mist_forest';
        if (terrainId === 2 || terrainId === 3) return (camp && camp.weather === 'snow') ? 'jinyang_blizzard_wall' : 'luoshui_burning_bridge';
        if (terrainId === 9) return 'bagua_thunder_ruins';
        if (terrainId === 5 && camp && camp.id >= 22) return 'yecheng_imperial_palace';
        return (camp && camp.bgTheme) ? camp.bgTheme : 'camp_dusk';
      }

      const _parallaxStageCache = {};
      function getParallaxStageBundle(W, H, themeKey) {
        const key = `${W}x${H}_${themeKey}`;
        if (_parallaxStageCache[key]) return _parallaxStageCache[key];

        const cfg = STAGE_THEME_CONFIGS[themeKey] || STAGE_THEME_CONFIGS.camp_dusk;
        const pad = 220; // 宽裕左右视差推拉出血余量
        const cw = W + pad * 2, ch = H + pad * 2;
        const groundY = H * 0.80;
        const mkLayer = () => { const c = document.createElement('canvas'); c.width = cw; c.height = ch; return c; };

        // ---------- Layer 0: 极远景天穹、绢帛纹理、寒月/血蚀日冕与流云 (Parallax 0.10x) ----------
        const skyC = mkLayer();
        const sctx = skyC.getContext('2d');
        sctx.save(); sctx.translate(pad, pad);
        const skyG = sctx.createLinearGradient(0, -pad, 0, groundY + 40);
        skyG.addColorStop(0, cfg.sky[0]);
        skyG.addColorStop(0.38, cfg.sky[1]);
        skyG.addColorStop(0.75, cfg.sky[2]);
        skyG.addColorStop(1, cfg.sky[3]);
        sctx.fillStyle = skyG;
        sctx.fillRect(-pad, -pad, cw, groundY + pad + 40);

        // 绢本暗纹肌理
        sctx.strokeStyle = 'rgba(255, 248, 232, 0.04)';
        sctx.lineWidth = 1;
        for (let y = -pad; y < groundY; y += 7) { sctx.beginPath(); sctx.moveTo(-pad, y); sctx.lineTo(W + pad, y); sctx.stroke(); }

        // 巨轮天体（圆月 / 血月日蚀金环）
        const mx = W * 0.52, my = H * 0.31, mr = H * 0.25;
        const mg = sctx.createRadialGradient(mx, my, mr * 0.35, mx, my, mr * 2.0);
        mg.addColorStop(0, cfg.glow);
        mg.addColorStop(0.55, cfg.glow.replace(/0\.\d+\)/, '0.16)'));
        mg.addColorStop(1, 'rgba(0,0,0,0)');
        sctx.fillStyle = mg;
        sctx.beginPath(); sctx.arc(mx, my, mr * 2.0, 0, Math.PI * 2); sctx.fill();

        sctx.fillStyle = cfg.moon;
        sctx.globalAlpha = cfg.arch === 'eclipse' ? 0.95 : 0.86;
        sctx.beginPath(); sctx.arc(mx, my, mr, 0, Math.PI * 2); sctx.fill();
        if (cfg.arch === 'eclipse') {
          sctx.strokeStyle = '#fca5a5'; sctx.lineWidth = 4.5;
          sctx.beginPath(); sctx.arc(mx, my, mr + 2, 0, Math.PI * 2); sctx.stroke();
        }
        sctx.globalAlpha = 1.0;
        sctx.restore();

        // ---------- Layer 1: 远景群山、万里长城烽燧、皇城天际线 (Parallax 0.30x) ----------
        const farC = mkLayer();
        const fctx = farC.getContext('2d');
        fctx.save(); fctx.translate(pad, pad);
        fctx.fillStyle = cfg.far;
        fctx.globalAlpha = 0.56;
        fctx.beginPath();
        fctx.moveTo(-pad, groundY + 10);
        const peaks = [[-0.18, 130], [0.04, 185], [0.22, 108], [0.41, 205], [0.60, 118], [0.79, 192], [0.96, 115], [1.18, 168]];
        peaks.forEach(([px, ph]) => fctx.lineTo(W * px, groundY - ph));
        fctx.lineTo(W + pad, groundY + 10);
        fctx.closePath();
        fctx.fill();

        // 远山特色地标剪影（长城敌楼 / 皇城大殿 / 铜雀高阁）
        fctx.globalAlpha = 0.72;
        if (cfg.arch === 'greatwall' || cfg.arch === 'snow_wall') {
          fctx.strokeStyle = cfg.far; fctx.lineWidth = 8;
          fctx.beginPath();
          peaks.forEach(([px, ph], i) => { if (i === 0) fctx.moveTo(W * px, groundY - ph + 6); else fctx.lineTo(W * px, groundY - ph + 6); });
          fctx.stroke();
          [[0.04, 185], [0.41, 205], [0.79, 192]].forEach(([px, ph]) => {
            fctx.fillRect(W * px - 14, groundY - ph - 22, 28, 26);
            fctx.fillStyle = '#f97316';
            fctx.beginPath(); fctx.arc(W * px, groundY - ph - 26, 6, 0, Math.PI * 2); fctx.fill();
            fctx.fillStyle = cfg.far;
          });
        } else if (cfg.arch === 'palace' || cfg.arch === 'towers') {
          // 远景重檐庑殿顶皇城宫阙群
          [[0.22, 115, 95], [0.50, 152, 130], [0.78, 118, 95]].forEach(([px, ph, pw]) => {
            const cx0 = W * px;
            fctx.fillRect(cx0 - pw * 0.38, groundY - ph, pw * 0.76, ph);
            fctx.beginPath();
            fctx.moveTo(cx0 - pw * 0.56, groundY - ph + 6);
            fctx.quadraticCurveTo(cx0, groundY - ph - 32, cx0 + pw * 0.56, groundY - ph + 6);
            fctx.closePath(); fctx.fill();
          });
        }

        // 远谷流云雾带
        const mistG = fctx.createLinearGradient(0, groundY - 95, 0, groundY + 5);
        mistG.addColorStop(0, 'rgba(255,255,255,0)');
        mistG.addColorStop(1, cfg.sky[3] + '55');
        fctx.globalAlpha = 1;
        fctx.fillStyle = mistG;
        fctx.fillRect(-pad, groundY - 95, cw, 100);
        fctx.restore();

        // ---------- Layer 2: 中景古建筑、断桥、苍竹林、八卦石柱、战车旌旗 (Parallax 0.62x) ----------
        const midC = mkLayer();
        const mctx = midC.getContext('2d');
        mctx.save(); mctx.translate(pad, pad);
        mctx.fillStyle = cfg.mid;

        if (cfg.arch === 'bamboo') {
          // 错落修竹林与古石灯笼
          for (let bi = -3; bi <= 18; bi++) {
            const bx = bi * (W / 14) + (bi % 3) * 11;
            const tilt = ((bi % 5) - 2) * 0.04;
            mctx.save();
            mctx.translate(bx, groundY);
            mctx.rotate(tilt);
            mctx.globalAlpha = bi % 2 === 0 ? 0.78 : 0.45;
            mctx.strokeStyle = cfg.mid;
            mctx.lineWidth = bi % 2 === 0 ? 7 : 4.5;
            mctx.beginPath(); mctx.moveTo(0, 0); mctx.lineTo(0, -H * 0.85); mctx.stroke();
            // 竹节与竹叶簇
            mctx.strokeStyle = cfg.horizon; mctx.lineWidth = 1.2;
            for (let ny = -45; ny > -H * 0.8; ny -= 52) {
              mctx.beginPath(); mctx.moveTo(-4, ny); mctx.lineTo(4, ny); mctx.stroke();
            }
            mctx.restore();
          }
        } else if (cfg.arch === 'bridge' || cfg.arch === 'marsh' || cfg.arch === 'river') {
          // 中景古渡木栈桥桩、战船残帆与滔滔河水
          mctx.globalAlpha = 0.82;
          for (let px = -120; px < W + 140; px += 88) {
            mctx.fillRect(px, groundY - 74, 14, 76);
            mctx.fillRect(px - 10, groundY - 68, 98, 9);
          }
          // 远岸燃烧战船剪影
          [[W * 0.16, 1.0], [W * 0.82, 0.85]].forEach(([sx, sc]) => {
            mctx.beginPath();
            mctx.moveTo(sx - 55 * sc, groundY - 18);
            mctx.lineTo(sx + 60 * sc, groundY - 18);
            mctx.lineTo(sx + 42 * sc, groundY);
            mctx.lineTo(sx - 40 * sc, groundY);
            mctx.closePath(); mctx.fill();
            mctx.fillRect(sx - 3, groundY - 98 * sc, 5, 80 * sc);
          });
        } else if (cfg.arch === 'ruins') {
          // 奇门八阵巨型符文石柱群
          [-0.05, 0.16, 0.38, 0.64, 0.86, 1.06].forEach((rx, idx) => {
            const x0 = W * rx, h0 = 95 + (idx % 3) * 38;
            mctx.globalAlpha = 0.84;
            mctx.fillStyle = cfg.mid;
            mctx.fillRect(x0 - 16, groundY - h0, 32, h0);
            mctx.strokeStyle = '#c084fc'; mctx.lineWidth = 2;
            mctx.strokeRect(x0 - 10, groundY - h0 + 14, 20, h0 - 28);
          });
        } else if (cfg.arch === 'palace' || cfg.arch === 'towers') {
          // 中景汉白玉雕栏、朱漆廊柱与青铜仙鹤灯台
          mctx.globalAlpha = 0.86;
          for (let px = -80; px <= W + 100; px += 155) {
            mctx.fillStyle = cfg.mid;
            mctx.fillRect(px - 9, groundY - 165, 18, 165);
            mctx.fillStyle = '#f59e0b';
            mctx.fillRect(px - 12, groundY - 165, 24, 6);
          }
          mctx.fillStyle = cfg.mid;
          mctx.fillRect(-pad, groundY - 26, cw, 8);
        } else {
          // 辕门箭楼、折戟战车、巨石松柏与迎风大纛
          [[0.08, 118], [0.88, 126]].forEach(([rx, th]) => {
            const tx = W * rx;
            mctx.globalAlpha = 0.85;
            mctx.fillStyle = cfg.mid;
            mctx.beginPath();
            mctx.moveTo(tx - 34, groundY); mctx.lineTo(tx - 24, groundY - th);
            mctx.lineTo(tx + 24, groundY - th); mctx.lineTo(tx + 34, groundY);
            mctx.closePath(); mctx.fill();
            mctx.fillRect(tx - 38, groundY - th - 12, 76, 14);
          });
          // 古战场插地残兵长戟与飘扬军旗
          [-60, W * 0.28, W * 0.72, W + 65].forEach((fx, i) => {
            mctx.save(); mctx.translate(fx, groundY); mctx.rotate((i % 2 === 0 ? -1 : 1) * 0.16);
            mctx.strokeStyle = cfg.mid; mctx.lineWidth = 3.2;
            mctx.beginPath(); mctx.moveTo(0, 0); mctx.lineTo(0, -82); mctx.stroke();
            mctx.fillStyle = 'rgba(153, 27, 27, 0.72)';
            mctx.beginPath(); mctx.moveTo(0, -80); mctx.lineTo(36, -68); mctx.lineTo(24, -48); mctx.lineTo(0, -54); mctx.closePath(); mctx.fill();
            mctx.restore();
          });
        }
        mctx.restore();

        // ---------- Layer 3: 主景地面砂石肌理 (Parallax 1.00x) ----------
        const grdC = mkLayer();
        const gctx = grdC.getContext('2d');
        gctx.save(); gctx.translate(pad, pad);
        const gg = gctx.createLinearGradient(0, groundY, 0, H + pad);
        gg.addColorStop(0, cfg.ground);
        gg.addColorStop(0.25, '#09090c');
        gg.addColorStop(1, '#040406');
        gctx.fillStyle = gg;
        gctx.fillRect(-pad, groundY, cw, H - groundY + pad);
        gctx.strokeStyle = cfg.horizon;
        gctx.globalAlpha = 0.50;
        gctx.lineWidth = 2.0;
        gctx.beginPath(); gctx.moveTo(-pad, groundY + 0.5); gctx.lineTo(W + pad, groundY + 0.5); gctx.stroke();
        gctx.globalAlpha = 1;
        for (let p = 0; p < 68; p++) {
          const px = ((p * 83) % (W + 280)) - 140;
          const py = groundY + 5 + (p * 19) % 48;
          gctx.fillStyle = p % 3 === 0 ? 'rgba(214, 198, 172, 0.15)' : 'rgba(55, 50, 46, 0.30)';
          gctx.fillRect(px, py, 3 + (p % 4), 2);
        }
        gctx.restore();

        // ---------- Layer 4: 超近景虚焦前景剪影层 (Parallax 1.42x 反向掠过镜头前，电影景深拉满！) ----------
        const fgC = mkLayer();
        const fgctx = fgC.getContext('2d');
        fgctx.save(); fgctx.translate(pad, pad);
        fgctx.fillStyle = 'rgba(5, 5, 8, 0.76)';
        // 左右两侧前景折断车轮、拒马斜刺长矛或竹叶巨石剪影
        [[-75, 1], [W * 0.06, 1], [W * 0.92, -1], [W + 85, -1]].forEach(([fx, dirS]) => {
          fgctx.save();
          fgctx.translate(fx, H + 18);
          // 近景怪石基座
          fgctx.beginPath();
          fgctx.arc(0, 0, 54, Math.PI, Math.PI * 2);
          fgctx.fill();
          if (cfg.arch === 'bamboo') {
            // 近景大竹叶剪影
            for (let lf = 0; lf < 4; lf++) {
              fgctx.save();
              fgctx.rotate(dirS * (0.25 + lf * 0.18));
              fgctx.beginPath(); fgctx.ellipse(0, -85 - lf * 16, 10, 48, 0.3, 0, Math.PI * 2); fgctx.fill();
              fgctx.restore();
            }
          } else {
            // 近景斜插残戟与拒马木桩
            fgctx.strokeStyle = 'rgba(6, 6, 10, 0.82)';
            fgctx.lineWidth = 7.5;
            fgctx.beginPath(); fgctx.moveTo(0, -10); fgctx.lineTo(dirS * 46, -128); fgctx.stroke();
            fgctx.lineWidth = 4.5;
            fgctx.beginPath(); fgctx.moveTo(dirS * 18, -8); fgctx.lineTo(-dirS * 22, -96); fgctx.stroke();
          }
          fgctx.restore();
        });
        // 屏幕四角暗角镜头感烘焙在近景之上
        const vig = fgctx.createRadialGradient(W * 0.5, H * 0.46, H * 0.36, W * 0.5, H * 0.5, W * 0.76);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(4, 4, 7, 0.62)');
        fgctx.fillStyle = vig;
        fgctx.fillRect(-pad, -pad, cw, ch);
        fgctx.restore();

        const bundle = { pad, skyC, farC, midC, grdC, fgC, cfg };
        _parallaxStageCache[key] = bundle;
        return bundle;
      }

      const _previewBgCache = {};
      function getPrebakedPreviewBackdrop(W, H, isHighTier) {
        const key = `${W}x${H}_${isHighTier ? 1 : 0}`;
        if (_previewBgCache[key]) return _previewBgCache[key];
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const pctx = c.getContext('2d');
        const groundY = H * 0.82;
        const g = pctx.createLinearGradient(0, 0, 0, groundY);
        g.addColorStop(0, '#141210');
        g.addColorStop(0.55, '#36322e');
        g.addColorStop(1, '#78716c');
        pctx.fillStyle = g;
        pctx.fillRect(0, 0, W, H);

        const mr = H * 0.30;
        const mg = pctx.createRadialGradient(W * 0.5, H * 0.42, 4, W * 0.5, H * 0.42, mr * 1.45);
        mg.addColorStop(0, isHighTier ? 'rgba(239, 68, 68, 0.65)' : 'rgba(254, 243, 199, 0.42)');
        mg.addColorStop(1, 'rgba(0,0,0,0)');
        pctx.fillStyle = mg;
        pctx.beginPath(); pctx.arc(W * 0.5, H * 0.42, mr * 1.45, 0, Math.PI * 2); pctx.fill();

        pctx.fillStyle = isHighTier ? 'rgba(185, 28, 28, 0.58)' : 'rgba(254, 249, 232, 0.32)';
        pctx.beginPath(); pctx.arc(W * 0.5, H * 0.42, mr, 0, Math.PI * 2); pctx.fill();

        pctx.fillStyle = '#09090b';
        pctx.fillRect(0, groundY, W, H - groundY);
        pctx.strokeStyle = 'rgba(212, 168, 83, 0.45)';
        pctx.lineWidth = 1.5;
        pctx.beginPath(); pctx.moveTo(0, groundY); pctx.lineTo(W, groundY); pctx.stroke();
        _previewBgCache[key] = c;
        return c;
      }

      function resolveWeaponVisualKind(u, forceDagger) {
        if (forceDagger) return 'dagger';
        const wp = (typeof getUnitWeaponProfile === 'function') ? getUnitWeaponProfile(u) : null;
        if (wp && wp.visualKind) return wp.visualKind;
        if (u.unitClass === 'archer') return 'warbow';
        if (u.unitClass === 'mage') return u.team === 'enemy' ? 'shaman_staff' : 'talisman';
        if (u.unitClass === 'ninja') return 'dagger';
        if (u.id === 'ranmin') return 'halberd';
        if (u.weaponSub === 'axe' || (u.name && u.name.indexOf('斧') >= 0)) return 'battleaxe';
        if ((u.name && u.name.indexOf('锤') >= 0) || (u.team === 'enemy' && u.isBoss && u.unitClass === 'berserker')) return 'mace';
        if (u.unitClass === 'lancer' || u.unitClass === 'cavalry' || u.unitClass === 'berserker') return 'spear';
        return 'sword';
      }

      function resolveUnitBasePose(u, isCloseDagger) {
        const vk = resolveWeaponVisualKind(u, isCloseDagger);
        if (vk === 'warbow' || vk === 'crossbow') return MartialPoses.bow_stand_ready;
        if (vk === 'talisman' || vk === 'feather_fan' || vk === 'shaman_staff') return MartialPoses.mage_seal;
        if (vk === 'dagger' || vk === 'chain_sickle') return MartialPoses.ninja_ready;
        if (vk === 'spear' || vk === 'snake_spear') return MartialPoses.spear_ready;
        if (vk === 'halberd' || vk === 'battleaxe' || vk === 'mace' || vk === 'greatsword') return MartialPoses.heavy_ready;
        if (vk === 'twin_sword') return MartialPoses.ninja_ready;
        return MartialPoses.sheathed_ready;
      }

      const ELEM_PALETTES = {
        phys:    { main: '#dc2626', glow: '#fef08a', ring: '#1c1917' },
        fire:    { main: '#ea580c', glow: '#fef08a', ring: '#991b1b' },
        ice:     { main: '#0284c7', glow: '#e0f2fe', ring: '#0369a1' },
        thunder: { main: '#9333ea', glow: '#fef08a', ring: '#6b21a8' },
        wind:    { main: '#10b981', glow: '#d1fae5', ring: '#047857' },
        poison:  { main: '#65a30d', glow: '#ecfccb', ring: '#4d7c0f' },
        blood:   { main: '#b91c1c', glow: '#fca5a5', ring: '#7f1d1d' },
        star:    { main: '#d97706', glow: '#fef08a', ring: '#78350f' },
        holy:    { main: '#eab308', glow: '#ffffff', ring: '#a16207' },
        water:   { main: '#0369a1', glow: '#bae6fd', ring: '#1e3a8a' }
      };

      const CutinCinema = {
        play(attacker, defender, combatResult, onDone) {
          if (!State.cutinEnabled) {
            if (combatResult.skill && ((combatResult.blastTiles && combatResult.blastTiles.length > 1) || combatResult.dist > 1)) {
              SoundEngine.playSfx('skill');
              ThreeBoard.play3DAoeSpectacle(attacker, defender, combatResult.blastTiles, combatResult.skill, () => {
                SoundEngine.playSfx(combatResult.skill.element === 'thunder' ? 'thunder' : (combatResult.skill.element === 'fire' ? 'fire_roar' : 'heavy_smash'));
                onDone();
              });
            } else {
              SoundEngine.playSfx('whoosh');
              ThreeBoard.play3DLungeAndHit(attacker, defender, combatResult.crit1 || !!combatResult.skill, () => {
                SoundEngine.playSfx(combatResult.hit1 ? (combatResult.crit1 ? 'crit' : 'slash') : 'clash');
                onDone();
              });
            }
            return;
          }

          const overlay = document.getElementById('cutinOverlay');
          const canvas = document.getElementById('cutinCanvas');
          const logBar = document.getElementById('cutinLogBar');
          const splash = document.getElementById('cutinSkillSplash');
          State.cutinActive = true;
          const spLbl = document.getElementById('btnCutinSpeed');
          if (spLbl) {
            if (typeof syncSpeedButtonsUI === 'function') syncSpeedButtonsUI();
          }
          overlay.classList.remove('hidden');
          overlay.classList.add('flex');

          const camp = CAMPAIGNS[State.campaignIdx] || CAMPAIGNS[0];
          const defTerrain = TERRAINS[State.grid[defender.z][defender.x]] || TERRAINS[0];
          document.getElementById('cutinBannerTitle').textContent = `${camp.title.split('：')[1]} · ${defTerrain.name}`;

          const leftU = attacker.team === 'ally' ? attacker : defender;
          const rightU = attacker.team === 'ally' ? defender : attacker;
          const attIsLeft = attacker.uid === leftU.uid;

          document.getElementById('ciLeftImg').src = leftU.avatar;
          document.getElementById('ciLeftName').textContent = leftU.name;
          document.getElementById('ciRightImg').src = rightU.avatar;
          document.getElementById('ciRightName').textContent = rightU.name;

          let leftCurHp = combatResult.startLeftHp;
          let rightCurHp = combatResult.startRightHp;
          const updateBars = (instantGhost = false) => {
            const lp = Math.max(0, (leftCurHp / leftU.maxHp) * 100) + '%';
            const rp = Math.max(0, (rightCurHp / rightU.maxHp) * 100) + '%';
            document.getElementById('ciLeftHpBar').style.width = lp;
            document.getElementById('ciLeftHpVal').textContent = `${Math.max(0, Math.round(leftCurHp))} / ${leftU.maxHp}`;
            document.getElementById('ciRightHpBar').style.width = rp;
            document.getElementById('ciRightHpVal').textContent = `${Math.max(0, Math.round(rightCurHp))} / ${rightU.maxHp}`;
            const lg = document.getElementById('ciLeftGhostBar');
            const rg = document.getElementById('ciRightGhostBar');
            if (instantGhost) {
              if (lg) lg.style.width = lp;
              if (rg) rg.style.width = rp;
            } else {
              setTimeout(() => {
                if (lg) lg.style.width = lp;
                if (rg) rg.style.width = rp;
              }, 260);
            }
          };
          updateBars(true);

          const ctx = canvas.getContext('2d');
          const resizeC = () => {
            canvas.width = canvas.clientWidth || 960;
            canvas.height = canvas.clientHeight || 440;
          };
          resizeC();

          let skipped = false;
          let animFrame = null;
          const finish = () => {
            if (skipped) return;
            skipped = true;
            State.cutinActive = false;
            if (typeof ThreeBoard !== 'undefined') ThreeBoard._hudDirty = true;
            if (animFrame) cancelAnimationFrame(animFrame);
            splash.classList.add('hidden');
            splash.classList.remove('flex');
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
            onDone();
          };
          document.getElementById('btnSkipCutin').onclick = finish;

          const skillObj = combatResult.skill;
          const vfxScale = (skillObj && skillObj.vfxScale) ? skillObj.vfxScale : 1.0;
          const attWepProf = (typeof getUnitWeaponProfile === 'function') ? getUnitWeaponProfile(attacker) : { element: 'phys', spdMult: 1.0 };
          const activeElement = (skillObj && skillObj.element) ? skillObj.element : (attWepProf.element || 'phys');
          const elemPal = ELEM_PALETTES[activeElement] || ELEM_PALETTES.phys;
          const wepSpeed = skillObj ? 1.0 : (0.95 + ((attWepProf.spdMult || 1.0) - 1.0) * 0.22);

          const combatDist = combatResult.dist || (Math.abs(attacker.x - defender.x) + Math.abs(attacker.z - defender.z)) || 1;
          const attArcherCloseKnife = (attacker.unitClass === 'archer' && combatDist === 1 && !skillObj);
          const defArcherCloseKnife = (defender.unitClass === 'archer' && combatDist === 1);

          const isTranscendent = !!(combatResult.isTranscendent && skillObj);
          const defTerId = (State.grid[defender.z] && State.grid[defender.z][defender.x] !== undefined) ? State.grid[defender.z][defender.x] : 0;
          const stageThemeKey = resolveBattleStageTheme(camp, defTerId);

          if (skillObj && !isTranscendent) {
            splash.classList.remove('hidden', 'slash-cutin-anim');
            void splash.offsetWidth;
            splash.classList.add('flex', 'slash-cutin-anim');
            document.getElementById('splashAvatar').src = attacker.avatar;
            document.getElementById('splashQuote').textContent = skillObj.quote || '“苍天既覆，吾辈以血补天！”';
            document.getElementById('splashSkillTitle').textContent = skillObj.name;
            SoundEngine.playSfx('skill');
            setTimeout(() => {
              splash.classList.add('hidden');
              splash.classList.remove('flex');
            }, 620);
          } else if (isTranscendent) {
            // 【天命无双·超绝大招】全屏超然人物法相特写启动音效：双龙吟+战鼓轰雷！
            splash.classList.add('hidden');
            splash.classList.remove('flex');
            SoundEngine.playSfx('skill');
            SoundEngine.playSfx('dragon_roar');
            if (SoundEngine.playDrum) SoundEngine.playDrum(52, 0.65, 0.35);
          }

          let rawFrames = 0;
          let timeline = isTranscendent ? -54 : (skillObj ? -20 : 0);
          let lastFrameMs = performance.now();
          let prevIntTimeline = Math.floor(timeline);
          let timeScale = wepSpeed;
          let slowMoTint = 0;
          let hitstop = 0;
          let impactInvert = 0;
          let camZoom = 1.0, targetZoom = 1.0;
          let camFocusX = 0, camFocusY = 0;
          let shakePower = 0;
          let sealStamp = null;

          // 18类史诗级招式奇观特效容器
          let envWind = 0;
          let envSkyCrimson = skillObj ? 0.35 : 0;
          let envSkyTintCol = activeElement === 'ice' ? 'rgba(8, 47, 73, 0.55)' :
                              activeElement === 'thunder' ? 'rgba(59, 7, 100, 0.52)' :
                              activeElement === 'star' ? 'rgba(15, 23, 42, 0.72)' :
                              activeElement === 'poison' ? 'rgba(20, 83, 45, 0.48)' :
                              activeElement === 'holy' ? 'rgba(120, 53, 15, 0.45)' : 'rgba(145, 22, 14, 0.52)';
          let skyLightning = 0;
          const groundCraters = [];
          const severedReeds = [];
          const rocks = [];
          const bladeTrails = [];
          const sparks = [];
          const inkRings = [];
          const projectiles = [];
          const embeddedArrows = [];
          const groundFires = [];
          const iceSpikes = [];         // 寒冰绝技：拔地而起的晶莹巨型冰川冰棱群！
          const rockPillars = [];       // 崩山重兵绝技：冲破地表的参天断岳石柱！
          const tornadoes = [];         // 罡风绝技：席卷全场的墨青色狂风龙卷！
          const phantomClones = [];     // 幻影分身绝技：五道暗影分身多角度瞬杀！
          const chainArcs = [];         // 锁魂镰绝技：高速回旋的幽冥血链飞镰！
          let firePhoenix = null;       // 火凤绝技：展翅百丈掠过天际的赤金朱雀！
          let holyPillar = null;        // 皇道天谴绝技：贯通天地的璀璨神剑光柱！
          const smokePuffs = [];
          const sonicWaves = [];
          let baguaSeal = null;
          let riverTsunami = null;
          let crimsonDragon = null;
          const ghosts = [];
          const sheathGlints = [];
          const popups = [];

          const makeShadowRig = (u, isL, useKnife) => {
            const baseP = resolveUnitBasePose(u, useKnife);
            const wp = (typeof getUnitWeaponProfile === 'function') ? getUnitWeaponProfile(u) : { element: 'phys' };
            return {
              unit: u,
              isLeft: isL,
              facingDir: isL ? 1 : -1,
              x: 0, y: 0,
              visible: true,
              useCloseKnife: !!useKnife,
              wepElement: wp.element || 'phys',
              flamingArrowNocked: false,
              targetPose: Object.assign({}, baseP),
              pose: Object.assign({}, baseP),
              gallopPhase: 0,
              isMoving: false,
              hitFlash: 0,
              knockback: 0,
              dead: false
            };
          };
          const fLeft = makeShadowRig(leftU, true, attIsLeft ? attArcherCloseKnife : defArcherCloseKnife);
          const fRight = makeShadowRig(rightU, false, attIsLeft ? defArcherCloseKnife : attArcherCloseKnife);
          const fAtt = attIsLeft ? fLeft : fRight;
          const fDef = attIsLeft ? fRight : fLeft;
          const attDir = attIsLeft ? 1 : -1;

          const totalHits = skillObj ? 3 : 2;
          const subDmgs = [];
          if (combatResult.hit1) {
            if (totalHits === 2) {
              const d1 = Math.max(1, Math.round(combatResult.dmg1 * 0.44));
              subDmgs.push(d1, Math.max(1, combatResult.dmg1 - d1));
            } else {
              const d1 = Math.max(1, Math.round(combatResult.dmg1 * 0.27));
              const d2 = Math.max(1, Math.round(combatResult.dmg1 * 0.31));
              subDmgs.push(d1, d2, Math.max(1, combatResult.dmg1 - d1 - d2));
            }
          }

          const eventLocks = {};
          let attHitCount = 0;
          let defHitCount = 0;

          const reeds = Array.from({ length: 38 }, (_, i) => ({
            x: (i * 29) + 18, h: 32 + (i % 5) * 13, phase: i * 0.55, bend: 0, cut: false
          }));

          const sliceNearbyReeds = (centerX, slashDir, power) => {
            envWind += slashDir * power;
            reeds.forEach(rd => {
              if (!rd.cut && Math.abs(rd.x - centerX) < 120) {
                rd.cut = true;
                const cutH = rd.h * 0.58;
                rd.h *= 0.42;
                severedReeds.push({
                  x: rd.x, y: canvas.height * 0.80 - rd.h, len: cutH,
                  vx: slashDir * (3.5 + Math.random() * 6), vy: -5 - Math.random() * 6,
                  rot: 0.2, vrot: (Math.random() - 0.5) * 0.28, life: 65
                });
              }
            });
          };

          const spawnGroundFireZone = (centerX, widthSpan, count, duration = 85) => {
            const gY = canvas.height * 0.80;
            const n = Math.round(count * vfxScale);
            for (let i = 0; i < n; i++) {
              groundFires.push({
                x: centerX + (Math.random() - 0.5) * widthSpan,
                y: gY + 2,
                w: (22 + Math.random() * 24) * Math.min(1.35, vfxScale),
                h: (55 + Math.random() * 72) * Math.min(1.4, vfxScale),
                phase: Math.random() * 6.28,
                life: duration + Math.random() * 25
              });
            }
          };

          const spawnIceGlaciers = (centerX, count = 8) => {
            const gY = canvas.height * 0.80;
            const n = Math.round(count * vfxScale);
            for (let i = 0; i < n; i++) {
              iceSpikes.push({
                x: centerX + (i - n * 0.5) * 24 + (Math.random() - 0.5) * 12,
                y: gY + 4,
                w: 16 + Math.random() * 18,
                maxH: (68 + Math.random() * 78) * Math.min(1.4, vfxScale),
                curH: 5,
                tilt: (Math.random() - 0.5) * 0.36,
                life: 72
              });
            }
          };

          const spawnRockPillars = (centerX, count = 7) => {
            const gY = canvas.height * 0.80;
            const n = Math.round(count * vfxScale);
            for (let i = 0; i < n; i++) {
              rockPillars.push({
                x: centerX + (i - n * 0.5) * 28,
                y: gY + 4,
                w: 22 + Math.random() * 18,
                maxH: (62 + Math.random() * 65) * Math.min(1.4, vfxScale),
                curH: 8,
                tilt: (Math.random() - 0.5) * 0.25,
                life: 70
              });
            }
          };

          const triggerWeaponImpact = (targetF, dmgVal, impactKind, moveLabel, isFinalHit, isCritHit, isSkillHit, isHitSuccess) => {
            if (targetF === fDef) {
              if (attHitCount >= totalHits) return;
              attHitCount++;
            } else {
              if (defHitCount >= 1) return;
              defHitCount++;
            }

            timeScale = skillObj ? 1.0 : wepSpeed;
            slowMoTint = 0;

            const tx = targetF.x;
            const ty = targetF.y - (targetF.unit.isMounted ? 88 : 68);
            const hitDir = targetF.isLeft ? -1 : 1;

            sliceNearbyReeds(tx, hitDir, isFinalHit ? 26 : 12);

            if (!isHitSuccess) {
              SoundEngine.playSfx('clash');
              targetF.targetPose = Object.assign({}, MartialPoses.guard_parry);
              targetF.pose = Object.assign({}, MartialPoses.guard_parry);
              targetF.knockback = hitDir * 24;
              hitstop = 4;
              shakePower = 11;
              sheathGlints.push({ x: tx - hitDir * 22, y: ty - 10, r: 42, life: 11, maxLife: 11, col: '#fef08a' });
              inkRings.push({ x: tx - hitDir * 22, y: ty, r: 8, maxR: 88, alpha: 0.88, col: '#1c1917' });
              popups.push({ x: tx, y: ty - 45, text: '格挡卸力', sub: '', crimson: false, scale: 1.15, vy: -4, age: 0 });
              logBar.textContent = `${targetF.unit.name} 横兵封架，火花迸溅！`;
              return;
            }

            const heavy = isFinalHit || isCritHit || isSkillHit;

            if (impactKind === 'arrow') SoundEngine.playSfx('arrow_hit');
            else if (impactKind === 'fire_arrow' || impactKind === 'fire_blast' || impactKind === 'talisman_fire') SoundEngine.playSfx('fire_roar');
            else if (impactKind === 'ice') { SoundEngine.playSfx('unsheathe'); SoundEngine.playSfx('slash'); }
            else if (impactKind === 'dagger') SoundEngine.playSfx('dagger_stab');
            else if (impactKind === 'spear') SoundEngine.playSfx('spear_thrust');
            else if (impactKind === 'heavy' || impactKind === 'dragon' || impactKind === 'meteor') SoundEngine.playSfx(impactKind === 'dragon' && isFinalHit ? 'dragon_roar' : 'heavy_smash');
            else if (impactKind === 'thunder' || impactKind === 'holy') SoundEngine.playSfx('thunder');
            else SoundEngine.playSfx(isCritHit && isFinalHit ? 'crit' : (heavy ? 'slash' : 'light_slash'));

            hitstop = isSkillHit && isFinalHit ? 9 : (isCritHit && isFinalHit ? 7 : 4);
            if ((isCritHit || isSkillHit) && isFinalHit) {
              impactInvert = isSkillHit ? 3 : 2;
              envSkyCrimson = 0.92;
              skyLightning = 12;
              const sealCharMap = {
                arrow: '射', fire_arrow: '焚', fire_blast: '炎', ice: '封', thunder: '雷',
                meteor: '陨', holy: '诛', dagger: '绝', spear: '贯', heavy: '碎', dragon: '灭', sword: '斩'
              };
              sealStamp = { x: tx + hitDir * 56, y: ty - 28, char: sealCharMap[impactKind] || '破', alpha: 1.0, scale: 2.35 * Math.min(1.2, vfxScale) };
              groundCraters.push({ x: tx, w: 160 * vfxScale, alpha: 1.0 });
              for (let r = 0; r < Math.round(14 * vfxScale); r++) {
                rocks.push({
                  x: tx + (Math.random() - 0.5) * 85, y: canvas.height * 0.80,
                  vx: (Math.random() - 0.5) * 12 + hitDir * 4, vy: -6 - Math.random() * 11,
                  sz: 4 + Math.random() * 7, rot: Math.random() * 3, life: 48
                });
              }
            }

            shakePower = isSkillHit && isFinalHit ? 36 : (heavy ? 18 : 9);
            targetZoom = isSkillHit && isFinalHit ? 1.34 : (heavy ? 1.18 : 1.08);
            camFocusX = (tx - canvas.width * 0.5) * 0.34;
            camFocusY = (ty - canvas.height * 0.5) * 0.20;

            targetF.targetPose = Object.assign({}, MartialPoses.hit_stagger);
            targetF.pose = Object.assign({}, MartialPoses.hit_stagger);
            targetF.hitFlash = heavy ? 6 : 4;
            targetF.knockback = hitDir * (heavy ? 44 : 18);

            if (targetF.isLeft) leftCurHp -= dmgVal;
            else rightCurHp -= dmgVal;
            if (isFinalHit && combatResult.lifestealHeal > 0 && targetF === fDef) {
              if (attIsLeft) leftCurHp = Math.min(leftU.maxHp, leftCurHp + combatResult.lifestealHeal);
              else rightCurHp = Math.min(rightU.maxHp, rightCurHp + combatResult.lifestealHeal);
            }
            updateBars(false);

            if (impactKind === 'arrow' || impactKind === 'fire_arrow') {
              embeddedArrows.push({
                fighter: targetF,
                ox: -hitDir * (10 + Math.random() * 8),
                oy: -(targetF.unit.isMounted ? 82 : 62) + (Math.random() - 0.5) * 24,
                ang: hitDir > 0 ? 0.12 : Math.PI - 0.12,
                flaming: impactKind === 'fire_arrow',
                life: 58
              });
              if (impactKind === 'fire_arrow') spawnGroundFireZone(tx, 140, isFinalHit ? 6 : 3, 75);
            } else if (impactKind === 'ice') {
              spawnIceGlaciers(tx, isFinalHit ? 9 : 4);
            } else if (impactKind === 'fire_blast' || impactKind === 'talisman_fire' || impactKind === 'meteor') {
              spawnGroundFireZone(tx, impactKind === 'talisman_fire' ? 85 : 180, isFinalHit ? 7 : 4, 85);
            } else if (impactKind === 'heavy') {
              if (isSkillHit) spawnRockPillars(tx, isFinalHit ? 8 : 4);
              bladeTrails.push({
                kind: 'crescent_slash', x: tx, y: ty, radius: (isFinalHit ? 158 : 112) * Math.min(1.25, vfxScale),
                angle: 0.65 * hitDir, dir: -hitDir, col: elemPal.main, life: 18, maxLife: 18, thick: isFinalHit ? 34 : 22
              });
            } else if (impactKind === 'dagger') {
              bladeTrails.push({
                kind: isSkillHit && isFinalHit ? 'cross_slash' : 'short_stab',
                x1: tx - hitDir * 68, y1: ty + 6, x2: tx + hitDir * 44, y2: ty - 8,
                x: tx, y: ty, col: elemPal.main, life: 14, maxLife: 14
              });
            } else if (impactKind === 'spear') {
              bladeTrails.push({
                kind: 'thrust_beam', x1: tx - hitDir * 175, y1: ty + 4, x2: tx + hitDir * 110, y2: ty - 4,
                col: elemPal.main, life: 16, maxLife: 16
              });
            } else {
              bladeTrails.push({
                kind: 'crescent_slash', x: tx, y: ty, radius: (heavy ? 142 : 98) * Math.min(1.25, vfxScale),
                angle: -0.55 * hitDir, dir: -hitDir, col: elemPal.main, life: 16, maxLife: 16, thick: heavy ? 28 : 16
              });
            }

            inkRings.push({ x: tx, y: ty, r: 10, maxR: (heavy ? 160 : 92) * vfxScale, alpha: 0.92, col: elemPal.main });

            const spCount = Math.round((heavy ? 40 : 20) * Math.min(1.4, vfxScale));
            for (let i = 0; i < spCount; i++) {
              const ang = (Math.random() - 0.5) * Math.PI * 1.3 + (hitDir > 0 ? 0 : Math.PI);
              const spd = 4 + Math.random() * (heavy ? 17 : 10);
              sparks.push({
                x: tx, y: ty + (Math.random() - 0.5) * 20,
                vx: Math.cos(ang) * spd + hitDir * 3.5, vy: Math.sin(ang) * spd - 4.0,
                isSpark: i % 2 === 0,
                col: i % 2 === 0 ? elemPal.glow : elemPal.main,
                r: 2.2 + Math.random() * (heavy ? 6.0 : 3.8),
                life: 32 + Math.floor(Math.random() * 12)
              });
            }

            popups.push({
              x: tx + (Math.random() - 0.5) * 18, y: ty - 44,
              text: (isCritHit && isFinalHit ? '暴击 -' : '-') + dmgVal,
              sub: isSkillHit && isFinalHit ? `【${skillObj.name}】` : (moveLabel || ''),
              crimson: true,
              col: elemPal.main,
              scale: isSkillHit && isFinalHit ? 1.62 : (heavy ? 1.25 : 1.05),
              vy: -5.2, age: 0
            });

            const actorName = targetF === fDef ? attacker.name : defender.name;
            logBar.textContent = isFinalHit
              ? `${actorName}【${isSkillHit ? skillObj.name : moveLabel}】轰出 ${targetF === fDef ? combatResult.dmg1 : combatResult.dmg2} 点总伤害！`
              : `${actorName} 攻势如潮，【${moveLabel}】撕裂敌阵！`;
          };

          const attVisWep = resolveWeaponVisualKind(attacker, attArcherCloseKnife);
          const animType = skillObj ? (skillObj.animType || 'sword_tsunami') : (
            attArcherCloseKnife ? 'archer_close_knife' :
            (attVisWep === 'warbow' || attVisWep === 'crossbow') ? 'archer_bow_shot' :
            (attVisWep === 'talisman' || attVisWep === 'feather_fan' || attVisWep === 'shaman_staff') ? 'mage_talisman_shot' :
            (attVisWep === 'dagger' || attVisWep === 'chain_sickle' || attVisWep === 'twin_sword') ? 'ninja_twin_stab' :
            (attVisWep === 'spear' || attVisWep === 'snake_spear') ? 'spear_charge' :
            (attVisWep === 'halberd' || attVisWep === 'battleaxe' || attVisWep === 'mace' || attVisWep === 'greatsword') ? 'heavy_cleave' :
            'sword_combo'
          );

          logBar.textContent = skillObj
            ? `${attacker.name} 催动真气施展${skillObj.rankLabel || ''}绝学【${skillObj.name}】！`
            : `${attacker.name} 手执【${attWepProf.weaponName}】欺身出击！`;

          const renderCutin = () => {
            if (skipped) return;
            const nowPerf = performance.now();
            rawFrames++;
            const rawDt = rawFrames === 1 ? 1.0 : Math.min(1.5, Math.max(0.08, (nowPerf - lastFrameMs) / 16.667));
            lastFrameMs = nowPerf;
            if (rawFrames > 420) { finish(); return; }

            const W = canvas.width, H = canvas.height;
            const groundY = H * 0.80;
            const baseLeftX = W * 0.23;
            const baseRightX = W * 0.77;

            if (fLeft.x === 0) { fLeft.x = baseLeftX; fLeft.y = groundY; }
            if (fRight.x === 0) { fRight.x = baseRightX; fRight.y = groundY; }

            // 真实帧率无关 Delta-Time + 全局疾风倍速（大招蓄力 0.22x 慢镜保持戏剧张力，其余突进斩击快如闪电！）
            const userSpd = (typeof getGameSpeed === 'function') ? getGameSpeed() : 1.0;
            const effStep = (timeScale < 0.45 ? timeScale : timeScale * userSpd) * rawDt;

            let crossedNewTick = false;
            let crossedFrom = prevIntTimeline;
            if (hitstop > 0) {
              hitstop -= rawDt * Math.min(1.5, userSpd * 0.85);
              if (hitstop < 0) hitstop = 0;
            } else {
              timeline += effStep;
              const curInt = Math.floor(timeline);
              if (curInt > prevIntTimeline) {
                crossedFrom = prevIntTimeline;
                prevIntTimeline = curInt;
                crossedNewTick = true;
              }
            }
            const passedTick = (tk) => crossedNewTick && crossedFrom < tk && prevIntTimeline >= tk;
            const tNow = timeline;
            const tInt = prevIntTimeline;
            const meetX = attIsLeft ? (baseRightX - 108) : (baseLeftX + 108);
            const startAttX = attIsLeft ? baseLeftX : baseRightX;

            fAtt.isMoving = false;
            fDef.isMoving = false;

            if (hitstop === 0 && tNow > 0) {
              // 1. 漫天火箭火海：【流星火雨 / 火矢齐射】
              if (animType === 'fire_arrow_rain') {
                if (tNow <= 16) {
                  fAtt.flamingArrowNocked = true;
                  fAtt.targetPose = blendMartialPose(MartialPoses.bow_stand_ready, MartialPoses.bow_sky_draw, tNow / 16);
                  if (passedTick(3) && !eventLocks.bowIgnite) {
                    eventLocks.bowIgnite = true;
                    SoundEngine.playSfx('bow_draw'); SoundEngine.playSfx('fire_roar');
                  }
                  if (tNow > 10) { timeScale = 0.22; slowMoTint = 0.45; targetZoom = 1.32; camFocusX = (startAttX - W * 0.5) * 0.35; camFocusY = -28; }
                } else if (passedTick(17) && !eventLocks.skyShot) {
                  eventLocks.skyShot = true;
                  timeScale = 1.0; slowMoTint = 0; fAtt.flamingArrowNocked = false;
                  fAtt.targetPose = Object.assign({}, MartialPoses.bow_sky_release);
                  SoundEngine.playSfx('arrow');
                  projectiles.push({ kind: 'sky_signal_fire_arrow', x: fAtt.x + attDir * 24, y: groundY - 76, vx: attDir * 14, vy: -26, life: 16 });
                  targetZoom = 1.05; camFocusX = 0; camFocusY = 0; envSkyCrimson = 0.85;
                } else if (passedTick(25) && !eventLocks.rainSpawn) {
                  eventLocks.rainSpawn = true;
                  const arrowCnt = Math.round(26 * vfxScale);
                  const h0 = Math.floor(arrowCnt * 0.25), h1 = Math.floor(arrowCnt * 0.6), h2 = arrowCnt - 1;
                  for (let k = 0; k < arrowCnt; k++) {
                    const hitIdx = k === h0 ? 0 : (k === h1 ? 1 : (k === h2 ? 2 : -1));
                    const destX = hitIdx >= 0 ? (fDef.x + (hitIdx - 1) * 14) : (fDef.x + (Math.random() - 0.5) * 210);
                    projectiles.push({
                      kind: 'rain_fire_arrow', x: destX - attDir * 220, y: -60 - Math.random() * 90,
                      vx: attDir * 20, vy: 27, destY: groundY - (hitIdx >= 0 ? 58 : 4),
                      delay: Math.floor(k * (36 / arrowCnt)), hitIdx,
                      dmg: (hitIdx >= 0 && combatResult.hit1) ? subDmgs[hitIdx] : 0, isFinal: hitIdx === 2
                    });
                  }
                } else if (tNow > 68) {
                  fAtt.targetPose = Object.assign({}, MartialPoses.bow_stand_ready); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 2. 暴雨梨花神机连弩：【暴雨梨花百连射 / 参连神弩】
              else if (animType === 'crossbow_storm') {
                if (tNow <= 12) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.bow_stand_ready, MartialPoses.bow_full_draw, tNow / 12);
                  if (tNow > 7) { timeScale = 0.24; slowMoTint = 0.42; targetZoom = 1.28; camFocusX = (startAttX - W * 0.5) * 0.30; }
                } else if (passedTick(13) && !eventLocks.xbowStorm) {
                  eventLocks.xbowStorm = true;
                  timeScale = 1.0; slowMoTint = 0; targetZoom = 1.08; camFocusX = (fDef.x - W * 0.5) * 0.22;
                  const boltCnt = Math.round(28 * vfxScale);
                  const h0 = 6, h1 = Math.floor(boltCnt * 0.55), h2 = boltCnt - 1;
                  for (let b = 0; b < boltCnt; b++) {
                    const hitIdx = b === h0 ? 0 : (b === h1 ? 1 : (b === h2 ? 2 : -1));
                    projectiles.push({
                      kind: 'storm_bolt',
                      x: fAtt.x + attDir * 42,
                      y: groundY - 68 + (Math.random() - 0.5) * 46,
                      vx: attDir * (42 + Math.random() * 8),
                      vy: (Math.random() - 0.5) * 2.5,
                      delay: Math.floor(b * 1.2),
                      hitIdx,
                      dmg: (hitIdx >= 0 && combatResult.hit1) ? subDmgs[hitIdx] : 0,
                      isFinal: hitIdx === 2
                    });
                  }
                } else if (tNow > 64) {
                  fAtt.targetPose = Object.assign({}, MartialPoses.bow_stand_ready); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 3. 九霄星陨天降：【天狼星陨灭世箭 / 紫微星陨天罚 / 北斗剑阵】
              else if (animType === 'starfall_meteors') {
                envSkyCrimson = 0.90;
                if (tNow <= 16) {
                  const aimP = attacker.unitClass === 'archer' ? MartialPoses.bow_sky_draw : MartialPoses.mage_sky_call;
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), aimP, tNow / 16);
                  if (tNow > 10) { timeScale = 0.22; slowMoTint = 0.55; targetZoom = 1.28; }
                } else if (passedTick(17) && !eventLocks.meteorSpawn) {
                  eventLocks.meteorSpawn = true;
                  timeScale = 1.0; slowMoTint = 0; targetZoom = 1.05;
                  const mCnt = Math.round(7 * vfxScale);
                  for (let m = 0; m < mCnt; m++) {
                    const hitIdx = m === 1 ? 0 : (m === Math.floor(mCnt * 0.55) ? 1 : (m === mCnt - 1 ? 2 : -1));
                    const tx = hitIdx >= 0 ? (fDef.x + (hitIdx - 1) * 22) : (fDef.x + (Math.random() - 0.5) * 220);
                    projectiles.push({
                      kind: 'celestial_meteor',
                      x: tx - attDir * 240, y: -90 - m * 35,
                      vx: attDir * 16, vy: 22,
                      r: hitIdx === 2 ? 32 : (16 + Math.random() * 10),
                      destY: groundY - 12,
                      delay: m * 5, hitIdx,
                      dmg: (hitIdx >= 0 && combatResult.hit1) ? subDmgs[hitIdx] : 0,
                      isFinal: hitIdx === 2
                    });
                  }
                } else if (tNow > 70) {
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0;
                }
              }

              // 4. 昆仑冰狱奇观：【千里冰封 / 玄冰封魂】
              else if (animType === 'frost_glacier') {
                envSkyCrimson = 0.85;
                if (tNow <= 16) {
                  fAtt.isMoving = attacker.maxRange === 1;
                  if (fAtt.isMoving) fAtt.x = startAttX + (meetX - startAttX) * (tNow / 16);
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), MartialPoses.aerial_high_raise, tNow / 16);
                  if (tNow > 10) { timeScale = 0.22; slowMoTint = 0.48; targetZoom = 1.34; camFocusX = (fDef.x - W * 0.5) * 0.32; }
                } else if (tNow > 16 && tNow <= 58) {
                  timeScale = 1.0; slowMoTint = 0;
                  fAtt.targetPose = Object.assign({}, MartialPoses.cleave_slam_down);
                  if (passedTick(19) && !eventLocks.ice1) {
                    eventLocks.ice1 = true;
                    triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'ice', '寒霜凝脉', !combatResult.hit1, false, true, combatResult.hit1);
                  }
                  if (combatResult.hit1 && passedTick(33) && !eventLocks.ice2) {
                    eventLocks.ice2 = true;
                    triggerWeaponImpact(fDef, subDmgs[1], 'ice', '冰棱刺骨', false, false, true, true);
                  }
                  if (combatResult.hit1 && passedTick(47) && !eventLocks.ice3) {
                    eventLocks.ice3 = true;
                    triggerWeaponImpact(fDef, subDmgs[2], 'ice', '万里冰封', true, combatResult.crit1, true, true);
                  }
                } else if (tNow > 60) {
                  fAtt.x += (startAttX - fAtt.x) * 0.24;
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 5. 万剑归宗奇观：【太阿万剑归宗 / 仙剑诛魔】
              else if (animType === 'flying_sword_array') {
                if (tNow <= 18) {
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), MartialPoses.mage_sky_call, tNow / 18);
                  if (passedTick(3) && !eventLocks.fsSpawn) {
                    eventLocks.fsSpawn = true;
                    SoundEngine.playSfx('unsheathe');
                    const swCnt = Math.round(24 * vfxScale);
                    for (let s = 0; s < swCnt; s++) {
                      const hitIdx = s === 5 ? 0 : (s === Math.floor(swCnt * 0.55) ? 1 : (s === swCnt - 1 ? 2 : -1));
                      const hoverX = startAttX - attDir * 30 + Math.cos(s * 0.7) * 95;
                      const hoverY = groundY - 145 + Math.sin(s * 0.7) * 55;
                      const destX = hitIdx >= 0 ? fDef.x : (fDef.x + (Math.random() - 0.5) * 160);
                      const destY = groundY - (hitIdx >= 0 ? 55 : 6);
                      const dx = destX - hoverX, dy = destY - hoverY;
                      const distL = Math.hypot(dx, dy) || 1;
                      projectiles.push({
                        kind: 'flying_spirit_sword',
                        x: hoverX, y: hoverY,
                        vx: (dx / distL) * 34, vy: (dy / distL) * 34,
                        destY, hoverTicks: 16 + Math.floor(s * 1.1),
                        hitIdx, dmg: (hitIdx >= 0 && combatResult.hit1) ? subDmgs[hitIdx] : 0, isFinal: hitIdx === 2
                      });
                    }
                  }
                  if (tNow > 11) { timeScale = 0.22; slowMoTint = 0.46; targetZoom = 1.26; }
                } else if (tNow > 18 && tNow <= 22) {
                  timeScale = 1.0; slowMoTint = 0;
                  fAtt.targetPose = Object.assign({}, MartialPoses.mage_palm_push);
                } else if (tNow > 68) {
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0;
                }
              }

              // 6. 赤霄火凤燎原：【赤霄火凤焚城 / 五火神焰扇】
              else if (animType === 'fire_phoenix') {
                envSkyCrimson = 0.90;
                if (tNow <= 16) {
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), MartialPoses.aerial_high_raise, tNow / 16);
                  if (tNow > 10) { timeScale = 0.22; slowMoTint = 0.48; targetZoom = 1.32; }
                } else if (tNow > 16 && tNow <= 58) {
                  timeScale = 1.0; slowMoTint = 0;
                  const p = (tNow - 16) / 36;
                  fAtt.targetPose = Object.assign({}, MartialPoses.cleave_slam_down);
                  firePhoenix = {
                    x: startAttX + (fDef.x + attDir * 180 - startAttX) * Math.min(1.2, p),
                    y: groundY - 105 + Math.sin(p * 6) * 20,
                    dir: attDir, wing: rawFrames * 0.35, alpha: Math.max(0, 1.15 - p * 0.5)
                  };
                  if (passedTick(24) && !eventLocks.phx1) {
                    eventLocks.phx1 = true; SoundEngine.playSfx('fire_roar');
                    triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'fire_blast', '朱雀振翼', !combatResult.hit1, false, true, combatResult.hit1);
                  }
                  if (combatResult.hit1 && passedTick(34) && !eventLocks.phx2) {
                    eventLocks.phx2 = true;
                    triggerWeaponImpact(fDef, subDmgs[1], 'fire_blast', '离火焚原', false, false, true, true);
                  }
                  if (combatResult.hit1 && passedTick(45) && !eventLocks.phx3) {
                    eventLocks.phx3 = true;
                    triggerWeaponImpact(fDef, subDmgs[2], 'fire_blast', '火凤燎原', true, combatResult.crit1, true, true);
                  }
                } else if (tNow > 60) {
                  firePhoenix = null;
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0;
                }
              }

              // 7. 武雷五分身绝杀 / 锁魂旋镰 / 崩山裂地 / 罡风龙卷 / 皇道天谴
              else if (animType === 'phantom_clones' || animType === 'chain_reaper' || animType === 'earth_tectonic' || animType === 'gale_tornado' || animType === 'holy_judgement' || animType === 'venom_miasma') {
                if (tNow <= 15) {
                  fAtt.isMoving = true;
                  fAtt.x = startAttX + (meetX - startAttX) * (tNow / 15);
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), MartialPoses.aerial_high_raise, tNow / 15);
                  if (animType === 'phantom_clones' && passedTick(5)) {
                    SoundEngine.playSfx('smoke_vanish');
                    [-110, -55, 55, 110].forEach((ox, idx) => {
                      phantomClones.push({ x: fDef.x + ox, y: groundY - (idx % 2 === 0 ? 0 : 75), dir: ox < 0 ? 1 : -1, life: 48 });
                    });
                  }
                  if (animType === 'gale_tornado' && passedTick(6)) {
                    tornadoes.push({ x: startAttX + attDir * 80, vx: attDir * 11, life: 52 });
                    tornadoes.push({ x: fDef.x - attDir * 30, vx: attDir * 3, life: 52 });
                  }
                  if (tNow > 9) { timeScale = 0.22; slowMoTint = 0.48; targetZoom = 1.35; camFocusX = (fDef.x - W * 0.5) * 0.36; }
                } else if (tNow > 15 && tNow <= 58) {
                  timeScale = 1.0; slowMoTint = 0;
                  fAtt.targetPose = Object.assign({}, MartialPoses.cleave_slam_down);
                  if (animType === 'chain_reaper' && crossedNewTick && tInt % 4 === 0) {
                    chainArcs.push({ x: fDef.x, y: groundY - 68, r: 95 * vfxScale, ang: rawFrames * 0.5, life: 10 });
                  }
                  if (animType === 'holy_judgement') {
                    holyPillar = { x: fDef.x, w: 125 * vfxScale, alpha: Math.max(0, 1 - (tNow - 15) / 42) };
                  }
                  const impKind = animType === 'earth_tectonic' ? 'heavy' : (animType === 'holy_judgement' ? 'holy' : 'dagger');
                  if (passedTick(20) && !eventLocks.sp1) {
                    eventLocks.sp1 = true;
                    if (animType === 'earth_tectonic') spawnRockPillars(fDef.x, 6);
                    triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, impKind, '破阵一击', !combatResult.hit1, false, true, combatResult.hit1);
                  }
                  if (combatResult.hit1 && passedTick(34) && !eventLocks.sp2) {
                    eventLocks.sp2 = true;
                    triggerWeaponImpact(fDef, subDmgs[1], impKind, '连环绝杀', false, false, true, true);
                  }
                  if (combatResult.hit1 && passedTick(47) && !eventLocks.sp3) {
                    eventLocks.sp3 = true;
                    if (animType === 'earth_tectonic') spawnRockPillars(fDef.x, 9);
                    triggerWeaponImpact(fDef, subDmgs[2], impKind, skillObj ? skillObj.baseName : '奥义终结', true, combatResult.crit1, true, true);
                  }
                } else if (tNow > 60) {
                  holyPillar = null;
                  fAtt.x += (startAttX - fAtt.x) * 0.24;
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 8. 猛火油瓮火攻：【夜袭火计 / 三昧真火】
              else if (animType === 'fire_bombard') {
                if (tNow <= 15) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.ninja_ready, MartialPoses.ninja_leap_throw, tNow / 15);
                  if (tNow > 9) { timeScale = 0.24; slowMoTint = 0.42; targetZoom = 1.28; }
                } else if (passedTick(16) && !eventLocks.throwOilPots) {
                  eventLocks.throwOilPots = true;
                  timeScale = 1.0; slowMoTint = 0; targetZoom = 1.06;
                  for (let b = 0; b < 3; b++) {
                    const targetX = fDef.x + (b - 1) * 44;
                    const framesFlight = 18 + b * 4;
                    projectiles.push({
                      kind: 'oil_firepot', x: fAtt.x + attDir * 24, y: groundY - 96,
                      vx: (targetX - (fAtt.x + attDir * 24)) / framesFlight, vy: -11.5 - b * 1.4,
                      grav: 0.92, rot: 0, delay: b * 7,
                      dmg: combatResult.hit1 ? subDmgs[b] : 0, isFinal: b === 2
                    });
                  }
                } else if (tNow > 24 && tNow <= 45) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.ninja_leap_throw, resolveUnitBasePose(attacker, false), (tNow - 24) / 20);
                } else if (tNow > 68) { targetZoom = 1.0; camFocusX = 0; }
              }

              // 9. 烟玉隐身绕背刺杀：【十步一杀 / 鱼肠刺王】
              else if (animType === 'ninja_backstab') {
                const behindX = fDef.x + attDir * 74;
                if (tNow <= 12) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.ninja_ready, MartialPoses.unsheathe_crouch, tNow / 12);
                  if (passedTick(10) && !eventLocks.smokeBomb) {
                    eventLocks.smokeBomb = true; SoundEngine.playSfx('smoke_vanish'); fAtt.visible = false;
                    for (let s = 0; s < 14; s++) smokePuffs.push({ x: startAttX + (Math.random() - 0.5) * 55, y: groundY - 35, r: 22, vx: (Math.random() - 0.5) * 4, vy: -2.5, alpha: 0.88, col: '#09090b' });
                  }
                } else if (tNow > 12 && tNow <= 35) {
                  if (passedTick(16) && !eventLocks.appearBehind) {
                    eventLocks.appearBehind = true; fAtt.visible = true; fAtt.x = behindX; fAtt.facingDir = -attDir;
                    SoundEngine.playSfx('whoosh');
                  }
                  if (passedTick(21) && !eventLocks.bs1) {
                    eventLocks.bs1 = true; fAtt.targetPose = Object.assign({}, MartialPoses.dagger_stab_1);
                    triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'dagger', '烟遁背刺', !combatResult.hit1, false, true, combatResult.hit1);
                  }
                  if (combatResult.hit1 && passedTick(32) && !eventLocks.bs2) {
                    eventLocks.bs2 = true; fAtt.targetPose = Object.assign({}, MartialPoses.dagger_stab_2);
                    triggerWeaponImpact(fDef, subDmgs[1], 'dagger', '双刃割喉', false, false, true, true);
                  }
                } else if (tNow > 35 && tNow <= 60 && combatResult.hit1) {
                  const subT = tNow - 35;
                  if (subT <= 11) {
                    fAtt.targetPose = blendMartialPose(MartialPoses.dagger_stab_2, MartialPoses.aerial_high_raise, subT / 11);
                    if (subT > 5) { timeScale = 0.22; slowMoTint = 0.52; targetZoom = 1.40; camFocusX = (fDef.x - W * 0.5) * 0.42; }
                  } else {
                    timeScale = 1.0; fAtt.targetPose = Object.assign({}, MartialPoses.cleave_slam_down);
                    if (passedTick(51) && !eventLocks.bs3) {
                      eventLocks.bs3 = true;
                      triggerWeaponImpact(fDef, subDmgs[2], 'dagger', '十步绝杀', true, true, true, true);
                    }
                  }
                } else if (tNow > 62) {
                  fAtt.visible = true; fAtt.facingDir = attDir; fAtt.x += (startAttX - fAtt.x) * 0.26;
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 10. 乾坤八卦雷火：【九天雷火 / 五雷正法 / 紫电奔雷】
              else if (animType === 'heaven_thunder_fire') {
                if (tNow <= 19) {
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), MartialPoses.mage_sky_call, tNow / 19);
                  baguaSeal = { x: fDef.x, y: groundY + 4, r: Math.min(145 * vfxScale, tNow * 8.5), rot: rawFrames * 0.06, alpha: 0.92 };
                  if (tNow > 12) { timeScale = 0.22; slowMoTint = 0.50; skyLightning = 6; targetZoom = 1.30; camFocusX = (fDef.x - W * 0.5) * 0.35; }
                } else if (passedTick(20) && !eventLocks.thBarrage) {
                  eventLocks.thBarrage = true; timeScale = 1.0; slowMoTint = 0;
                  fAtt.targetPose = Object.assign({}, MartialPoses.mage_palm_push);
                  for (let b = 0; b < 3; b++) {
                    projectiles.push({ kind: 'heaven_thunder_pillar', targetX: fDef.x + (b - 1) * 28, targetY: groundY, delay: b * 11, dmg: combatResult.hit1 ? subDmgs[b] : 0, isFinal: b === 2 });
                  }
                } else if (tNow > 64) {
                  if (baguaSeal) baguaSeal.alpha *= 0.85;
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 11. 百丈赤龙灭世：【朱龙噬天 / 万雷赤龙劫】
              else if (animType === 'crimson_dragon_apocalypse') {
                if (tNow <= 14) {
                  fAtt.isMoving = true;
                  fAtt.x = startAttX + (meetX - startAttX) * (tNow / 14);
                  fAtt.targetPose = blendMartialPose(MartialPoses.heavy_ready, MartialPoses.iaijutsu_draw_slash, tNow / 14);
                  envSkyCrimson = 0.82;
                  if (passedTick(3) && !eventLocks.zmRoar) { eventLocks.zmRoar = true; SoundEngine.playSfx('dragon_roar'); }
                } else if (passedTick(16) && !eventLocks.zm1) {
                  eventLocks.zm1 = true;
                  triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'heavy', '双刃矛横扫', !combatResult.hit1, false, true, combatResult.hit1);
                } else if (tNow > 16 && tNow <= 30 && combatResult.hit1) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.iaijutsu_draw_slash, MartialPoses.lunge_thrust_pierce, (tNow - 16) / 14);
                  if (passedTick(28) && !eventLocks.zm2) {
                    eventLocks.zm2 = true;
                    triggerWeaponImpact(fDef, subDmgs[1], 'heavy', '钩戟裂重甲', false, false, true, true);
                  }
                } else if (tNow > 30 && tNow <= 66 && combatResult.hit1) {
                  const subT = tNow - 30;
                  if (subT <= 14) {
                    fAtt.targetPose = blendMartialPose(MartialPoses.lunge_thrust_pierce, MartialPoses.aerial_high_raise, subT / 14);
                    if (subT > 6) {
                      timeScale = 0.22; slowMoTint = 0.55; skyLightning = 10; targetZoom = 1.38;
                      crimsonDragon = { headX: fAtt.x - attDir * 60 + attDir * (subT * 14), headY: groundY - 125, dir: attDir, scale: vfxScale, alpha: 0.95 };
                    }
                  } else {
                    timeScale = 1.0; slowMoTint = 0;
                    const p = (subT - 14) / 14;
                    fAtt.targetPose = blendMartialPose(MartialPoses.aerial_high_raise, MartialPoses.cleave_slam_down, Math.min(1, p * 1.4));
                    crimsonDragon = { headX: fAtt.x + attDir * (p * 440), headY: groundY - 95 + Math.sin(p * 5) * 18, dir: attDir, scale: vfxScale, alpha: Math.max(0, 1.18 - p * 0.55) };
                    if (passedTick(52) && !eventLocks.zm3) {
                      eventLocks.zm3 = true;
                      if (vfxScale > 1.2) projectiles.push({ kind: 'heaven_thunder_pillar', targetX: fDef.x, targetY: groundY, delay: 0, dmg: 0, visualOnly: true });
                      triggerWeaponImpact(fDef, subDmgs[2], 'dragon', skillObj ? skillObj.baseName : '朱龙噬天', true, true, true, true);
                    }
                  }
                } else if (tNow > 67) {
                  crimsonDragon = null; fAtt.x += (startAttX - fAtt.x) * 0.22;
                  fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0; camFocusX = 0;
                }
              }

              // 12. 音波银龙冲阵：【胡笳悲歌 / 破虏重槊 / 玄甲破阵】
              else if (animType === 'sonic_lance_charge') {
                if (tNow <= 16) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.spear_ready, MartialPoses.aerial_high_raise, tNow / 16);
                  if ((passedTick(4) || passedTick(10))) { sonicWaves.push({ x: fAtt.x, y: groundY - 82, r: 16, alpha: 0.92 }); envWind += attDir * 24; }
                  if (tNow > 10) { timeScale = 0.22; slowMoTint = 0.46; targetZoom = 1.34; }
                } else if (tNow > 16 && tNow <= 56) {
                  timeScale = 1.0; slowMoTint = 0; fAtt.isMoving = true;
                  fAtt.x = startAttX + (meetX - startAttX) * Math.min(1, (tNow - 16) / 14);
                  fAtt.targetPose = Object.assign({}, MartialPoses.spear_charge_couch);
                  if (passedTick(26) && !eventLocks.sl1) { eventLocks.sl1 = true; triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'spear', '铁蹄踏阵', !combatResult.hit1, false, true, combatResult.hit1); }
                  if (combatResult.hit1 && passedTick(38) && !eventLocks.sl2) { eventLocks.sl2 = true; triggerWeaponImpact(fDef, subDmgs[1], 'spear', '连环重槊', false, false, true, true); }
                  if (combatResult.hit1 && passedTick(50) && !eventLocks.sl3) { eventLocks.sl3 = true; triggerWeaponImpact(fDef, subDmgs[2], 'spear', '银龙破甲', true, combatResult.crit1, true, true); }
                } else if (tNow > 58) {
                  fAtt.x += (startAttX - fAtt.x) * 0.22; fAtt.targetPose = Object.assign({}, MartialPoses.spear_ready); targetZoom = 1.0;
                }
              }

              // 13. 黄河怒涛斩：【中流击楫】
              else if (animType === 'sword_tsunami') {
                riverTsunami = { phase: rawFrames * 0.08, alpha: tNow < 68 ? Math.min(0.88, tNow * 0.04) : Math.max(0, 0.88 - (tNow - 68) * 0.05) };
                if (tNow <= 14) {
                  fAtt.isMoving = true; fAtt.x = startAttX + (meetX - startAttX) * (tNow / 14);
                  fAtt.targetPose = blendMartialPose(MartialPoses.unsheathe_crouch, MartialPoses.iaijutsu_draw_slash, tNow / 14);
                  if (passedTick(3) && !eventLocks.ztUn) { eventLocks.ztUn = true; SoundEngine.playSfx('unsheathe'); }
                } else if (passedTick(16) && !eventLocks.zt1) {
                  eventLocks.zt1 = true; triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'sword', '拔剑断流', !combatResult.hit1, false, true, combatResult.hit1);
                } else if (tNow > 16 && tNow <= 32 && combatResult.hit1) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.iaijutsu_draw_slash, MartialPoses.lunge_thrust_pierce, (tNow - 16) / 16);
                  if (passedTick(29) && !eventLocks.zt2) { eventLocks.zt2 = true; triggerWeaponImpact(fDef, subDmgs[1], 'sword', '破浪长刺', false, false, true, true); }
                } else if (tNow > 32 && tNow <= 62 && combatResult.hit1) {
                  const subT = tNow - 32;
                  if (subT <= 13) {
                    fAtt.targetPose = blendMartialPose(MartialPoses.lunge_thrust_pierce, MartialPoses.aerial_high_raise, subT / 13);
                    if (subT > 6) { timeScale = 0.22; slowMoTint = 0.48; targetZoom = 1.38; }
                  } else {
                    timeScale = 1.0; slowMoTint = 0; fAtt.targetPose = Object.assign({}, MartialPoses.cleave_slam_down);
                    if (passedTick(52) && !eventLocks.zt3) { eventLocks.zt3 = true; triggerWeaponImpact(fDef, subDmgs[2], 'sword', '中流击楫', true, combatResult.crit1, true, true); }
                  }
                } else if (tNow > 64) {
                  fAtt.x += (startAttX - fAtt.x) * 0.24; fAtt.targetPose = Object.assign({}, MartialPoses.sheathed_ready); targetZoom = 1.0;
                }
              }

              // 14. 远程弓弩射击：【弯弓射箭 / 穿云破甲箭】
              else if (animType === 'archer_bow_shot') {
                if (tNow <= 11) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.bow_stand_ready, MartialPoses.bow_full_draw, tNow / 11);
                  if (passedTick(3) && !eventLocks.bd1) { eventLocks.bd1 = true; SoundEngine.playSfx('bow_draw'); }
                } else if (passedTick(12) && !eventLocks.bsShot1) {
                  eventLocks.bsShot1 = true; fAtt.targetPose = Object.assign({}, MartialPoses.bow_release);
                  projectiles.push({ kind: 'feathered_arrow', x: fAtt.x + attDir * 44, y: groundY - (attacker.isMounted ? 88 : 64), vx: attDir * 38, vy: -0.6, delay: 0, dmg: combatResult.hit1 ? subDmgs[0] : 0, moveLabel: '弯弓劲射', isFinal: !combatResult.hit1, isCounter: false });
                } else if (combatResult.hit1 && tNow > 16 && tNow <= 26) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.bow_release, MartialPoses.bow_full_draw, (tNow - 16) / 10);
                } else if (combatResult.hit1 && passedTick(27) && !eventLocks.bsShot2) {
                  eventLocks.bsShot2 = true; fAtt.targetPose = Object.assign({}, MartialPoses.bow_release);
                  projectiles.push({ kind: 'feathered_arrow', x: fAtt.x + attDir * 44, y: groundY - (attacker.isMounted ? 88 : 60), vx: attDir * 40, vy: 0.2, delay: 0, dmg: subDmgs[1], moveLabel: '连珠破甲箭', isFinal: true, isCounter: false });
                } else if (tNow > 46) {
                  fAtt.targetPose = Object.assign({}, MartialPoses.bow_stand_ready); targetZoom = 1.0;
                }
              }

              // 15. 贴身拔小刀连戳 / 双短刃 / 子母双剑快攻
              else if (animType === 'archer_close_knife' || animType === 'ninja_twin_stab') {
                const lbl1 = attArcherCloseKnife ? '防身小刀急戳' : '疾影快刺';
                const lbl2 = attArcherCloseKnife ? '反手短刀再戳' : '旋身双刃斩';
                if (tNow <= 12) {
                  fAtt.isMoving = true; fAtt.x = startAttX + (meetX - startAttX) * (tNow / 12);
                  fAtt.targetPose = blendMartialPose(MartialPoses.ninja_ready, MartialPoses.dagger_stab_1, tNow / 12);
                } else if (passedTick(14) && !eventLocks.kn1) {
                  eventLocks.kn1 = true; fAtt.x = meetX;
                  triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, 'dagger', lbl1, !combatResult.hit1, false, !!skillObj, combatResult.hit1);
                } else if (combatResult.hit1 && tNow > 16 && tNow <= 32) {
                  fAtt.x = meetX + attDir * 16;
                  fAtt.targetPose = blendMartialPose(MartialPoses.dagger_stab_1, MartialPoses.dagger_stab_2, Math.min(1, (tNow - 16) / 10));
                  if (passedTick(25) && !eventLocks.kn2) {
                    eventLocks.kn2 = true;
                    triggerWeaponImpact(fDef, subDmgs[1], 'dagger', lbl2, totalHits === 2, combatResult.crit1, !!skillObj, true);
                  }
                  if (totalHits === 3 && passedTick(31) && !eventLocks.kn3) {
                    eventLocks.kn3 = true;
                    triggerWeaponImpact(fDef, subDmgs[2], 'dagger', '寒芒绝刺', true, combatResult.crit1, true, true);
                  }
                } else if (tNow > 36) {
                  fAtt.x += (startAttX - fAtt.x) * 0.25; fAtt.targetPose = Object.assign({}, MartialPoses.ninja_ready); targetZoom = 1.0;
                }
              }

              // 16. 奇门法器灵符弹
              else if (animType === 'mage_talisman_shot') {
                if (tNow <= 11) {
                  fAtt.targetPose = blendMartialPose(MartialPoses.mage_seal, MartialPoses.mage_palm_push, tNow / 11);
                } else if (passedTick(12) && !eventLocks.mgShot) {
                  eventLocks.mgShot = true;
                  const cnt = combatResult.hit1 ? totalHits : 1;
                  for (let b = 0; b < cnt; b++) {
                    projectiles.push({ kind: 'fire_talisman', x: fAtt.x + attDir * 42, y: groundY - 68 + (b - 0.5) * 12, vx: attDir * 33, vy: 0, delay: b * 10, dmg: combatResult.hit1 ? subDmgs[b] : 0, moveLabel: '奇门真火符', isFinal: b === cnt - 1, isCounter: false });
                  }
                } else if (tNow > 48) { fAtt.targetPose = Object.assign({}, MartialPoses.mage_seal); targetZoom = 1.0; }
              }

              // 17. 枪槊 / 重兵 / 长剑随武器动态普攻与低阶招式
              else {
                const isSpear = animType === 'spear_charge';
                const isHeavy = animType === 'heavy_cleave';
                const impactKind = isSpear ? 'spear' : (isHeavy ? 'heavy' : 'sword');
                const lbl1 = isSpear ? '挺枪冲刺' : (isHeavy ? '重兵横扫' : '拔剑斜斩');
                const lbl2 = isSpear ? '长槊贯甲' : (isHeavy ? '裂甲重劈' : '平剑贯刺');
                if (tNow <= 14) {
                  fAtt.isMoving = true; fAtt.x = startAttX + (meetX - startAttX) * (1 - Math.pow(1 - tNow / 14, 2.5));
                  fAtt.targetPose = blendMartialPose(resolveUnitBasePose(attacker, false), isSpear ? MartialPoses.spear_charge_couch : MartialPoses.iaijutsu_draw_slash, tNow / 14);
                  if (!isSpear && !isHeavy && passedTick(3) && !eventLocks.swUn) { eventLocks.swUn = true; SoundEngine.playSfx('unsheathe'); }
                } else if (passedTick(16) && !eventLocks.ml1) {
                  eventLocks.ml1 = true; fAtt.x = meetX;
                  triggerWeaponImpact(fDef, combatResult.hit1 ? subDmgs[0] : 0, impactKind, lbl1, !combatResult.hit1, false, !!skillObj, combatResult.hit1);
                } else if (combatResult.hit1 && tNow > 18 && tNow <= 42) {
                  const p = Math.min(1, (tNow - 18) / 12);
                  fAtt.x = meetX + attDir * 20 * p;
                  fAtt.targetPose = blendMartialPose(isHeavy ? MartialPoses.aerial_high_raise : MartialPoses.lunge_thrust_prep, isHeavy ? MartialPoses.cleave_slam_down : MartialPoses.lunge_thrust_pierce, p);
                  if (passedTick(30) && !eventLocks.ml2) {
                    eventLocks.ml2 = true;
                    triggerWeaponImpact(fDef, subDmgs[1], impactKind, lbl2, totalHits === 2, combatResult.crit1, !!skillObj, true);
                  }
                  if (totalHits === 3 && passedTick(39) && !eventLocks.ml3) {
                    eventLocks.ml3 = true;
                    triggerWeaponImpact(fDef, subDmgs[2], impactKind, skillObj ? skillObj.baseName : '绝杀一闪', true, combatResult.crit1, true, true);
                  }
                } else if (tNow > 44) {
                  fAtt.x += (startAttX - fAtt.x) * 0.24; fAtt.targetPose = Object.assign({}, resolveUnitBasePose(attacker, false)); targetZoom = 1.0;
                }
              }

              // 守方反击
              const counterStart = skillObj ? 88 : 56;
              if (combatResult.didCounter && tNow >= counterStart) {
                const ct = tNow - counterStart;
                const ctInt = tInt - counterStart;
                const defDir = fDef.isLeft ? 1 : -1;
                const defStart = fDef.isLeft ? baseLeftX : baseRightX;
                const defMeet = fDef.isLeft ? (baseRightX - 108) : (baseLeftX + 108);
                const defRangedShot = (defender.unitClass === 'archer' && combatDist >= 2) || defender.unitClass === 'mage';
                if (defRangedShot) {
                  if (ct <= 8 && defender.unitClass === 'archer') fDef.targetPose = blendMartialPose(MartialPoses.bow_stand_ready, MartialPoses.bow_full_draw, ct / 8);
                  if (passedTick(counterStart + 9) && !eventLocks.counterProj) {
                    eventLocks.counterProj = true;
                    if (defender.unitClass === 'archer') fDef.targetPose = Object.assign({}, MartialPoses.bow_release);
                    projectiles.push({ kind: defender.unitClass === 'mage' ? 'fire_talisman' : 'feathered_arrow', x: fDef.x + defDir * 44, y: groundY - 64, vx: defDir * 36, vy: -0.4, delay: 0, dmg: combatResult.dmg2, moveLabel: defender.unitClass === 'mage' ? '灵符反击' : '还射一箭', isFinal: true, isCounter: true });
                  }
                } else {
                  const defKind = defArcherCloseKnife ? 'dagger' : (defender.unitClass === 'ninja' ? 'dagger' : ((defender.unitClass === 'lancer' || defender.unitClass === 'cavalry') ? 'spear' : (defender.unitClass === 'berserker' ? 'heavy' : 'sword')));
                  const defLbl = defArcherCloseKnife ? '拔小刀反刺' : '迎刃反击';
                  if (ct <= 11) {
                    fDef.isMoving = true; fDef.x = defStart + (defMeet - defStart) * (ct / 11);
                    fDef.targetPose = blendMartialPose(resolveUnitBasePose(defender, defArcherCloseKnife), MartialPoses.lunge_thrust_pierce, ct / 11);
                  } else if (passedTick(counterStart + 13) && !eventLocks.counterSlash) {
                    eventLocks.counterSlash = true; fDef.x = defMeet;
                    triggerWeaponImpact(fAtt, combatResult.dmg2, defKind, defLbl, true, combatResult.crit2, false, combatResult.hit2);
                  } else if (ct > 22 && ct <= 36) {
                    fDef.x += (defStart - fDef.x) * 0.25; fDef.targetPose = Object.assign({}, resolveUnitBasePose(defender, defArcherCloseKnife)); targetZoom = 1.0;
                  }
                }
              }
            }

            fLeft.dead = leftCurHp <= 0;
            fRight.dead = rightCurHp <= 0;
            for (let fi = 0; fi < 2; fi++) {
              const f = fi === 0 ? fLeft : fRight;
              if (f.hitFlash > 0) f.hitFlash = Math.max(0, f.hitFlash - rawDt);
              if (f.isMoving && hitstop <= 0) {
                f.gallopPhase += 0.44 * effStep;
                if (rawFrames % 2 === 0 && ghosts.length < 6) {
                  ghosts.push({
                    unit: f.unit, isLeft: f.isLeft, facingDir: f.facingDir,
                    x: f.x, y: f.y, pose: copyPose(f.pose), gallopPhase: f.gallopPhase,
                    useCloseKnife: f.useCloseKnife, wepElement: f.wepElement, alpha: 0.34
                  });
                }
              } else if (hitstop <= 0) {
                f.gallopPhase += 0.055 * effStep;
              }
              const lerpF = Math.min(0.85, 0.54 * rawDt);
              for (let pk = 0; pk < POSE_KEYS.length; pk++) {
                const k = POSE_KEYS[pk];
                if (k === 'inSheath') f.pose[k] = f.targetPose[k];
                else f.pose[k] += (f.targetPose[k] - f.pose[k]) * lerpF;
              }
              if (Math.abs(f.knockback) > 0.5) f.knockback *= Math.pow(0.78, rawDt);
              else if (f.knockback !== 0) { f.knockback = 0; copyPose(resolveUnitBasePose(f.unit, f.useCloseKnife), f.targetPose); }
            }

            envWind *= 0.90;
            envSkyCrimson *= isTranscendent ? 0.985 : 0.965;
            if (skyLightning > 0) skyLightning--;

            // 动态呼吸推拉镜头与左右焦点跟随（交锋突进自动跟焦放大，远程拉远纵览全局，杜绝死板静止背景！）
            const actionMidX = (fAtt.x * 0.62 + fDef.x * 0.38) - W * 0.5;
            if (tNow > 0 && tNow < 52 && Math.abs(targetZoom - 1.0) < 0.03) {
              const breathZ = (animType.indexOf('bow') >= 0 || animType.indexOf('rain') >= 0 || animType.indexOf('meteor') >= 0)
                ? 0.93 + Math.sin(tNow * 0.08) * 0.03
                : 1.06 + Math.sin(tNow * 0.10) * 0.06;
              camZoom += (breathZ - camZoom) * 0.12;
            } else {
              camZoom += (targetZoom - camZoom) * 0.18;
            }
            const desiredFocusX = Math.abs(camFocusX) > 2 ? camFocusX : (actionMidX * 0.38);
            if (!this._smoothPanX) this._smoothPanX = 0;
            this._smoothPanX += (desiredFocusX - this._smoothPanX) * 0.16;
            const livePanX = this._smoothPanX;

            // ==================== 次世代预烘焙绢本水墨舞台 + 加法光晕粒子 + 百倍精雕武士骨骼渲染层 ====================
            ctx.save();
            const sx = shakePower > 0.4 ? (Math.random() - 0.5) * shakePower : 0;
            const sy = shakePower > 0.4 ? (Math.random() - 0.5) * shakePower : 0;
            if (hitstop <= 0) shakePower *= Math.pow(0.78, rawDt);
            ctx.translate(W * 0.5 + sx, H * 0.5 + sy);
            ctx.scale(camZoom, camZoom);
            ctx.translate(-W * 0.5 - livePanX, -H * 0.5 - camFocusY);

            // 0. 【天命无双·超绝大招】全屏超然人物法相特写演出（每积满天命触发一次的殿堂级人物大特写！）
            if (isTranscendent && tNow < -2) {
              ctx.restore();
              this.drawTranscendentPortraitCinema(ctx, W, H, attacker, skillObj, elemPal, (tNow + 54) / 52);
              animFrame = requestAnimationFrame(renderCutin);
              return;
            }

            // 必杀一闪黑白/金朱反转特写帧（超绝大招升级为破天书法大字斩！）
            if (impactInvert > 0) {
              impactInvert -= rawDt;
              const invStep = Math.ceil(impactInvert);
              ctx.fillStyle = invStep % 2 === 0 ? '#060609' : '#f5ebd6';
              ctx.fillRect(-180, -160, W + 360, H + 320);
              const cx = fDef.x, cy = groundY - 72;
              ctx.strokeStyle = invStep % 2 === 0 ? (isTranscendent ? '#facc15' : elemPal.main) : '#09090b';
              ctx.lineWidth = isTranscendent ? 5.2 : 3.8;
              ctx.beginPath();
              for (let i = 0; i < 26; i++) {
                const a = (Math.PI * 2 * i) / 26;
                ctx.moveTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
                ctx.lineTo(cx + Math.cos(a) * W * 0.95, cy + Math.sin(a) * W * 0.95);
              }
              ctx.stroke();
              if (isTranscendent) {
                ctx.save();
                ctx.fillStyle = invStep % 2 === 0 ? '#fef08a' : '#991b1b';
                ctx.font = '900 92px "STKaiti", "KaiTi", serif';
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText('天 命 一 闪', W * 0.5 + livePanX, H * 0.42);
                ctx.restore();
              }
              if (fLeft.visible) this.drawShadowRigWarrior(ctx, fLeft, groundY, true);
              if (fRight.visible) this.drawShadowRigWarrior(ctx, fRight, groundY, true);
              ctx.restore();
              animFrame = requestAnimationFrame(renderCutin);
              return;
            }

            // 1. 四层真实景深左右视差渲染（天穹0.10x -> 远山城郭0.30x -> 超绝星穹法阵 -> 中景古建竹林0.62x -> 战场地面1.00x）
            const stg = getParallaxStageBundle(W, H, stageThemeKey);
            const pad = stg.pad;
            // 补偿相机平移，使远景慢移、中景中移、地面实移！
            ctx.drawImage(stg.skyC, -pad + livePanX * 0.90, -pad + camFocusY * 0.85);
            ctx.drawImage(stg.farC, -pad + livePanX * 0.70, -pad + camFocusY * 0.65);

            // 若本次为【天命超绝大招】，在远山与中景之间升起贯通天地的旋转【九曜星穹天命神轮】！
            if (isTranscendent) {
              ctx.save();
              ctx.translate(W * 0.5 + livePanX * 0.55, H * 0.38);
              ctx.rotate(rawFrames * 0.015);
              ctx.globalAlpha = 0.62;
              ctx.drawImage(getCutinGlowSprite(elemPal.main), -170, -170, 340, 340);
              ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3.2;
              ctx.beginPath(); ctx.arc(0, 0, 138, 0, Math.PI * 2); ctx.stroke();
              ctx.strokeStyle = elemPal.glow; ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.arc(0, 0, 106, 0, Math.PI * 2); ctx.stroke();
              for (let r = 0; r < 12; r++) {
                const ra = (Math.PI * 2 * r) / 12;
                ctx.beginPath(); ctx.moveTo(Math.cos(ra) * 95, Math.sin(ra) * 95); ctx.lineTo(Math.cos(ra) * 152, Math.sin(ra) * 152); ctx.stroke();
              }
              ctx.restore();
            }

            ctx.drawImage(stg.midC, -pad + livePanX * 0.38, -pad + camFocusY * 0.32);
            ctx.drawImage(stg.grdC, -pad, -pad);

            if (envSkyCrimson > 0.02) {
              ctx.save();
              ctx.globalAlpha = envSkyCrimson;
              ctx.fillStyle = envSkyTintCol;
              ctx.fillRect(-120, -120, W + 240, groundY + 122);
              ctx.restore();
            }

            if (skyLightning > 0) {
              ctx.save();
              ctx.strokeStyle = `rgba(255, 252, 220, ${Math.min(1, skyLightning / 10)})`;
              ctx.lineWidth = 3.6;
              ctx.beginPath();
              let lx = W * 0.48;
              ctx.moveTo(lx, -40);
              for (let k = 1; k <= 5; k++) {
                lx += (Math.random() - 0.5) * 88;
                ctx.lineTo(lx, k * 58);
              }
              ctx.stroke();
              ctx.restore();
            }

            // 黄河怒涛水墨巨浪奇观
            if (riverTsunami && riverTsunami.alpha > 0.02) {
              ctx.save();
              ctx.globalAlpha = riverTsunami.alpha;
              for (let layer = 0; layer < 2; layer++) {
                ctx.fillStyle = layer === 0 ? '#162432' : '#78350f';
                ctx.beginPath();
                ctx.moveTo(-100, groundY);
                for (let wx = -100; wx <= W + 120; wx += 48) {
                  ctx.lineTo(wx, groundY - (78 - layer * 24) - Math.sin(wx * 0.018 + riverTsunami.phase * (layer + 1)) * 26);
                }
                ctx.lineTo(W + 120, groundY);
                ctx.closePath();
                ctx.fill();
              }
              ctx.restore();
            }

            // 罡风龙卷奇观
            for (let i = tornadoes.length - 1; i >= 0; i--) {
              const td = tornadoes[i];
              if (hitstop <= 0) { td.x += td.vx * effStep; td.life -= effStep; }
              if (td.life <= 0) { tornadoes.splice(i, 1); continue; }
              ctx.save();
              ctx.globalAlpha = Math.min(0.84, td.life / 16);
              for (let band = 0; band < 12; band++) {
                const by = groundY - band * 20;
                const bw = 20 + band * 7;
                const sway = Math.sin(rawFrames * 0.32 + band * 0.6) * 14;
                ctx.strokeStyle = band % 2 === 0 ? '#065f46' : '#6ee7b7';
                ctx.lineWidth = 4.2;
                ctx.beginPath(); ctx.ellipse(td.x + sway, by, bw, 7.5, 0, 0, Math.PI * 2); ctx.stroke();
              }
              ctx.restore();
            }

            // 合并单路径绘制全场随风摇曳芦苇丛（38次 stroke 合并为 1 次 GPU stroke 调用！）
            ctx.strokeStyle = 'rgba(18, 19, 23, 0.74)';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            for (let ri = 0; ri < reeds.length; ri++) {
              const rd = reeds[ri];
              rd.bend += (envWind * 1.4 - rd.bend) * 0.18;
              const sway = Math.sin(rawFrames * 0.05 + rd.phase) * 6.5 + rd.bend;
              ctx.moveTo(rd.x, groundY);
              ctx.quadraticCurveTo(rd.x + sway * 0.45, groundY - rd.h * 0.5, rd.x + sway, groundY - rd.h);
            }
            ctx.stroke();

            for (let i = severedReeds.length - 1; i >= 0; i--) {
              const sr = severedReeds[i];
              if (hitstop <= 0) { sr.x += sr.vx * effStep; sr.y += sr.vy * effStep; sr.vy += 0.26 * effStep; sr.rot += sr.vrot * effStep; sr.life -= effStep; }
              if (sr.life <= 0 || sr.y > groundY + 10) { severedReeds.splice(i, 1); continue; }
              ctx.save(); ctx.translate(sr.x, sr.y); ctx.rotate(sr.rot);
              ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
              ctx.beginPath(); ctx.moveTo(0, -sr.len * 0.5); ctx.lineTo(0, sr.len * 0.5); ctx.stroke();
              ctx.restore();
            }

            // 地表崩裂深坑与飞溅碎岩
            for (let i = groundCraters.length - 1; i >= 0; i--) {
              const gc = groundCraters[i];
              gc.alpha -= 0.012 * effStep;
              if (gc.alpha <= 0) { groundCraters.splice(i, 1); continue; }
              ctx.save(); ctx.globalAlpha = gc.alpha;
              ctx.strokeStyle = elemPal.main; ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(gc.x - gc.w * 0.5, groundY + 2);
              ctx.lineTo(gc.x - gc.w * 0.18, groundY + 9);
              ctx.lineTo(gc.x + gc.w * 0.15, groundY + 4);
              ctx.lineTo(gc.x + gc.w * 0.5, groundY + 11);
              ctx.stroke();
              ctx.restore();
            }

            for (let i = rocks.length - 1; i >= 0; i--) {
              const rk = rocks[i];
              if (hitstop <= 0) { rk.x += rk.vx * effStep; rk.y += rk.vy * effStep; rk.vy += 0.46 * effStep; rk.rot += 0.14 * effStep; rk.life -= effStep; }
              if (rk.life <= 0 || rk.y > groundY + 16) { rocks.splice(i, 1); continue; }
              ctx.save(); ctx.translate(rk.x, rk.y); ctx.rotate(rk.rot);
              ctx.fillStyle = '#292524'; ctx.strokeStyle = '#78716c'; ctx.lineWidth = 1.2;
              ctx.fillRect(-rk.sz * 0.5, -rk.sz * 0.5, rk.sz, rk.sz * 0.8);
              ctx.strokeRect(-rk.sz * 0.5, -rk.sz * 0.5, rk.sz, rk.sz * 0.8);
              ctx.restore();
            }

            if (baguaSeal && baguaSeal.alpha > 0.02) {
              ctx.save(); ctx.translate(baguaSeal.x, baguaSeal.y); ctx.scale(1, 0.28); ctx.rotate(baguaSeal.rot);
              ctx.globalAlpha = baguaSeal.alpha; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
              ctx.beginPath(); ctx.arc(0, 0, baguaSeal.r, 0, Math.PI * 2); ctx.stroke();
              ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2.5;
              ctx.beginPath(); ctx.arc(0, 0, baguaSeal.r * 0.72, 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            }

            // 皇道天谴通天神光巨柱（预烘焙光晕叠加）
            if (holyPillar && holyPillar.alpha > 0.02) {
              ctx.save();
              ctx.globalAlpha = holyPillar.alpha;
              ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
              ctx.fillRect(holyPillar.x - holyPillar.w * 0.5, -120, holyPillar.w, groundY + 125);
              ctx.fillStyle = 'rgba(255, 253, 230, 0.88)';
              ctx.fillRect(holyPillar.x - holyPillar.w * 0.22, -120, holyPillar.w * 0.44, groundY + 125);
              ctx.restore();
            }

            // 晶莹棱面寒冰刺 & 崩山断岳岩柱
            for (let i = iceSpikes.length - 1; i >= 0; i--) {
              const ic = iceSpikes[i];
              if (hitstop <= 0) { ic.curH += (ic.maxH - ic.curH) * 0.38; ic.life -= effStep; }
              if (ic.life <= 0) { iceSpikes.splice(i, 1); continue; }
              ctx.save(); ctx.translate(ic.x, ic.y); ctx.rotate(ic.tilt);
              ctx.globalAlpha = Math.min(0.92, ic.life / 16);
              ctx.fillStyle = '#0284c7';
              ctx.beginPath(); ctx.moveTo(-ic.w * 0.5, 0); ctx.lineTo(0, -ic.curH); ctx.lineTo(ic.w * 0.5, 0); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#bae6fd';
              ctx.beginPath(); ctx.moveTo(-ic.w * 0.12, 0); ctx.lineTo(0, -ic.curH); ctx.lineTo(ic.w * 0.46, 0); ctx.closePath(); ctx.fill();
              ctx.restore();
            }

            for (let i = rockPillars.length - 1; i >= 0; i--) {
              const rp = rockPillars[i];
              if (hitstop <= 0) { rp.curH += (rp.maxH - rp.curH) * 0.40; rp.life -= effStep; }
              if (rp.life <= 0) { rockPillars.splice(i, 1); continue; }
              ctx.save(); ctx.translate(rp.x, rp.y); ctx.rotate(rp.tilt);
              ctx.globalAlpha = Math.min(0.96, rp.life / 16);
              ctx.fillStyle = '#1c1917'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.moveTo(-rp.w * 0.5, 0); ctx.lineTo(-rp.w * 0.25, -rp.curH); ctx.lineTo(rp.w * 0.3, -rp.curH * 0.9); ctx.lineTo(rp.w * 0.5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
              ctx.restore();
            }

            for (let i = groundFires.length - 1; i >= 0; i--) {
              const gf = groundFires[i];
              if (hitstop <= 0) { gf.life -= effStep; gf.phase += 0.26 * effStep; }
              if (gf.life <= 0) { groundFires.splice(i, 1); continue; }
              const ratio = Math.min(1, gf.life / 22);
              const fh = gf.h * (0.82 + Math.sin(gf.phase) * 0.22) * ratio;
              const swayX = Math.cos(gf.phase * 0.8) * 10;
              ctx.save(); ctx.globalAlpha = 0.88 * ratio;
              ctx.fillStyle = '#dc2626';
              ctx.beginPath(); ctx.moveTo(gf.x - gf.w, gf.y); ctx.quadraticCurveTo(gf.x - gf.w * 0.5 + swayX, gf.y - fh * 0.65, gf.x + swayX, gf.y - fh); ctx.quadraticCurveTo(gf.x + gf.w * 0.5 + swayX, gf.y - fh * 0.65, gf.x + gf.w, gf.y); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#fef08a';
              ctx.beginPath(); ctx.moveTo(gf.x - gf.w * 0.45, gf.y); ctx.lineTo(gf.x + swayX * 0.6, gf.y - fh * 0.65); ctx.lineTo(gf.x + gf.w * 0.45, gf.y); ctx.closePath(); ctx.fill();
              ctx.restore();
            }

            if (slowMoTint > 0.02) {
              ctx.fillStyle = `rgba(6, 7, 11, ${slowMoTint * 0.48})`;
              ctx.fillRect(-120, -120, W + 240, H + 240);
            }

            // 疾风突进武术残影 (Motion Echoes)
            for (let i = ghosts.length - 1; i >= 0; i--) {
              const gh = ghosts[i];
              gh.alpha -= 0.065 * rawDt;
              if (gh.alpha <= 0) { ghosts.splice(i, 1); continue; }
              ctx.save();
              ctx.globalAlpha = gh.alpha;
              this.drawShadowRigWarrior(ctx, gh, groundY, false, true);
              ctx.restore();
            }

            // 五道暗影分身绘制
            for (let i = phantomClones.length - 1; i >= 0; i--) {
              const pc = phantomClones[i];
              if (hitstop <= 0) pc.life -= effStep;
              if (pc.life <= 0) { phantomClones.splice(i, 1); continue; }
              ctx.save(); ctx.globalAlpha = Math.min(0.68, pc.life / 18);
              this.drawShadowRigWarrior(ctx, { unit: attacker, isLeft: pc.dir > 0, facingDir: pc.dir, x: pc.x, y: pc.y, pose: MartialPoses.iaijutsu_draw_slash, gallopPhase: 0, hitFlash: 0, knockback: 0, dead: false, useCloseKnife: false, wepElement: activeElement }, groundY, false, true);
              ctx.restore();
            }

            // 主战双方百倍精细骨骼铠甲武士绘制
            if (attIsLeft) {
              if (fRight.visible) this.drawShadowRigWarrior(ctx, fRight, groundY, false, false);
              if (fLeft.visible) this.drawShadowRigWarrior(ctx, fLeft, groundY, false, false);
            } else {
              if (fLeft.visible) this.drawShadowRigWarrior(ctx, fLeft, groundY, false, false);
              if (fRight.visible) this.drawShadowRigWarrior(ctx, fRight, groundY, false, false);
            }

            for (let i = embeddedArrows.length - 1; i >= 0; i--) {
              const ea = embeddedArrows[i];
              if (hitstop <= 0) ea.life -= effStep;
              if (ea.life <= 0) { embeddedArrows.splice(i, 1); continue; }
              ctx.save(); ctx.translate(ea.fighter.x + ea.fighter.knockback + ea.ox, ea.fighter.y + ea.oy); ctx.rotate(ea.ang);
              ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.0; ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(8, 0); ctx.stroke();
              ctx.fillStyle = '#dc2626';
              ctx.beginPath(); ctx.moveTo(-36, -4); ctx.lineTo(-24, -1); ctx.lineTo(-26, 0); ctx.lineTo(-24, 1); ctx.lineTo(-36, 4); ctx.closePath(); ctx.fill();
              ctx.restore();
            }

            // 赤霄火凤展翼奇观
            if (firePhoenix && firePhoenix.alpha > 0.02) {
              const fp = firePhoenix;
              const wy = Math.sin(fp.wing) * 48;
              ctx.save(); ctx.translate(fp.x, fp.y); ctx.scale(fp.dir, 1); ctx.globalAlpha = Math.min(1, fp.alpha);
              const gSpr = getCutinGlowSprite('#ea580c');
              ctx.drawImage(gSpr, -110, -110, 220, 220);
              ctx.fillStyle = '#ea580c';
              ctx.beginPath(); ctx.moveTo(-86, 0); ctx.quadraticCurveTo(-22, -92 - wy, 38, -20); ctx.lineTo(74, 0); ctx.lineTo(38, 20); ctx.quadraticCurveTo(-22, 92 + wy, -86, 0); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#fef08a';
              ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(28, -26 - wy * 0.42); ctx.lineTo(56, 0); ctx.lineTo(28, 26 + wy * 0.42); ctx.closePath(); ctx.fill();
              ctx.restore();
            }

            // 百丈赤焰神龙破阵奇观
            if (crimsonDragon && crimsonDragon.alpha > 0.02) {
              const dg = crimsonDragon;
              ctx.save(); ctx.globalAlpha = Math.min(1, dg.alpha);
              for (let seg = 16; seg >= 0; seg--) {
                const sxSeg = dg.headX - dg.dir * seg * 26;
                const sySeg = dg.headY + Math.sin(seg * 0.45 - rawFrames * 0.28) * 26;
                const rad = (29 - seg * 1.15) * (dg.scale || 1.0);
                ctx.fillStyle = seg % 2 === 0 ? '#991b1b' : '#ea580c';
                ctx.beginPath(); ctx.arc(sxSeg, sySeg, Math.max(6, rad), 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fde047';
                ctx.beginPath(); ctx.arc(sxSeg, sySeg - 2, Math.max(3, rad * 0.46), 0, Math.PI * 2); ctx.fill();
              }
              ctx.translate(dg.headX, dg.headY); ctx.scale(dg.dir * (dg.scale || 1), dg.scale || 1);
              ctx.fillStyle = '#7f1d1d';
              ctx.beginPath(); ctx.moveTo(-24, -22); ctx.lineTo(52, -14); ctx.lineTo(28, 2); ctx.lineTo(46, 18); ctx.lineTo(-20, 20); ctx.closePath(); ctx.fill();
              ctx.strokeStyle = '#facc15'; ctx.lineWidth = 5;
              ctx.beginPath(); ctx.moveTo(-6, -18); ctx.lineTo(-44, -48); ctx.moveTo(-12, -14); ctx.lineTo(-50, -28); ctx.stroke();
              ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(15, -8, 5.5, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }

            for (let i = chainArcs.length - 1; i >= 0; i--) {
              const ca = chainArcs[i];
              ca.life -= effStep;
              if (ca.life <= 0) { chainArcs.splice(i, 1); continue; }
              ctx.save(); ctx.translate(ca.x, ca.y); ctx.rotate(ca.ang);
              ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6;
              ctx.beginPath(); ctx.arc(0, 0, ca.r, 0, Math.PI * 1.4); ctx.stroke();
              ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(0, 0, ca.r - 2, 0.1, Math.PI * 1.25); ctx.stroke();
              ctx.restore();
            }

            for (let i = sonicWaves.length - 1; i >= 0; i--) {
              const sw = sonicWaves[i];
              if (hitstop <= 0) { sw.r += 17 * effStep; sw.alpha -= 0.032 * effStep; }
              if (sw.alpha <= 0) { sonicWaves.splice(i, 1); continue; }
              ctx.save(); ctx.strokeStyle = '#fbbf24'; ctx.globalAlpha = sw.alpha; ctx.lineWidth = 3.5;
              ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, -0.8, 0.8); ctx.stroke();
              ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();
              ctx.restore();
            }

            // 飞行弹道更新与绘制（预烘焙光晕精灵替代逐帧 createLinearGradient！）
            for (let i = projectiles.length - 1; i >= 0; i--) {
              const pr = projectiles[i];
              if (pr.delay && pr.delay > 0) {
                if (crossedNewTick) pr.delay = Math.max(0, pr.delay - (prevIntTimeline - crossedFrom));
                if (pr.delay > 0) continue;
              }
              const targetFighter = pr.isCounter ? fAtt : fDef;

              if (pr.kind === 'sky_signal_fire_arrow') {
                pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; pr.life -= effStep;
                this.drawFlamingArrowSprite(ctx, pr.x, pr.y, Math.atan2(pr.vy, pr.vx), true);
                if (pr.life <= 0) projectiles.splice(i, 1);
              } else if (pr.kind === 'rain_fire_arrow') {
                if (!pr.sfx && pr.hitIdx >= 0) { pr.sfx = true; SoundEngine.playSfx('arrow'); }
                if (hitstop <= 0) { pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; }
                this.drawFlamingArrowSprite(ctx, pr.x, pr.y, Math.atan2(pr.vy, pr.vx), true);
                if (pr.y >= pr.destY) {
                  if (pr.hitIdx >= 0) triggerWeaponImpact(fDef, pr.dmg, 'fire_arrow', ['火箭齐射','烈焰穿云','流星火雨'][pr.hitIdx], pr.isFinal, combatResult.crit1, true, combatResult.hit1);
                  else spawnGroundFireZone(pr.x, 26, 1, 46);
                  projectiles.splice(i, 1);
                }
              } else if (pr.kind === 'storm_bolt') {
                if (!pr.sfx && pr.hitIdx >= 0) { pr.sfx = true; SoundEngine.playSfx('arrow'); }
                if (hitstop <= 0) { pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; }
                this.drawFlamingArrowSprite(ctx, pr.x, pr.y, Math.atan2(pr.vy, pr.vx), false);
                if ((pr.vx > 0 && pr.x >= fDef.x - 16) || (pr.vx < 0 && pr.x <= fDef.x + 16)) {
                  if (pr.hitIdx >= 0) triggerWeaponImpact(fDef, pr.dmg, 'arrow', ['机括齐发','暴雨连珠','万箭穿心'][pr.hitIdx], pr.isFinal, combatResult.crit1, true, combatResult.hit1);
                  projectiles.splice(i, 1);
                }
              } else if (pr.kind === 'celestial_meteor') {
                if (hitstop <= 0) { pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; }
                ctx.save(); ctx.translate(pr.x, pr.y);
                ctx.strokeStyle = 'rgba(249, 115, 22, 0.80)'; ctx.lineWidth = pr.r * 1.35;
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-pr.vx * 4.5, -pr.vy * 4.5); ctx.stroke();
                ctx.drawImage(getCutinGlowSprite('#f97316'), -pr.r * 2.1, -pr.r * 2.1, pr.r * 4.2, pr.r * 4.2);
                ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(0, 0, pr.r, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#7c2d12'; ctx.beginPath(); ctx.arc(0, 0, pr.r * 0.62, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
                if (pr.y >= pr.destY) {
                  if (pr.hitIdx >= 0) triggerWeaponImpact(fDef, pr.dmg, 'meteor', ['陨火天降','碎星轰顶','星陨灭世'][pr.hitIdx], pr.isFinal, combatResult.crit1, true, combatResult.hit1);
                  else spawnGroundFireZone(pr.x, 45, 2, 50);
                  projectiles.splice(i, 1);
                }
              } else if (pr.kind === 'flying_spirit_sword') {
                if (pr.hoverTicks > 0) {
                  if (crossedNewTick) pr.hoverTicks = Math.max(0, pr.hoverTicks - (prevIntTimeline - crossedFrom));
                  this.drawSpiritSwordSprite(ctx, pr.x, pr.y, attDir > 0 ? 0.35 : Math.PI - 0.35);
                  continue;
                }
                if (!pr.sfx && pr.hitIdx >= 0) { pr.sfx = true; SoundEngine.playSfx('whoosh'); }
                if (hitstop <= 0) { pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; }
                this.drawSpiritSwordSprite(ctx, pr.x, pr.y, Math.atan2(pr.vy, pr.vx));
                if (pr.y >= pr.destY || (pr.vx > 0 && pr.x >= fDef.x + 15) || (pr.vx < 0 && pr.x <= fDef.x - 15)) {
                  if (pr.hitIdx >= 0) triggerWeaponImpact(fDef, pr.dmg, 'sword', ['天罡剑雨','御剑穿心','万剑归宗'][pr.hitIdx], pr.isFinal, combatResult.crit1, true, combatResult.hit1);
                  projectiles.splice(i, 1);
                }
              } else if (pr.kind === 'oil_firepot') {
                if (hitstop <= 0) { pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; pr.vy += pr.grav * effStep; pr.rot += 0.24 * effStep; }
                ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.rot);
                ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.drawImage(getCutinGlowSprite('#f97316'), -20, -34, 40, 40);
                ctx.restore();
                if (pr.y >= groundY - 22) {
                  triggerWeaponImpact(fDef, pr.dmg, 'fire_blast', pr.isFinal ? '火烧连营' : '猛火油爆燃', pr.isFinal, combatResult.crit1, true, combatResult.hit1);
                  projectiles.splice(i, 1);
                }
              } else if (pr.kind === 'heaven_thunder_pillar') {
                ctx.save(); ctx.strokeStyle = '#fef08a'; ctx.lineWidth = pr.isFinal ? 18 : 12;
                ctx.beginPath(); ctx.moveTo(pr.targetX, -60);
                for (let sg = 1; sg <= 6; sg++) ctx.lineTo(pr.targetX + (Math.random() - 0.5) * 56, (pr.targetY / 6) * sg);
                ctx.stroke(); ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
                if (!pr.visualOnly) triggerWeaponImpact(fDef, pr.dmg, 'thunder', pr.isFinal ? '九天雷火' : '紫电轰顶', pr.isFinal, combatResult.crit1, true, combatResult.hit1);
                projectiles.splice(i, 1);
              } else if (pr.kind === 'fire_talisman') {
                if (!pr.soundPlayed) { pr.soundPlayed = true; SoundEngine.playSfx('fire_roar'); }
                if (hitstop <= 0) pr.x += pr.vx * effStep;
                ctx.save(); ctx.translate(pr.x, pr.y);
                ctx.drawImage(getCutinGlowSprite(elemPal.main), -28, -28, 56, 56);
                ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.6;
                ctx.fillRect(-9, -6, 18, 12); ctx.strokeRect(-9, -6, 18, 12);
                ctx.restore();
                if ((pr.vx > 0 && pr.x >= targetFighter.x - 18) || (pr.vx < 0 && pr.x <= targetFighter.x + 18)) {
                  triggerWeaponImpact(targetFighter, pr.dmg, 'talisman_fire', pr.moveLabel, pr.isFinal, pr.isCounter ? combatResult.crit2 : combatResult.crit1, !!skillObj, pr.isCounter ? combatResult.hit2 : combatResult.hit1);
                  projectiles.splice(i, 1);
                }
              } else {
                if (!pr.soundPlayed) { pr.soundPlayed = true; SoundEngine.playSfx('arrow'); }
                if (hitstop <= 0) { pr.x += pr.vx * effStep; pr.y += pr.vy * effStep; }
                this.drawFlamingArrowSprite(ctx, pr.x, pr.y, Math.atan2(pr.vy, pr.vx), false);
                if ((pr.vx > 0 && pr.x >= targetFighter.x - 18) || (pr.vx < 0 && pr.x <= targetFighter.x + 18)) {
                  triggerWeaponImpact(targetFighter, pr.dmg, 'arrow', pr.moveLabel || '穿云箭', pr.isFinal, pr.isCounter ? combatResult.crit2 : combatResult.crit1, !!skillObj, pr.isCounter ? combatResult.hit2 : combatResult.hit1);
                  projectiles.splice(i, 1);
                }
              }
            }

            for (let i = smokePuffs.length - 1; i >= 0; i--) {
              const sm = smokePuffs[i];
              if (hitstop <= 0) { sm.x += sm.vx * effStep; sm.y += sm.vy * effStep; sm.r += 0.6 * effStep; sm.alpha -= 0.028 * effStep; }
              if (sm.alpha <= 0) { smokePuffs.splice(i, 1); continue; }
              ctx.save(); ctx.globalAlpha = sm.alpha; ctx.fillStyle = sm.col; ctx.beginPath(); ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            }

            // 三重电影级刀锋剑气残弧（外层元素辉光 + 中层浓墨破空斩 + 内层雪亮刃芒！）
            for (let i = bladeTrails.length - 1; i >= 0; i--) {
              const bt = bladeTrails[i];
              if (hitstop <= 0) bt.life -= effStep;
              if (bt.life <= 0) { bladeTrails.splice(i, 1); continue; }
              const p = Math.max(0, bt.life / bt.maxLife);
              ctx.save(); ctx.globalAlpha = Math.min(1, p * 1.25);
              if (bt.kind === 'thrust_beam' || bt.kind === 'short_stab') {
                ctx.strokeStyle = bt.col || '#dc2626'; ctx.lineWidth = (bt.kind === 'short_stab' ? 14 : 22) * p;
                ctx.beginPath(); ctx.moveTo(bt.x1, bt.y1); ctx.lineTo(bt.x2, bt.y2); ctx.stroke();
                ctx.strokeStyle = '#09090b'; ctx.lineWidth = (bt.kind === 'short_stab' ? 7 : 11) * p;
                ctx.beginPath(); ctx.moveTo(bt.x1, bt.y1); ctx.lineTo(bt.x2, bt.y2); ctx.stroke();
                ctx.strokeStyle = '#ffffff'; ctx.lineWidth = (bt.kind === 'short_stab' ? 2.5 : 4.2) * p;
                ctx.beginPath(); ctx.moveTo(bt.x1 + 12, bt.y1); ctx.lineTo(bt.x2 + 8, bt.y2); ctx.stroke();
              } else if (bt.kind === 'cross_slash') {
                ctx.translate(bt.x, bt.y);
                ctx.strokeStyle = bt.col || '#dc2626'; ctx.lineWidth = 16 * p;
                ctx.beginPath(); ctx.moveTo(-88, -76); ctx.lineTo(88, 76); ctx.moveTo(88, -76); ctx.lineTo(-88, 76); ctx.stroke();
                ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4.5 * p;
                ctx.beginPath(); ctx.moveTo(-84, -72); ctx.lineTo(84, 72); ctx.moveTo(84, -72); ctx.lineTo(-84, 72); ctx.stroke();
              } else {
                ctx.translate(bt.x, bt.y); ctx.scale(bt.dir, 1); ctx.rotate(bt.angle);
                // 浓墨剑势主体
                ctx.fillStyle = '#09090b';
                ctx.beginPath(); ctx.arc(0, 0, bt.radius, -1.25, 1.25, false); ctx.arc(-bt.thick * p, 0, Math.max(12, bt.radius - bt.thick * 0.76), 1.25, -1.25, true); ctx.closePath(); ctx.fill();
                // 元素烈焰外弧
                ctx.strokeStyle = bt.col || '#dc2626'; ctx.lineWidth = 7.5 * p;
                ctx.beginPath(); ctx.arc(0, 0, bt.radius - 2, -1.16, 1.16); ctx.stroke();
                // 雪亮寒铁锋刃高光核心
                ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6 * p;
                ctx.beginPath(); ctx.arc(0, 0, bt.radius - 1, -1.04, 1.04); ctx.stroke();
              }
              ctx.restore();
            }

            // 格挡/拔刀寒芒十字星闪
            for (let i = sheathGlints.length - 1; i >= 0; i--) {
              const sg = sheathGlints[i];
              sg.life -= effStep;
              if (sg.life <= 0) { sheathGlints.splice(i, 1); continue; }
              const gpRatio = sg.life / sg.maxLife;
              ctx.save(); ctx.translate(sg.x, sg.y); ctx.globalAlpha = gpRatio;
              ctx.drawImage(getCutinGlowSprite(sg.col || '#fef08a'), -sg.r, -sg.r, sg.r * 2, sg.r * 2);
              ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
              ctx.beginPath(); ctx.moveTo(-sg.r, 0); ctx.lineTo(sg.r, 0); ctx.moveTo(0, -sg.r * 0.7); ctx.lineTo(0, sg.r * 0.7); ctx.stroke();
              ctx.restore();
            }

            for (let i = inkRings.length - 1; i >= 0; i--) {
              const ir = inkRings[i];
              if (hitstop <= 0) { ir.r += (ir.maxR - ir.r) * 0.26 * effStep; ir.alpha -= 0.058 * effStep; }
              if (ir.alpha <= 0) { inkRings.splice(i, 1); continue; }
              ctx.save(); ctx.strokeStyle = ir.col; ctx.globalAlpha = ir.alpha; ctx.lineWidth = 3.2;
              ctx.beginPath(); ctx.ellipse(ir.x, ir.y, ir.r, ir.r * 0.30, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
            }

            // 加法混合高亮金铁火花迸溅
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = sparks.length - 1; i >= 0; i--) {
              const sp = sparks[i];
              if (hitstop <= 0) {
                sp.x += sp.vx * effStep; sp.y += sp.vy * effStep; sp.vy += 0.48 * effStep; sp.life -= effStep;
                if (sp.y >= groundY) { sp.y = groundY; sp.vy = -Math.abs(sp.vy) * 0.48; sp.vx *= 0.72; }
              }
              if (sp.life <= 0) { sparks.splice(i, 1); continue; }
              ctx.globalAlpha = Math.min(1, sp.life / 12);
              if (sp.isSpark) {
                ctx.strokeStyle = sp.col; ctx.lineWidth = 2.6;
                ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x - sp.vx * 1.7, sp.y - sp.vy * 1.7); ctx.stroke();
              } else {
                ctx.fillStyle = sp.col;
                ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctx.fill();
              }
            }
            ctx.restore();

            if (sealStamp && sealStamp.alpha > 0.02) {
              if (hitstop <= 0) { sealStamp.scale += (1.0 - sealStamp.scale) * 0.34; sealStamp.alpha -= 0.022 * effStep; }
              ctx.save(); ctx.translate(sealStamp.x, sealStamp.y); ctx.scale(sealStamp.scale, sealStamp.scale); ctx.rotate(-0.10);
              ctx.globalAlpha = Math.min(1, sealStamp.alpha); ctx.strokeStyle = '#991b1b'; ctx.fillStyle = 'rgba(153, 27, 27, 0.18)'; ctx.lineWidth = 4;
              ctx.strokeRect(-32, -32, 64, 64); ctx.fillStyle = '#991b1b'; ctx.font = '900 42px "STKaiti", "KaiTi", serif';
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sealStamp.char, 0, 2); ctx.restore();
            }

            for (let i = popups.length - 1; i >= 0; i--) {
              const pp = popups[i];
              pp.age += effStep; pp.y += pp.vy * rawDt; pp.vy *= Math.pow(0.85, rawDt);
              if (pp.age > 44) { popups.splice(i, 1); continue; }
              const sc = pp.age < 6 ? pp.scale * (0.65 + pp.age * 0.1) : pp.scale;
              ctx.save(); ctx.translate(pp.x, pp.y); ctx.scale(sc, sc);
              ctx.globalAlpha = pp.age > 32 ? Math.max(0, (44 - pp.age) / 12) : 1; ctx.textAlign = 'center';
              if (pp.sub) { ctx.font = 'bold 15px "STKaiti", "KaiTi", serif'; ctx.fillStyle = pp.col || '#b91c1c'; ctx.fillText(pp.sub, 0, -30); }
              ctx.font = '900 35px "STKaiti", "KaiTi", serif'; ctx.strokeStyle = '#f5f0e6'; ctx.lineWidth = 5;
              ctx.strokeText(pp.text, 0, 0); ctx.fillStyle = pp.col || '#991b1b'; ctx.fillText(pp.text, 0, 0); ctx.restore();
            }

            // 5. 最前层：超近景虚焦前景剪影层（1.42x 反向高速掠过镜头前缘，远中近三景立体纵深感拉满！）
            ctx.drawImage(stg.fgC, -pad - livePanX * 0.42, -pad - camFocusY * 0.25);

            ctx.restore();

            const endTimeline = (skillObj ? 86 : 56) + (combatResult.didCounter ? 36 : 0);
            if (tNow >= endTimeline && hitstop <= 0 && projectiles.length === 0) finish();
            else animFrame = requestAnimationFrame(renderCutin);
          };
          animFrame = requestAnimationFrame(renderCutin);
        },

        // ==================== 【天命无双·超绝大招】全屏超然人物法相特写演出器 ====================
        drawTranscendentPortraitCinema(ctx, W, H, attacker, skillObj, elemPal, prog) {
          const p = Math.max(0, Math.min(1, prog));
          ctx.save();

          // 1. 太虚玄金星穹深渊底幕
          ctx.fillStyle = '#050408';
          ctx.fillRect(0, 0, W, H);
          const bgGlow = getCutinGlowSprite(elemPal.main);
          ctx.globalAlpha = 0.65;
          ctx.drawImage(bgGlow, W * 0.5 - H * 0.75, -H * 0.25, H * 1.5, H * 1.5);
          ctx.globalAlpha = 1;

          // 2. 放射状破空金芒速度线与旋转太古篆印法阵
          const cx = W * 0.46, cy = H * 0.50;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(p * 0.55);
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.36)';
          ctx.lineWidth = 2.6;
          const rOuter = H * (0.42 + p * 0.08);
          ctx.beginPath(); ctx.arc(0, 0, rOuter, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = elemPal.glow;
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(0, 0, rOuter * 0.78, 0, Math.PI * 2); ctx.stroke();

          // 八卦天干古篆神纹刻度
          const seals = ['乾','坤','震','巽','坎','离','艮','兑'];
          ctx.font = '900 22px "STKaiti", "KaiTi", serif';
          ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          for (let i = 0; i < 8; i++) {
            const a = (Math.PI * 2 * i) / 8;
            ctx.fillText(seals[i], Math.cos(a) * rOuter * 0.89, Math.sin(a) * rOuter * 0.89);
          }
          ctx.restore();

          // 3. 巨幅动态推进人物超然立绘主视觉（斜切菱形神龛裂隙 + 推进特写 + 双眸雷霆流光！）
          const pImg = (typeof PORTRAIT_IMGS !== 'undefined' && PORTRAIT_IMGS[attacker.avatar]) ? PORTRAIT_IMGS[attacker.avatar] : null;
          const zoom = 1.04 + p * 0.18;
          const slideIn = p < 0.16 ? (1 - p / 0.16) * -140 : 0;

          ctx.save();
          ctx.translate(W * 0.34 + slideIn, H * 0.50);
          // 斜切虚空神龛画框裁剪
          const fw = Math.min(W * 0.44, 420), fh = H * 0.86;
          ctx.beginPath();
          ctx.moveTo(-fw * 0.42, -fh * 0.5);
          ctx.lineTo(fw * 0.54, -fh * 0.5);
          ctx.lineTo(fw * 0.40, fh * 0.5);
          ctx.lineTo(-fw * 0.56, fh * 0.5);
          ctx.closePath();
          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#120d16';
          ctx.fillRect(-fw, -fh, fw * 2, fh * 2);
          if (pImg && pImg.complete && pImg.naturalWidth > 0) {
            const imgSize = Math.max(fw, fh) * zoom;
            ctx.drawImage(pImg, -imgSize * 0.5, -imgSize * 0.48, imgSize, imgSize);
          }
          // 立绘边缘内发光金焰遮罩
          ctx.strokeStyle = elemPal.main;
          ctx.lineWidth = 18;
          ctx.stroke();
          ctx.restore();

          // 外框双重璀璨金锋裂纹边
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 4.5;
          ctx.stroke();

          // 角色眼部横贯屏幕的超然雷电神芒一闪！
          if (p > 0.22) {
            const glintA = Math.min(1, (1 - Math.abs(p - 0.55) * 1.8));
            if (glintA > 0.05) {
              ctx.save();
              ctx.globalAlpha = glintA;
              ctx.translate(18, -fh * 0.16);
              ctx.drawImage(getCutinGlowSprite('#fef08a'), -95, -45, 190, 90);
              ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
              ctx.beginPath(); ctx.moveTo(-140, -8); ctx.lineTo(165, 8); ctx.moveTo(-45, -36); ctx.lineTo(45, 36); ctx.stroke();
              ctx.restore();
            }
          }
          ctx.restore();

          // 4. 右侧霸气超绝奥义书法名号与天命台词印章
          const textAlpha = Math.min(1, p * 4.2);
          ctx.save();
          ctx.globalAlpha = textAlpha;
          const rx = W * 0.70;

          // 朱砂天命觉醒竖印
          ctx.fillStyle = 'rgba(153, 27, 27, 0.90)';
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.5;
          ctx.fillRect(rx - 155, H * 0.16, 138, 30);
          ctx.strokeRect(rx - 155, H * 0.16, 138, 30);
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 15px "STKaiti", "KaiTi", serif';
          ctx.textAlign = 'center';
          ctx.fillText('天 命 无 双 · 觉 醒', rx - 86, H * 0.16 + 19);

          // 武将名号 + 招式巨字书法冲击
          const titleScale = p < 0.25 ? (1.6 - p * 2.4) : 1.0;
          ctx.save();
          ctx.translate(rx, H * 0.46);
          ctx.scale(titleScale, titleScale);
          ctx.font = '900 58px "STKaiti", "KaiTi", serif';
          ctx.strokeStyle = '#09090b'; ctx.lineWidth = 9;
          const bigTitle = skillObj.baseName || skillObj.name;
          ctx.strokeText(bigTitle, 0, 0);
          ctx.fillStyle = '#fef08a';
          ctx.fillText(bigTitle, 0, 0);
          ctx.restore();

          ctx.font = 'bold 18px "STKaiti", "KaiTi", serif';
          ctx.fillStyle = '#f5d0fe';
          ctx.fillText(`${attacker.name} · 超绝奥义破天而出`, rx, H * 0.62);

          ctx.font = 'italic 16px "STKaiti", "KaiTi", serif';
          ctx.fillStyle = '#fde68a';
          ctx.fillText(skillObj.quote || '“苍天既覆，吾辈以血补天！”', rx, H * 0.73);
          ctx.restore();

          // 5. 满屏飞升金焰花瓣星屑与终末碎屏闪白冲击（p > 0.84 时虚空碎裂切入战场！）
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (let sp = 0; sp < 26; sp++) {
            const sx = ((sp * 97 + p * 420) % W);
            const sy = H - ((sp * 61 + p * 520) % (H + 60));
            ctx.fillStyle = sp % 2 === 0 ? '#fef08a' : elemPal.main;
            ctx.beginPath(); ctx.arc(sx, sy, 2.2 + (sp % 3) * 1.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();

          if (p > 0.84) {
            const shatterP = (p - 0.84) / 0.16;
            ctx.strokeStyle = `rgba(255, 253, 235, ${shatterP})`;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            for (let c = 0; c < 10; c++) {
              const ca = (Math.PI * 2 * c) / 10 + 0.2;
              ctx.moveTo(W * 0.5, H * 0.5);
              ctx.lineTo(W * 0.5 + Math.cos(ca) * 160, H * 0.5 + Math.sin(ca) * 130);
              ctx.lineTo(W * 0.5 + Math.cos(ca + 0.12) * W * 0.7, H * 0.5 + Math.sin(ca + 0.12) * H * 0.7);
            }
            ctx.stroke();
            ctx.fillStyle = `rgba(255, 251, 235, ${shatterP * 0.72})`;
            ctx.fillRect(0, 0, W, H);
          }

          ctx.restore();
        },

        drawSpiritSwordSprite(ctx, x, y, ang) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
          ctx.drawImage(getCutinGlowSprite('#facc15'), -28, -20, 68, 40);
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath(); ctx.moveTo(-26, -3.5); ctx.lineTo(24, -2); ctx.lineTo(36, 0); ctx.lineTo(24, 2); ctx.lineTo(-26, 3.5); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(26, 0); ctx.stroke();
          ctx.fillStyle = '#d97706'; ctx.fillRect(-29, -9, 4.5, 18);
          ctx.fillStyle = '#78350f'; ctx.fillRect(-37, -2.5, 8, 5);
          ctx.restore();
        },

        drawFlamingArrowSprite(ctx, x, y, ang, isFlaming) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
          if (isFlaming) {
            ctx.drawImage(getCutinGlowSprite('#ea580c'), -36, -26, 78, 52);
            ctx.strokeStyle = 'rgba(249, 115, 22, 0.85)'; ctx.lineWidth = 7;
            ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(22, 0); ctx.stroke();
          }
          // 乌木箭杆
          ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.4;
          ctx.beginPath(); ctx.moveTo(-54, 0); ctx.lineTo(22, 0); ctx.stroke();
          // 三羽雕翎箭尾
          ctx.fillStyle = isFlaming ? '#f97316' : '#dc2626';
          ctx.beginPath();
          ctx.moveTo(-54, -6); ctx.lineTo(-38, -1.5); ctx.lineTo(-42, 0); ctx.lineTo(-38, 1.5); ctx.lineTo(-54, 6); ctx.lineTo(-49, 0);
          ctx.closePath(); ctx.fill();
          // 倒刺破甲钢簇箭头
          ctx.fillStyle = isFlaming ? '#fef08a' : '#f8fafc';
          ctx.beginPath(); ctx.moveTo(33, 0); ctx.lineTo(14, -5.8); ctx.lineTo(18, 0); ctx.lineTo(14, 5.8); ctx.closePath(); ctx.fill();
          ctx.restore();
        },

        // ==================== 百倍精细肌肉骨骼与札甲护具四肢绘制器 ====================
        // kind: 'arm' | 'leg'；自动刻画肌肉起伏弧线、一阶十字绑腿/护腕、二阶铁护臂护膝铆钉、四阶错金龙纹甲叶与云头战靴！
        drawSculptedLimb(ctx, x1, y1, x2, y2, r1, r2, fillCol, rimCol, tier, kind, isForeground, isFlash, isGhost) {
          const dx = x2 - x1, dy = y2 - y1;
          const len = Math.hypot(dx, dy) || 1;
          const ang = Math.atan2(dy, dx);

          ctx.save();
          ctx.translate(x1, y1);
          ctx.rotate(ang);

          // 解剖学肌肉饱满曲线（告别火柴棒直管：上肢三角肌/小腿腓肠肌自然隆起！）
          const midSwell = kind === 'leg' ? r1 * 1.08 : r1 * 1.02;
          ctx.fillStyle = fillCol;
          ctx.beginPath();
          ctx.arc(0, 0, r1, Math.PI * 0.5, Math.PI * 1.5, false);
          ctx.quadraticCurveTo(len * 0.42, -midSwell, len, -r2);
          ctx.arc(len, 0, r2, -Math.PI * 0.5, Math.PI * 0.5, false);
          ctx.quadraticCurveTo(len * 0.45, midSwell * 0.92, 0, r1);
          ctx.closePath();
          ctx.fill();

          if (!isFlash && !isGhost && isForeground) {
            if (rimCol) {
              ctx.strokeStyle = rimCol;
              ctx.lineWidth = tier >= 4 ? 1.55 : 1.15;
              ctx.beginPath();
              ctx.moveTo(2, -r1 * 0.92);
              ctx.quadraticCurveTo(len * 0.42, -midSwell, len - 1, -r2 * 0.92);
              ctx.stroke();
            }

            if (tier === 1) {
              // 一阶步卒细节：小腿十字行滕绑腿 / 前臂麻布缠腕纹路！
              ctx.strokeStyle = 'rgba(168, 162, 158, 0.42)';
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              for (let s = 0.28; s <= 0.82; s += 0.18) {
                const lx = len * s, rw = r1 * (1 - s * 0.25);
                ctx.moveTo(lx - 3, -rw * 0.8); ctx.lineTo(lx + 3, rw * 0.8);
                ctx.moveTo(lx + 3, -rw * 0.8); ctx.lineTo(lx - 3, rw * 0.8);
              }
              ctx.stroke();
            } else {
              // 二至六阶铁护臂(臂鞲) / 护胫铁甲板 + 错金包边与金属铆钉！
              const plateCol = tier >= 5 ? '#3b1d0a' : '#1c212b';
              const edgeCol = tier >= 4 ? '#facc15' : (rimCol || '#cbd5e1');
              ctx.fillStyle = plateCol;
              ctx.strokeStyle = edgeCol;
              ctx.lineWidth = 1.15;
              ctx.beginPath();
              ctx.moveTo(len * 0.22, -r1 * 0.86);
              ctx.lineTo(len * 0.86, -r2 * 0.96);
              ctx.lineTo(len * 0.86, r2 * 0.55);
              ctx.lineTo(len * 0.22, r1 * 0.45);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // 护膝立举甲叶 / 护肘圆甲
              ctx.fillStyle = edgeCol;
              ctx.beginPath();
              ctx.arc(0, -r1 * 0.35, tier >= 4 ? 3.4 : 2.5, 0, Math.PI * 2);
              ctx.fill();
            }

            // 小腿末端绘制精致秦汉云头战靴（含翘头靴尖与厚底分层）
            if (kind === 'boot_calf') {
              ctx.fillStyle = '#0f1116';
              ctx.strokeStyle = tier >= 4 ? '#facc15' : 'rgba(214, 190, 148, 0.55)';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(len - 3, -r2);
              ctx.lineTo(len + 4, -r2 - 6);
              ctx.quadraticCurveTo(len + 8, -r2 - 9, len + 5, -r2 - 1);
              ctx.lineTo(len + 4, r2 + 3);
              ctx.lineTo(len - 4, r2 + 2);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
          }
          ctx.restore();
        },

        // 精雕三关节骏马奔腾四肢（大腿肌肉 -> 飞节膝关节 -> 管部 -> 球节 -> 包铁马蹄）
        drawSingleHorseLeg(ctx, hipX, hipY, phase, isFront, col, rimCol, tier, isFlash) {
          const swing = Math.sin(phase) * 0.54;
          const kneeBend = Math.max(0.08, Math.cos(phase) * 0.66 + 0.34);
          const uLen = isFront ? 22 : 24, lLen = isFront ? 21 : 22;
          const uAng = Math.PI * 0.5 + swing * (isFront ? -0.92 : 0.86);
          const kX = hipX + Math.cos(uAng) * uLen, kY = hipY + Math.sin(uAng) * uLen;
          const lAng = uAng + (isFront ? kneeBend * 0.76 : -kneeBend * 0.66);
          const fX = kX + Math.cos(lAng) * lLen, fY = Math.min(0, kY + Math.sin(lAng) * lLen);

          this.drawSculptedLimb(ctx, hipX, hipY, kX, kY, isFront ? 8.2 : 10.2, 5.4, col, rimCol, 1, 'arm', !!rimCol, isFlash, false);
          this.drawSculptedLimb(ctx, kX, kY, fX, fY, 5.4, 3.6, col, rimCol, 1, 'arm', !!rimCol, isFlash, false);

          // 包金玄铁马蹄
          ctx.fillStyle = (!isFlash && tier >= 4) ? '#d97706' : col;
          ctx.beginPath();
          ctx.moveTo(fX - 4.5, fY);
          ctx.lineTo(fX + 7.5, fY);
          ctx.lineTo(fX + 5.5, fY - 5.5);
          ctx.lineTo(fX - 3.5, fY - 4.5);
          ctx.closePath();
          ctx.fill();
        },

        // ==================== 《火焰纹章》式六阶转职变身 × 百倍精细秦汉魏晋重铠武士骨骼绘制器 ====================
        drawShadowRigWarrior(ctx, f, groundY, invertMode, isGhost = false) {
          const u = f.unit;
          const p = f.pose || MartialPoses.sheathed_ready;
          const dir = f.facingDir !== undefined ? f.facingDir : (f.isLeft ? 1 : -1);
          const isFlash = f.hitFlash > 0 || invertMode;
          const nowMs = performance.now();

          const tierInfo = (typeof getUnitClassTierInfo === 'function')
            ? getUnitClassTierInfo(u, f.overrideTier || null)
            : { tier: 3, mounted: !!u.isMounted, levitate: false, unitClassKey: u.unitClass || 'sword' };
          const tier = tierInfo.tier || 1;
          const uCls = tierInfo.unitClassKey || u.unitClass || 'sword';

          const isMountedNow = f.overrideTier ? !!tierInfo.mounted : (u.team === 'enemy' ? (!!u.isMounted || !!tierInfo.mounted) : !!tierInfo.mounted);
          const isLevitating = !!tierInfo.levitate;

          const tierScale = [1.0, 0.92, 0.99, 1.05, 1.10, 1.14, 1.18][tier] || 1.0;
          const bodyCol = isFlash ? '#ffffff' : (isGhost ? '#1e293b' : (tier >= 6 ? '#170e09' : '#0d1017'));
          const armorPlateCol = isFlash ? '#ffffff' : (tier >= 5 ? '#2c150c' : (u.team === 'ally' ? '#192231' : '#261414'));
          const farCol  = isFlash ? '#ffffff' : '#242936';
          const goldCol = isFlash ? '#ffffff' : (tier >= 5 ? '#fde047' : '#e0b35a');
          const crimsonCol = isFlash ? '#ffffff' : (u.team === 'ally' ? '#991b1b' : '#7f1d1d');
          const rimCol  = (isFlash || isGhost) ? null : (
            tier >= 6 ? 'rgba(254, 240, 138, 0.96)' :
            tier === 5 ? 'rgba(251, 191, 36, 0.88)' :
            tier === 4 ? (u.team === 'ally' ? 'rgba(245, 208, 125, 0.80)' : 'rgba(248, 113, 113, 0.78)') :
            tier >= 2  ? (u.team === 'ally' ? 'rgba(218, 192, 146, 0.62)' : 'rgba(239, 68, 68, 0.56)') :
            'rgba(168, 178, 196, 0.38)'
          );
          const eyeCol = u.team === 'ally' ? (tier >= 5 ? '#fef9c3' : '#fde047') : '#ff3b3b';

          ctx.save();
          ctx.translate(f.x + (f.knockback || 0), f.y);
          ctx.scale(dir * tierScale, tierScale);
          if (f.dead) { ctx.globalAlpha = 0.42; ctx.translate(-35, -6); ctx.rotate(-1.15); }

          let mountOffsetY = 0;
          const gp = f.gallopPhase || 0;

          // 0. 六阶武神终极变身：背后双层逆旋【十二芒日轮法相】+ 预烘焙金焰神环！
          if (tier >= 6 && !isFlash && !isGhost) {
            ctx.save();
            ctx.translate(0, isMountedNow ? -84 : -68);
            ctx.drawImage(getCutinGlowSprite(u.team === 'ally' ? '#f59e0b' : '#dc2626'), -84, -84, 168, 168);
            const rotA = nowMs * 0.0022;
            ctx.rotate(rotA);
            const haloCol = u.team === 'ally' ? '#fde047' : '#ef4444';
            const subHalo = uCls === 'mage' || uCls === 'ninja' ? '#c084fc' : '#f97316';
            ctx.strokeStyle = haloCol; ctx.lineWidth = 3.0;
            ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = subHalo; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(0, 0, 45, 0, Math.PI * 2); ctx.stroke();
            for (let k = 0; k < 12; k++) {
              const ka = (Math.PI * 2 * k) / 12;
              ctx.fillStyle = k % 2 === 0 ? haloCol : subHalo;
              ctx.beginPath();
              ctx.moveTo(Math.cos(ka - 0.085) * 56, Math.sin(ka - 0.085) * 56);
              ctx.lineTo(Math.cos(ka) * 78, Math.sin(ka) * 78);
              ctx.lineTo(Math.cos(ka + 0.085) * 56, Math.sin(ka + 0.085) * 56);
              ctx.closePath();
              ctx.fill();
            }
            ctx.restore();
          }

          // 1. 高精肌肉骏马与具装铁叶马铠（含飞扬马鬃、雕花鞍鞯、马镫、缰绳、鱼鳞障泥与龙角铁面！）
          if (isMountedNow) {
            const bodyBounce = Math.sin(gp * 2) * 2.5;
            this.drawSingleHorseLeg(ctx, -30, -44 + bodyBounce, gp + 0.0, false, farCol, null, tier, isFlash);
            this.drawSingleHorseLeg(ctx, 28,  -46 + bodyBounce, gp + 1.6, true,  farCol, null, tier, isFlash);

            if (tier >= 5 && !isFlash && !isGhost) {
              const fgSpr = getCutinGlowSprite('#f97316');
              ctx.drawImage(fgSpr, -46, -24, 34, 34);
              ctx.drawImage(fgSpr, 14, -24, 34, 34);
            }

            // 飘逸多缕马尾
            const tailWave = Math.sin(gp * 1.5 + 1.2) * 10;
            ctx.fillStyle = bodyCol;
            ctx.beginPath();
            ctx.moveTo(-42, -55 + bodyBounce);
            ctx.bezierCurveTo(-70, -58 + tailWave, -88, -36 - tailWave * 0.5, -95, -15 + tailWave);
            ctx.quadraticCurveTo(-72, -23, -44, -44 + bodyBounce);
            ctx.closePath();
            ctx.fill();

            // 健硕马躯（前胸隆起与后臀肌肉曲线）
            ctx.fillStyle = bodyCol;
            ctx.beginPath();
            ctx.moveTo(-45, -52 + bodyBounce);
            ctx.bezierCurveTo(-26, -68 + bodyBounce, 12, -65 + bodyBounce, 39, -57 + bodyBounce);
            ctx.quadraticCurveTo(48, -42 + bodyBounce, 31, -33 + bodyBounce);
            ctx.quadraticCurveTo(0, -30 + bodyBounce, -41, -36 + bodyBounce);
            ctx.closePath();
            ctx.fill();
            if (rimCol) { ctx.strokeStyle = rimCol; ctx.lineWidth = 1.4; ctx.stroke(); }

            // 昂首马颈、双耳与俊朗马首轮廓
            ctx.beginPath();
            ctx.moveTo(22, -53 + bodyBounce);
            ctx.quadraticCurveTo(38, -88 + bodyBounce, 48, -101 + bodyBounce);
            ctx.lineTo(52, -109 + bodyBounce); // 立耳
            ctx.lineTo(56, -99 + bodyBounce);
            ctx.lineTo(75, -80 + bodyBounce);
            ctx.lineTo(69, -71 + bodyBounce);
            ctx.quadraticCurveTo(55, -72 + bodyBounce, 50, -76 + bodyBounce);
            ctx.quadraticCurveTo(47, -58 + bodyBounce, 35, -39 + bodyBounce);
            ctx.closePath();
            ctx.fill();
            if (rimCol) ctx.stroke();

            // 飞扬五缕战马鬃毛
            if (!isFlash && !isGhost) {
              ctx.fillStyle = u.id === 'ranmin' ? '#7f1d1d' : '#1e293b';
              for (let mi = 0; mi < 4; mi++) {
                const mx = 28 + mi * 5, my = -64 - mi * 8.5 + bodyBounce;
                ctx.beginPath();
                ctx.moveTo(mx, my);
                ctx.quadraticCurveTo(mx - 12, my - 4 + tailWave * 0.25, mx - 16, my + 6);
                ctx.lineTo(mx - 3, my + 6);
                ctx.closePath();
                ctx.fill();
              }
              // 战马神目
              ctx.fillStyle = eyeCol;
              ctx.beginPath(); ctx.arc(58, -89 + bodyBounce, 2.0, 0, Math.PI * 2); ctx.fill();
            }

            // 雕花高桥马鞍与护腹革带
            if (!isFlash && !isGhost) {
              ctx.fillStyle = crimsonCol;
              ctx.strokeStyle = goldCol;
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.moveTo(-18, -63 + bodyBounce);
              ctx.quadraticCurveTo(0, -56 + bodyBounce, 14, -64 + bodyBounce);
              ctx.lineTo(18, -48 + bodyBounce);
              ctx.lineTo(-20, -48 + bodyBounce);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }

            // 三阶以上重装铁叶鱼鳞马铠与钢铁护面具装
            if (tier >= 3 && !isGhost) {
              ctx.fillStyle = isFlash ? '#ffffff' : (tier >= 5 ? '#3b150b' : '#1b2029');
              ctx.strokeStyle = tier >= 4 ? '#facc15' : (rimCol || '#cbd5e1');
              ctx.lineWidth = 1.5;
              // 前胸当胸铁甲 + 侧腹鱼鳞障泥
              ctx.beginPath();
              ctx.moveTo(-26, -59 + bodyBounce);
              ctx.lineTo(24, -59 + bodyBounce);
              ctx.lineTo(36, -37 + bodyBounce);
              ctx.lineTo(-30, -35 + bodyBounce);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // 刻画马铠三排鱼鳞甲片纹路！
              if (!isFlash) {
                ctx.strokeStyle = 'rgba(250, 204, 21, 0.34)';
                ctx.lineWidth = 1.0;
                ctx.beginPath();
                for (let r = 0; r < 2; r++) {
                  const ry = -51 + r * 8 + bodyBounce;
                  ctx.moveTo(-24, ry); ctx.lineTo(26, ry);
                }
                ctx.stroke();
              }

              // 钢铁护面马胄 + 龙角尖刺
              ctx.fillStyle = isFlash ? '#ffffff' : goldCol;
              ctx.beginPath();
              ctx.moveTo(49, -100 + bodyBounce);
              ctx.lineTo(75, -80 + bodyBounce);
              ctx.lineTo(70, -75 + bodyBounce);
              ctx.lineTo(46, -94 + bodyBounce);
              ctx.closePath();
              ctx.fill();
              if (tier >= 4 && !isFlash) {
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.moveTo(59, -91 + bodyBounce); ctx.lineTo(74, -104 + bodyBounce); ctx.lineTo(64, -86 + bodyBounce);
                ctx.closePath(); ctx.fill();
              }
            }

            this.drawSingleHorseLeg(ctx, -26, -43 + bodyBounce, gp + 3.1, false, bodyCol, rimCol, tier, isFlash);
            this.drawSingleHorseLeg(ctx, 32,  -45 + bodyBounce, gp + 4.7, true,  bodyCol, rimCol, tier, isFlash);

            // 骑手跨鞍战腿 + 垂挂金属马镫 + 控马缰绳！
            this.drawSculptedLimb(ctx, -2, -57 + bodyBounce, 11, -41 + bodyBounce, 8.8, 6.4, armorPlateCol, rimCol, tier, 'leg', true, isFlash, isGhost);
            this.drawSculptedLimb(ctx, 11, -41 + bodyBounce, 4,  -25 + bodyBounce, 6.4, 4.6, bodyCol, rimCol, tier, 'boot_calf', true, isFlash, isGhost);
            if (!isFlash && !isGhost) {
              ctx.strokeStyle = goldCol; ctx.lineWidth = 1.3;
              ctx.beginPath(); ctx.moveTo(1, -54 + bodyBounce); ctx.lineTo(4, -24 + bodyBounce); ctx.stroke();
              ctx.strokeRect(1, -26 + bodyBounce, 6, 4);
              // 战马缰绳连向马口嚼子
              ctx.strokeStyle = 'rgba(214, 172, 92, 0.55)'; ctx.lineWidth = 1.2;
              ctx.beginPath(); ctx.moveTo(67, -75 + bodyBounce); ctx.quadraticCurveTo(36, -68 + bodyBounce, 8, -74 + bodyBounce); ctx.stroke();
            }
            mountOffsetY = -12 + bodyBounce;
          } else if (isLevitating) {
            const floatBob = Math.sin(nowMs * 0.005) * 6;
            mountOffsetY = -24 + floatBob;
            if (!isFlash && !isGhost) {
              ctx.save();
              ctx.drawImage(getCutinGlowSprite(tier >= 6 ? '#facc15' : '#a855f7'), -48, -36 + floatBob * 0.5, 96, 44);
              ctx.fillStyle = tier >= 6 ? 'rgba(250, 204, 21, 0.45)' : 'rgba(139, 92, 246, 0.40)';
              [-18, 0, 18].forEach((cx, ci) => {
                const rCloud = 13 + (ci === 1 ? 5 : 0) + Math.sin(nowMs * 0.008 + ci) * 2.2;
                ctx.beginPath(); ctx.arc(cx, -12 + floatBob * 0.5, rCloud, 0, Math.PI * 2); ctx.fill();
              });
              ctx.restore();
            }
          }

          const pelX = 0, pelY = (isMountedNow ? -52 : p.pelvisY) + mountOffsetY;
          const torsoLen = tier === 1 ? 38 : 42;
          const chestX = pelX + Math.sin(p.lean) * torsoLen;
          const chestY = pelY - Math.cos(p.lean) * torsoLen;
          const headX = chestX + Math.sin(p.lean * 0.8) * 19;
          const headY = chestY - Math.cos(p.lean * 0.8) * 19;

          // 2. 猎猎锦缎披风与四至六阶专属背挂神器！
          if (!isFlash && !isGhost) {
            const wave = Math.sin(nowMs * 0.012 + (f.x || 0) * 0.05) * 12;
            if (tier === 2) {
              ctx.fillStyle = u.team === 'ally' ? '#7f1d1d' : '#27272a';
              ctx.beginPath(); ctx.moveTo(chestX - 4, chestY + 3); ctx.quadraticCurveTo(chestX - 30, chestY + 8 + wave * 0.5, chestX - 42, chestY + 20); ctx.lineTo(chestX - 25, chestY + 26); ctx.closePath(); ctx.fill();
            } else if (tier >= 3) {
              // 双层立体阴影披风 + 错金滚边
              ctx.fillStyle = tier >= 5 ? 'rgba(153, 27, 27, 0.96)' : (u.id === 'ranmin' || u.team === 'ally' ? 'rgba(127, 29, 29, 0.90)' : 'rgba(24, 24, 32, 0.92)');
              ctx.beginPath();
              ctx.moveTo(chestX - 6, chestY + 4);
              ctx.bezierCurveTo(chestX - 46, chestY + 8 + wave, pelX - 74, pelY + 12 - wave, pelX - 94, pelY + 32 + wave * 0.6);
              ctx.lineTo(pelX - 68, pelY + 28 + wave * 0.3);
              ctx.lineTo(pelX - 48, pelY + 38);
              ctx.quadraticCurveTo(pelX - 22, pelY + 10, pelX - 6, pelY);
              ctx.closePath();
              ctx.fill();
              if (tier >= 4) { ctx.strokeStyle = '#e0b35a'; ctx.lineWidth = 1.4; ctx.stroke(); }
            }

            if (tier >= 4) {
              if (uCls === 'sword' || uCls === 'lancer' || uCls === 'berserker') {
                [-0.78, -0.46, -0.16, 0.12].forEach((ang, fi) => {
                  ctx.save();
                  ctx.translate(chestX - 6, chestY + 4);
                  ctx.rotate(ang + Math.sin(nowMs * 0.01 + fi) * 0.05);
                  ctx.strokeStyle = '#e0b35a'; ctx.lineWidth = 2.2;
                  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-44, -36); ctx.stroke();
                  ctx.fillStyle = u.team === 'ally' ? '#991b1b' : '#18181b';
                  ctx.beginPath(); ctx.moveTo(-14, -11); ctx.lineTo(-44, -36); ctx.lineTo(-37, -6); ctx.closePath(); ctx.fill();
                  ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.1; ctx.stroke();
                  if (tier >= 5) {
                    ctx.fillStyle = '#fef08a';
                    ctx.beginPath(); ctx.arc(-45, -37, 4.0, 0, Math.PI * 2); ctx.fill();
                  }
                  ctx.restore();
                });
                if (uCls === 'sword' && tier >= 5) {
                  for (let si = 0; si < 5; si++) {
                    const sa = -2.35 + si * 0.34;
                    const bob = Math.sin(nowMs * 0.008 + si) * 5;
                    this.drawSpiritSwordSprite(ctx, chestX + Math.cos(sa) * (50 + bob), chestY - 12 + Math.sin(sa) * (50 + bob), sa);
                  }
                }
              } else if (uCls === 'ninja') {
                ctx.save(); ctx.translate(chestX - 6, chestY + 8);
                [-0.6, -2.5].forEach(ra => {
                  ctx.save(); ctx.rotate(ra); ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#d4a853'; ctx.lineWidth = 1.4;
                  ctx.fillRect(-3.5, -36, 5, 64); ctx.strokeRect(-3.5, -36, 5, 64); ctx.restore();
                });
                if (tier >= 5) {
                  ctx.rotate(nowMs * 0.006);
                  ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2.2;
                  for (let b = 0; b < 8; b++) {
                    const ba = (Math.PI * 2 * b) / 8;
                    ctx.beginPath(); ctx.moveTo(Math.cos(ba) * 20, Math.sin(ba) * 20); ctx.lineTo(Math.cos(ba) * 44, Math.sin(ba) * 44); ctx.stroke();
                  }
                }
                ctx.restore();
              } else if (uCls === 'archer' && tier >= 5) {
                const flap = Math.sin(nowMs * 0.012) * 14;
                ctx.save(); ctx.translate(chestX - 6, chestY + 4);
                ctx.fillStyle = 'rgba(249, 115, 22, 0.86)';
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-50, -48 - flap, -76, -18 - flap); ctx.quadraticCurveTo(-42, 4, 0, 10); ctx.closePath(); ctx.fill();
                ctx.fillStyle = 'rgba(254, 240, 138, 0.88)';
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-34, -30 - flap * 0.6, -52, -12 - flap * 0.6); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
                ctx.restore();
              } else if (uCls === 'mage') {
                ctx.save(); ctx.translate(chestX - 8, chestY - 4); ctx.rotate(nowMs * 0.004);
                ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.4;
                ctx.beginPath(); ctx.arc(0, 0, 33, 0, Math.PI * 2); ctx.stroke();
                if (tier >= 5) {
                  for (let ti = 0; ti < 8; ti++) {
                    const ta = (Math.PI * 2 * ti) / 8;
                    ctx.fillStyle = '#fef08a';
                    ctx.fillRect(Math.cos(ta) * 39 - 4, Math.sin(ta) * 39 - 6, 8, 12);
                  }
                }
                ctx.restore();
              }
            }
          }

          // 弓手精雕雕花箭壶与羽箭簇
          if (uCls === 'archer' && !isFlash && !isGhost) {
            ctx.save(); ctx.translate(chestX - 10, chestY + 6); ctx.rotate(-0.45);
            ctx.fillStyle = tier >= 3 ? '#78350f' : '#3f2718'; ctx.strokeStyle = '#d4a853'; ctx.lineWidth = tier >= 3 ? 1.8 : 1.1;
            ctx.fillRect(-5.5, -19, 11, 33);
            if (tier >= 2) ctx.strokeRect(-5.5, -19, 11, 33);
            // 露出壶口的三支雕翎箭尾
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.8;
            [-3, 0, 3].forEach(ax => { ctx.beginPath(); ctx.moveTo(ax, -19); ctx.lineTo(ax - 1, -26); ctx.stroke(); });
            if (f.useCloseKnife) { ctx.strokeStyle = '#d4a853'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(4, 2, 28, -1.2, 1.2); ctx.stroke(); }
            ctx.restore();
          }

          // 远侧后腿（解剖学小腿肚与云头战靴）
          if (!isMountedNow) {
            const lkX = pelX - 4 + Math.cos(p.lHip) * 27, lkY = pelY + Math.sin(p.lHip) * 27;
            const lfX = lkX + Math.cos(p.lKnee) * 26, lfY = isLevitating ? (lkY + Math.sin(p.lKnee) * 26) : Math.min(0, lkY + Math.sin(p.lKnee) * 26);
            this.drawSculptedLimb(ctx, pelX - 4, pelY, lkX, lkY, 8.8, 6.3, farCol, null, tier, 'leg', false, isFlash, isGhost);
            this.drawSculptedLimb(ctx, lkX, lkY, lfX, lfY, 6.5, 4.3, farCol, null, tier, 'boot_calf', false, isFlash, isGhost);
          }

          // 远侧左臂与副手兵刃（冉闵左持双刃矛 / 刺客副手短刃 / 剑客雕花剑鞘）
          const leX = chestX - 3 + Math.cos(p.lSh) * 21, leY = chestY + 4 + Math.sin(p.lSh) * 21;
          const lhX = leX + Math.cos(p.lEl) * 20, lhY = leY + Math.sin(p.lEl) * 20;
          this.drawSculptedLimb(ctx, chestX - 3, chestY + 4, leX, leY, 6.8, 5.1, farCol, null, tier, 'arm', false, isFlash, isGhost);
          this.drawSculptedLimb(ctx, leX, leY, lhX, lhY, 5.3, 3.8, farCol, null, tier, 'arm', false, isFlash, isGhost);

          const wKind = resolveWeaponVisualKind(u, f.useCloseKnife);
          const wElem = f.wepElement || 'phys';
          if (u.id === 'ranmin') this.drawMartialWeapon(ctx, lhX, lhY, p.lEl - 0.2, 'spear', isFlash, 0, false, wElem, tier);
          else if (wKind === 'twin_sword' || uCls === 'ninja') this.drawMartialWeapon(ctx, lhX, lhY, p.lEl + 0.3, wKind === 'twin_sword' ? 'sword' : 'dagger', isFlash, 0, false, wElem, tier);
          else if ((wKind === 'sword' || wKind === 'greatsword') && !isFlash && !isGhost) {
            // 腰悬乌木错金剑鞘（居合拔刀时鞘留腰间！）
            ctx.save();
            ctx.translate(pelX - 3, pelY + 2);
            ctx.rotate(2.68);
            ctx.fillStyle = '#1c1512'; ctx.strokeStyle = goldCol; ctx.lineWidth = 1.3;
            ctx.fillRect(0, -3.5, 62, 7);
            ctx.strokeRect(0, -3.5, 62, 7);
            ctx.fillStyle = goldCol;
            ctx.fillRect(12, -4, 4, 8);
            ctx.fillRect(57, -4, 5, 8);
            if (p.inSheath > 0.5) {
              // 未出鞘时露出剑柄环首
              ctx.fillStyle = crimsonCol; ctx.fillRect(-14, -2.5, 13, 5);
              ctx.fillStyle = goldCol; ctx.fillRect(-2, -8, 4, 16);
              ctx.strokeStyle = goldCol; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(-17, 0, 3.5, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.restore();
          }

          // 3. 百倍精细躯干重铠：交领战袍 + 鱼鳞札甲横纹 + 明光双护胸圆镜 + 兽首玉带扣 + 三叠鱼鳞腿裙！
          ctx.save(); ctx.translate(pelX, pelY); ctx.rotate(p.lean);
          const chestHalfW = tier === 1 ? 11.8 : (tier === 2 ? 14.5 : 17.0);
          ctx.fillStyle = armorPlateCol;
          ctx.beginPath();
          ctx.moveTo(-9.0, 2);
          ctx.lineTo(-chestHalfW, -torsoLen + 5);
          ctx.lineTo(-6, -torsoLen);
          ctx.lineTo(6, -torsoLen);
          ctx.lineTo(chestHalfW, -torsoLen + 5);
          ctx.lineTo(9.0, 2);
          ctx.closePath();
          ctx.fill();
          if (rimCol) { ctx.strokeStyle = rimCol; ctx.lineWidth = tier >= 4 ? 1.9 : 1.35; ctx.stroke(); }

          if (!isFlash && !isGhost) {
            // 内衬绯红交领战袍领口
            ctx.strokeStyle = crimsonCol; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(-5, -torsoLen + 1); ctx.lineTo(2, -torsoLen + 10); ctx.lineTo(6, -torsoLen + 1); ctx.stroke();

            if (tier >= 2) {
              // 胸腹三排鱼鳞札甲精细甲片横纹！
              ctx.strokeStyle = tier >= 4 ? 'rgba(250, 204, 21, 0.36)' : 'rgba(203, 213, 225, 0.25)';
              ctx.lineWidth = 1.05;
              ctx.beginPath();
              for (let row = 1; row <= 3; row++) {
                const ry = -torsoLen * 0.16 * row - 3;
                const rw = 8.5 + row * 1.4;
                ctx.moveTo(-rw, ry); ctx.lineTo(rw, ry);
              }
              ctx.stroke();
            }

            if (tier >= 3) {
              // 魏晋南北朝标志性【明光铠双圆护胸铜镜】+ 金属高光点！
              [-4.2, 5.2].forEach(mx => {
                ctx.fillStyle = tier >= 5 ? '#facc15' : '#ca8a04';
                ctx.beginPath(); ctx.arc(mx, -torsoLen * 0.64, 4.3, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fef9c3';
                ctx.beginPath(); ctx.arc(mx + 1.2, -torsoLen * 0.64 - 1.2, 1.4, 0, Math.PI * 2); ctx.fill();
              });
            }

            // 束腰革带与鎏金兽面吞口带扣 + 随风飘舞腰间丝绦！
            ctx.fillStyle = '#1c1917';
            ctx.fillRect(-10, -4, 20, 5);
            ctx.fillStyle = goldCol;
            ctx.fillRect(-3.5, -5, 8, 7);
            ctx.strokeStyle = crimsonCol; ctx.lineWidth = 2.0;
            const sashWave = Math.sin(nowMs * 0.014) * 5;
            ctx.beginPath();
            ctx.moveTo(2, 2); ctx.quadraticCurveTo(8, 12, 5 + sashWave, 22);
            ctx.moveTo(-2, 2); ctx.quadraticCurveTo(-8, 13, -10 + sashWave, 20);
            ctx.stroke();
          }

          if (tier >= 2 && !isGhost) {
            // 精雕三片分体鱼鳞裙甲 (Tassets + 鹘尾前挡) + 甲片横纹！
            const skL = tier >= 4 ? 23 : 16;
            ctx.fillStyle = armorPlateCol;
            ctx.strokeStyle = tier >= 4 ? '#facc15' : (rimCol || '#cbd5e1');
            ctx.lineWidth = 1.3;
            // 左后裙甲与右前裙甲
            ctx.beginPath();
            ctx.moveTo(-10.5, 1); ctx.lineTo(-20, skL); ctx.lineTo(-3, skL - 2); ctx.lineTo(-2, 1);
            ctx.moveTo(2, 1); ctx.lineTo(3, skL - 2); ctx.lineTo(21, skL); ctx.lineTo(10.5, 1);
            ctx.fill(); ctx.stroke();
            // 中央锦缎鹘尾前挡
            if (!isFlash) {
              ctx.fillStyle = crimsonCol;
              ctx.beginPath(); ctx.moveTo(-4.5, 1); ctx.lineTo(-6, skL + 2); ctx.lineTo(0, skL + 6); ctx.lineTo(6, skL + 2); ctx.lineTo(4.5, 1); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
          }
          ctx.restore();

          // 近侧前腿（解剖学肌肉曲线、札甲护胫与云头战靴）
          if (!isMountedNow) {
            const rkX = pelX + 4 + Math.cos(p.rHip) * 27, rkY = pelY + Math.sin(p.rHip) * 27;
            const rfX = rkX + Math.cos(p.rKnee) * 26, rfY = isLevitating ? (rkY + Math.sin(p.rKnee) * 26) : Math.min(0, rkY + Math.sin(p.rKnee) * 26);
            this.drawSculptedLimb(ctx, pelX + 4, pelY, rkX, rkY, 9.4, 6.6, armorPlateCol, rimCol, tier, 'leg', true, isFlash, isGhost);
            this.drawSculptedLimb(ctx, rkX, rkY, rfX, rfY, 6.9, 4.6, bodyCol, rimCol, tier, 'boot_calf', true, isFlash, isGhost);
          }

          // 4. 棱角分明的东方武士面部下颌轮廓与六阶冠冕兜鍪精雕！
          ctx.fillStyle = bodyCol;
          ctx.beginPath();
          ctx.moveTo(headX - 10, headY - 6);
          ctx.arc(headX - 1, headY - 2, 10.5, Math.PI * 1.1, Math.PI * 1.92, false);
          ctx.lineTo(headX + 11.2, headY - 1); // 挺拔鼻梁轮廓
          ctx.lineTo(headX + 9.6, headY + 4);
          ctx.lineTo(headX + 6.5, headY + 9.5); // 刚毅下颌角
          ctx.lineTo(headX - 4, headY + 8.5);
          ctx.lineTo(headX - 9.5, headY + 3);
          ctx.closePath();
          ctx.fill();

          if (tier === 1) {
            // 一阶步卒：武士束发高髻 + 飘逸散落额发 + 双尾抹额头带！
            ctx.fillStyle = bodyCol;
            ctx.beginPath(); ctx.ellipse(headX - 3, headY - 13, 5.5, 4.5, -0.3, 0, Math.PI * 2); ctx.fill();
            if (!isFlash && !isGhost) {
              const bandCol = u.team === 'ally' ? '#d97706' : '#b91c1c';
              ctx.strokeStyle = bandCol; ctx.lineWidth = 2.6;
              const hWave = Math.sin(nowMs * 0.015) * 4;
              ctx.beginPath();
              ctx.moveTo(headX - 10, headY - 5); ctx.lineTo(headX + 10.5, headY - 5);
              ctx.moveTo(headX - 9, headY - 5); ctx.quadraticCurveTo(headX - 22, headY - 6 + hWave, headX - 31, headY + 2 - hWave);
              ctx.moveTo(headX - 9, headY - 4); ctx.quadraticCurveTo(headX - 20, headY + 1 - hWave, headX - 26, headY + 9 + hWave);
              ctx.stroke();
            }
          } else if (uCls === 'ninja') {
            if (tier === 2) {
              // 二阶斥候：精编斜纹竹斗笠 + 蒙面黑巾
              ctx.fillStyle = bodyCol;
              ctx.beginPath(); ctx.moveTo(headX - 29, headY - 2); ctx.lineTo(headX + 1, headY - 20); ctx.lineTo(headX + 30, headY - 2); ctx.closePath(); ctx.fill();
              if (rimCol && !isGhost) {
                ctx.strokeStyle = rimCol; ctx.lineWidth = 1.3; ctx.stroke();
                ctx.strokeStyle = 'rgba(214, 190, 148, 0.28)'; ctx.lineWidth = 1;
                [-16, -6, 8, 18].forEach(bx => { ctx.beginPath(); ctx.moveTo(headX + 1, headY - 20); ctx.lineTo(headX + bx, headY - 2); ctx.stroke(); });
              }
            } else {
              // 三至六阶鬼面修罗兜：狰狞护面铁颊 + 鎏金修罗双弯角 + 暗红头巾飘带！
              ctx.fillStyle = armorPlateCol;
              ctx.beginPath(); ctx.arc(headX, headY - 2, 12.2, Math.PI * 0.82, Math.PI * 0.12, false); ctx.closePath(); ctx.fill();
              if (!isFlash && !isGhost) {
                ctx.strokeStyle = tier >= 5 ? '#facc15' : '#ef4444'; ctx.lineWidth = 2.8;
                ctx.beginPath();
                ctx.moveTo(headX + 3, headY - 10); ctx.quadraticCurveTo(headX + 10, headY - 20, headX + 15, headY - 25);
                ctx.moveTo(headX - 4, headY - 10); ctx.quadraticCurveTo(headX - 11, headY - 19, headX - 16, headY - 24);
                ctx.stroke();
              }
            }
          } else if (uCls === 'mage') {
            // 道门紫金莲花冠 + 横插白玉簪
            ctx.fillStyle = tier >= 4 ? '#facc15' : '#b45309';
            ctx.beginPath();
            ctx.moveTo(headX - 7, headY - 11); ctx.lineTo(headX - 9, headY - 22); ctx.lineTo(headX, headY - 26); ctx.lineTo(headX + 9, headY - 22); ctx.lineTo(headX + 7, headY - 11);
            ctx.closePath(); ctx.fill();
            if (!isFlash && !isGhost) {
              ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.moveTo(headX - 13, headY - 17); ctx.lineTo(headX + 13, headY - 17); ctx.stroke();
            }
          } else {
            // 正统秦汉魏晋兜鍪：圆顶胄钵 + 鎏金眉庇(Visor) + 顿项铁叶护颈 + 侧护颊 + 飘逸长红缨/双雉尾长翎！
            ctx.fillStyle = armorPlateCol;
            ctx.beginPath();
            ctx.arc(headX - 0.5, headY - 3, 12.4, Math.PI * 0.88, Math.PI * 2.04, false);
            ctx.lineTo(headX + 12, headY - 3);
            ctx.lineTo(headX - 13.5, headY + 8); // 后颈顿项护甲
            ctx.closePath();
            ctx.fill();
            if (rimCol) { ctx.strokeStyle = rimCol; ctx.lineWidth = 1.35; ctx.stroke(); }

            if (!isFlash && !isGhost) {
              // 额前鎏金眉庇与护颊甲片
              ctx.strokeStyle = goldCol; ctx.lineWidth = 2.0;
              ctx.beginPath(); ctx.moveTo(headX + 2, headY - 6); ctx.lineTo(headX + 13.5, headY - 4); ctx.stroke();
              ctx.fillStyle = armorPlateCol; ctx.strokeStyle = goldCol; ctx.lineWidth = 1.2;
              ctx.beginPath(); ctx.moveTo(headX - 2, headY - 2); ctx.lineTo(headX + 4, headY - 1); ctx.lineTo(headX + 3, headY + 8); ctx.lineTo(headX - 4, headY + 7); ctx.closePath(); ctx.fill(); ctx.stroke();

              const pWave = Math.sin(nowMs * 0.014) * 6;
              if (tier === 2) {
                ctx.fillStyle = '#dc2626';
                ctx.beginPath(); ctx.moveTo(headX - 1, headY - 15); ctx.quadraticCurveTo(headX - 12, headY - 22, headX - 18, headY - 11); ctx.lineTo(headX - 4, headY - 13); ctx.closePath(); ctx.fill();
              } else if (tier === 3) {
                // 多缕丝质感大红缨帅盔
                ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4.2;
                ctx.beginPath(); ctx.moveTo(headX - 2, headY - 15); ctx.quadraticCurveTo(headX - 24, headY - 26 + pWave, headX - 45, headY - 7 - pWave); ctx.stroke();
                ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 1.3;
                ctx.beginPath(); ctx.moveTo(headX - 2, headY - 16); ctx.quadraticCurveTo(headX - 22, headY - 28 + pWave, headX - 42, headY - 10 - pWave); ctx.stroke();
              } else if (tier >= 4) {
                // 四至六阶统帅大将军：带羽节斑纹的72像素超长双雉尾翎羽 + 金翅龙冠！
                ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.2;
                ctx.beginPath(); ctx.moveTo(headX - 1, headY - 15); ctx.bezierCurveTo(headX - 18, headY - 45, headX - 50, headY - 40 + pWave, headX - 72, headY - 16 - pWave); ctx.stroke();
                ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.8;
                ctx.beginPath(); ctx.moveTo(headX - 3, headY - 14); ctx.bezierCurveTo(headX - 22, headY - 34, headX - 54, headY - 25 - pWave, headX - 76, headY - 4 + pWave); ctx.stroke();
                if (tier >= 5) {
                  ctx.fillStyle = '#fde047';
                  ctx.beginPath(); ctx.moveTo(headX + 4, headY - 10); ctx.lineTo(headX + 19, headY - 24); ctx.lineTo(headX + 9, headY - 6); ctx.closePath(); ctx.fill();
                }
              }
            }
          }

          // 锐利剑眉与凌厉寒芒战目！
          if (!isFlash && !isGhost) {
            ctx.fillStyle = eyeCol;
            ctx.beginPath();
            ctx.moveTo(headX + 3.5, headY - 3.2);
            ctx.lineTo(headX + 9.5, headY - 2.2);
            ctx.lineTo(headX + 6.2, headY - 0.5);
            ctx.closePath();
            ctx.fill();
            if (tier >= 5) {
              ctx.strokeStyle = eyeCol; ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.moveTo(headX + 6, headY - 2); ctx.lineTo(headX - 15, headY - 5); ctx.stroke();
            }
          }

          const reX = chestX + 3 + Math.cos(p.rSh) * 21, reY = chestY + 4 + Math.sin(p.rSh) * 21;
          const rhX = reX + Math.cos(p.rEl) * 20, rhY = reY + Math.sin(p.rEl) * 20;

          if (wKind === 'warbow' || wKind === 'crossbow') {
            this.drawMartialWeapon(ctx, lhX, lhY, p.wepAng, wKind, isFlash, p.bowDraw || 0, !!f.flamingArrowNocked, wElem, tier);
          }

          // 5. 近侧右臂精雕护臂与三叠吞肩兽首大袖铠！
          this.drawSculptedLimb(ctx, chestX + 3, chestY + 4, reX, reY, 7.5, 5.5, armorPlateCol, rimCol, tier, 'arm', true, isFlash, isGhost);

          if (tier >= 2 && !isGhost) {
            const pRad = tier === 2 ? 8.2 : (tier === 3 ? 11.2 : 13.8);
            ctx.save();
            ctx.translate(chestX + 4, chestY + 3);
            ctx.rotate(p.rSh * 0.28);
            ctx.fillStyle = armorPlateCol;
            ctx.strokeStyle = tier >= 4 ? '#facc15' : (rimCol || '#cbd5e1');
            ctx.lineWidth = tier >= 4 ? 2.0 : 1.35;
            // 上层吞肩主甲
            ctx.beginPath(); ctx.arc(0, 0, pRad, Math.PI * 0.82, Math.PI * 2.22); ctx.closePath(); ctx.fill(); ctx.stroke();
            if (tier >= 3 && !isFlash) {
              // 下叠两层披膊鱼鳞甲叶 + 鎏金兽目铆钉
              ctx.beginPath(); ctx.moveTo(-pRad * 0.85, 2); ctx.lineTo(pRad * 0.9, 2); ctx.lineTo(pRad * 0.72, 8); ctx.lineTo(-pRad * 0.72, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
              ctx.fillStyle = '#fde047';
              ctx.beginPath(); ctx.arc(1, -pRad * 0.42, 2.2, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
          }

          this.drawSculptedLimb(ctx, reX, reY, rhX, rhY, 5.8, 4.1, bodyCol, rimCol, tier, 'arm', true, isFlash, isGhost);

          if (p.inSheath <= 0.5 && wKind !== 'warbow' && wKind !== 'crossbow') {
            this.drawMartialWeapon(ctx, rhX, rhY, p.wepAng, wKind, isFlash, 0, false, wElem, tier);
          }
          ctx.restore();
        },

        // 军帐六阶变身预览窗与转职大典 60FPS 高清演武渲染（复用预烘焙演武台缓存，零闪烁零卡顿！）
        renderSinglePreviewFrame(canvasEl, heroObj, overrideTier, phaseSec) {
          if (!canvasEl || !heroObj) return;
          const cw = canvasEl.clientWidth || 260;
          const ch = canvasEl.clientHeight || 200;
          if (canvasEl.width !== cw) canvasEl.width = cw;
          if (canvasEl.height !== ch) canvasEl.height = ch;
          const W = cw, H = ch;
          const ctx = canvasEl.getContext('2d');
          const groundY = H * 0.82;

          const tierInfo = getUnitClassTierInfo(heroObj, overrideTier);
          ctx.drawImage(getPrebakedPreviewBackdrop(W, H, tierInfo.tier >= 5), 0, 0);

          const wp = getUnitWeaponProfile(heroObj);
          const vk = resolveWeaponVisualKind(heroObj, false);
          const baseP = copyPose(resolveUnitBasePose(heroObj, false));
          baseP.inSheath = 0;
          let swingP = MartialPoses.iaijutsu_draw_slash;
          if (vk === 'warbow' || vk === 'crossbow') swingP = MartialPoses.bow_full_draw;
          else if (vk === 'spear' || vk === 'snake_spear') swingP = MartialPoses.spear_charge_couch;
          else if (vk === 'talisman' || vk === 'feather_fan') swingP = MartialPoses.mage_sky_call;
          const tWave = (Math.sin(phaseSec * 2.6) + 1) * 0.5;
          const livePose = blendMartialPose(baseP, swingP, tWave * 0.78);
          livePose.inSheath = 0;

          ctx.save();
          const fitScale = H < 185 ? 0.74 : 0.86;
          ctx.translate(W * 0.5, groundY);
          ctx.scale(fitScale, fitScale);
          this.drawShadowRigWarrior(ctx, {
            unit: Object.assign({ team: 'ally' }, heroObj),
            isLeft: true,
            facingDir: 1,
            x: 0,
            y: 0,
            overrideTier: tierInfo.tier,
            pose: livePose,
            gallopPhase: phaseSec * 4.2,
            wepElement: wp.element || 'phys',
            flamingArrowNocked: tierInfo.tier >= 3 && vk === 'warbow',
            hitFlash: 0,
            knockback: 0,
            dead: false
          }, 0, false, false);
          ctx.restore();
        },

        // ==================== 十二大类博物馆级精雕名兵绘制器（缠缑·环首·龙吞口·双色开刃·血槽·红缨·反曲弓弰） ====================
        drawMartialWeapon(ctx, hx, hy, angle, kind, isFlash, bowDraw = 0, flamingNock = false, elem = 'phys', tier = 3) {
          const elemGlowMap = { fire: '#fb923c', ice: '#38bdf8', thunder: '#c084fc', wind: '#34d399', poison: '#a3e635', blood: '#ef4444', star: '#facc15', holy: '#fef08a', water: '#38bdf8' };
          const edgeCol = isFlash ? '#ffffff' : '#f8fafc';
          const spineCol = isFlash ? '#ffffff' : '#475569';
          const fullerCol = isFlash ? '#ffffff' : (elemGlowMap[elem] || '#dc2626');
          const goldCol = isFlash ? '#ffffff' : (tier >= 4 ? '#fde047' : '#d4a853');

          ctx.save();
          ctx.translate(hx, hy);
          ctx.rotate(angle);

          // 元素神兵附魔柔光（使用预烘焙光晕精灵，零性能损耗！）
          if (!isFlash && elem !== 'phys' && elemGlowMap[elem]) {
            ctx.save();
            ctx.globalAlpha = 0.42;
            ctx.drawImage(getCutinGlowSprite(elemGlowMap[elem]), 10, -28, 78, 56);
            ctx.restore();
          }

          if (kind === 'warbow' || kind === 'crossbow') {
            const pull = Math.max(0, Math.min(1, bowDraw)) * 28;
            if (kind === 'crossbow') {
              // 秦汉机括神臂连弩：檀木弩臂 + 错金望山机括 + 钢弩担
              ctx.fillStyle = '#451a03'; ctx.strokeStyle = goldCol; ctx.lineWidth = 1.2;
              ctx.fillRect(-20, -3.5, 44, 7); ctx.strokeRect(-20, -3.5, 44, 7);
            }
            // 双曲牛角反曲弓身 + 金色弓弰(Siyah)
            ctx.strokeStyle = isFlash ? '#ffffff' : '#78350f'; ctx.lineWidth = 5.0;
            ctx.beginPath(); ctx.moveTo(-7 - pull * 0.2, -38); ctx.quadraticCurveTo(20, 0, -7 - pull * 0.2, 38); ctx.stroke();
            ctx.strokeStyle = goldCol; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(-5 - pull * 0.15, -34); ctx.quadraticCurveTo(18, 0, -5 - pull * 0.15, 34); ctx.stroke();
            // 紧绷牛筋弓弦
            ctx.strokeStyle = '#e7e5e4'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(-7 - pull * 0.2, -38); ctx.lineTo(-7 - pull, 0); ctx.lineTo(-7 - pull * 0.2, 38); ctx.stroke();

            if (bowDraw > 0.06) {
              this.drawFlamingArrowSprite(ctx, 18 - pull * 0.55, 0, 0, flamingNock);
            }
          } else if (kind === 'sword' || kind === 'greatsword' || kind === 'dagger' || kind === 'chain_sickle') {
            const len = kind === 'dagger' ? 42 : (kind === 'greatsword' ? 106 : 86);
            const thick = kind === 'greatsword' ? 7.8 : (kind === 'dagger' ? 3.8 : 4.8);

            // 菱形丝绳缠柄 + 环首剑首(Pommel Ring)
            ctx.fillStyle = '#451a03';
            ctx.fillRect(-16, -2.8, 15, 5.6);
            if (!isFlash) {
              ctx.strokeStyle = goldCol; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.arc(-18.5, 0, 3.6, 0, Math.PI * 2); ctx.stroke();
            }
            // 精雕鎏金龙吞口剑格
            ctx.fillStyle = goldCol;
            ctx.beginPath();
            ctx.moveTo(-2, -thick * 2.2); ctx.lineTo(4, -thick * 1.4); ctx.lineTo(6, 0); ctx.lineTo(4, thick * 1.4); ctx.lineTo(-2, thick * 2.2);
            ctx.closePath(); ctx.fill();

            if (kind === 'chain_sickle') {
              ctx.fillStyle = edgeCol;
              ctx.beginPath(); ctx.moveTo(4, -3); ctx.lineTo(40, -3); ctx.quadraticCurveTo(58, -24, 44, 20); ctx.lineTo(34, 3); ctx.closePath(); ctx.fill();
              ctx.strokeStyle = fullerCol; ctx.lineWidth = 1.6; ctx.stroke();
            } else {
              // 上半雪亮开刃锋面 + 下半玄铁剑脊（立体双斜面高光！）
              ctx.fillStyle = edgeCol;
              ctx.beginPath(); ctx.moveTo(4, -thick); ctx.lineTo(len, -thick * 0.62); ctx.lineTo(len + 11, 0); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill();
              ctx.fillStyle = spineCol;
              ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(len + 11, 0); ctx.lineTo(len, thick * 0.62); ctx.lineTo(4, thick); ctx.closePath(); ctx.fill();
              // 中央贯通元素血槽(Fuller)
              ctx.strokeStyle = fullerCol; ctx.lineWidth = kind === 'greatsword' ? 2.4 : 1.5;
              ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(len - 8, 0); ctx.stroke();
            }
          } else if (kind === 'feather_fan' || kind === 'talisman' || kind === 'shaman_staff') {
            ctx.strokeStyle = '#5c3419'; ctx.lineWidth = 3.8;
            ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(44, 0); ctx.stroke();
            if (kind === 'feather_fan') {
              // 诸葛葛洪式七羽鹤氅白羽扇
              for (let fi = -3; fi <= 3; fi++) {
                ctx.save();
                ctx.translate(22, 0);
                ctx.rotate(fi * 0.14);
                ctx.fillStyle = isFlash ? '#ffffff' : '#f8fafc';
                ctx.strokeStyle = goldCol; ctx.lineWidth = 0.9;
                ctx.beginPath(); ctx.ellipse(14, 0, 15, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.restore();
              }
            } else {
              ctx.strokeStyle = goldCol; ctx.lineWidth = 2.2;
              ctx.beginPath(); ctx.arc(50, 0, 10, 0, Math.PI * 2); ctx.stroke();
              ctx.fillStyle = fullerCol;
              ctx.beginPath(); ctx.arc(50, 0, 5, 0, Math.PI * 2); ctx.fill();
              // 飘垂朱砂符箓条
              if (!isFlash) {
                ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1;
                ctx.fillRect(44, 8, 6, 15); ctx.strokeRect(44, 8, 6, 15);
              }
            }
          } else {
            // 长柄重兵：积竹长柲 + 鎏金鐓尾 + 龙口吞口 + 飘动红缨枪穗 + 丈八蛇矛/钩戟/开山大斧/狼牙金锤！
            ctx.strokeStyle = isFlash ? '#ffffff' : '#3b2313'; ctx.lineWidth = 4.8;
            ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(84, 0); ctx.stroke();
            // 杆尾铜鐓与前段错金吞口
            ctx.fillStyle = goldCol;
            ctx.fillRect(-43, -3, 6, 6);
            ctx.fillRect(74, -4, 9, 8);
            // 迎风红缨枪穗
            if (!isFlash) {
              ctx.fillStyle = '#dc2626';
              ctx.beginPath(); ctx.moveTo(78, 0); ctx.lineTo(66, -11); ctx.lineTo(70, 0); ctx.lineTo(66, 11); ctx.closePath(); ctx.fill();
            }

            if (kind === 'mace') {
              ctx.fillStyle = spineCol; ctx.strokeStyle = goldCol; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.arc(90, 0, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              ctx.fillStyle = edgeCol;
              for (let a = 0; a < 8; a++) {
                const sa = (Math.PI * 2 * a) / 8;
                ctx.beginPath();
                ctx.moveTo(90 + Math.cos(sa - 0.18) * 12, Math.sin(sa - 0.18) * 12);
                ctx.lineTo(90 + Math.cos(sa) * 20, Math.sin(sa) * 20);
                ctx.lineTo(90 + Math.cos(sa + 0.18) * 12, Math.sin(sa + 0.18) * 12);
                ctx.closePath(); ctx.fill();
              }
            } else if (kind === 'battleaxe') {
              ctx.fillStyle = edgeCol; ctx.strokeStyle = spineCol; ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(74, -4); ctx.quadraticCurveTo(96, -30, 102, 0); ctx.quadraticCurveTo(96, 30, 74, 4);
              ctx.closePath(); ctx.fill(); ctx.stroke();
              ctx.strokeStyle = fullerCol; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(82, 0, 16, -0.8, 0.8); ctx.stroke();
            } else if (kind === 'snake_spear') {
              ctx.strokeStyle = edgeCol; ctx.lineWidth = 5.2;
              ctx.beginPath(); ctx.moveTo(82, 0); ctx.quadraticCurveTo(92, -8, 100, 0); ctx.quadraticCurveTo(108, 8, 120, 0); ctx.stroke();
            } else {
              // 菱形双面脊破甲枪尖
              ctx.fillStyle = edgeCol;
              ctx.beginPath(); ctx.moveTo(82, -7.5); ctx.lineTo(122, 0); ctx.lineTo(82, 0); ctx.closePath(); ctx.fill();
              ctx.fillStyle = spineCol;
              ctx.beginPath(); ctx.moveTo(82, 0); ctx.lineTo(122, 0); ctx.lineTo(82, 7.5); ctx.closePath(); ctx.fill();
              ctx.strokeStyle = fullerCol; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(85, 0); ctx.lineTo(108, 0); ctx.stroke();

              if (kind === 'halberd') {
                // 冉闵【武悼钩戟】标志性月牙侧刃 + 倒钩戟刺！
                ctx.fillStyle = edgeCol; ctx.strokeStyle = goldCol; ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(78, -4); ctx.quadraticCurveTo(92, -24, 102, -16);
                ctx.quadraticCurveTo(92, -10, 96, 16);
                ctx.quadraticCurveTo(88, 22, 78, 4);
                ctx.closePath(); ctx.fill(); ctx.stroke();
              }
            }
          }
          ctx.restore();
        }
      };
