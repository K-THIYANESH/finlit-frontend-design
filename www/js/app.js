const app = {
    state: {
        username: "",
        money: 5000,
        debt: 0,
        safety: 90,
        savings: 1000,
        stress: 10,
        health: 100,
        currentScenarioIndex: 0,
        currentSlideIndex: 0,
        activeTrack: null,
        completedLevels: [],
        typewriterActive: false,
        audioEnabled: true
    },

    init() {
        this.loadState();
        if (this.state.username) {
            this.switchScreen('loading');
            this.startLoading();
        } else {
            this.switchScreen('auth');
        }
        this.spawnDecorations();
        this.initMouseGlow();
        this.updateAudioUI();
        this.initFinBot();
    },

    initMouseGlow() {
        const glow = document.getElementById('mouse-glow');
        if (!glow) return;
        const colors = ['rgba(255, 255, 255, 0.05)', 'rgba(50, 50, 50, 0.05)'];
        let colorIndex = 0;

        window.addEventListener('mousemove', (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        });

        setInterval(() => {
            colorIndex = (colorIndex + 1) % colors.length;
            glow.style.background = `radial-gradient(circle, ${colors[colorIndex]}, transparent 70%)`;
        }, 3000);
    },

    saveState() {
        localStorage.setItem('finsquad_state', JSON.stringify(this.state));
    },

    loadState() {
        const saved = localStorage.getItem('finsquad_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            this.state = { ...this.state, ...parsed };
        }
    },

    clearState() {
        if (confirm("REBOOT SYSTEM? ALL MISSION DATA WILL BE WIPED.")) {
            localStorage.removeItem('finsquad_state');
            location.reload();
        }
    },

    openVault() {
        const container = document.querySelector('.vault-container');
        if (container) {
            container.classList.add('vault-open');
            // Visual feedback for interaction
            const key = document.getElementById('vault-key');
            if (key) key.style.transform = 'scale(0.8) rotate(90deg)';
        }
    },

    finishAuth() {
        const input = document.getElementById('username-input');
        // Accept any input as an "access code" but we stay generic in UI
        if (!input.value.trim()) return this.triggerShake();

        // Ensure vault is opened first for animation
        this.openVault();

        this.state.username = "AGENT"; // Neutralize
        this.saveState();

        setTimeout(() => {
            this.switchScreen('loading');
            this.startLoading();
        }, 1000); // Wait for vault animation
    },

    startLoading() {
        let p = 0;
        const tips = [
            "SECURE CHANNELS ESTABLISHED...",
            "DECRYPTING TREASURY DATA...",
            "ALLOCATING RESOURCES...",
            "CALIBRATING MARKET SENSORS...",
            "FINSQUAD ACCESS GRANTED."
        ];
        const tipEl = document.getElementById('loading-tip');

        const i = setInterval(() => {
            p += 2;
            const bar = document.getElementById('loading-bar');
            if (bar) bar.style.width = p + '%';
            if (p % 20 === 0 && tipEl) tipEl.innerText = tips[Math.floor(p / 20) % tips.length];

            if (p >= 100) {
                clearInterval(i);
                setTimeout(() => this.switchScreen('home'), 500);
            }
        }, 30);
    },

    switchScreen(id) {
        // STRICT HUD VISIBILITY: Only on game screen
        const hud = document.getElementById('global-hud');
        if (id === 'game') {
            hud.classList.remove('hidden');
        } else {
            hud.classList.add('hidden');
        }

        const ticker = document.getElementById('tips-ticker');
        if (id === 'home' || id === 'map') ticker.classList.remove('hidden');
        else ticker.classList.add('hidden');

        // FINBOT VISIBILITY: Hide completely during game
        const finbot = document.getElementById('finbot-container');
        if (id === 'game') {
            finbot.classList.add('hidden');
        } else if (id === 'home' || id === 'map' || id === 'loading' || id === 'auth') {
            finbot.classList.remove('hidden');
        } else {
            finbot.classList.add('hidden');
        }

        this.state.currentScreen = id; // Track current screen for Intel

        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(`screen-${id}`);
        if (target) {
            target.classList.add('active');

            if (id === 'home') {
                const salute = ["NAMASTE", "HELLO", "WELCOME", "PROTOCOL ACTIVE"][Math.floor(Math.random() * 4)];
                const greeting = document.getElementById('home-greeting');
                if (greeting) greeting.innerText = salute;
            }

            this.updateHUD();
            if (id === 'map') this.renderMap();
        }
    },

    toggleAudio() {
        this.state.audioEnabled = !this.state.audioEnabled;
        this.saveState();
        this.updateAudioUI();
    },

    updateAudioUI() {
        const thumb = document.getElementById('audio-toggle-thumb');
        const icon = document.getElementById('audio-icon');
        const btn = document.getElementById('btn-toggle-audio');

        if (thumb && icon && btn) {
            if (this.state.audioEnabled) {
                thumb.style.left = 'calc(100% - 1.75rem)';
                icon.innerText = 'volume_up';
                btn.classList.add('bg-primary/40');
                btn.classList.remove('bg-white/10');
            } else {
                thumb.style.left = '0.25rem';
                icon.innerText = 'volume_off';
                btn.classList.remove('bg-primary/40');
                btn.classList.add('bg-white/10');
            }
        }
    },

    showSettings() {
        document.getElementById('overlay-settings').classList.remove('hidden');
    },

    hideSettings() {
        document.getElementById('overlay-settings').classList.add('hidden');
    },

    initFinBot() {
        const bot = document.getElementById('finbot-container');
        if (!bot) return;

        // Initial Position
        bot.style.right = '5%';
        bot.style.bottom = '15%';

        setInterval(() => this.updateFinBot(), 7000);
    },

    updateFinBot() {
        const bot = document.getElementById('finbot-container');
        const svg = document.getElementById('finbot-eyes-svg');
        const bubble = document.getElementById('finbot-bubble');
        const dock = document.getElementById('decision-dock');

        // Hide during decisions
        if (dock && !dock.classList.contains('hidden')) {
            bot.classList.add('hidden');
            return;
        }

        if (!bot || !svg || !bubble || bot.classList.contains('hidden')) return;

        // Vanishing Transition
        bot.classList.add('bot-vanished');

        setTimeout(() => {
            // Picking a random edge: Top, Bottom, Left (right=90%), Right (right=5%)
            const edges = ['top', 'bottom', 'left', 'right'];
            const edge = edges[Math.floor(Math.random() * edges.length)];

            if (edge === 'top') {
                bot.style.right = `${Math.random() * 80 + 10}%`;
                bot.style.bottom = '85%';
            } else if (edge === 'bottom') {
                bot.style.right = `${Math.random() * 80 + 10}%`;
                bot.style.bottom = '12%';
            } else if (edge === 'left') {
                bot.style.right = '85%';
                bot.style.bottom = `${Math.random() * 60 + 20}%`;
            } else {
                bot.style.right = '4%';
                bot.style.bottom = `${Math.random() * 60 + 20}%`;
            }

            bot.classList.remove('bot-vanished');
        }, 600);

        // Contextual Intel
        const screenIntel = {
            loading: "INITIALIZING SYSTEMS... STAND BY.",
            auth: "ACCESSING VAULT... IDENTITY VERIFIED.",
            home: "MISSION HUB ACTIVE. SELECT TRAINING PATH.",
            map: "MAPPING JOURNEY... PATH IDENTIFIED.",
            game: "SCENARIO DETECTED. ANALYZE CAREFULLY.",
            guide: "MASTERY ACHIEVED. RETURNING TO HUB.",
            moral: "LESSON LEARNED. MISSION SUCCESS."
        };

        // Eye Behaviors
        const behaviors = ['bot-eyes-happy', 'bot-eyes-stare', 'bot-eyes-goofy'];
        const behavior = behaviors[Math.floor(Math.random() * behaviors.length)];

        // Reset classes and apply new one
        svg.classList.remove('bot-eyes-happy', 'bot-eyes-stare', 'bot-eyes-goofy', 'bot-eyes-blink');
        svg.classList.add(behavior);

        // Dynamic messaging (randomly show intel or greetings)
        const intel = screenIntel[this.state.currentScreen] || "SYSTEM SECURE.";
        bubble.innerText = intel;

        // Interaction sequence (Blink halfway)
        bubble.style.opacity = '1';
        bubble.style.transform = 'translateY(0)';

        setTimeout(() => {
            svg.classList.remove(behavior);
            svg.classList.add('bot-eyes-blink');
        }, 2500);

        setTimeout(() => {
            bubble.style.opacity = '0';
            bubble.style.transform = 'translateY(2px)';
            svg.classList.remove('bot-eyes-blink');
        }, 4000);
    },

    goHome() { this.switchScreen('home'); },

    startTrack(t) {
        this.state.activeTrack = t;
        this.saveState();
        this.switchScreen('map');
    },

    spawnDecorations() {
        const layer = document.getElementById('decor-layer');
        if (!layer) return;
        layer.innerHTML = '';
        const icons = ['lock_open', 'shield', 'key', 'verified', 'monitoring', 'currency_rupee'];
        const colors = ['rgba(255,255,255,0.2)', 'rgba(25, 230, 94, 0.2)'];

        for (let i = 0; i < 20; i++) {
            const icon = document.createElement('span');
            icon.className = 'material-symbols-outlined floating-decor';
            icon.innerText = icons[Math.floor(Math.random() * icons.length)];
            icon.style.left = Math.random() * 100 + 'vw';
            icon.style.top = Math.random() * 100 + 'vh';
            icon.style.color = colors[Math.floor(Math.random() * colors.length)];
            icon.style.fontSize = '20px';

            const duration = Math.random() * 40 + 20;
            const delay = Math.random() * -100;
            icon.style.animation = `floatRandom ${duration}s infinite ease-in-out ${delay}s`;

            layer.appendChild(icon);
        }
    },

    renderMap() {
        const container = document.getElementById('map-levels-container');
        if (!container) return;
        container.innerHTML = '';

        const trackData = appData[this.state.activeTrack];
        container.appendChild(this.createMilestone('account_balance', 'BANK DISTRICT', 'INSTITUTIONAL SUPPORT'));

        trackData.forEach((level, index) => {
            const isCompleted = this.state.completedLevels.includes(level.id);
            const isLocked = index > 0 && !this.state.completedLevels.includes(trackData[index - 1].id);

            const xOffset = Math.sin(index * 2.8) * (window.innerWidth < 640 ? 80 : 160);

            const nodeWrap = document.createElement('div');
            nodeWrap.className = `flex flex-col items-center gap-2 relative mb-32`;
            nodeWrap.style.transform = `translateX(${xOffset}px)`;
            nodeWrap.style.zIndex = index + 10;

            nodeWrap.innerHTML = `
                <div class="node-ripple"></div>
                <button onclick="app.startLevel(${index})" 
                    class="map-node rainbow-border ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''} active:scale-95"
                    ${isLocked ? 'disabled' : ''}>
                    <span class="material-symbols-outlined text-whitesmoke text-4xl">
                        ${isCompleted ? 'check' : (isLocked ? 'lock' : 'play_arrow')}
                    </span>
                </button>
                <div class="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 drop-shadow-lg">${level.season}</div>
            `;

            if (index < trackData.length - 1) {
                const nextXOffset = Math.sin((index + 1) * 2.8) * (window.innerWidth < 640 ? 80 : 160);
                const connector = document.createElement('div');
                const isNextUnlocked = isCompleted;
                connector.className = `path-connector ${isNextUnlocked ? 'path-active' : 'path-pending'}`;

                const vDist = 120;
                const dist = Math.sqrt(Math.pow(vDist, 2) + Math.pow(nextXOffset - xOffset, 2));
                const angle = Math.atan2(nextXOffset - xOffset, vDist) * (180 / Math.PI);

                connector.style.height = dist + 'px';
                connector.style.top = '40px';
                connector.style.left = '40px';
                connector.style.transform = `rotate(${angle}deg)`;
                nodeWrap.appendChild(connector);
            }

            container.appendChild(nodeWrap);
        });

        container.appendChild(this.createMilestone('medical_services', 'HEALTH CENTRE', 'EMERGENCY READINESS'));
        this.init3DTilt();
    },

    init3DTilt() {
        document.querySelectorAll('.card-3d').forEach(card => {
            card.onmousemove = (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (centerY - y) / 10;
                const rotateY = (x - centerX) / 10;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            };
            card.onmouseleave = () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            };
        });
    },

    createMilestone(icon, title, desc) {
        const div = document.createElement('div');
        div.className = 'map-milestone glass-panel p-6 w-[90%]';
        div.innerHTML = `
            <span class="material-symbols-outlined milestone-icon text-5xl text-white/20">${icon}</span>
            <div class="text-center mt-3">
                <h4 class="text-xs font-black uppercase tracking-tighter text-white">${title}</h4>
                <p class="text-[9px] opacity-40 font-bold uppercase mt-1 italic">${desc}</p>
            </div>
        `;
        return div;
    },

    startLevel(index) {
        this.state.currentScenarioIndex = index;
        this.state.currentSlideIndex = 0;
        this.switchScreen('game');
        this.showScenario();
    },

    updateHUD(prevValues = {}) {
        const els = {
            m: document.getElementById('stat-money'),
            d: document.getElementById('stat-debt'),
            sav: document.getElementById('stat-savings'),
            str: document.getElementById('stat-stress'),
            h: document.getElementById('stat-health'),
            gauge: document.getElementById('health-gauge-bar')
        };
        const newVals = { ...this.state };

        const updateEl = (el, val, diffLabel, color) => {
            if (!el) return;
            el.innerText = typeof val === 'number' ? `₹${val.toLocaleString()}` : val;
            if (prevValues[diffLabel] !== undefined && val !== prevValues[diffLabel]) {
                const diff = val - prevValues[diffLabel];
                this.spawnParticle(el, (diff > 0 ? '+' : '') + (typeof val === 'number' ? '₹' : '') + Math.abs(diff), color);
            }
        };

        updateEl(els.m, newVals.money, 'money', '#19e65e');
        updateEl(els.d, newVals.debt, 'debt', '#ff00ff');
        updateEl(els.sav, newVals.savings, 'savings', '#ffbd00');
        if (els.str) els.str.innerText = `${newVals.stress}%`;
        if (els.h) els.h.innerText = `${newVals.health}%`;

        if (els.gauge) {
            const healthScore = Math.max(0, Math.min(100, (newVals.money / (newVals.debt + 1)) * 50 + (100 - newVals.stress)));
            els.gauge.style.width = healthScore + '%';
        }
        if (prevValues.stress !== undefined && newVals.stress > prevValues.stress) this.triggerShake();
    },

    spawnParticle(targetEl, text, color) {
        const container = document.getElementById('fx-container');
        if (!container || !targetEl) return;
        const rect = targetEl.getBoundingClientRect();
        const p = document.createElement('div');
        p.className = 'fx-particle';
        p.innerText = text;
        p.style.color = color;
        p.style.left = (rect.left + rect.width / 2) + 'px';
        p.style.top = rect.top + 'px';
        container.appendChild(p);
        setTimeout(() => p.remove(), 1000);
    },

    triggerShake() {
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 200);
    },

    typeWriter(text, element) {
        this.state.typewriterActive = true;
        element.innerHTML = '';
        element.classList.add('typewriter-cursor');

        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                element.classList.remove('typewriter-cursor');
                this.state.typewriterActive = false;
            }
        }, 25);
    },

    showScenario() {
        const scenario = appData[this.state.activeTrack][this.state.currentScenarioIndex];
        const slide = scenario.slides[this.state.currentSlideIndex];
        const imgEl = document.getElementById('scenario-image');
        const overlayContainer = document.getElementById('text-overlay-container');

        if (imgEl) imgEl.src = slide.img;
        if (overlayContainer) {
            overlayContainer.innerHTML = '';
            const t = document.createElement('div');
            t.className = `overlay-text glass-panel p-6 ${slide.pos || 'bottom-10 left-6'}`;
            overlayContainer.appendChild(t);
            this.typeWriter(slide.text_en, t);
        }

        const btn = document.getElementById('btn-next-slide');
        if (btn) {
            btn.classList.remove('hidden');
            btn.innerText = (this.state.currentSlideIndex === scenario.slides.length - 1) ? "ANALYZE OPTIONS" : "CONTINUE";
            btn.onclick = () => (this.state.currentSlideIndex === scenario.slides.length - 1) ? this.showDecision() : this.nextSlide();
        }
    },

    nextSlide() {
        if (this.state.typewriterActive) return;
        this.state.currentSlideIndex++;
        this.showScenario();
    },

    showDecision() {
        document.getElementById('btn-next-slide').classList.add('hidden');
        const scenario = appData[this.state.activeTrack][this.state.currentScenarioIndex];
        const dock = document.getElementById('decision-dock');
        const container = document.getElementById('choices-container');
        const prompt = document.getElementById('decision-prompt');

        dock.classList.remove('hidden');
        container.innerHTML = '';
        prompt.innerText = scenario.prompt_en;
        prompt.style.color = "#fff";

        scenario.choices.forEach(c => {
            const b = document.createElement('button');
            b.className = "w-full py-5 px-6 rounded-[1.5rem] bg-white/5 border border-white/40 text-left text-[12px] font-black uppercase tracking-wider text-white hover:bg-white/10 active:scale-95 transition-all mb-2";
            b.innerText = c.label;
            b.onclick = () => this.makeChoice(c);
            container.appendChild(b);
        });
    },

    makeChoice(c) {
        const prev = { ...this.state };
        this.state.money += (c.effect.money || 0);
        this.state.debt += (c.effect.debt || 0);
        this.state.savings += (c.effect.savings || 0);
        this.state.stress += (c.effect.stress || 0);
        this.state.health -= (c.effect.stress ? Math.floor(c.effect.stress / 3) : 0);
        this.saveState();
        this.updateHUD(prev);

        document.getElementById('decision-dock').classList.add('hidden');
        const popup = document.getElementById('level-popup');
        document.getElementById('popup-consequence').innerHTML = `
            <p class="mb-4 text-white font-bold">"${c.feedback}"</p>
            <p class="text-[10px] border-t border-white/10 pt-4 uppercase tracking-widest text-white/60">ANALYSIS: ${c.moral}</p>
        `;
        popup.classList.add('active');
    },

    returnToMap() {
        const scenario = appData[this.state.activeTrack][this.state.currentScenarioIndex];
        if (!this.state.completedLevels.includes(scenario.id)) {
            this.state.completedLevels.push(scenario.id);
        }
        this.saveState();
        document.getElementById('level-popup').classList.remove('active');
        this.switchScreen(this.state.currentScenarioIndex === appData[this.state.activeTrack].length - 1 ? 'guide' : 'map');
    },

    showSettings() { document.getElementById('overlay-settings').classList.remove('hidden'); },
    hideSettings() { document.getElementById('overlay-settings').classList.add('hidden'); }
};

window.onload = () => app.init();
