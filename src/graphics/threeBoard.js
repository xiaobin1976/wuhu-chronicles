// -------------------- 6. Three.js 3D 极速高精立体战术沙盘引擎（共享几何/材质池 + 手绘PBR微肌理贴图 + 46部件精雕将棋 + 零重排HUD） --------------------
      const BannerTexCache = {};
      function get3DBannerTexture(charText, isAlly, isBoss) {
        const key = `${charText}_${isAlly}_${isBoss}`;
        if (BannerTexCache[key]) return BannerTexCache[key];
        const c = document.createElement('canvas');
        c.width = 128; c.height = 192;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 128, 192);
        if (isAlly) {
          g.addColorStop(0, '#18222f');
          g.addColorStop(0.5, '#0f1620');
          g.addColorStop(1, '#080b10');
        } else {
          g.addColorStop(0, isBoss ? '#591111' : '#380c0c');
          g.addColorStop(0.5, isBoss ? '#330808' : '#220707');
          g.addColorStop(1, '#110404');
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 192);

        // 织锦暗纹斜线肌理
        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = 1;
        for (let y = -128; y < 192; y += 8) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y + 128); ctx.stroke();
        }

        // 双重错金回纹外框
        const trimCol = isAlly ? '#e2b866' : (isBoss ? '#fbbf24' : '#dc2626');
        ctx.strokeStyle = trimCol;
        ctx.lineWidth = 5;
        ctx.strokeRect(6, 6, 116, 176);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(13, 13, 102, 162);

        // 四角金铆钉装饰
        ctx.fillStyle = trimCol;
        [[18,18],[110,18],[18,168],[110,168]].forEach(([rx, ry]) => {
          ctx.beginPath(); ctx.arc(rx, ry, 3, 0, Math.PI * 2); ctx.fill();
        });

        // 战旗中央秦汉书法大字
        ctx.fillStyle = isAlly ? '#fff3d1' : (isBoss ? '#fef08a' : '#fecaca');
        ctx.font = '900 76px "STKaiti", "KaiTi", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(charText, 64, 98);

        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        BannerTexCache[key] = tex;
        return tex;
      }

      // 预烘焙 6 类高精度手绘地形微肌理贴图（自带石缝/木纹/草簇与立体倒角边框，彻底省去 352 个 EdgesGeometry 绘制调用！）
      const TerrainTexPool = {};
      function getTerrainMicroTexture(kind, isSnow) {
        const key = `${kind}_${isSnow ? 1 : 0}`;
        if (TerrainTexPool[key]) return TerrainTexPool[key];
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');

        if (kind === 'wall') {
          ctx.fillStyle = isSnow ? '#768192' : '#585e6a';
          ctx.fillRect(0, 0, 128, 128);
          ctx.strokeStyle = 'rgba(18, 20, 26, 0.55)';
          ctx.lineWidth = 2;
          for (let row = 0; row < 4; row++) {
            const y = row * 32;
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y); ctx.stroke();
            const off = (row % 2) * 32;
            for (let x = off; x < 128; x += 64) {
              ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
            }
          }
        } else if (kind === 'bridge') {
          ctx.fillStyle = '#6b492b';
          ctx.fillRect(0, 0, 128, 128);
          ctx.strokeStyle = '#2d1b0d';
          ctx.lineWidth = 2.2;
          for (let i = 16; i < 128; i += 16) {
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(128, i); ctx.stroke();
          }
          ctx.fillStyle = '#d4a853';
          for (let i = 8; i < 128; i += 16) {
            ctx.fillRect(10, i - 1, 3, 3);
            ctx.fillRect(115, i - 1, 3, 3);
          }
        } else if (kind === 'water') {
          const wg = ctx.createLinearGradient(0, 0, 128, 128);
          wg.addColorStop(0, '#13374c');
          wg.addColorStop(0.5, '#1d526e');
          wg.addColorStop(1, '#102e40');
          ctx.fillStyle = wg;
          ctx.fillRect(0, 0, 128, 128);
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
          ctx.lineWidth = 2;
          for (let wy = 18; wy < 120; wy += 24) {
            ctx.beginPath();
            ctx.moveTo(10, wy);
            ctx.quadraticCurveTo(42, wy - 6, 64, wy);
            ctx.quadraticCurveTo(92, wy + 6, 118, wy);
            ctx.stroke();
          }
        } else if (kind === 'fire') {
          ctx.fillStyle = '#3b1510';
          ctx.fillRect(0, 0, 128, 128);
          ctx.strokeStyle = '#f97316';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(14, 22); ctx.lineTo(54, 62); ctx.lineTo(42, 108);
          ctx.moveTo(54, 62); ctx.lineTo(108, 48);
          ctx.moveTo(76, 84); ctx.lineTo(114, 112);
          ctx.stroke();
        } else if (kind === 'forest') {
          ctx.fillStyle = isSnow ? '#4a615d' : '#2d462b';
          ctx.fillRect(0, 0, 128, 128);
          for (let i = 0; i < 42; i++) {
            const gx = (i * 37) % 116 + 6, gy = (i * 53) % 116 + 6;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(20, 36, 18, 0.45)' : 'rgba(134, 179, 105, 0.18)';
            ctx.fillRect(gx, gy, 4, 4);
          }
        } else {
          // 中原黄土古战场砂石肌理
          ctx.fillStyle = isSnow ? '#8b97a6' : '#655643';
          ctx.fillRect(0, 0, 128, 128);
          for (let i = 0; i < 48; i++) {
            const gx = (i * 29) % 118 + 5, gy = (i * 61) % 118 + 5;
            ctx.fillStyle = i % 3 === 0 ? 'rgba(255,244,214,0.10)' : 'rgba(28,22,16,0.22)';
            ctx.fillRect(gx, gy, 3, 3);
          }
        }

        // 四周内嵌立体石刻倒角格线（零额外Mesh开销实现精致战棋格线！）
        ctx.strokeStyle = 'rgba(10, 11, 15, 0.52)';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, 124, 124);
        ctx.strokeStyle = 'rgba(255, 236, 190, 0.12)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(5, 5, 118, 118);

        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        TerrainTexPool[key] = tex;
        return tex;
      }

      // 预烘焙发光粒子光晕贴图（替代高开销 PointLight，零着色器重编译实现璀璨火光/雷光！）
      let _glowSpriteMatCache = {};
      function getGlowSpriteMaterial(hexCol) {
        if (_glowSpriteMatCache[hexCol]) return _glowSpriteMatCache[hexCol];
        const c = document.createElement('canvas');
        c.width = 64; c.height = 64;
        const ctx = c.getContext('2d');
        const col = new THREE.Color(hexCol);
        const r = Math.round(col.r * 255), g = Math.round(col.g * 255), b = Math.round(col.b * 255);
        const gd = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
        gd.addColorStop(0, `rgba(255, 252, 235, 0.95)`);
        gd.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.68)`);
        gd.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = gd;
        ctx.fillRect(0, 0, 64, 64);
        const tex = new THREE.CanvasTexture(c);
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
        _glowSpriteMatCache[hexCol] = mat;
        return mat;
      }

      const ThreeBoard = {
        scene: null,
        camera: null,
        renderer: null,
        raycaster: new THREE.Raycaster(),
        mouse: new THREE.Vector2(),
        _tmpVec: new THREE.Vector3(),
        boardGroup: null,
        tileMeshes: [],
        highlightGroup: null,
        unitMeshes: new Map(),
        hudCache: new Map(),
        wavingBanners: [],
        haloMeshes: [],
        vfxGroup: null,
        weatherParticles: null,
        waterTiles: [],
        fireLights: [],
        animId: null,
        geoPool: null,
        matPool: null,

        camTarget: new THREE.Vector3(0, 0, 0),
        camZoom: 12.6,
        camYaw: 0.32,
        camPitch: 0.72,
        dragButton: -1,
        isDragging: false,
        dragMoved: false,
        dragStart: { x: 0, y: 0 },
        tileSize: 1.18,
        camShakePower: 0,
        _hudDirty: true,
        _lastCamHash: '',

        ensurePools() {
          if (this.geoPool) return;
          const s = this.tileSize * 0.985;
          this.geoPool = {
            tileByH: {},
            hlPlane: new THREE.PlaneGeometry(this.tileSize * 0.90, this.tileSize * 0.90),
            selRing: new THREE.RingGeometry(0.42, 0.52, 24),
            rock: new THREE.DodecahedronGeometry(0.14),
            trunk: new THREE.CylinderGeometry(0.042, 0.068, 0.32, 6),
            cone1: new THREE.ConeGeometry(0.27, 0.46, 7),
            cone2: new THREE.ConeGeometry(0.20, 0.38, 7),
            rail: new THREE.BoxGeometry(0.07, 0.20, s),
            post: new THREE.CylinderGeometry(0.052, 0.052, 0.72, 6),
            tent: new THREE.ConeGeometry(0.39, 0.45, 8),
            roofCap: new THREE.SphereGeometry(0.06, 8, 8),
            wallBelt: new THREE.BoxGeometry(s + 0.03, 0.10, s + 0.03),
            merlon: new THREE.BoxGeometry(0.19, 0.22, 0.19),
            tower: new THREE.CylinderGeometry(0.26, 0.40, 0.62, 8),
            brazier: new THREE.CylinderGeometry(0.30, 0.20, 0.14, 8),
            flame: new THREE.ConeGeometry(0.20, 0.42, 7),
            barrel: new THREE.CylinderGeometry(0.23, 0.25, 0.44, 10),
            barrelBand: new THREE.TorusGeometry(0.245, 0.024, 6, 14),
            altar: new THREE.CylinderGeometry(0.34, 0.44, 0.24, 8),
            altarHalo: new THREE.TorusGeometry(0.28, 0.028, 6, 18),
            cart: new THREE.BoxGeometry(0.56, 0.16, 0.44),
            sack: new THREE.SphereGeometry(0.15, 8, 8),

            // 46部件高精度3D立体将棋共享几何池
            pedOuter: new THREE.CylinderGeometry(0.42, 0.48, 0.09, 20),
            pedMid:   new THREE.CylinderGeometry(0.36, 0.39, 0.12, 20),
            pedInner: new THREE.CylinderGeometry(0.29, 0.32, 0.14, 16),
            pedRing:  new THREE.TorusGeometry(0.42, 0.026, 8, 28),
            hChest:   new THREE.SphereGeometry(0.185, 12, 10),
            hRear:    new THREE.SphereGeometry(0.175, 12, 10),
            hSaddle:  new THREE.BoxGeometry(0.26, 0.10, 0.28),
            hBarding: new THREE.BoxGeometry(0.36, 0.19, 0.44),
            hNeck:    new THREE.CylinderGeometry(0.082, 0.135, 0.32, 8),
            hHead:    new THREE.BoxGeometry(0.125, 0.13, 0.27),
            hChanfron:new THREE.BoxGeometry(0.138, 0.055, 0.23),
            hMane:    new THREE.BoxGeometry(0.035, 0.26, 0.08),
            hTail:    new THREE.ConeGeometry(0.065, 0.30, 6),
            hLegU:    new THREE.CylinderGeometry(0.044, 0.032, 0.20, 6),
            hHoof:    new THREE.CylinderGeometry(0.036, 0.046, 0.065, 6),
            hStirrup: new THREE.BoxGeometry(0.025, 0.14, 0.04),

            fThigh:   new THREE.CylinderGeometry(0.058, 0.046, 0.20, 8),
            fGreave:  new THREE.CylinderGeometry(0.050, 0.044, 0.16, 8),
            fBoot:    new THREE.BoxGeometry(0.095, 0.065, 0.15),
            waist:    new THREE.CylinderGeometry(0.122, 0.158, 0.15, 12),
            belt:     new THREE.CylinderGeometry(0.138, 0.142, 0.045, 12),
            buckle:   new THREE.BoxGeometry(0.075, 0.065, 0.04),
            tasset:   new THREE.BoxGeometry(0.13, 0.18, 0.035),
            chest:    new THREE.CylinderGeometry(0.185, 0.128, 0.27, 12),
            pecMirror:new THREE.CylinderGeometry(0.048, 0.048, 0.028, 12),
            pauldron1:new THREE.SphereGeometry(0.098, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62),
            pauldron2:new THREE.CylinderGeometry(0.082, 0.098, 0.08, 8),
            cape:     new THREE.BoxGeometry(0.34, 0.42, 0.032),
            head:     new THREE.SphereGeometry(0.104, 12, 12),
            eyeDot:   new THREE.SphereGeometry(0.018, 6, 6),
            topknot:  new THREE.SphereGeometry(0.048, 8, 8),
            bambooHat:new THREE.ConeGeometry(0.29, 0.12, 16),
            mask:     new THREE.CylinderGeometry(0.108, 0.104, 0.08, 12),
            helmDome: new THREE.SphereGeometry(0.12, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
            helmBrim: new THREE.TorusGeometry(0.116, 0.016, 6, 16, Math.PI * 1.15),
            cheekGrd: new THREE.BoxGeometry(0.025, 0.10, 0.075),
            crestSm:  new THREE.ConeGeometry(0.046, 0.19, 6),
            crestLg:  new THREE.ConeGeometry(0.052, 0.30, 6),
            horn:     new THREE.ConeGeometry(0.034, 0.16, 6),
            godHalo5: new THREE.TorusGeometry(0.27, 0.020, 8, 24),
            godHalo6: new THREE.TorusGeometry(0.38, 0.025, 8, 28),
            backFlagP:new THREE.CylinderGeometry(0.010, 0.012, 0.46, 5),
            backFlagB:new THREE.PlaneGeometry(0.14, 0.22),

            forearm:  new THREE.CylinderGeometry(0.044, 0.038, 0.23, 8),
            bracer:   new THREE.CylinderGeometry(0.050, 0.044, 0.12, 8),
            poleLong: new THREE.CylinderGeometry(0.021, 0.023, 1.10, 6),
            tassel:   new THREE.ConeGeometry(0.048, 0.11, 6),
            spearTip: new THREE.ConeGeometry(0.056, 0.30, 4),
            crescent: new THREE.TorusGeometry(0.115, 0.022, 6, 12, Math.PI),
            axeBlade: new THREE.BoxGeometry(0.028, 0.25, 0.19),
            maceHead: new THREE.DodecahedronGeometry(0.115),
            bowArc:   new THREE.TorusGeometry(0.26, 0.024, 8, 16, Math.PI),
            bowStr:   new THREE.CylinderGeometry(0.005, 0.005, 0.52, 4),
            quiver:   new THREE.CylinderGeometry(0.046, 0.040, 0.34, 8),
            staff:    new THREE.CylinderGeometry(0.020, 0.024, 0.90, 6),
            staffRing:new THREE.TorusGeometry(0.095, 0.018, 6, 16),
            swGuard:  new THREE.BoxGeometry(0.15, 0.032, 0.044),
            swPommel: new THREE.SphereGeometry(0.028, 8, 8),
            swBlade:  new THREE.BoxGeometry(0.026, 0.062, 0.64),
            swGroove: new THREE.BoxGeometry(0.030, 0.016, 0.48),
            dgBlade:  new THREE.BoxGeometry(0.024, 0.048, 0.42),
            sheath:   new THREE.BoxGeometry(0.036, 0.056, 0.54),
            flagPole: new THREE.CylinderGeometry(0.016, 0.020, 1.20, 6),
            finial:   new THREE.ConeGeometry(0.042, 0.13, 6),
            hitMounted: new THREE.CylinderGeometry(0.46, 0.48, 1.44, 10),
            hitFoot:    new THREE.CylinderGeometry(0.46, 0.48, 1.18, 10)
          };
          this.matPool = {
            rock: new THREE.MeshStandardMaterial({ color: 0x45474f, roughness: 0.88 }),
            trunk: new THREE.MeshStandardMaterial({ color: 0x3b2516, roughness: 0.9 }),
            foliage: new THREE.MeshStandardMaterial({ color: 0x1f4522, roughness: 0.82 }),
            foliageSnow: new THREE.MeshStandardMaterial({ color: 0x4b6b64, roughness: 0.82 }),
            wood: new THREE.MeshStandardMaterial({ color: 0x4d3119, roughness: 0.82 }),
            tent: new THREE.MeshStandardMaterial({ color: 0x826745, roughness: 0.85 }),
            goldMetal: new THREE.MeshStandardMaterial({ color: 0xdcb159, metalness: 0.86, roughness: 0.22 }),
            stone: new THREE.MeshStandardMaterial({ color: 0x4c515c, roughness: 0.84 }),
            brazier: new THREE.MeshStandardMaterial({ color: 0x222328, metalness: 0.75, roughness: 0.32 }),
            flame: new THREE.MeshBasicMaterial({ color: 0xff7b24 }),
            flameHot: new THREE.MeshBasicMaterial({ color: 0xfef08a }),
            barrel: new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.52, metalness: 0.35 }),
            altar: new THREE.MeshStandardMaterial({ color: 0x312e81, metalness: 0.68, roughness: 0.28 }),
            altarHalo: new THREE.MeshBasicMaterial({ color: 0xc084fc }),
            sack: new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 }),
            hitInvisible: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
            hlMove: new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false }),
            hlAtkSub: new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
            hlAtkMain: new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.50, side: THREE.DoubleSide, depthWrite: false }),
            hlHeal: new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.48, side: THREE.DoubleSide, depthWrite: false }),
            selRing: new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, depthWrite: false }),
            hlBlast: new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.56, side: THREE.DoubleSide, depthWrite: false }),
            hlBlastHeal: new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.52, side: THREE.DoubleSide, depthWrite: false }),
            hlBlastRing: new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide, depthWrite: false })
          };
        },

        getTileGeo(h) {
          const key = h.toFixed(2);
          if (!this.geoPool.tileByH[key]) {
            const s = this.tileSize * 0.985;
            this.geoPool.tileByH[key] = new THREE.BoxGeometry(s, h, s);
          }
          return this.geoPool.tileByH[key];
        },

        init() {
          const container = document.getElementById('threeContainer');
          this.ensurePools();
          if (!this.renderer) {
            this.scene = new THREE.Scene();
            this.scene.background = new THREE.Color(0x090b10);
            this.scene.fog = new THREE.FogExp2(0x0b0e16, 0.022);

            const w = container.clientWidth || window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            this.camera = new THREE.PerspectiveCamera(40, w / h, 0.5, 110);

            this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false });
            // 智能锁定 1.5x 超采上限：在视网膜屏兼顾刀锋锐度与极致 60FPS 吞吐率！
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
            this.renderer.setSize(w, h);
            this.renderer.shadowMap.enabled = true;
            this.renderer.shadowMap.type = THREE.PCFShadowMap;
            container.innerHTML = '';
            container.appendChild(this.renderer.domElement);

            this.bindPointerEvents(this.renderer.domElement);
            window.addEventListener('resize', () => this.onResize());
          }
          if (!this.animId) this.animate();
        },

        onResize() {
          if (!this.renderer || !this.camera) return;
          const container = document.getElementById('threeContainer');
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          this.camera.aspect = w / h;
          this.camera.updateProjectionMatrix();
          this.renderer.setSize(w, h);
          this._hudDirty = true;
        },

        gridToWorld(gx, gz, outVec) {
          const ox = (gx - (State.gridW - 1) / 2) * this.tileSize;
          const oz = (gz - (State.gridH - 1) / 2) * this.tileSize;
          const tId = (State.grid[gz] && State.grid[gz][gx] !== undefined) ? State.grid[gz][gx] : 0;
          const h = (TERRAINS[tId] || TERRAINS[0]).height;
          if (outVec) return outVec.set(ox, h, oz);
          return new THREE.Vector3(ox, h, oz);
        },

        clearHudCache() {
          const layer = document.getElementById('unitHudLayer');
          if (layer) layer.innerHTML = '';
          this.hudCache.clear();
          this._hudDirty = true;
        },

        buildStage(campaign) {
          this.init();
          // 清理旧关卡独立旗面几何体防显存泄漏
          this.wavingBanners.forEach(b => { if (b.geo) b.geo.dispose(); });
          while (this.scene.children.length > 0) {
            this.scene.remove(this.scene.children[0]);
          }
          this.tileMeshes = [];
          this.unitMeshes.clear();
          this.clearHudCache();
          this.wavingBanners = [];
          this.haloMeshes = [];
          this.waterTiles = [];
          this.fireLights = [];

          const isSnow = campaign.weather === 'snow';
          const isEmbers = campaign.weather === 'embers';
          this.scene.background = new THREE.Color(isSnow ? 0x0b111c : (isEmbers ? 0x160a09 : 0x080c14));
          this.scene.fog = new THREE.FogExp2(isSnow ? 0x111a2b : (isEmbers ? 0x1f0d0a : 0x0b101b), 0.020);

          const hemi = new THREE.HemisphereLight(
            isSnow ? 0xb8d6ff : (isEmbers ? 0xffb088 : 0xa8c0eb),
            0x2a2017,
            isSnow ? 0.96 : 0.86
          );
          this.scene.add(hemi);

          const dirLight = new THREE.DirectionalLight(isSnow ? 0xe6f0ff : (isEmbers ? 0xffbe76 : 0xffe8bd), 1.38);
          dirLight.position.set(11, 21, 12);
          dirLight.castShadow = true;
          dirLight.shadow.mapSize.width = 1024;
          dirLight.shadow.mapSize.height = 1024;
          dirLight.shadow.camera.near = 3;
          dirLight.shadow.camera.far = 65;
          const d = Math.max(13, State.gridW * 0.70);
          dirLight.shadow.camera.left = -d;
          dirLight.shadow.camera.right = d;
          dirLight.shadow.camera.top = d;
          dirLight.shadow.camera.bottom = -d;
          dirLight.shadow.bias = -0.0008;
          this.scene.add(dirLight);

          // 冷银背光轮廓灯：勾勒46部件3D将棋铠甲棱角金属高光！
          const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.56);
          rimLight.position.set(-11, 10, -12);
          this.scene.add(rimLight);

          // 巨型沉香乌木包铜立体沙盘底座
          const bw = State.gridW * this.tileSize + 0.96;
          const bh = State.gridH * this.tileSize + 0.96;
          const baseMesh = new THREE.Mesh(
            new THREE.BoxGeometry(bw, 0.46, bh),
            new THREE.MeshStandardMaterial({ color: 0x15110c, roughness: 0.62, metalness: 0.48 })
          );
          baseMesh.position.y = -0.23;
          baseMesh.receiveShadow = true;
          this.scene.add(baseMesh);

          const trimFrame = new THREE.Mesh(
            new THREE.BoxGeometry(bw + 0.16, 0.15, bh + 0.16),
            this.matPool.goldMetal
          );
          trimFrame.position.y = -0.05;
          this.scene.add(trimFrame);

          this.boardGroup = new THREE.Group();
          this.highlightGroup = new THREE.Group();
          this.vfxGroup = new THREE.Group();
          this.scene.add(this.boardGroup, this.highlightGroup, this.vfxGroup);

          // 共享同类型地形材质（大幅压缩 WebGL 材质切换开销！）
          this._stageTileMats = {};
          for (let z = 0; z < State.gridH; z++) {
            for (let x = 0; x < State.gridW; x++) {
              this.createTileObject(x, z, State.grid[z][x], isSnow);
            }
          }

          this.createWeatherSystem(campaign.weather);
          State.units.forEach(u => this.createUnitMesh(u));

          const allies = State.units.filter(u => u.team === 'ally');
          if (allies.length > 0) {
            const ax = allies.reduce((s, u) => s + u.x, 0) / allies.length;
            const az = allies.reduce((s, u) => s + u.z, 0) / allies.length;
            const wp0 = this.gridToWorld(Math.round(ax), Math.round(az));
            this.camTarget.set(wp0.x * 0.55, 0.2, wp0.z * 0.55);
          } else {
            this.camTarget.set(0, 0.2, 1.0);
          }
          this.camZoom = Math.min(18.2, Math.max(12.4, State.gridW * 0.84));
          this.camYaw = 0.28;
          this.camPitch = State.camTopDown ? 1.32 : 0.68;
          this.updateCameraTransform();
          this.refreshTileHighlights();
          this._hudDirty = true;
        },

        getSharedTileMaterial(tId, isSnow) {
          const k = `${tId}_${isSnow ? 1 : 0}`;
          if (this._stageTileMats && this._stageTileMats[k]) return this._stageTileMats[k];
          const t = TERRAINS[tId] || TERRAINS[0];
          const texKind = tId === 5 ? 'wall' : (tId === 3 ? 'bridge' : (tId === 2 ? 'water' : (tId === 7 ? 'fire' : (tId === 1 ? 'forest' : 'plain'))));
          let tint = 0xffffff;
          if (tId === 4) tint = 0xd6c2a5;
          else if (tId === 6) tint = 0xd9a88f;
          else if (tId === 8) tint = 0xe09f87;
          else if (tId === 9) tint = 0xa5b4fc;
          else if (tId === 10) tint = 0xfde68a;

          const mat = new THREE.MeshStandardMaterial({
            map: getTerrainMicroTexture(texKind, isSnow),
            color: tint,
            roughness: tId === 2 ? 0.16 : (tId === 5 ? 0.72 : 0.82),
            metalness: tId === 2 ? 0.60 : (tId === 5 ? 0.22 : 0.12),
            transparent: tId === 2,
            opacity: tId === 2 ? 0.90 : 1.0
          });
          if (this._stageTileMats) this._stageTileMats[k] = mat;
          return mat;
        },

        createTileObject(gx, gz, tId, isSnow) {
          const t = TERRAINS[tId] || TERRAINS[0];
          const wx = (gx - (State.gridW - 1) / 2) * this.tileSize;
          const wz = (gz - (State.gridH - 1) / 2) * this.tileSize;

          const geo = this.getTileGeo(t.height);
          const mat = this.getSharedTileMaterial(tId, isSnow);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(wx, t.height / 2, wz);
          mesh.receiveShadow = true;
          mesh.castShadow = t.height > 0.50;
          mesh.matrixAutoUpdate = (tId === 2);
          if (tId !== 2) mesh.updateMatrix();
          mesh.userData = { gx, gz, isTile: true, isSnow };
          this.boardGroup.add(mesh);
          this.tileMeshes.push(mesh);

          const gp = this.geoPool, mp = this.matPool;
          if (tId === 2) {
            this.waterTiles.push({ mesh, baseH: t.height, phase: (gx * 0.7 + gz * 0.9) });
          } else if (tId === 1) {
            const rock = new THREE.Mesh(gp.rock, mp.rock);
            rock.position.set(wx - 0.25, t.height + 0.08, wz + 0.24);
            rock.matrixAutoUpdate = false; rock.updateMatrix();
            this.boardGroup.add(rock);
            const folMat = isSnow ? mp.foliageSnow : mp.foliage;
            [[-0.22, -0.2, 1.0], [0.24, 0.18, 0.84]].forEach(([ox, oz, sc]) => {
              const trunk = new THREE.Mesh(gp.trunk, mp.trunk);
              trunk.scale.setScalar(sc);
              trunk.position.set(wx + ox, t.height + 0.16 * sc, wz + oz);
              const c1 = new THREE.Mesh(gp.cone1, folMat);
              c1.scale.setScalar(sc);
              c1.position.set(wx + ox, t.height + 0.38 * sc, wz + oz);
              const c2 = new THREE.Mesh(gp.cone2, folMat);
              c2.scale.setScalar(sc);
              c2.position.set(wx + ox, t.height + 0.60 * sc, wz + oz);
              c1.castShadow = true;
              trunk.matrixAutoUpdate = false; trunk.updateMatrix();
              c1.matrixAutoUpdate = false; c1.updateMatrix();
              c2.matrixAutoUpdate = false; c2.updateMatrix();
              this.boardGroup.add(trunk, c1, c2);
            });
          } else if (tId === 3) {
            [-0.44, 0.44].forEach(ox => {
              const rail = new THREE.Mesh(gp.rail, mp.wood);
              rail.position.set(wx + ox, t.height + 0.10, wz);
              rail.matrixAutoUpdate = false; rail.updateMatrix();
              [-0.4, 0.4].forEach(oz => {
                const post = new THREE.Mesh(gp.post, mp.wood);
                post.position.set(wx + ox, (t.height + 0.32) * 0.5, wz + oz);
                post.matrixAutoUpdate = false; post.updateMatrix();
                this.boardGroup.add(post);
              });
              this.boardGroup.add(rail);
            });
          } else if (tId === 4) {
            const tent = new THREE.Mesh(gp.tent, mp.tent);
            tent.position.set(wx, t.height + 0.22, wz - 0.05);
            tent.castShadow = true;
            const roofCap = new THREE.Mesh(gp.roofCap, mp.goldMetal);
            roofCap.position.set(wx, t.height + 0.46, wz - 0.05);
            tent.matrixAutoUpdate = false; tent.updateMatrix();
            roofCap.matrixAutoUpdate = false; roofCap.updateMatrix();
            this.boardGroup.add(tent, roofCap);
          } else if (tId === 5) {
            const belt = new THREE.Mesh(gp.wallBelt, mp.stone);
            belt.position.set(wx, t.height - 0.12, wz);
            belt.matrixAutoUpdate = false; belt.updateMatrix();
            this.boardGroup.add(belt);
            [[-0.40, -0.40], [0.40, -0.40], [-0.40, 0.40], [0.40, 0.40]].forEach(([cx, cz]) => {
              const c = new THREE.Mesh(gp.merlon, mp.stone);
              c.position.set(wx + cx, t.height + 0.11, wz + cz);
              c.matrixAutoUpdate = false; c.updateMatrix();
              this.boardGroup.add(c);
            });
          } else if (tId === 6) {
            const tower = new THREE.Mesh(gp.tower, mp.wood);
            tower.position.set(wx, t.height + 0.31, wz);
            tower.castShadow = true;
            const brazier = new THREE.Mesh(gp.brazier, mp.brazier);
            brazier.position.set(wx, t.height + 0.65, wz);
            const flame = new THREE.Mesh(gp.flame, mp.flame);
            flame.position.set(wx, t.height + 0.88, wz);
            const glow = new THREE.Sprite(getGlowSpriteMaterial(0xff7b24));
            glow.scale.set(1.65, 1.65, 1);
            glow.position.set(wx, t.height + 0.95, wz);
            this.boardGroup.add(tower, brazier, flame, glow);
            this.fireLights.push({ glow, flame, baseScale: 1.65, key: `${gx},${gz}` });
          } else if (tId === 7) {
            const flame = new THREE.Mesh(gp.flame, mp.flame);
            flame.position.set(wx, t.height + 0.21, wz);
            const glow = new THREE.Sprite(getGlowSpriteMaterial(0xff4500));
            glow.scale.set(1.25, 1.25, 1);
            glow.position.set(wx, t.height + 0.28, wz);
            this.boardGroup.add(flame, glow);
            this.fireLights.push({ glow, flame, baseScale: 1.25, key: `fire_${gx}_${gz}` });
          } else if (tId === 8) {
            const propG = new THREE.Group();
            propG.userData = { propKey: `${gx},${gz}` };
            const barrel = new THREE.Mesh(gp.barrel, mp.barrel);
            barrel.position.set(wx, t.height + 0.22, wz);
            const band = new THREE.Mesh(gp.barrelBand, mp.goldMetal);
            band.rotation.x = Math.PI / 2;
            band.position.set(wx, t.height + 0.26, wz);
            const fuse = new THREE.Mesh(gp.flame, mp.flameHot);
            fuse.scale.setScalar(0.52);
            fuse.position.set(wx, t.height + 0.52, wz);
            propG.add(barrel, band, fuse);
            this.boardGroup.add(propG);
            this.fireLights.push({ glow: null, flame: fuse, baseScale: 0.52, key: `oil_${gx}_${gz}` });
          } else if (tId === 9) {
            const altar = new THREE.Mesh(gp.altar, mp.altar);
            altar.position.set(wx, t.height + 0.12, wz);
            const halo = new THREE.Mesh(gp.altarHalo, mp.altarHalo);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(wx, t.height + 0.38, wz);
            const glow = new THREE.Sprite(getGlowSpriteMaterial(0xa855f7));
            glow.scale.set(1.4, 1.4, 1);
            glow.position.set(wx, t.height + 0.42, wz);
            this.boardGroup.add(altar, halo, glow);
          } else if (tId === 10) {
            const propG = new THREE.Group();
            propG.userData = { propKey: `${gx},${gz}` };
            const cart = new THREE.Mesh(gp.cart, mp.wood);
            cart.position.set(wx, t.height + 0.14, wz);
            [[-0.14, 0.06], [0.14, 0.06], [0, -0.08]].forEach(([sx, sz]) => {
              const sack = new THREE.Mesh(gp.sack, mp.sack);
              sack.position.set(wx + sx, t.height + 0.30, wz + sz);
              propG.add(sack);
            });
            propG.add(cart);
            this.boardGroup.add(propG);
          }
        },

        rebuildSingleTile(gx, gz) {
          for (let i = this.boardGroup.children.length - 1; i >= 0; i--) {
            const ch = this.boardGroup.children[i];
            if (ch.userData && ch.userData.propKey === `${gx},${gz}`) {
              this.boardGroup.remove(ch);
            }
          }
          const tId = State.grid[gz][gx];
          const pos = this.gridToWorld(gx, gz);
          const found = this.tileMeshes.find(m => m.userData.gx === gx && m.userData.gz === gz);
          if (tId === 7) {
            const flame = new THREE.Mesh(this.geoPool.flame, this.matPool.flame);
            flame.position.set(pos.x, pos.y + 0.21, pos.z);
            const glow = new THREE.Sprite(getGlowSpriteMaterial(0xff4500));
            glow.scale.set(1.25, 1.25, 1);
            glow.position.set(pos.x, pos.y + 0.28, pos.z);
            this.boardGroup.add(flame, glow);
            this.fireLights.push({ glow, flame, baseScale: 1.25, key: `dyn_${gx}_${gz}` });
            if (found) found.material = this.getSharedTileMaterial(7, !!found.userData.isSnow);
          } else if (found) {
            found.material = this.getSharedTileMaterial(tId, !!found.userData.isSnow);
          }
        },

        // ==================== 46+部件超精细乌金错金 PBR 3D 将棋微缩雕塑 ====================
        createUnitMesh(unit) {
          this.ensurePools();
          const gp = this.geoPool;
          const g = new THREE.Group();
          const isAlly = unit.team === 'ally';
          const tier3D = (typeof getUnitClassTierInfo === 'function') ? getUnitClassTierInfo(unit).tier : 3;
          const accentHex = unit.id === 'ranmin' ? 0xf59e0b : (isAlly ? 0xe2b866 : 0xef4444);

          const darkIronMat = new THREE.MeshStandardMaterial({
            color: unit.id === 'ranmin' ? 0x161618 : (isAlly ? 0x1c2532 : 0x261515),
            metalness: 0.78, roughness: 0.26
          });
          const bronzeTrimMat = new THREE.MeshStandardMaterial({
            color: tier3D >= 5 ? 0xfacc15 : (isAlly ? 0xd9ad57 : (unit.isBoss ? 0xf59e0b : 0xb91c1c)),
            metalness: 0.88, roughness: 0.20
          });
          const clothMat = new THREE.MeshStandardMaterial({
            color: unit.id === 'ranmin' ? 0x991b1b : (unit.unitClass === 'ninja' ? 0x111827 : (isAlly ? 0x881b1b : 0x27272a)),
            roughness: 0.80
          });
          const wpProf = (typeof getUnitWeaponProfile === 'function') ? getUnitWeaponProfile(unit) : { element: 'phys' };
          const elemHexMap = { fire: 0xfb923c, ice: 0x7dd3fc, thunder: 0xd8b4fe, wind: 0x6ee7b7, poison: 0xbef264, blood: 0xf87171, star: 0xfde047, holy: 0xfef08a };
          const steelBladeMat = new THREE.MeshStandardMaterial({
            color: elemHexMap[wpProf.element] || 0xf8fafc,
            emissive: elemHexMap[wpProf.element] ? elemHexMap[wpProf.element] : 0x1e293b,
            emissiveIntensity: elemHexMap[wpProf.element] ? 0.34 : 0.10,
            metalness: 0.92, roughness: 0.14
          });
          const woodShaftMat = new THREE.MeshStandardMaterial({ color: 0x4a2a14, roughness: 0.74 });
          const skinMat = new THREE.MeshStandardMaterial({ color: 0xd4ae8e, roughness: 0.60 });
          const eyeGlowMat = new THREE.MeshBasicMaterial({ color: isAlly ? 0xfef08a : 0xff4444 });

          // 1. 三重错金盘龙虎符雕像底座
          const pedOuter = new THREE.Mesh(gp.pedOuter, darkIronMat);
          pedOuter.position.y = 0.045;
          pedOuter.castShadow = true;
          pedOuter.receiveShadow = true;
          const pedMid = new THREE.Mesh(gp.pedMid, bronzeTrimMat);
          pedMid.position.y = 0.06;
          const pedInner = new THREE.Mesh(gp.pedInner, darkIronMat);
          pedInner.position.y = 0.072;
          const ring = new THREE.Mesh(gp.pedRing, new THREE.MeshBasicMaterial({ color: accentHex }));
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 0.108;
          g.add(pedOuter, pedMid, pedInner, ring);

          const figureRoot = new THREE.Group();
          let hipY = 0.13;
          const legPivots = [];

          // 2. 具装战马（含马胸、马臀、雕花鞍桥、双侧马镫、马鬃、护面具装与四肢铁蹄）
          if (unit.isMounted) {
            const horseCol = unit.id === 'ranmin' ? 0x7c1616 : (unit.id === 'liukun' ? 0xe5e5e4 : (isAlly ? 0x3b2a22 : 0x211c19));
            const horseMat = new THREE.MeshStandardMaterial({ color: horseCol, roughness: 0.56, metalness: 0.12 });

            const hChest = new THREE.Mesh(gp.hChest, horseMat);
            hChest.scale.set(0.94, 0.98, 1.36);
            hChest.position.set(0, 0.39, 0.13);
            hChest.castShadow = true;

            const hRear = new THREE.Mesh(gp.hRear, horseMat);
            hRear.scale.set(0.92, 0.94, 1.26);
            hRear.position.set(0, 0.38, -0.15);

            const saddle = new THREE.Mesh(gp.hSaddle, clothMat);
            saddle.position.set(0, 0.51, -0.02);
            figureRoot.add(hChest, hRear, saddle);

            if (tier3D >= 3 || unit.isBoss) {
              const barding = new THREE.Mesh(gp.hBarding, bronzeTrimMat);
              barding.position.set(0, 0.39, -0.01);
              figureRoot.add(barding);
            }

            // 双侧金属马镫
            [-0.17, 0.17].forEach(sx => {
              const st = new THREE.Mesh(gp.hStirrup, bronzeTrimMat);
              st.position.set(sx, 0.36, 0.02);
              figureRoot.add(st);
            });

            const neck = new THREE.Mesh(gp.hNeck, horseMat);
            neck.position.set(0, 0.53, 0.25);
            neck.rotation.x = 0.46;
            const mane = new THREE.Mesh(gp.hMane, darkIronMat);
            mane.position.set(0, 0.56, 0.20);
            mane.rotation.x = 0.46;
            const headM = new THREE.Mesh(gp.hHead, horseMat);
            headM.position.set(0, 0.65, 0.36);
            headM.rotation.x = 0.45;
            const chanfron = new THREE.Mesh(gp.hChanfron, bronzeTrimMat);
            chanfron.position.set(0, 0.69, 0.37);
            chanfron.rotation.x = 0.45;
            const tail = new THREE.Mesh(gp.hTail, darkIronMat);
            tail.position.set(0, 0.35, -0.37);
            tail.rotation.x = -0.82;
            figureRoot.add(neck, mane, headM, chanfron, tail);

            [[-0.11, 0.16], [0.11, 0.16], [-0.11, -0.18], [0.11, -0.18]].forEach(([lx, lz], idx) => {
              const lp = new THREE.Group();
              lp.position.set(lx, 0.32, lz);
              const upper = new THREE.Mesh(gp.hLegU, horseMat);
              upper.position.y = -0.09;
              const hoof = new THREE.Mesh(gp.hHoof, bronzeTrimMat);
              hoof.position.y = -0.19;
              lp.add(upper, hoof);
              lp.rotation.x = (idx % 2 === 0 ? 0.16 : -0.16);
              figureRoot.add(lp);
              legPivots.push(lp);
            });
            hipY = 0.47;
          } else {
            // 精雕步将：大腿甲、金属护胫、云头战靴
            [[-0.09, 0.05, -0.14], [0.09, -0.05, 0.14]].forEach(([lx, lz, ang]) => {
              const lp = new THREE.Group();
              lp.position.set(lx, 0.34, lz);
              const thigh = new THREE.Mesh(gp.fThigh, darkIronMat);
              thigh.position.y = -0.08;
              const greave = new THREE.Mesh(gp.fGreave, tier3D >= 2 ? bronzeTrimMat : clothMat);
              greave.position.y = -0.17;
              const boot = new THREE.Mesh(gp.fBoot, darkIronMat);
              boot.position.set(0, -0.23, 0.025);
              lp.add(thigh, greave, boot);
              lp.rotation.x = ang;
              figureRoot.add(lp);
              legPivots.push(lp);
            });
            hipY = 0.33;
          }

          // 3. 束腰玉带扣 + 三片鱼鳞裙甲(Tassets) + 明光双护胸镜 + 双层吞肩大袖铠
          const waist = new THREE.Mesh(gp.waist, darkIronMat);
          waist.position.y = hipY + 0.08;
          const belt = new THREE.Mesh(gp.belt, bronzeTrimMat);
          belt.position.y = hipY + 0.14;
          const buckle = new THREE.Mesh(gp.buckle, bronzeTrimMat);
          buckle.position.set(0, hipY + 0.14, 0.14);
          figureRoot.add(waist, belt, buckle);

          if (tier3D >= 2) {
            [[-0.12, 0, 0.22], [0.12, 0, -0.22], [0, 0.12, 0]].forEach(([tx, tz, rz], idx) => {
              const tas = new THREE.Mesh(gp.tasset, idx === 2 ? clothMat : bronzeTrimMat);
              tas.position.set(tx, hipY + 0.03, tz);
              tas.rotation.z = rz;
              if (idx === 2) tas.rotation.x = -0.18;
              figureRoot.add(tas);
            });
          }

          const chest = new THREE.Mesh(gp.chest, darkIronMat);
          chest.position.y = hipY + 0.27;
          chest.castShadow = true;
          figureRoot.add(chest);

          if (tier3D >= 3 || unit.isBoss) {
            [-0.062, 0.062].forEach(mx => {
              const pm = new THREE.Mesh(gp.pecMirror, bronzeTrimMat);
              pm.rotation.x = Math.PI / 2;
              pm.position.set(mx, hipY + 0.30, 0.16);
              figureRoot.add(pm);
            });
          }

          if (tier3D >= 2) {
            [-0.205, 0.205].forEach(sx => {
              const p1 = new THREE.Mesh(gp.pauldron1, bronzeTrimMat);
              p1.position.set(sx, hipY + 0.35, 0);
              p1.rotation.z = sx > 0 ? -0.38 : 0.38;
              const p2 = new THREE.Mesh(gp.pauldron2, darkIronMat);
              p2.position.set(sx * 1.04, hipY + 0.28, 0);
              p2.rotation.z = sx > 0 ? -0.25 : 0.25;
              figureRoot.add(p1, p2);
            });
          }

          if (tier3D >= 2 || unit.isBoss) {
            const cape = new THREE.Mesh(gp.cape, clothMat);
            cape.position.set(0, hipY + 0.19, -0.16);
            cape.rotation.x = 0.25;
            figureRoot.add(cape);
          }

          // 四阶以上统帅：3D 棋子背部额外加装双靠旗！
          if (tier3D >= 4 && isAlly) {
            [-0.11, 0.11].forEach(bx => {
              const bp = new THREE.Mesh(gp.backFlagP, bronzeTrimMat);
              bp.position.set(bx, hipY + 0.48, -0.17);
              bp.rotation.z = bx < 0 ? 0.34 : -0.34;
              const bf = new THREE.Mesh(gp.backFlagB, clothMat);
              bf.position.set(bx * 1.65, hipY + 0.56, -0.18);
              bf.rotation.z = bx < 0 ? 0.34 : -0.34;
              figureRoot.add(bp, bf);
            });
          }

          // 4. 精雕头部、发光双眸、眉庇与顿项护颊战盔
          const head = new THREE.Mesh(gp.head, skinMat);
          head.position.y = hipY + 0.49;
          const eyeL = new THREE.Mesh(gp.eyeDot, eyeGlowMat);
          eyeL.position.set(-0.036, hipY + 0.495, 0.095);
          const eyeR = new THREE.Mesh(gp.eyeDot, eyeGlowMat);
          eyeR.position.set(0.036, hipY + 0.495, 0.095);
          figureRoot.add(head, eyeL, eyeR);

          if (unit.unitClass === 'ninja') {
            const mask = new THREE.Mesh(gp.mask, clothMat);
            mask.position.y = hipY + 0.46;
            const bambooHat = new THREE.Mesh(gp.bambooHat, darkIronMat);
            bambooHat.position.y = hipY + 0.57;
            bambooHat.castShadow = true;
            figureRoot.add(mask, bambooHat);
          } else if (tier3D === 1) {
            const topknot = new THREE.Mesh(gp.topknot, darkIronMat);
            topknot.position.set(0, hipY + 0.60, -0.02);
            figureRoot.add(topknot);
          } else {
            const helmDome = new THREE.Mesh(gp.helmDome, tier3D >= 5 ? bronzeTrimMat : darkIronMat);
            helmDome.position.y = hipY + 0.51;
            const helmBrim = new THREE.Mesh(gp.helmBrim, bronzeTrimMat);
            helmBrim.rotation.x = Math.PI * 0.45;
            helmBrim.rotation.z = -Math.PI * 0.08;
            helmBrim.position.set(0, hipY + 0.525, 0.01);
            figureRoot.add(helmDome, helmBrim);
            // 双侧护颊甲片 (Cheekguards)
            [-0.095, 0.095].forEach(cx => {
              const cg = new THREE.Mesh(gp.cheekGrd, bronzeTrimMat);
              cg.position.set(cx, hipY + 0.47, 0.02);
              figureRoot.add(cg);
            });

            if (tier3D >= 3) {
              const crest = new THREE.Mesh(tier3D >= 4 ? gp.crestLg : gp.crestSm, tier3D >= 5 ? this.matPool.goldMetal : clothMat);
              crest.position.set(0, hipY + (tier3D >= 4 ? 0.70 : 0.67), -0.05);
              crest.rotation.x = -0.45;
              figureRoot.add(crest);
            }
            if (tier3D >= 5) {
              const godHalo = new THREE.Mesh(
                tier3D >= 6 ? gp.godHalo6 : gp.godHalo5,
                new THREE.MeshBasicMaterial({ color: tier3D >= 6 ? 0xfef08a : 0xf59e0b })
              );
              godHalo.position.set(0, hipY + 0.37, -0.15);
              figureRoot.add(godHalo);
              this.haloMeshes.push(godHalo);
            }
            if (unit.isBoss || tier3D >= 5) {
              [-0.085, 0.085].forEach(hx => {
                const horn = new THREE.Mesh(gp.horn, bronzeTrimMat);
                horn.position.set(hx, hipY + 0.63, 0.02);
                horn.rotation.z = hx > 0 ? -0.34 : 0.34;
                figureRoot.add(horn);
              });
            }
          }

          // 5. 左右双臂铁护腕与精雕名兵（含剑格、剑首、血槽、红缨枪穗、双刃钩戟）
          const leftArm = new THREE.Group();
          leftArm.position.set(-0.215, hipY + 0.32, 0);
          const lForearm = new THREE.Mesh(gp.forearm, darkIronMat);
          lForearm.position.set(0, -0.10, 0.06);
          lForearm.rotation.x = -0.65;
          const lBracer = new THREE.Mesh(gp.bracer, bronzeTrimMat);
          lBracer.position.set(0, -0.13, 0.08);
          lBracer.rotation.x = -0.65;
          leftArm.add(lForearm, lBracer);

          if (unit.id === 'ranmin') {
            const lPole = new THREE.Mesh(gp.poleLong, woodShaftMat);
            lPole.position.set(0, -0.10, 0.24);
            lPole.rotation.x = Math.PI * 0.38;
            const lTassel = new THREE.Mesh(gp.tassel, clothMat);
            lTassel.position.set(0, 0.03, 0.58);
            lTassel.rotation.x = -Math.PI * 0.62;
            const lTip = new THREE.Mesh(gp.spearTip, steelBladeMat);
            lTip.position.set(0, 0.08, 0.72);
            lTip.rotation.x = Math.PI * 0.38;
            leftArm.add(lPole, lTassel, lTip);
          } else if (unit.unitClass === 'sword') {
            const sheath = new THREE.Mesh(gp.sheath, woodShaftMat);
            sheath.position.set(0.03, -0.18, -0.02);
            sheath.rotation.x = 0.25;
            leftArm.add(sheath);
          }
          figureRoot.add(leftArm);

          const rightArm = new THREE.Group();
          rightArm.position.set(0.215, hipY + 0.32, 0);
          const rForearm = new THREE.Mesh(gp.forearm, darkIronMat);
          rForearm.position.set(0, -0.10, 0.08);
          rForearm.rotation.x = -0.75;
          const rBracer = new THREE.Mesh(gp.bracer, bronzeTrimMat);
          rBracer.position.set(0, -0.13, 0.10);
          rBracer.rotation.x = -0.75;
          rightArm.add(rForearm, rBracer);

          if (unit.unitClass === 'lancer' || unit.unitClass === 'cavalry' || unit.unitClass === 'berserker') {
            const pole = new THREE.Mesh(gp.poleLong, woodShaftMat);
            pole.position.set(0, -0.05, 0.26);
            pole.rotation.x = Math.PI * 0.36;
            const tassel = new THREE.Mesh(gp.tassel, clothMat);
            tassel.position.set(0, 0.12, 0.64);
            tassel.rotation.x = -Math.PI * 0.64;
            rightArm.add(pole, tassel);
            if (unit.weaponSub === 'axe' || (unit.name && unit.name.indexOf('斧') >= 0)) {
              const axeBlade = new THREE.Mesh(gp.axeBlade, steelBladeMat);
              axeBlade.position.set(0, 0.15, 0.70);
              rightArm.add(axeBlade);
            } else if ((unit.team === 'enemy' && unit.isBoss && unit.unitClass === 'berserker') || (unit.name && unit.name.indexOf('锤') >= 0)) {
              const maceHead = new THREE.Mesh(gp.maceHead, steelBladeMat);
              maceHead.position.set(0, 0.17, 0.74);
              rightArm.add(maceHead);
            } else {
              const spearTip = new THREE.Mesh(gp.spearTip, steelBladeMat);
              spearTip.position.set(0, 0.19, 0.78);
              spearTip.rotation.x = Math.PI * 0.36;
              rightArm.add(spearTip);
              if (unit.id === 'ranmin' || tier3D >= 4) {
                const crescent = new THREE.Mesh(gp.crescent, steelBladeMat);
                crescent.position.set(0.04, 0.13, 0.66);
                rightArm.add(crescent);
              }
            }
          } else if (unit.unitClass === 'archer') {
            const bowArc = new THREE.Mesh(gp.bowArc, bronzeTrimMat);
            bowArc.rotation.y = Math.PI / 2;
            bowArc.position.set(0, -0.06, 0.24);
            const bowString = new THREE.Mesh(gp.bowStr, steelBladeMat);
            bowString.position.set(0, -0.06, 0.24);
            const quiver = new THREE.Mesh(gp.quiver, woodShaftMat);
            quiver.position.set(0.10, hipY + 0.26, -0.18);
            quiver.rotation.z = -0.35;
            figureRoot.add(quiver);
            rightArm.add(bowArc, bowString);
          } else if (unit.unitClass === 'mage') {
            const staff = new THREE.Mesh(gp.staff, woodShaftMat);
            staff.position.set(0, 0.08, 0.16);
            staff.rotation.x = 0.22;
            const ringHalo = new THREE.Mesh(gp.staffRing, bronzeTrimMat);
            ringHalo.position.set(0, 0.53, 0.25);
            rightArm.add(staff, ringHalo);
          } else {
            const guard = new THREE.Mesh(gp.swGuard, bronzeTrimMat);
            guard.position.set(0, -0.14, 0.22);
            const pommel = new THREE.Mesh(gp.swPommel, bronzeTrimMat);
            pommel.position.set(0, -0.20, 0.08);
            const isDg = unit.unitClass === 'ninja';
            const blade = new THREE.Mesh(isDg ? gp.dgBlade : gp.swBlade, steelBladeMat);
            blade.position.set(0, -0.06, 0.22 + (isDg ? 0.21 : 0.32));
            blade.rotation.x = -0.22;
            rightArm.add(guard, pommel, blade);
            if (!isDg) {
              const groove = new THREE.Mesh(gp.swGroove, bronzeTrimMat);
              groove.position.set(0, -0.06, 0.48);
              groove.rotation.x = -0.22;
              rightArm.add(groove);
            }
          }
          figureRoot.add(rightArm);

          // 6. 3D 迎风翻卷织锦汉字大帅军旗
          const flagCharMap = { zuti: '祖', ranmin: '魏', liukun: '刘', hanqian: '韩', linong: '李', moying: '影', suruolan: '弓', gehong: '道' };
          const flagChar = flagCharMap[unit.id] || (isAlly ? '晋' : (unit.isBoss ? '帅' : '胡'));
          const flagPole = new THREE.Mesh(gp.flagPole, bronzeTrimMat);
          flagPole.position.set(-0.18, hipY + 0.53, -0.20);
          flagPole.rotation.z = 0.08;
          const finial = new THREE.Mesh(gp.finial, steelBladeMat);
          finial.position.set(-0.22, hipY + 1.15, -0.20);

          const flagGeo = new THREE.PlaneGeometry(0.36, 0.52, 6, 4);
          const flagMat = new THREE.MeshStandardMaterial({
            map: get3DBannerTexture(flagChar, isAlly, !!unit.isBoss),
            side: THREE.DoubleSide,
            roughness: 0.62,
            metalness: 0.18
          });
          const flagMesh = new THREE.Mesh(flagGeo, flagMat);
          flagMesh.position.set(-0.38, hipY + 0.83, -0.20);
          flagMesh.castShadow = true;
          figureRoot.add(flagPole, finial, flagMesh);

          const origPos = flagGeo.attributes.position.array.slice();
          this.wavingBanners.push({ geo: flagGeo, orig: origPos, phase: Math.random() * 6.28 });

          g.add(figureRoot);

          const hitH = unit.isMounted ? 1.44 : 1.18;
          const hitCyl = new THREE.Mesh(unit.isMounted ? gp.hitMounted : gp.hitFoot, this.matPool.hitInvisible);
          hitCyl.position.y = hitH * 0.5;
          g.add(hitCyl);

          const wp = this.gridToWorld(unit.x, unit.z);
          g.position.copy(wp);
          g.rotation.y = isAlly ? Math.PI : 0;
          g.userData = { unitUid: unit.uid, baseWorldY: wp.y, torso: chest, figureRoot, rightArm, legPivots, ring, ped: pedOuter, hitCyl, _actedApplied: false };
          g.traverse(obj => { obj.userData.unitUid = unit.uid; });
          this.scene.add(g);
          this.unitMeshes.set(unit.uid, g);
          this._hudDirty = true;
        },

        animateUnitMove(unit, fromX, fromZ, toX, toZ, onComplete) {
          const g = this.unitMeshes.get(unit.uid);
          if (!g || (fromX === toX && fromZ === toZ)) {
            this.updateUnitVisualState(unit);
            if (onComplete) onComplete();
            return;
          }
          const p0 = this.gridToWorld(fromX, fromZ);
          const p1 = this.gridToWorld(toX, toZ);
          g.rotation.y = Math.atan2(toX - fromX, toZ - fromZ);
          unit._movingAnim = true;
          const spd = (typeof getGameSpeed === 'function') ? getGameSpeed() : 1.0;
          const totalF = Math.max(6, Math.round(14 / spd));
          let f = 0;
          const step = () => {
            f++;
            const t = f / totalF;
            const ease = 1 - Math.pow(1 - t, 3);
            const hop = unit.unitClass === 'ninja' ? Math.sin(t * Math.PI) * 0.42 : Math.abs(Math.sin(t * Math.PI * 3)) * 0.12;
            g.position.set(
              p0.x + (p1.x - p0.x) * ease,
              p0.y + (p1.y - p0.y) * ease + hop,
              p0.z + (p1.z - p0.z) * ease
            );
            this._hudDirty = true;
            if (g.userData.legPivots) {
              g.userData.legPivots.forEach((lp, idx) => {
                lp.rotation.x = Math.sin(f * 1.15 + idx * Math.PI) * 0.58;
              });
            }
            if (f < totalF) {
              requestAnimationFrame(step);
            } else {
              unit._movingAnim = false;
              g.userData.baseWorldY = p1.y;
              if (g.userData.legPivots) {
                g.userData.legPivots.forEach((lp, idx) => { lp.rotation.x = idx % 2 === 0 ? 0.14 : -0.14; });
              }
              this.updateUnitVisualState(unit);
              if (onComplete) onComplete();
            }
          };
          requestAnimationFrame(step);
        },

        updateUnitVisualState(unit) {
          const g = this.unitMeshes.get(unit.uid);
          if (!g) return;
          const wp = this.gridToWorld(unit.x, unit.z);
          g.userData.baseWorldY = wp.y;
          if (!unit._movingAnim) g.position.copy(wp);
          if (g.userData.ring) {
            if (unit.uid === State.selectedUnitId) {
              g.userData.ring.material.color.setHex(0x38bdf8);
            } else if (unit.acted) {
              g.userData.ring.material.color.setHex(0x52525b);
            } else {
              g.userData.ring.material.color.setHex(unit.team === 'ally' ? 0xe2b866 : 0xef4444);
            }
          }
          if (g.userData.figureRoot && g.userData._actedApplied !== !!unit.acted) {
            g.userData._actedApplied = !!unit.acted;
            g.userData.figureRoot.traverse(child => {
              if (child.isMesh && child.material) {
                child.material.opacity = unit.acted ? 0.56 : 1.0;
                child.material.transparent = unit.acted;
              }
            });
          }
          this._hudDirty = true;
        },

        removeUnitMesh(uid) {
          const g = this.unitMeshes.get(uid);
          if (g) {
            this.scene.remove(g);
            this.unitMeshes.delete(uid);
          }
          const hItem = this.hudCache.get(uid);
          if (hItem && hItem.el && hItem.el.parentNode) {
            hItem.el.parentNode.removeChild(hItem.el);
          }
          this.hudCache.delete(uid);
          this._hudDirty = true;
        },

        refreshTileHighlights() {
          if (!this.highlightGroup) return;
          this.ensurePools();
          while (this.highlightGroup.children.length > 0) {
            this.highlightGroup.remove(this.highlightGroup.children[0]);
          }
          const planeGeo = this.geoPool.hlPlane;

          if (State.mode === 'move') {
            State.reachableTiles.forEach((_, key) => {
              const [gx, gz] = key.split(',').map(Number);
              const wp = this.gridToWorld(gx, gz);
              const m = new THREE.Mesh(planeGeo, this.matPool.hlMove);
              m.rotation.x = -Math.PI / 2;
              m.position.set(wp.x, wp.y + 0.025, wp.z);
              this.highlightGroup.add(m);
            });
          }

          if (State.mode === 'move' || State.mode === 'target_attack' || State.mode === 'target_skill') {
            const isHeal = State.mode === 'target_skill' && State.activeSkill && (State.activeSkill.type === 'heal' || State.activeSkill.type === 'mp_heal');
            const hMat = isHeal ? this.matPool.hlHeal : (State.mode === 'move' ? this.matPool.hlAtkSub : this.matPool.hlAtkMain);
            State.targetableTiles.forEach(key => {
              if (State.mode === 'move' && State.reachableTiles.has(key)) return;
              const [gx, gz] = key.split(',').map(Number);
              const wp = this.gridToWorld(gx, gz);
              const m = new THREE.Mesh(planeGeo, hMat);
              m.rotation.x = -Math.PI / 2;
              m.position.set(wp.x, wp.y + 0.03, wp.z);
              this.highlightGroup.add(m);
            });
          }

          // 3D 沙盘群攻波及范围高亮（橙金烈焰格 + 亮金瞄准环，直观展示群攻覆盖的每一格！）
          if (Array.isArray(State.aoePreviewTiles) && State.aoePreviewTiles.length > 0) {
            const isHealAoe = State.activeSkill && (State.activeSkill.type === 'heal' || State.activeSkill.type === 'mp_heal');
            const bMat = isHealAoe ? this.matPool.hlBlastHeal : this.matPool.hlBlast;
            State.aoePreviewTiles.forEach((pt, idx) => {
              const wp = this.gridToWorld(pt.x, pt.z);
              const bm = new THREE.Mesh(planeGeo, bMat);
              bm.rotation.x = -Math.PI / 2;
              bm.position.set(wp.x, wp.y + 0.042, wp.z);
              this.highlightGroup.add(bm);
              const br = new THREE.Mesh(this.geoPool.selRing, this.matPool.hlBlastRing);
              br.scale.setScalar(idx === 0 ? 1.02 : 0.82);
              br.rotation.x = -Math.PI / 2;
              br.position.set(wp.x, wp.y + 0.048, wp.z);
              this.highlightGroup.add(br);
            });
          }

          const sel = getUnitById(State.selectedUnitId);
          if (sel) {
            const wp = this.gridToWorld(sel.x, sel.z);
            const ring = new THREE.Mesh(this.geoPool.selRing, this.matPool.selRing);
            ring.rotation.x = -Math.PI / 2;
            ring.position.set(wp.x, wp.y + 0.035, wp.z);
            this.highlightGroup.add(ring);
          }
        },

        trigger3DShake(power = 0.28) {
          this.camShakePower = Math.max(this.camShakePower, power);
          this._hudDirty = true;
        },

        play3DLungeAndHit(attacker, defender, isCrit, onHitMoment) {
          const attMesh = this.unitMeshes.get(attacker.uid);
          const defMesh = this.unitMeshes.get(defender.uid);
          const startPos = this.gridToWorld(attacker.x, attacker.z);
          const targetPos = this.gridToWorld(defender.x, defender.z);
          const dirX = targetPos.x - startPos.x;
          const dirZ = targetPos.z - startPos.z;
          const len = Math.hypot(dirX, dirZ) || 1;
          const nx = dirX / len, nz = dirZ / len;
          if (attMesh) attMesh.rotation.y = Math.atan2(dirX, dirZ);

          const spd = (typeof getGameSpeed === 'function') ? getGameSpeed() : 1.0;
          const hitF = Math.max(4, Math.round(8 / spd));
          const endF = Math.max(10, Math.round(22 / spd));
          let f = 0;
          let triggered = false;
          const stepAnim = () => {
            f++;
            if (attMesh) {
              if (f <= hitF) {
                const p = f / hitF;
                attMesh.position.set(
                  startPos.x + nx * Math.min(0.68, len * 0.58) * p,
                  startPos.y + Math.sin(p * Math.PI) * 0.24,
                  startPos.z + nz * Math.min(0.68, len * 0.58) * p
                );
                if (attMesh.userData.rightArm) attMesh.userData.rightArm.rotation.x = -1.6 + p * 2.5;
              } else if (f <= endF) {
                const p = 1 - (f - hitF) / Math.max(1, endF - hitF);
                attMesh.position.set(
                  startPos.x + nx * Math.min(0.68, len * 0.58) * p,
                  startPos.y,
                  startPos.z + nz * Math.min(0.68, len * 0.58) * p
                );
                if (attMesh.userData.rightArm) attMesh.userData.rightArm.rotation.x = 0.9 * p;
              }
            }
            if (f === hitF && !triggered) {
              triggered = true;
              this.trigger3DShake(isCrit ? 0.42 : 0.22);
              if (onHitMoment) onHitMoment();
            }
            if (defMesh && f >= hitF && f <= endF) {
              const k = Math.sin(((f - hitF) / Math.max(1, endF - hitF)) * Math.PI);
              defMesh.position.set(
                targetPos.x + nx * 0.24 * k,
                targetPos.y,
                targetPos.z + nz * 0.24 * k
              );
            } else if (defMesh && f > endF) {
              defMesh.position.copy(targetPos);
            }
            this._hudDirty = true;
            if (f <= endF) requestAnimationFrame(stepAnim);
            else if (attMesh) {
              attMesh.position.copy(startPos);
              if (attMesh.userData.rightArm) attMesh.userData.rightArm.rotation.x = 0;
            }
          };
          requestAnimationFrame(stepAnim);
        },


        // 沙盘直接交战模式（关闭特写时）专属 3D 大范围群攻视觉演出：漫天火雨/落雷光柱/冰刺岩柱/横扫冲击波直接轰炸沙盘多格！
        play3DAoeSpectacle(attacker, defender, blastTiles, skill, onHitMoment) {
          const spd = (typeof getGameSpeed === 'function') ? getGameSpeed() : 1.0;
          const attMesh = this.unitMeshes.get(attacker.uid);
          const startPos = this.gridToWorld(attacker.x, attacker.z);
          const centerPos = this.gridToWorld(defender.x, defender.z);
          if (attMesh) {
            attMesh.rotation.y = Math.atan2(centerPos.x - startPos.x, centerPos.z - startPos.z);
          }

          const tiles = (Array.isArray(blastTiles) && blastTiles.length > 0) ? blastTiles : [{ x: defender.x, z: defender.z }];
          const elemColMap = { fire: 0xf97316, ice: 0x38bdf8, thunder: 0xc084fc, wind: 0x34d399, poison: 0xa3e635, blood: 0xef4444, star: 0xfacc15, holy: 0xfef08a, water: 0x38bdf8 };
          const colHex = (skill && elemColMap[skill.element]) ? elemColMap[skill.element] : 0xf59e0b;
          const at = (skill && skill.animType) ? skill.animType : '';

          const tempObjs = [];
          const hitF = Math.max(6, Math.round(14 / spd));
          const endF = Math.max(14, Math.round(28 / spd));

          const isSkyRain = (at === 'fire_arrow_rain' || at === 'crossbow_storm' || at === 'starfall_meteors' || at === 'flying_sword_array');
          const isSkyPillar = (at === 'heaven_thunder_fire' || at === 'holy_judgement');
          const isGroundSpire = (at === 'frost_glacier' || at === 'earth_tectonic');

          const projGeo = at === 'starfall_meteors' ? new THREE.DodecahedronGeometry(0.18) : new THREE.ConeGeometry(0.065, 0.55, 6);
          const projMat = new THREE.MeshBasicMaterial({ color: colHex });
          const pillarGeo = new THREE.CylinderGeometry(0.24, 0.28, 6.5, 10);
          const pillarMat = new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.82, depthWrite: false });
          const spireGeo = new THREE.ConeGeometry(0.26, 1.35, 6);
          const spireMat = new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 0.35, roughness: 0.25 });
          const waveGeo = new THREE.TorusGeometry(0.55, 0.06, 8, 28);
          const waveMat = new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.92, depthWrite: false });

          const drops = [];
          const spires = [];
          const pillars = [];
          let shockWave = null;

          if (isSkyRain) {
            tiles.forEach((pt, idx) => {
              const wp = this.gridToWorld(pt.x, pt.z);
              for (let k = 0; k < 2; k++) {
                const m = new THREE.Mesh(projGeo, projMat);
                m.rotation.x = Math.PI;
                const ox = (Math.random() - 0.5) * 0.35, oz = (Math.random() - 0.5) * 0.35;
                m.position.set(wp.x + ox - 1.2, wp.y + 5.2 + idx * 0.22 + k * 0.8, wp.z + oz - 0.8);
                this.vfxGroup.add(m);
                tempObjs.push(m);
                drops.push({ mesh: m, sx: m.position.x, sy: m.position.y, sz: m.position.z, tx: wp.x + ox, ty: wp.y + 0.2, tz: wp.z + oz });
              }
            });
          } else if (isSkyPillar) {
            tiles.forEach(pt => {
              const wp = this.gridToWorld(pt.x, pt.z);
              const pm = new THREE.Mesh(pillarGeo, pillarMat);
              pm.position.set(wp.x, wp.y + 3.2, wp.z);
              pm.scale.set(0.05, 1, 0.05);
              this.vfxGroup.add(pm);
              tempObjs.push(pm);
              pillars.push(pm);
            });
          } else if (isGroundSpire) {
            tiles.forEach(pt => {
              const wp = this.gridToWorld(pt.x, pt.z);
              const sm = new THREE.Mesh(spireGeo, spireMat);
              sm.position.set(wp.x, wp.y + 0.05, wp.z);
              sm.scale.set(1, 0.05, 1);
              this.vfxGroup.add(sm);
              tempObjs.push(sm);
              spires.push({ mesh: sm, baseY: wp.y });
            });
          } else {
            shockWave = new THREE.Mesh(waveGeo, waveMat);
            shockWave.rotation.x = Math.PI / 2;
            shockWave.position.set(centerPos.x, centerPos.y + 0.32, centerPos.z);
            this.vfxGroup.add(shockWave);
            tempObjs.push(shockWave);
          }

          // 找出所有处于群攻格内的敌方3D模型以便同步震动受击
          const hitEnemyMeshes = [];
          tiles.forEach(pt => {
            const u = getUnitAt(pt.x, pt.z);
            if (u && u.team !== attacker.team) {
              const gm = this.unitMeshes.get(u.uid);
              if (gm) hitEnemyMeshes.push({ mesh: gm, orig: this.gridToWorld(u.x, u.z) });
            }
          });

          let f = 0;
          let triggered = false;
          const step = () => {
            f++;
            const pPre = Math.min(1, f / hitF);
            const pPost = Math.max(0, (f - hitF) / Math.max(1, endF - hitF));

            if (attMesh) {
              const hop = f <= hitF ? Math.sin(pPre * Math.PI) * 0.32 : 0;
              attMesh.position.y = startPos.y + hop;
              if (attMesh.userData.rightArm) {
                attMesh.userData.rightArm.rotation.x = f <= hitF ? (-1.8 * pPre) : (-1.8 * (1 - pPost));
              }
            }

            drops.forEach(d => {
              const t = Math.min(1, f / hitF);
              d.mesh.position.set(
                d.sx + (d.tx - d.sx) * t,
                d.sy + (d.ty - d.sy) * t,
                d.sz + (d.tz - d.sz) * t
              );
              d.mesh.visible = f <= hitF + 2;
            });

            pillars.forEach(pm => {
              if (f >= hitF - 2) {
                const sc = f <= hitF + 3 ? 1.15 : Math.max(0.02, 1.15 * (1 - pPost));
                pm.scale.set(sc, 1, sc);
                pillarMat.opacity = Math.max(0, 0.88 * (1 - pPost));
              }
            });

            spires.forEach(sp => {
              if (f >= hitF - 1) {
                const grow = f <= hitF + 4 ? Math.min(1, (f - hitF + 2) / 4) : Math.max(0.02, 1 - pPost * 0.8);
                sp.mesh.scale.set(1, grow, 1);
                sp.mesh.position.y = sp.baseY + 0.62 * grow;
              }
            });

            if (shockWave) {
              const rScale = 0.4 + (f / endF) * (tiles.length > 5 ? 4.2 : 2.8);
              shockWave.scale.set(rScale, rScale, 1);
              waveMat.opacity = Math.max(0, 0.95 * (1 - f / endF));
            }

            if (f === hitF && !triggered) {
              triggered = true;
              this.trigger3DShake(0.46);
              tiles.forEach(pt => this.spawn3DBurst(pt.x, pt.z, colHex, false));
              if (onHitMoment) onHitMoment();
            }

            if (f >= hitF && f <= endF) {
              const jit = (1 - pPost) * 0.18;
              hitEnemyMeshes.forEach(hm => {
                hm.mesh.position.set(
                  hm.orig.x + (Math.random() - 0.5) * jit,
                  hm.orig.y,
                  hm.orig.z + (Math.random() - 0.5) * jit
                );
              });
            }

            this._hudDirty = true;
            if (f < endF) {
              requestAnimationFrame(step);
            } else {
              if (attMesh) {
                attMesh.position.copy(startPos);
                if (attMesh.userData.rightArm) attMesh.userData.rightArm.rotation.x = 0;
              }
              hitEnemyMeshes.forEach(hm => hm.mesh.position.copy(hm.orig));
              tempObjs.forEach(o => this.vfxGroup.remove(o));
              projGeo.dispose(); projMat.dispose();
              pillarGeo.dispose(); pillarMat.dispose();
              spireGeo.dispose(); spireMat.dispose();
              waveGeo.dispose(); waveMat.dispose();
            }
          };
          requestAnimationFrame(step);
        },

        spawn3DBurst(gx, gz, colorHex = 0xf59e0b, intense = false) {
          const wp = this.gridToWorld(gx, gz);
          const ringGeo = new THREE.RingGeometry(0.18, 0.42, 24);
          const ringMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.98, side: THREE.DoubleSide, depthWrite: false });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.rotation.x = -Math.PI / 2;
          ring.position.set(wp.x, wp.y + 0.12, wp.z);
          this.vfxGroup.add(ring);

          const glow = new THREE.Sprite(getGlowSpriteMaterial(colorHex));
          const baseG = intense ? 2.6 : 1.7;
          glow.scale.set(baseG, baseG, 1);
          glow.position.set(wp.x, wp.y + 0.65, wp.z);
          this.vfxGroup.add(glow);

          const cubes = [];
          const sparkCount = intense ? 16 : 10;
          const boxGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
          const cMatA = new THREE.MeshBasicMaterial({ color: 0xfef08a });
          const cMatB = new THREE.MeshBasicMaterial({ color: colorHex });
          for (let i = 0; i < sparkCount; i++) {
            const cube = new THREE.Mesh(boxGeo, i % 2 === 0 ? cMatA : cMatB);
            cube.position.set(wp.x, wp.y + 0.45, wp.z);
            const ang = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.35;
            const spd = 0.09 + Math.random() * 0.14;
            cubes.push({
              mesh: cube,
              vx: Math.cos(ang) * spd,
              vy: 0.13 + Math.random() * 0.15,
              vz: Math.sin(ang) * spd
            });
            this.vfxGroup.add(cube);
          }

          let frame = 0;
          const maxF = 18;
          const tick = () => {
            frame++;
            const r = frame / maxF;
            ring.scale.setScalar(1 + frame * 0.28);
            ringMat.opacity = Math.max(0, 1 - r);
            glow.scale.set(baseG * (1 + r * 0.6), baseG * (1 + r * 0.6), 1);
            cubes.forEach(c => {
              c.mesh.position.x += c.vx;
              c.mesh.position.y += c.vy;
              c.mesh.position.z += c.vz;
              c.vy -= 0.016;
              c.mesh.rotation.x += 0.24;
              c.mesh.scale.setScalar(Math.max(0.01, 1 - r));
            });
            if (frame < maxF) requestAnimationFrame(tick);
            else {
              this.vfxGroup.remove(ring, glow);
              cubes.forEach(c => this.vfxGroup.remove(c.mesh));
              ringGeo.dispose(); ringMat.dispose(); boxGeo.dispose(); cMatA.dispose(); cMatB.dispose();
            }
          };
          requestAnimationFrame(tick);
        },

        createWeatherSystem(weatherType) {
          const count = 160;
          const geo = new THREE.BufferGeometry();
          const positions = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 22;
            positions[i * 3 + 1] = Math.random() * 11;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
          }
          geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          const col = weatherType === 'snow' ? 0xe2e8f0 : (weatherType === 'embers' ? 0xff7b36 : 0x93c5fd);
          const mat = new THREE.PointsMaterial({
            color: col,
            size: weatherType === 'snow' ? 0.13 : 0.09,
            transparent: true,
            opacity: 0.72,
            depthWrite: false
          });
          this.weatherParticles = new THREE.Points(geo, mat);
          this.weatherParticles.userData = { weatherType };
          this.scene.add(this.weatherParticles);
        },

        rotateByStep(dir) {
          this.camYaw += dir * (Math.PI / 4);
          this.updateCameraTransform();
        },

        updateCameraTransform() {
          if (!this.camera) return;
          const pitch = State.camTopDown ? 1.35 : this.camPitch;
          const dist = this.camZoom;
          const horiz = Math.cos(pitch) * dist;
          const vert = Math.sin(pitch) * dist;
          this.camera.position.set(
            this.camTarget.x + Math.sin(this.camYaw) * horiz,
            vert,
            this.camTarget.z + Math.cos(this.camYaw) * horiz
          );
          this.camera.lookAt(this.camTarget.x, 0.35, this.camTarget.z);
          this._hudDirty = true;
        },

        focusOnGrid(gx, gz) {
          const wp = this.gridToWorld(gx, gz);
          this.camTarget.lerp(new THREE.Vector3(wp.x, 0, wp.z + 0.3), 0.68);
          this.updateCameraTransform();
        },

        bindPointerEvents(dom) {
          dom.addEventListener('contextmenu', (e) => e.preventDefault());

          dom.addEventListener('pointerdown', (e) => {
            SoundEngine.init();
            this.isDragging = true;
            this.dragMoved = false;
            this.dragButton = e.button;
            this.dragStart = { x: e.clientX, y: e.clientY };
          });

          window.addEventListener('pointermove', (e) => {
            if (!this.isDragging || !State.inBattle || State.cutinActive) return;
            const dx = e.clientX - this.dragStart.x;
            const dy = e.clientY - this.dragStart.y;
            if (Math.hypot(dx, dy) > 8) this.dragMoved = true;

            if (this.dragMoved) {
              if (this.dragButton === 2 || e.shiftKey || e.altKey) {
                State.camTopDown = false;
                const lbl = document.getElementById('camModeLabel');
                if (lbl) lbl.textContent = '立体沙盘';
                this.camYaw -= dx * 0.008;
                this.camPitch = Math.max(0.35, Math.min(1.36, this.camPitch + dy * 0.0065));
              } else {
                const factor = 0.016 * (this.camZoom / 12);
                const rx = -dx * Math.cos(this.camYaw) - dy * Math.sin(this.camYaw);
                const rz = dx * Math.sin(this.camYaw) - dy * Math.cos(this.camYaw);
                const limX = Math.max(8.5, State.gridW * 0.62);
                const limZ = Math.max(7.5, State.gridH * 0.62);
                this.camTarget.x = Math.max(-limX, Math.min(limX, this.camTarget.x + rx * factor));
                this.camTarget.z = Math.max(-limZ, Math.min(limZ, this.camTarget.z + rz * factor));
              }
              this.dragStart = { x: e.clientX, y: e.clientY };
              this.updateCameraTransform();
            }
          });

          window.addEventListener('pointerup', (e) => {
            if (!this.isDragging) return;
            const wasBtn = this.dragButton;
            this.isDragging = false;
            this.dragButton = -1;
            if (!this.dragMoved && wasBtn === 0 && e.target === dom && State.inBattle && !State.cutinActive) {
              this.handleCanvasTap(e);
            }
          });

          dom.addEventListener('wheel', (e) => {
            if (!State.inBattle || State.cutinActive) return;
            e.preventDefault();
            this.camZoom = Math.max(6.8, Math.min(26.5, this.camZoom + e.deltaY * 0.009));
            this.updateCameraTransform();
          }, { passive: false });
        },

        handleCanvasTap(e) {
          if (State.phase !== 'player') return;
          const rect = this.renderer.domElement.getBoundingClientRect();
          this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          this.raycaster.setFromCamera(this.mouse, this.camera);

          const pickFromUnits = (candidates) => {
            const groups = candidates.map(u => this.unitMeshes.get(u.uid)).filter(Boolean);
            if (groups.length === 0) return null;
            const uHits = this.raycaster.intersectObjects(groups, true);
            if (uHits.length > 0) {
              const uid = uHits[0].object.userData.unitUid;
              return getUnitById(uid);
            }
            return null;
          };

          if (State.mode === 'target_attack' || State.mode === 'target_skill') {
            const wantAlly = State.mode === 'target_skill' && State.activeSkill && (State.activeSkill.type === 'heal' || State.activeSkill.type === 'mp_heal');
            const validTargets = State.units.filter(u =>
              u.hp > 0 &&
              (wantAlly ? u.team === 'ally' : u.team === 'enemy') &&
              State.targetableTiles.has(`${u.x},${u.z}`)
            );
            const hitTarget = pickFromUnits(validTargets);
            if (hitTarget) {
              onGridClicked(hitTarget.x, hitTarget.z);
              return;
            }
          }

          if (State.mode === 'move') {
            const sel = getUnitById(State.selectedUnitId);
            if (sel) {
              const r = getUnitAttackRangeAt(sel, sel.x, sel.z);
              const inRangeEnemies = State.units.filter(u =>
                u.hp > 0 && u.team === 'enemy' &&
                (Math.abs(u.x - sel.x) + Math.abs(u.z - sel.z) >= r.min) &&
                (Math.abs(u.x - sel.x) + Math.abs(u.z - sel.z) <= r.max)
              );
              const hitEnemy = pickFromUnits(inRangeEnemies);
              if (hitEnemy) {
                onGridClicked(hitEnemy.x, hitEnemy.z);
                return;
              }
            }
          }

          if (State.mode === 'idle') {
            const hitAny = pickFromUnits(State.units.filter(u => u.hp > 0));
            if (hitAny) {
              onGridClicked(hitAny.x, hitAny.z);
              return;
            }
          }

          const hits = this.raycaster.intersectObjects(this.tileMeshes, false);
          if (hits.length > 0) {
            const { gx, gz } = hits[0].object.userData;
            onGridClicked(gx, gz);
          }
        },

        isBlockedByModal() {
          if (State.cutinActive) return true;
          const ids = ['campModal', 'promoModal', 'worldMapModal', 'chapterIntroModal', 'codexModal', 'resultModal'];
          for (let i = 0; i < ids.length; i++) {
            const el = document.getElementById(ids[i]);
            if (el && !el.classList.contains('hidden')) return true;
          }
          return false;
        },

        animate() {
          this.animId = requestAnimationFrame(() => this.animate());
          // 核心极速法则：一旦进入横版对战特写或打开全屏军帐/转职弹窗，立即100%挂起3D WebGL渲染，释放全部GPU给横版死斗！
          if (!State.inBattle || !this.renderer || !this.scene || !this.camera || this.isBlockedByModal()) return;

          const t = performance.now() * 0.001;

          for (let i = 0; i < this.waterTiles.length; i++) {
            const w = this.waterTiles[i];
            w.mesh.position.y = (w.baseH * 0.5) + Math.sin(t * 2.4 + w.phase) * 0.018;
          }

          for (let i = 0; i < this.fireLights.length; i++) {
            const f = this.fireLights[i];
            const sc = 1 + Math.sin(t * 8.5 + i) * 0.14;
            if (f.flame) f.flame.scale.set(sc * (f.baseScale === 0.52 ? 0.52 : 1), sc * (f.baseScale === 0.52 ? 0.58 : 1.12), sc * (f.baseScale === 0.52 ? 0.52 : 1));
            if (f.glow) f.glow.scale.set(f.baseScale * sc, f.baseScale * sc, 1);
          }

          for (let i = 0; i < this.haloMeshes.length; i++) {
            this.haloMeshes[i].rotation.z = t * 1.4;
          }

          for (let bIdx = 0; bIdx < this.wavingBanners.length; bIdx++) {
            const b = this.wavingBanners[bIdx];
            const pos = b.geo.attributes.position;
            const arr = pos.array;
            for (let i = 0; i < pos.count; i++) {
              const ox = b.orig[i * 3];
              const oy = b.orig[i * 3 + 1];
              const distFromPole = Math.max(0, 0.18 - ox);
              arr[i * 3 + 2] = Math.sin(t * 6.5 + distFromPole * 12 + oy * 3 + b.phase) * distFromPole * 0.36;
            }
            pos.needsUpdate = true;
          }

          this.unitMeshes.forEach((mesh, uid) => {
            const u = getUnitById(uid);
            if (u && !u.acted && !u._movingAnim) {
              mesh.position.y = (mesh.userData.baseWorldY || 0.32) + Math.sin(t * 2.8 + u.x) * 0.014;
            }
          });

          if (this.weatherParticles) {
            const posAttr = this.weatherParticles.geometry.attributes.position;
            const arr = posAttr.array;
            const wt = this.weatherParticles.userData.weatherType;
            const cnt = posAttr.count;
            for (let i = 0; i < cnt; i++) {
              const idx3 = i * 3;
              if (wt === 'embers') {
                arr[idx3 + 1] += 0.038;
                arr[idx3] += Math.sin(t + i) * 0.008;
                if (arr[idx3 + 1] > 10) arr[idx3 + 1] = 0.2;
              } else {
                arr[idx3 + 1] -= wt === 'snow' ? 0.048 : 0.15;
                arr[idx3] -= 0.015;
                if (arr[idx3 + 1] < 0) { arr[idx3 + 1] = 10; arr[idx3] = (Math.random() - 0.5) * 20; }
              }
            }
            posAttr.needsUpdate = true;
          }

          if (this.camShakePower > 0.005) {
            this.camera.position.x += (Math.random() - 0.5) * this.camShakePower;
            this.camera.position.y += (Math.random() - 0.5) * this.camShakePower;
            this.camShakePower *= 0.80;
            this._hudDirty = true;
          } else if (this.camShakePower > 0) {
            this.camShakePower = 0;
            this.updateCameraTransform();
          }

          this.renderer.render(this.scene, this.camera);
          syncUnitHudPositions();
        }
      };

      // -------------------- 7. 零重排 GPU translate3d 缓存式头顶血条与飘字 HUD --------------------
      function syncUnitHudPositions() {
        const layer = document.getElementById('unitHudLayer');
        if (!layer || !ThreeBoard.camera || !ThreeBoard.renderer) return;
        const dom = ThreeBoard.renderer.domElement;
        const w = dom.clientWidth;
        const h = dom.clientHeight;
        if (!w || !h) return;

        const cam = ThreeBoard.camera;
        const camHash = `${cam.position.x.toFixed(2)}_${cam.position.y.toFixed(2)}_${cam.position.z.toFixed(2)}_${w}_${h}`;
        const forceAll = ThreeBoard._hudDirty || camHash !== ThreeBoard._lastCamHash;
        if (!forceAll) return;
        ThreeBoard._hudDirty = false;
        ThreeBoard._lastCamHash = camHash;

        const v = ThreeBoard._tmpVec;
        for (let i = 0; i < State.units.length; i++) {
          const u = State.units[i];
          let item = ThreeBoard.hudCache.get(u.uid);
          if (u.hp <= 0) {
            if (item && item.el && item.el.parentNode) item.el.parentNode.removeChild(item.el);
            ThreeBoard.hudCache.delete(u.uid);
            continue;
          }
          if (!item) {
            const el = document.createElement('div');
            el.id = 'uhud_' + u.uid;
            el.className = 'unit-label flex flex-col items-center';
            el.innerHTML = `
              <div class="px-1.5 py-0.2 rounded bg-black/85 border text-[10px] font-bold whitespace-nowrap mb-0.5 flex items-center gap-1 ${u.team === 'ally' ? 'border-emerald-400/75 text-emerald-200' : (u.isBoss ? 'border-amber-400 text-amber-300' : 'border-rose-400/75 text-rose-200')}">
                ${u.isBoss ? '<span>👑</span>' : ''}<span>${u.name}</span>
              </div>
              <div class="w-12 h-1.5 bg-stone-950 rounded-full overflow-hidden border border-black/90">
                <div class="uhud-hp h-full ${u.team === 'ally' ? 'bg-emerald-400' : 'bg-rose-500'}" style="width:100%"></div>
              </div>
            `;
            layer.appendChild(el);
            item = { el, bar: el.querySelector('.uhud-hp'), lx: -9999, ly: -9999, lhp: -1, lact: null };
            ThreeBoard.hudCache.set(u.uid, item);
          }

          const g = ThreeBoard.unitMeshes.get(u.uid);
          if (g) v.copy(g.position);
          else ThreeBoard.gridToWorld(u.x, u.z, v);
          v.y += u.isMounted ? 1.15 : 0.94;
          v.project(cam);

          if (v.z > 1) {
            if (item.lact !== 'hidden') { item.el.style.opacity = '0'; item.lact = 'hidden'; }
          } else {
            const sx = (v.x * 0.5 + 0.5) * w;
            const sy = (-v.y * 0.5 + 0.5) * h;
            if (Math.abs(sx - item.lx) > 0.2 || Math.abs(sy - item.ly) > 0.2) {
              item.lx = sx; item.ly = sy;
              item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
            }
            const opKey = u.acted ? '0.60' : '1';
            if (item.lact !== opKey) {
              item.lact = opKey;
              item.el.style.opacity = opKey;
            }
            const hpPct = Math.max(0, Math.min(100, Math.round((u.hp / u.maxHp) * 100)));
            if (item.lhp !== hpPct && item.bar) {
              item.lhp = hpPct;
              item.bar.style.width = hpPct + '%';
            }
          }
        }
      }

      function spawnFloatingText(gx, gz, text, colorClass = 'text-amber-300 text-xl') {
        const layer = document.getElementById('unitHudLayer');
        if (!layer || !ThreeBoard.camera || !ThreeBoard.renderer) return;
        const w = ThreeBoard.renderer.domElement.clientWidth;
        const h = ThreeBoard.renderer.domElement.clientHeight;
        const wp = ThreeBoard.gridToWorld(gx, gz);
        wp.y += 0.92;
        wp.project(ThreeBoard.camera);
        const sx = (wp.x * 0.5 + 0.5) * w;
        const sy = (-wp.y * 0.5 + 0.5) * h;

        const div = document.createElement('div');
        div.className = 'floating-dmg ' + colorClass;
        div.style.left = sx.toFixed(1) + 'px';
        div.style.top = sy.toFixed(1) + 'px';
        div.textContent = text;
        layer.appendChild(div);
        setTimeout(() => { if (div.parentNode) div.parentNode.removeChild(div); }, 950);
      }
