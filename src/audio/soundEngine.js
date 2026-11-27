// -------------------- 2. Web Audio API 古风战鼓五声交响合成器 + 专属兵器/火攻/雷电音效 --------------------
      const SoundEngine = {
        ctx: null,
        enabled: true,
        bgmTimer: null,
        bgmStep: 0,
        mode: 'title',
        init() {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
        },
        toggle() {
          this.enabled = !this.enabled;
          if (this.enabled) {
            this.init();
            this.startBgm(this.mode);
          } else {
            this.stopBgm();
          }
          updateAudioUI();
        },
        playDrum(freq = 68, dur = 0.28, vol = 0.24) {
          if (!this.enabled || !this.ctx) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq * 1.6, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + dur);
          gain.gain.setValueAtTime(vol, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + dur);
        },
        playPluck(freq = 220, dur = 0.65, vol = 0.08, type = 'triangle') {
          if (!this.enabled || !this.ctx) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(freq * 4.5, now);
          filter.frequency.exponentialRampToValueAtTime(freq * 1.1, now + dur);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(vol, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + dur);
        },
        makeDistortionCurve(amount = 28) {
          const n = 256, curve = new Float32Array(n);
          for (let i = 0; i < n; i++) {
            const x = (i * 2) / n - 1;
            curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
          }
          return curve;
        },
        playSfx(kind) {
          if (!this.enabled) return;
          this.init();
          if (!this.ctx) return;
          const now = this.ctx.currentTime;
          if (kind === 'select') {
            this.playPluck(523.25, 0.16, 0.09, 'sine');
          } else if (kind === 'step') {
            this.playDrum(95, 0.11, 0.15);
          } else if (kind === 'unsheathe') {
            [1850, 2960, 4420].forEach((f, idx) => {
              const osc = this.ctx.createOscillator();
              const g = this.ctx.createGain();
              osc.type = idx === 0 ? 'sawtooth' : 'sine';
              osc.frequency.setValueAtTime(f * 0.72, now);
              osc.frequency.exponentialRampToValueAtTime(f * 1.38, now + 0.16);
              g.gain.setValueAtTime(0.11 / (idx + 1), now);
              g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
              osc.connect(g); g.connect(this.ctx.destination);
              osc.start(now); osc.stop(now + 0.22);
            });
          } else if (kind === 'resheath') {
            this.playDrum(165, 0.08, 0.22);
            this.playPluck(2750, 0.18, 0.10, 'triangle');
          } else if (kind === 'bow_draw') {
            // 战弓牛筋弓弦拉满紧绷声
            const osc = this.ctx.createOscillator();
            const flt = this.ctx.createBiquadFilter();
            const g = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(115, now);
            osc.frequency.linearRampToValueAtTime(210, now + 0.18);
            flt.type = 'bandpass';
            flt.frequency.value = 520;
            g.gain.setValueAtTime(0.09, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.20);
            osc.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            osc.start(now); osc.stop(now + 0.20);
          } else if (kind === 'arrow') {
            // 弓弦“嘣”地震响 + 羽箭尖锐破空呼啸声
            this.playPluck(780, 0.13, 0.18, 'triangle');
            const len = Math.floor(this.ctx.sampleRate * 0.18);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = 'bandpass';
            flt.Q.value = 4.2;
            flt.frequency.setValueAtTime(1500, now);
            flt.frequency.exponentialRampToValueAtTime(3200, now + 0.06);
            flt.frequency.exponentialRampToValueAtTime(680, now + 0.18);
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.26, now);
            g.gain.exponentialRampToValueAtTime(0.008, now + 0.18);
            src.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            src.start(now);
          } else if (kind === 'arrow_hit') {
            // 箭簇“噗嗤”钉入铁甲木盾声（绝不混用刀剑挥砍声！）
            this.playDrum(150, 0.12, 0.36);
            const len = Math.floor(this.ctx.sampleRate * 0.09);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = 'highpass';
            flt.frequency.value = 900;
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.28, now);
            g.gain.exponentialRampToValueAtTime(0.008, now + 0.09);
            src.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            src.start(now);
          } else if (kind === 'dagger_stab') {
            // 短刀匕首近身迅捷“嗤！嗤！”连戳入肉声
            this.playDrum(175, 0.09, 0.28);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(3200, now);
            osc.frequency.exponentialRampToValueAtTime(980, now + 0.09);
            g.gain.setValueAtTime(0.14, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            osc.connect(g); g.connect(this.ctx.destination);
            osc.start(now); osc.stop(now + 0.09);
          } else if (kind === 'spear_thrust') {
            // 长枪破甲“嘭—铮！”穿刺声
            this.playDrum(120, 0.18, 0.42);
            [1420, 2380].forEach((f, idx) => {
              const osc = this.ctx.createOscillator();
              const g = this.ctx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(f, now);
              osc.frequency.exponentialRampToValueAtTime(f * 0.62, now + 0.16);
              g.gain.setValueAtTime(0.16 / (idx + 1), now);
              g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
              osc.connect(g); g.connect(this.ctx.destination);
              osc.start(now); osc.stop(now + 0.16);
            });
          } else if (kind === 'heavy_smash') {
            // 重戟/巨斧/铁锤轰击地面沉闷巨响
            this.playDrum(52, 0.38, 0.55);
            this.playSfx('crit');
          } else if (kind === 'fire_roar') {
            // 烈焰爆燃与漫天火海呼啸声
            this.playDrum(58, 0.48, 0.42);
            const len = Math.floor(this.ctx.sampleRate * 0.52);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) {
              const env = i < len * 0.15 ? (i / (len * 0.15)) : Math.exp(-(i - len * 0.15) / (len * 0.38));
              d[i] = (Math.random() * 2 - 1) * env;
            }
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = 'bandpass';
            flt.Q.value = 1.4;
            flt.frequency.setValueAtTime(240, now);
            flt.frequency.linearRampToValueAtTime(680, now + 0.18);
            flt.frequency.exponentialRampToValueAtTime(190, now + 0.52);
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.42, now);
            g.gain.exponentialRampToValueAtTime(0.01, now + 0.52);
            src.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            src.start(now);
          } else if (kind === 'smoke_vanish') {
            // 忍者烟玉“嘭！”爆烟隐身声
            this.playDrum(110, 0.14, 0.30);
            const len = Math.floor(this.ctx.sampleRate * 0.18);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = 'lowpass';
            flt.frequency.value = 720;
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.28, now);
            g.gain.exponentialRampToValueAtTime(0.008, now + 0.18);
            src.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            src.start(now);
          } else if (kind === 'dragon_roar') {
            // 朱龙噬天咆哮怒吼声
            this.playSfx('fire_roar');
            [92, 138, 184].forEach((f, idx) => {
              const osc = this.ctx.createOscillator();
              const sh = this.ctx.createWaveShaper();
              sh.curve = this.makeDistortionCurve(36);
              const g = this.ctx.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(f, now);
              osc.frequency.linearRampToValueAtTime(f * 1.45, now + 0.22);
              osc.frequency.exponentialRampToValueAtTime(f * 0.55, now + 0.68);
              g.gain.setValueAtTime(0.18 / (idx + 1), now);
              g.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
              osc.connect(sh); sh.connect(g); g.connect(this.ctx.destination);
              osc.start(now); osc.stop(now + 0.68);
            });
          } else if (kind === 'whoosh') {
            const len = Math.floor(this.ctx.sampleRate * 0.16);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = 'bandpass';
            flt.Q.value = 2.2;
            flt.frequency.setValueAtTime(320, now);
            flt.frequency.exponentialRampToValueAtTime(1450, now + 0.07);
            flt.frequency.exponentialRampToValueAtTime(260, now + 0.16);
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.24, now);
            g.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
            src.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            src.start(now);
          } else if (kind === 'clash') {
            [2480, 3720, 5120].forEach((freq, i) => {
              const osc = this.ctx.createOscillator();
              const g = this.ctx.createGain();
              osc.type = i === 0 ? 'sawtooth' : 'square';
              osc.frequency.setValueAtTime(freq, now);
              osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.22);
              g.gain.setValueAtTime(0.14 / (i + 1), now);
              g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
              osc.connect(g); g.connect(this.ctx.destination);
              osc.start(now); osc.stop(now + 0.22);
            });
            this.playDrum(135, 0.14, 0.22);
          } else if (kind === 'slash' || kind === 'crit' || kind === 'light_slash') {
            const isCrit = kind === 'crit';
            const isLight = kind === 'light_slash';
            const dur = isCrit ? 0.36 : (isLight ? 0.16 : 0.25);

            const subOsc = this.ctx.createOscillator();
            const shaper = this.ctx.createWaveShaper();
            shaper.curve = this.makeDistortionCurve(isCrit ? 48 : 24);
            const subGain = this.ctx.createGain();
            subOsc.type = isCrit ? 'triangle' : 'sine';
            subOsc.frequency.setValueAtTime(isCrit ? 195 : 155, now);
            subOsc.frequency.exponentialRampToValueAtTime(isCrit ? 28 : 36, now + dur);
            subGain.gain.setValueAtTime(isCrit ? 0.55 : (isLight ? 0.28 : 0.42), now);
            subGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
            subOsc.connect(shaper); shaper.connect(subGain); subGain.connect(this.ctx.destination);
            subOsc.start(now); subOsc.stop(now + dur);

            const bufSize = Math.floor(this.ctx.sampleRate * dur);
            const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufSize; i++) {
              const env = i < bufSize * 0.08 ? 1.0 : Math.exp(-(i - bufSize * 0.08) / (bufSize * 0.22));
              data[i] = (Math.random() * 2 - 1) * env;
            }
            const noise = this.ctx.createBufferSource();
            noise.buffer = buffer;
            const band = this.ctx.createBiquadFilter();
            band.type = 'peaking';
            band.frequency.value = isCrit ? 1650 : 1150;
            band.gain.value = 10;
            const ng = this.ctx.createGain();
            ng.gain.setValueAtTime(isCrit ? 0.42 : (isLight ? 0.2 : 0.3), now);
            ng.gain.exponentialRampToValueAtTime(0.008, now + dur);
            noise.connect(band); band.connect(ng); ng.connect(this.ctx.destination);
            noise.start(now);

            [1960, isCrit ? 3120 : 2680].forEach((f, idx) => {
              const mOsc = this.ctx.createOscillator();
              const mg = this.ctx.createGain();
              mOsc.type = 'sawtooth';
              mOsc.frequency.setValueAtTime(f, now);
              mOsc.frequency.exponentialRampToValueAtTime(f * 0.55, now + (isCrit ? 0.32 : 0.15));
              mg.gain.setValueAtTime((isCrit ? 0.16 : 0.09) / (idx + 1), now);
              mg.gain.exponentialRampToValueAtTime(0.001, now + (isCrit ? 0.32 : 0.15));
              mOsc.connect(mg); mg.connect(this.ctx.destination);
              mOsc.start(now); mOsc.stop(now + (isCrit ? 0.32 : 0.15));
            });
          } else if (kind === 'thunder') {
            this.playSfx('crit');
            [180, 360, 720].forEach((f, i) => {
              setTimeout(() => this.playPluck(f, 0.35, 0.16, 'sawtooth'), i * 35);
            });
          } else if (kind === 'heal') {
            [440, 554.37, 659.25, 880].forEach((f, idx) => {
              setTimeout(() => this.playPluck(f, 0.45, 0.09, 'sine'), idx * 65);
            });
          } else if (kind === 'skill') {
            this.playDrum(44, 0.65, 0.48);
            [220, 329.63, 440, 659.25].forEach((f, idx) => {
              setTimeout(() => this.playPluck(f, 0.7, 0.16, 'sawtooth'), idx * 45);
            });
          } else if (kind === 'victory') {
            [293.66, 349.23, 440, 587.33].forEach((f, idx) => {
              setTimeout(() => this.playPluck(f, 0.8, 0.15, 'triangle'), idx * 140);
            });
          }
        },
        startBgm(mode = 'battle') {
          this.mode = mode;
          this.stopBgm();
          if (!this.enabled) return;
          this.init();
          const scale = [146.83, 174.61, 196.00, 220.00, 261.63, 293.66, 349.23, 440.00];
          const motifBattle = [0, 3, 5, 4, 3, 2, 0, 1, 3, 5, 6, 5, 3, 4, 2, 0];
          const interval = mode === 'battle' ? 380 : 520;
          this.bgmTimer = setInterval(() => {
            if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
            const s = this.bgmStep % 16;
            if (s % 4 === 0) this.playDrum(58, 0.34, mode === 'battle' ? 0.13 : 0.08);
            if (mode === 'battle' && (s % 4 === 2 || s === 15)) this.playDrum(86, 0.15, 0.07);
            if (s % 2 === 0 || s === 7 || s === 13) {
              const note = scale[motifBattle[s]];
              this.playPluck(note, 0.72, 0.055, 'triangle');
            }
            this.bgmStep++;
          }, interval);
        },
        stopBgm() {
          if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
          }
        }
      };

      function updateAudioUI() {
        const txt = SoundEngine.enabled ? '雅乐 · 鸣' : '雅乐 · 寂';
        const lbl = document.getElementById('titleAudioLabel');
        if (lbl) lbl.textContent = txt;
        const bBtn = document.getElementById('btnBattleAudio');
        if (bBtn) bBtn.style.opacity = SoundEngine.enabled ? '1' : '0.5';
      }
