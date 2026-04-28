// ========================================
// CNH MASTER - APP PRINCIPAL
// ========================================

const App = {
    // State
    currentScreen: 'home',
    simulado: {
        questions: [],
        answers: {},
        currentIndex: 0,
        timer: null,
        timeRemaining: 2400, // 40 min em segundos
        startTime: null
    },
    study: {
        category: null,
        questions: [],
        currentIndex: 0
    },
    daily: {
        questions: [],
        currentIndex: 0,
        correctCount: 0
    },
    selectedPlan: 'yearly',

    // ============ INIT ============
    init() {
        Store.updateStreak();
        this.updateUI();

        // Inicializa sistema de anúncios
        Ads.init();

        // Restaura lembretes se estavam ativos
        const notifSaved = Store.getNotifSettings();
        if (notifSaved.enabled && Notification.permission === 'granted') {
            this.scheduleNotifications(notifSaved.hour);
        }

        // Splash Screen
        setTimeout(() => {
            document.getElementById('splash-screen').classList.add('hide');
            document.getElementById('app').style.display = 'block';
            setTimeout(() => {
                document.getElementById('splash-screen').style.display = 'none';
            }, 500);
        }, 2500);

        // Render study categories
        this.renderStudyCategories();
        // Render apostila home
        Apostila.renderHome();
    },

    // ============ NAVIGATION ============
    navigate(screen) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

        // Show target
        const target = document.getElementById('screen-' + screen);
        if (target) {
            target.classList.add('active');
            target.scrollTop = 0;
        }

        // Update nav
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const navItem = document.querySelector(`[data-screen="${screen}"]`);
        if (navItem) navItem.classList.add('active');

        // Show/hide bottom nav
        const hideNavScreens = ['simulado', 'result', 'review', 'study-question', 'daily', 'revisao', 'apostila-chapter', 'flashcards', 'quiz-sinais'];
        const nav = document.getElementById('bottom-nav');
        if (hideNavScreens.includes(screen)) {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'flex';
        }

        this.currentScreen = screen;

        // Refresh UI for certain screens
        if (screen === 'home') this.updateUI();
        if (screen === 'achievements') this.renderAchievements();
        if (screen === 'profile') { this.updateProfileUI(); this.initNotifications(); }
        if (screen === 'study') this.renderStudyCategories();
    },

    // ============ UPDATE UI ============
    updateUI() {
        const user = Store.getUser();
        const stats = Store.getStats();
        const daily = Store.getDailyData();

        // User info
        document.getElementById('user-name-display').textContent = user.name;
        document.getElementById('user-level').textContent = user.level;
        document.getElementById('user-xp').textContent = user.xp;

        const xpNeeded = Store.xpForLevel(user.level);
        document.getElementById('xp-needed').textContent = xpNeeded;
        document.getElementById('level-bar-fill').style.width = ((user.xp / xpNeeded) * 100) + '%';

        // Streak
        document.getElementById('streak-count').textContent = user.streak;

        // Stats
        document.getElementById('stat-studied').textContent = stats.studiedQuestions || 0;

        const correctPct = stats.totalAnswered > 0
            ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
            : 0;
        document.getElementById('stat-correct').textContent = correctPct + '%';

        const unlocked = Store.getUnlockedAchievements();
        document.getElementById('stat-achievements').textContent = unlocked.length;

        // Daily
        document.getElementById('daily-bar-fill').style.width = ((daily.completed / 5) * 100) + '%';
        document.getElementById('daily-progress-text').textContent = `${daily.completed}/5 questões`;
    },

    // ============ NAVEGAÇÃO LIVRE (SEM PREMIUM) ============
    checkPremiumAccess(screen) {
        // App 100% gratuito — acesso direto a tudo
        if (screen === 'daily') {
            this.startDaily();
        } else if (screen === 'revisao') {
            this.navigate('revisao');
            this.setupRevisaoScreen();
        } else {
            this.navigate(screen);
        }
    },

    // ============ SIMULADO ============
    startSimulado() {
        const questions = QuestionsDB.getSimuladoQuestions();
        this.simulado = {
            questions: questions.map(q => ({
                ...q,
                shuffledOptions: this.shuffleWithCorrect(q.options, q.correct)
            })),
            answers: {},
            currentIndex: 0,
            timer: null,
            timeRemaining: 2400,
            startTime: Date.now()
        };

        this.navigate('simulado');
        this.renderSimuladoQuestion();
        this.startTimer();
    },

    shuffleWithCorrect(options, correctIndex) {
        const items = options.map((text, i) => ({ text, isCorrect: i === correctIndex }));
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        return items;
    },

    renderSimuladoQuestion() {
        const q = this.simulado.questions[this.simulado.currentIndex];
        const idx = this.simulado.currentIndex;
        const total = this.simulado.questions.length;

        document.getElementById('question-current').textContent = idx + 1;
        document.getElementById('question-total').textContent = total;
        document.getElementById('simulado-progress-bar').style.width = (((idx + 1) / total) * 100) + '%';

        // Category
        const cat = QuestionsDB.categories.find(c => c.id === q.category);
        document.getElementById('question-category').textContent = cat ? cat.name : q.category;

        // Question text
        document.getElementById('question-text').textContent = q.text;

        // Options
        const letters = ['A', 'B', 'C', 'D'];
        const container = document.getElementById('options-list');
        container.innerHTML = '';

        q.shuffledOptions.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            if (this.simulado.answers[idx] === i) {
                btn.classList.add('selected');
            }
            btn.innerHTML = `
                <span class="option-letter">${letters[i]}</span>
                <span class="option-text">${opt.text}</span>
            `;
            btn.addEventListener('click', () => this.selectSimuladoAnswer(i));
            container.appendChild(btn);
        });

        // Navigation buttons
        document.getElementById('btn-prev').disabled = idx === 0;

        if (idx === total - 1) {
            document.getElementById('btn-next').style.display = 'none';
            document.getElementById('btn-finish').style.display = 'flex';
        } else {
            document.getElementById('btn-next').style.display = 'flex';
            document.getElementById('btn-finish').style.display = 'none';
        }
    },

    selectSimuladoAnswer(optionIndex) {
        this.simulado.answers[this.simulado.currentIndex] = optionIndex;
        this.renderSimuladoQuestion();
    },

    nextQuestion() {
        if (this.simulado.currentIndex < this.simulado.questions.length - 1) {
            this.simulado.currentIndex++;
            this.renderSimuladoQuestion();
        }
    },

    prevQuestion() {
        if (this.simulado.currentIndex > 0) {
            this.simulado.currentIndex--;
            this.renderSimuladoQuestion();
        }
    },

    startTimer() {
        this.simulado.timer = setInterval(() => {
            this.simulado.timeRemaining--;
            const min = Math.floor(this.simulado.timeRemaining / 60);
            const sec = this.simulado.timeRemaining % 60;
            document.getElementById('timer-display').textContent =
                `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;

            if (this.simulado.timeRemaining <= 0) {
                this.finishSimulado();
            }

            // Warning color
            if (this.simulado.timeRemaining <= 300) {
                document.getElementById('simulado-timer').style.color = '#FF6B6B';
            }
        }, 1000);
    },

    finishSimulado() {
        clearInterval(this.simulado.timer);

        // Marca que o usuário estudou hoje (evita notificação desnecessária)
        localStorage.setItem('cnh_last_study_date', new Date().toDateString());

        let correct = 0;
        let wrong = 0;
        let blank = 0;

        this.simulado.questions.forEach((q, idx) => {
            const answer = this.simulado.answers[idx];
            if (answer === undefined) {
                blank++;
            } else if (q.shuffledOptions[answer].isCorrect) {
                correct++;
            } else {
                wrong++;
            }
        });

        const elapsed = Math.floor((Date.now() - this.simulado.startTime) / 1000);
        const passed = correct >= 21;

        // Update stats
        const stats = Store.getStats();
        stats.totalSimulados++;
        stats.totalCorrect += correct;
        stats.totalAnswered += (correct + wrong);
        if (correct > stats.bestScore) stats.bestScore = correct;
        stats.history.push({
            date: new Date().toISOString(),
            correct,
            wrong,
            blank,
            passed,
            time: elapsed
        });
        Store.setStats(stats);

        // Track wrong answers for Revisão Inteligente
        const wrongIds = Store.getWrongAnswers();
        this.simulado.questions.forEach((q, idx) => {
            const answer = this.simulado.answers[idx];
            if (answer !== undefined && !q.shuffledOptions[answer].isCorrect) {
                if (!wrongIds.includes(q.id)) wrongIds.push(q.id);
            }
        });
        Store.setWrongAnswers(wrongIds);

        // XP para todos os usuários
        let xpEarned = correct * 5;
        if (passed) xpEarned += 50;
        Store.addXP(xpEarned);

        // Render result
        this.navigate('result');
        this.renderResult(correct, wrong, blank, elapsed, passed, xpEarned);

        // Check achievements
        setTimeout(() => this.checkAchievements(), 1500);

        // Mostra anúncio intersticial após simulado
        setTimeout(() => Ads.showInterstitial(), 800);
    },

    renderResult(correct, wrong, blank, elapsed, passed, xpEarned) {
        const icon = document.getElementById('result-icon');
        icon.className = 'result-icon ' + (passed ? 'passed' : 'failed');
        icon.innerHTML = passed ? '<i class="fas fa-trophy"></i>' : '<i class="fas fa-times-circle"></i>';

        document.getElementById('result-title').textContent = passed ? 'Aprovado! 🎉' : 'Reprovado 😔';
        document.getElementById('result-subtitle').textContent = passed
            ? 'Parabéns! Você passaria na prova!'
            : `Você precisa de 21 acertos. Continue estudando!`;

        document.getElementById('score-number').textContent = correct;
        document.getElementById('result-correct').textContent = correct;
        document.getElementById('result-wrong').textContent = wrong;
        document.getElementById('result-blank').textContent = blank;

        const min = Math.floor(elapsed / 60);
        const sec = elapsed % 60;
        document.getElementById('result-time').textContent =
            `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;

        // Score circle animation
        const circle = document.getElementById('score-circle');
        circle.className = 'score-fill ' + (passed ? 'passed' : 'failed');
        const pct = correct / 30;
        const circumference = 339.292;
        setTimeout(() => {
            circle.style.strokeDashoffset = circumference * (1 - pct);
        }, 300);

        // XP — sempre visível (app gratuito)
        document.getElementById('result-xp').style.display = 'inline-flex';
        document.getElementById('xp-earned').textContent = xpEarned;
    },

    showReview() {
        this.navigate('review');
        const container = document.getElementById('review-content');
        container.innerHTML = '';

        this.simulado.questions.forEach((q, idx) => {
            const answer = this.simulado.answers[idx];
            let status = 'blank';
            let statusText = 'Em branco';

            if (answer !== undefined) {
                if (q.shuffledOptions[answer].isCorrect) {
                    status = 'correct';
                    statusText = 'Correta';
                } else {
                    status = 'wrong';
                    statusText = 'Errada';
                }
            }

            const correctIdx = q.shuffledOptions.findIndex(o => o.isCorrect);
            const letters = ['A', 'B', 'C', 'D'];

            let reviewHTML = `
                <div class="review-question">
                    <div class="review-question-header">
                        <span class="review-q-number">Questão ${idx + 1}</span>
                        <span class="review-q-status ${status}">${statusText}</span>
                    </div>
                    <p class="review-question-text">${q.text}</p>
            `;

            if (status === 'wrong' && answer !== undefined) {
                reviewHTML += `
                    <div class="review-answer user-answer">
                        Sua resposta: ${letters[answer]}) ${q.shuffledOptions[answer].text}
                    </div>
                `;
            }
            reviewHTML += `
                    <div class="review-answer correct-answer">
                        Resposta correta: ${letters[correctIdx]}) ${q.shuffledOptions[correctIdx].text}
                    </div>
                </div>
            `;

            container.innerHTML += reviewHTML;
        });
    },

    confirmExit() {
        this.showModal(
            'Sair do Simulado?',
            'Seu progresso será perdido. Tem certeza?',
            [
                { text: 'Continuar', class: 'btn-primary', action: () => this.closeModal() },
                { text: 'Sair', class: 'btn-secondary', action: () => { clearInterval(this.simulado.timer); this.closeModal(); this.navigate('home'); } }
            ]
        );
    },

    // ============ STUDY MODE ============
    renderStudyCategories() {
        const container = document.getElementById('study-categories');
        const progress = Store.getStudyProgress();
        container.innerHTML = '';

        QuestionsDB.categories.forEach(cat => {
            const total = QuestionsDB.questions.filter(q => q.category === cat.id).length;
            const studied = (progress[cat.id] || []).length;
            const pct = total > 0 ? Math.round((studied / total) * 100) : 0;

            container.innerHTML += `
                <div class="study-cat-card" onclick="App.startStudy('${cat.id}')">
                    <div class="study-cat-icon" style="background: ${cat.color}22; color: ${cat.color};">
                        ${cat.icon}
                    </div>
                    <div class="study-cat-info">
                        <h4>${cat.name}</h4>
                        <p>${studied}/${total} questões estudadas</p>
                        <div class="study-cat-progress">
                            <div class="study-cat-progress-fill" style="width:${pct}%; background:${cat.color};"></div>
                        </div>
                    </div>
                    <i class="fas fa-chevron-right" style="color:var(--text-muted);"></i>
                </div>
            `;
        });
    },

    startStudy(categoryId) {
        const questions = QuestionsDB.getByCategory(categoryId);
        if (questions.length === 0) {
            this.showToast('Nenhuma questão disponível nesta categoria.', 'warning');
            return;
        }

        const cat = QuestionsDB.categories.find(c => c.id === categoryId);
        this.study = {
            category: categoryId,
            categoryName: cat ? cat.name : categoryId,
            questions: questions.map(q => ({
                ...q,
                shuffledOptions: this.shuffleWithCorrect(q.options, q.correct)
            })),
            currentIndex: 0
        };

        document.getElementById('study-category-title').textContent = this.study.categoryName;
        this.navigate('study-question');
        this.renderStudyQuestion();
    },

    renderStudyQuestion() {
        const q = this.study.questions[this.study.currentIndex];
        const idx = this.study.currentIndex;
        const total = this.study.questions.length;

        document.getElementById('study-progress-text').textContent = `${idx + 1}/${total}`;
        document.getElementById('study-question-text').textContent = q.text;
        document.getElementById('study-explanation').style.display = 'none';
        document.getElementById('study-next-btn').style.display = 'none';

        const letters = ['A', 'B', 'C', 'D'];
        const container = document.getElementById('study-options-list');
        container.innerHTML = '';

        q.shuffledOptions.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `
                <span class="option-letter">${letters[i]}</span>
                <span class="option-text">${opt.text}</span>
            `;
            btn.addEventListener('click', () => this.selectStudyAnswer(i));
            container.appendChild(btn);
        });
    },

    selectStudyAnswer(optionIndex) {
        const q = this.study.questions[this.study.currentIndex];
        const buttons = document.querySelectorAll('#study-options-list .option-btn');

        buttons.forEach((btn, i) => {
            btn.classList.add('disabled');
            if (q.shuffledOptions[i].isCorrect) {
                btn.classList.add('correct');
            } else if (i === optionIndex && !q.shuffledOptions[i].isCorrect) {
                btn.classList.add('wrong');
            }
        });

        // Show explanation
        document.getElementById('study-explanation').style.display = 'block';
        document.getElementById('explanation-text').textContent = q.explanation;
        document.getElementById('study-next-btn').style.display = 'flex';

        // Update stats
        const stats = Store.getStats();
        stats.studiedQuestions++;
        if (q.shuffledOptions[optionIndex].isCorrect) {
            stats.totalCorrect++;
        }
        stats.totalAnswered++;
        Store.setStats(stats);

        // Track study progress
        const progress = Store.getStudyProgress();
        if (!progress[this.study.category]) progress[this.study.category] = [];
        if (!progress[this.study.category].includes(q.id)) {
            progress[this.study.category].push(q.id);
        }

        // Check category completion
        const totalInCategory = QuestionsDB.getByCategory(this.study.category).length;
        if (progress[this.study.category].length >= totalInCategory) {
            if (!stats.categoriesCompleted) stats.categoriesCompleted = [];
            if (!stats.categoriesCompleted.includes(this.study.category)) {
                stats.categoriesCompleted.push(this.study.category);
                Store.setStats(stats);
            }
        }

        Store.setStudyProgress(progress);

        // XP para todos
        Store.addXP(q.shuffledOptions[optionIndex].isCorrect ? 10 : 3);
    },

    nextStudyQuestion() {
        if (this.study.currentIndex < this.study.questions.length - 1) {
            this.study.currentIndex++;
            this.renderStudyQuestion();
        } else {
            this.showToast('Você completou esta categoria! 🎉', 'success');
            setTimeout(() => this.checkAchievements(), 500);
            this.navigate('study');
        }
    },

    // ============ DAILY CHALLENGE ============
    startDaily() {
        const dailyData = Store.getDailyData();
        if (dailyData.done) {
            this.showToast('Você já completou o desafio de hoje! Volte amanhã.', 'info');
            return;
        }

        const questions = QuestionsDB.getRandom(5);
        this.daily = {
            questions: questions.map(q => ({
                ...q,
                shuffledOptions: this.shuffleWithCorrect(q.options, q.correct)
            })),
            currentIndex: dailyData.completed,
            correctCount: 0
        };

        this.navigate('daily');
        this.renderDailyQuestion();
    },

    renderDailyQuestion() {
        if (this.daily.currentIndex >= this.daily.questions.length) {
            // Daily complete
            const dailyData = Store.getDailyData();
            dailyData.done = true;
            dailyData.completed = 5;
            Store.setDailyData(dailyData);

            // Award XP para todos
            Store.addXP(50);
            const stats = Store.getStats();
            stats.dailyChallenges = (stats.dailyChallenges || 0) + 1;
            Store.setStats(stats);

            this.showToast('Desafio diário completo! +50 XP 🎉', 'success');
            setTimeout(() => this.checkAchievements(), 500);
            this.navigate('home');
            return;
        }

        const q = this.daily.questions[this.daily.currentIndex];
        document.getElementById('daily-q-counter').textContent = `Questão ${this.daily.currentIndex + 1} de 5`;
        document.getElementById('daily-question-text').textContent = q.text;
        document.getElementById('daily-explanation').style.display = 'none';
        document.getElementById('daily-next-btn').style.display = 'none';

        const letters = ['A', 'B', 'C', 'D'];
        const container = document.getElementById('daily-options-list');
        container.innerHTML = '';

        q.shuffledOptions.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `
                <span class="option-letter">${letters[i]}</span>
                <span class="option-text">${opt.text}</span>
            `;
            btn.addEventListener('click', () => this.selectDailyAnswer(i));
            container.appendChild(btn);
        });
    },

    selectDailyAnswer(optionIndex) {
        const q = this.daily.questions[this.daily.currentIndex];
        const buttons = document.querySelectorAll('#daily-options-list .option-btn');

        buttons.forEach((btn, i) => {
            btn.classList.add('disabled');
            if (q.shuffledOptions[i].isCorrect) {
                btn.classList.add('correct');
            } else if (i === optionIndex && !q.shuffledOptions[i].isCorrect) {
                btn.classList.add('wrong');
            }
        });

        document.getElementById('daily-explanation').style.display = 'block';
        document.getElementById('daily-explanation-text').textContent = q.explanation;
        document.getElementById('daily-next-btn').style.display = 'flex';

        // Update daily progress
        const dailyData = Store.getDailyData();
        dailyData.completed = this.daily.currentIndex + 1;
        Store.setDailyData(dailyData);

        if (q.shuffledOptions[optionIndex].isCorrect) {
            this.daily.correctCount++;
        }
    },

    nextDailyQuestion() {
        this.daily.currentIndex++;
        this.renderDailyQuestion();
    },

    // ============ ACHIEVEMENTS ============
    renderAchievements() {
        const container = document.getElementById('achievements-content');
        const unlocked = Store.getUnlockedAchievements();
        container.innerHTML = `<div class="achievements-grid">`;

        AchievementsDB.list.forEach(ach => {
            const isUnlocked = unlocked.includes(ach.id);
            container.innerHTML += `
                <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon-box">${ach.icon}</div>
                    <div class="achievement-info">
                        <h4>${ach.name}</h4>
                        <p>${ach.description}</p>
                    </div>
                    ${isUnlocked
                        ? '<i class="fas fa-check-circle achievement-check"></i>'
                        : `<span class="achievement-xp-badge">+${ach.xp} XP</span>`
                    }
                </div>
            `;
        });

        container.innerHTML += '</div>';
        document.getElementById('achievement-count-display').textContent = `${unlocked.length}/${AchievementsDB.list.length}`;
    },

    checkAchievements() {
        const stats = Store.getStats();
        const user = Store.getUser();
        const unlocked = Store.getUnlockedAchievements();

        const checkData = {
            ...stats,
            level: user.level,
            streak: user.streak,
            bestStreak: user.bestStreak
        };

        let newUnlocks = [];

        AchievementsDB.list.forEach(ach => {
            if (!unlocked.includes(ach.id) && ach.condition(checkData)) {
                unlocked.push(ach.id);
                newUnlocks.push(ach);
            }
        });

        if (newUnlocks.length > 0) {
            Store.setUnlockedAchievements(unlocked);
            // Award XP and show popup for first new unlock
            newUnlocks.forEach((ach, i) => {
                Store.addXP(ach.xp);
                setTimeout(() => this.showAchievementPopup(ach), i * 2500);
            });
        }
    },

    showAchievementPopup(achievement) {
        const popup = document.getElementById('achievement-popup');
        document.getElementById('achievement-popup-icon').textContent = achievement.icon;
        document.getElementById('achievement-popup-name').textContent = achievement.name;
        document.getElementById('achievement-popup-xp').textContent = `+${achievement.xp} XP`;
        popup.classList.add('show');

        setTimeout(() => {
            popup.classList.remove('show');
        }, 2500);
    },

    // ============ PROFILE ============
    updateProfileUI() {
        const user = Store.getUser();
        const stats = Store.getStats();

        document.getElementById('profile-name-input').value = user.name;
        document.getElementById('profile-total-simulados').textContent = stats.totalSimulados;
        document.getElementById('profile-total-correct').textContent = stats.totalCorrect;
        document.getElementById('profile-best-streak').textContent = user.bestStreak;
        document.getElementById('profile-total-xp').textContent = user.xp + (Store.xpForLevel(user.level) * (user.level - 1));

        const premStatus = document.getElementById('profile-premium-status');
        if (premStatus) {
            premStatus.innerHTML = '<i class="fas fa-gift"></i> App 100% Gratuito';
            premStatus.classList.add('active');
        }
    },

    saveName() {
        const name = document.getElementById('profile-name-input').value.trim();
        if (name) {
            const user = Store.getUser();
            user.name = name;
            Store.setUser(user);
            this.showToast('Nome salvo! ✅', 'success');
            this.updateUI();
        }
    },

    resetProgress() {
        this.showModal(
            'Resetar Progresso?',
            'Todo seu progresso, conquistas e XP serão apagados. Esta ação não pode ser desfeita.',
            [
                { text: 'Cancelar', class: 'btn-secondary', action: () => this.closeModal() },
                {
                    text: 'Resetar', class: 'btn-primary', action: () => {
                        Store.clearAll();
                        this.closeModal();
                        this.showToast('Progresso resetado.', 'info');
                        this.updateUI();
                        this.updateProfileUI();
                    }
                }
            ]
        );
    },

    shareApp() {
        const shareData = {
            title: 'CNH Master',
            text: 'Estou estudando para tirar minha CNH com o CNH Master! Simulados grátis e modo estudo com gamificação.',
            url: window.location.href
        };

        if (navigator.share) {
            navigator.share(shareData);
        } else {
            navigator.clipboard.writeText(shareData.text + ' ' + shareData.url);
            this.showToast('Link copiado! 📋', 'success');
        }
    },

    // ============ MODAL ============
    _modalActions: [],

    showModal(title, message, buttons) {
        // Salva as funções direto no array — sem toString/eval, mantém o 'this' correto
        this._modalActions = buttons.map(btn => btn.action);

        const content = document.getElementById('modal-content');
        let btnHTML = '<div class="modal-actions">';
        buttons.forEach((btn, i) => {
            btnHTML += `<button class="${btn.class}" onclick="App._modalActions[${i}]()">${btn.text}</button>`;
        });
        btnHTML += '</div>';

        content.innerHTML = `<h3>${title}</h3><p>${message}</p>${btnHTML}`;
        document.getElementById('modal-overlay').classList.add('show');
        document.getElementById('modal').classList.add('show');
    },

    closeModal() {
        document.getElementById('modal-overlay').classList.remove('show');
        document.getElementById('modal').classList.remove('show');
        this._modalActions = [];
    },

    // ============ TOAST ============
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-out');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // ============ REVISÃO INTELIGENTE ============
    revisao: { questions: [], currentIndex: 0 },

    setupRevisaoScreen() {
        const wrongIds = Store.getWrongAnswers();
        const startBtn = document.getElementById('revisao-start-btn');
        const emptyDiv = document.getElementById('revisao-empty');
        const introText = document.getElementById('revisao-intro-text');
        const questionArea = document.getElementById('revisao-question-area');

        questionArea.style.display = 'none';
        emptyDiv.style.display = 'none';
        startBtn.style.display = 'block';

        if (wrongIds.length === 0) {
            emptyDiv.style.display = 'block';
            startBtn.style.display = 'none';
        } else {
            introText.textContent = `Você tem ${wrongIds.length} questão(ões) para revisar. Vamos lá!`;
        }
    },

    startRevisao() {
        const wrongIds = Store.getWrongAnswers();
        if (wrongIds.length === 0) {
            this.showToast('Nenhum erro para revisar. Faça um simulado primeiro!', 'info');
            return;
        }

        const questions = QuestionsDB.questions
            .filter(q => wrongIds.includes(q.id))
            .sort(() => Math.random() - 0.5);

        this.revisao = {
            questions: questions.map(q => ({
                ...q,
                shuffledOptions: this.shuffleWithCorrect(q.options, q.correct)
            })),
            currentIndex: 0
        };

        document.getElementById('revisao-start-btn').style.display = 'none';
        document.getElementById('revisao-empty').style.display = 'none';
        document.getElementById('revisao-question-area').style.display = 'block';
        document.getElementById('revisao-intro-text').textContent = 'Pratique as questões que você errou!';
        this.renderRevisaoQuestion();
    },

    renderRevisaoQuestion() {
        const q = this.revisao.questions[this.revisao.currentIndex];
        const idx = this.revisao.currentIndex;
        const total = this.revisao.questions.length;
        const letters = ['A', 'B', 'C', 'D'];

        document.getElementById('revisao-progress-text').textContent = `${idx + 1}/${total}`;
        document.getElementById('revisao-explanation').style.display = 'none';
        document.getElementById('revisao-next-btn').style.display = 'none';

        const cat = QuestionsDB.categories.find(c => c.id === q.category);
        document.getElementById('revisao-question-category').textContent = cat ? cat.name : '';
        document.getElementById('revisao-question-text').textContent = q.text;

        const container = document.getElementById('revisao-options-list');
        container.innerHTML = '';

        q.shuffledOptions.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span class="option-text">${opt.text}</span>`;
            btn.addEventListener('click', () => this.selectRevisaoAnswer(i));
            container.appendChild(btn);
        });
    },

    selectRevisaoAnswer(optionIndex) {
        const q = this.revisao.questions[this.revisao.currentIndex];
        const buttons = document.querySelectorAll('#revisao-options-list .option-btn');

        buttons.forEach((btn, i) => {
            btn.classList.add('disabled');
            if (q.shuffledOptions[i].isCorrect) btn.classList.add('correct');
            else if (i === optionIndex && !q.shuffledOptions[i].isCorrect) btn.classList.add('wrong');
        });

        // Se acertou, remove dos erros
        if (q.shuffledOptions[optionIndex].isCorrect) {
            Store.removeWrongAnswer(q.id);
        }

        document.getElementById('revisao-explanation').style.display = 'block';
        document.getElementById('revisao-explanation-text').textContent = q.explanation;
        document.getElementById('revisao-next-btn').style.display = 'flex';
    },

    nextRevisaoQuestion() {
        this.revisao.currentIndex++;
        if (this.revisao.currentIndex >= this.revisao.questions.length) {
            const remaining = Store.getWrongAnswers().length;
            if (remaining === 0) {
                this.showToast('Parabéns! Você zerou todos os erros! 🏆', 'success');
            } else {
                this.showToast(`Revisão completa! Ainda restam ${remaining} questão(ões) para praticar.`, 'info');
            }
            this.navigate('home');
        } else {
            this.renderRevisaoQuestion();
        }
    },

    // ============ NOTIFICAÇÕES ============

    async initNotifications() {
        const toggle = document.getElementById('notif-toggle');
        const options = document.getElementById('notif-options');
        const statusText = document.getElementById('notif-status-text');
        const card = document.getElementById('notif-card');
        if (!toggle) return;

        const saved = Store.getNotifSettings();
        const permission = Notification.permission;

        if (saved.enabled && permission === 'granted') {
            toggle.checked = true;
            options.style.display = 'block';
            card.classList.add('active');
            statusText.textContent = `Lembretes ativos · ${this.getHourLabel(saved.hour)}`;
            // Restaura botão de horário ativo
            document.querySelectorAll('.notif-time-btn').forEach(btn => {
                btn.classList.toggle('active', parseInt(btn.dataset.hour) === saved.hour);
            });
        } else {
            toggle.checked = false;
            options.style.display = 'none';
            card.classList.remove('active');
            statusText.textContent = permission === 'denied'
                ? 'Notificações bloqueadas no navegador'
                : 'Ative para não esquecer de estudar';
        }
    },

    async toggleNotifications(enabled) {
        const statusText = document.getElementById('notif-status-text');
        const options = document.getElementById('notif-options');
        const toggle = document.getElementById('notif-toggle');
        const card = document.getElementById('notif-card');

        if (enabled) {
            // Pede permissão ao navegador
            const permission = await Notification.requestPermission();

            if (permission !== 'granted') {
                toggle.checked = false;
                statusText.textContent = 'Permissão negada. Habilite nas configurações do navegador.';
                this.showToast('Permissão de notificação negada 😕', 'error');
                return;
            }

            const saved = Store.getNotifSettings();
            saved.enabled = true;
            Store.setNotifSettings(saved);

            options.style.display = 'block';
            card.classList.add('active');
            statusText.textContent = `Lembretes ativos · ${this.getHourLabel(saved.hour)}`;
            this.showToast('Lembretes ativados! ✅', 'success');
            this.scheduleNotifications(saved.hour);

        } else {
            Store.setNotifSettings({ enabled: false, hour: Store.getNotifSettings().hour });
            options.style.display = 'none';
            card.classList.remove('active');
            statusText.textContent = 'Ative para não esquecer de estudar';
            this.cancelScheduledNotifications();
            this.showToast('Lembretes desativados', 'info');
        }
    },

    setNotifTime(hour, btn) {
        // Atualiza botão ativo
        document.querySelectorAll('.notif-time-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Salva preferência
        const saved = Store.getNotifSettings();
        saved.hour = hour;
        Store.setNotifSettings(saved);

        document.getElementById('notif-status-text').textContent =
            `Lembretes ativos · ${this.getHourLabel(hour)}`;

        this.scheduleNotifications(hour);
        this.showToast(`Horário definido para ${this.getHourLabel(hour)} ✅`, 'success');
    },

    scheduleNotifications(hour) {
        // Cancela timers antigos
        this.cancelScheduledNotifications();

        const messages = [
            { title: 'CNH Master 🚗', body: 'Hora de estudar! Mantenha sua sequência de estudos.' },
            { title: 'Bora estudar! 📚', body: 'Você ainda não estudou hoje. Só 5 minutinhos!' },
            { title: 'CNH Master 🎯', body: 'Um simulado por dia deixa o DETRAN satisfeito 😄' },
            { title: 'Não pare agora! 💪', body: 'Seu próximo simulado te espera. Vamos lá!' },
            { title: 'Foco na CNH! 🚦', body: 'Cada questão estudada te deixa mais perto da aprovação.' },
        ];

        const fireNotification = () => {
            if (Notification.permission !== 'granted') return;
            const stats = Store.getStats();
            const lastStudy = localStorage.getItem('cnh_last_study_date');
            const today = new Date().toDateString();

            // Só notifica se não estudou hoje
            if (lastStudy === today) return;

            const msg = messages[Math.floor(Math.random() * messages.length)];
            const streak = Store.getUser().streak || 0;
            const body = streak > 1
                ? `${msg.body} (🔥 ${streak} dias seguidos!)`
                : msg.body;

            new Notification(msg.title, {
                body,
                icon: '/icons/icon-192x192.png',
                badge: '/icons/icon-192x192.png',
                tag: 'cnh-daily-reminder',
                renotify: false,
                silent: false
            });
        };

        // Calcula ms até o próximo horário configurado
        const now = new Date();
        const next = new Date();
        next.setHours(hour, 0, 0, 0);
        if (next <= now) next.setDate(next.getDate() + 1); // próximo dia

        const msUntilNext = next - now;
        const msDay = 24 * 60 * 60 * 1000;

        // Primeiro disparo no horário certo, depois repete a cada 24h
        this._notifTimeout = setTimeout(() => {
            fireNotification();
            this._notifInterval = setInterval(fireNotification, msDay);
        }, msUntilNext);

        console.log(`[Notif] Próximo lembrete em ${Math.round(msUntilNext / 60000)} min (${this.getHourLabel(hour)})`);
    },

    cancelScheduledNotifications() {
        if (this._notifTimeout)  clearTimeout(this._notifTimeout);
        if (this._notifInterval) clearInterval(this._notifInterval);
        this._notifTimeout = null;
        this._notifInterval = null;
    },

    async sendTestNotification() {
        if (Notification.permission !== 'granted') {
            this.showToast('Ative os lembretes primeiro!', 'info');
            return;
        }
        new Notification('CNH Master 🚗 — Teste', {
            body: 'Funcionou! Você receberá lembretes no horário escolhido. 🎉',
            icon: '/icons/icon-192x192.png',
            badge: '/icons/icon-192x192.png',
            tag: 'cnh-test'
        });
        this.showToast('Notificação de teste enviada! 📬', 'success');
    },

    getHourLabel(hour) {
        const labels = { 8: '8h da manhã', 12: '12h ao meio-dia', 18: '18h à tarde', 21: '21h à noite' };
        return labels[hour] || `${hour}h`;
    },

    // ============ FEATURES EXTRAS ============
    openFlashcards() {
        this.navigate('flashcards');
        const hideNavScreens = document.getElementById('bottom-nav');
        if (hideNavScreens) hideNavScreens.style.display = 'none';
        Flashcards.init();
    },

    openQuizSinais() {
        this.navigate('quiz-sinais');
        const nav = document.getElementById('bottom-nav');
        if (nav) nav.style.display = 'none';
        QuizSinais.start();
    },

    openHistorico() {
        this.navigate('historico');
        HistoricoChart.render();
        this.renderHistoricoList();
    },

    renderHistoricoList() {
        const stats = Store.getStats();
        const history = (stats.history || []).slice(-20).reverse();
        const el = document.getElementById('historico-list');
        if (!el) return;
        if (history.length === 0) { el.innerHTML = ''; return; }
        el.innerHTML = '<h3 class="section-title">Últimos Simulados</h3>' + history.map(h => {
            const date = new Date(h.date).toLocaleDateString('pt-BR', { day:'2-digit', month:'2-digit', year:'2-digit', hour:'2-digit', minute:'2-digit' });
            const min = Math.floor(h.time / 60);
            const sec = h.time % 60;
            return `<div class="hist-list-item ${h.passed ? 'passed' : 'failed'}">
                <div class="hist-list-score">${h.correct}<span>/30</span></div>
                <div class="hist-list-info">
                    <div class="hist-list-status">${h.passed ? '✅ Aprovado' : '❌ Reprovado'}</div>
                    <div class="hist-list-meta">${date} · ${min}m${sec.toString().padStart(2,'0')}s</div>
                </div>
            </div>`;
        }).join('');
    }
};

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
    App.init();
    DicaDoDia.render();
});