// ========================================
// CNH MASTER - GERENCIAMENTO DE DADOS
// App 100% Gratuito
// ========================================

const Store = {
    KEYS: {
        USER:           'cnhmaster_user',
        STATS:          'cnhmaster_stats',
        ACHIEVEMENTS:   'cnhmaster_achievements',
        DAILY:          'cnhmaster_daily',
        STUDY_PROGRESS: 'cnhmaster_study_progress'
    },

    defaultUser() {
        return {
            name: 'Estudante',
            xp: 0,
            level: 1,
            streak: 0,
            bestStreak: 0,
            lastActiveDate: null,
            createdAt: new Date().toISOString()
        };
    },

    defaultStats() {
        return {
            totalSimulados: 0,
            totalCorrect: 0,
            totalAnswered: 0,
            bestScore: 0,
            studiedQuestions: 0,
            dailyChallenges: 0,
            categoriesCompleted: [],
            history: []
        };
    },

    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) { return null; }
    },

    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); }
        catch (e) { console.error('Store.set error:', e); }
    },

    getUser()  { return this.get(this.KEYS.USER)  || this.defaultUser(); },
    setUser(u) { this.set(this.KEYS.USER, u); },

    getStats()   { return this.get(this.KEYS.STATS)  || this.defaultStats(); },
    setStats(s)  { this.set(this.KEYS.STATS, s); },

    getUnlockedAchievements()     { return this.get(this.KEYS.ACHIEVEMENTS) || []; },
    setUnlockedAchievements(list) { this.set(this.KEYS.ACHIEVEMENTS, list); },

    // Sempre retorna true — app 100% gratuito
    isPremium() { return true; },
    setPremium() {},   // no-op mantido para compatibilidade

    getDailyData() {
        const data = this.get(this.KEYS.DAILY);
        const today = new Date().toDateString();
        if (data && data.date === today) return data;
        return { date: today, completed: 0, done: false, questionsAnswered: [] };
    },
    setDailyData(data) { this.set(this.KEYS.DAILY, data); },

    getStudyProgress()       { return this.get(this.KEYS.STUDY_PROGRESS) || {}; },
    setStudyProgress(prog)   { this.set(this.KEYS.STUDY_PROGRESS, prog); },

    clearAll() {
        Object.values(this.KEYS).forEach(key => localStorage.removeItem(key));
    },

    // Sistema de XP
    xpForLevel(level) { return Math.floor(100 * Math.pow(1.3, level - 1)); },

    addXP(amount) {
        const user = this.getUser();
        user.xp += amount;
        let leveledUp = false;
        while (user.xp >= this.xpForLevel(user.level)) {
            user.xp -= this.xpForLevel(user.level);
            user.level++;
            leveledUp = true;
        }
        this.setUser(user);
        return { leveledUp, newLevel: user.level };
    },

    updateStreak() {
        const user = this.getUser();
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (user.lastActiveDate === today) return user.streak;
        if (user.lastActiveDate === yesterday) user.streak++;
        else user.streak = 1;
        if (user.streak > user.bestStreak) user.bestStreak = user.streak;
        user.lastActiveDate = today;
        this.setUser(user);
        return user.streak;
    },

    getWrongAnswers() {
        try { return JSON.parse(localStorage.getItem('cnh_wrong_answers') || '[]'); } catch { return []; }
    },
    setWrongAnswers(arr) { localStorage.setItem('cnh_wrong_answers', JSON.stringify(arr)); },
    removeWrongAnswer(id) { this.setWrongAnswers(this.getWrongAnswers().filter(x => x !== id)); },

    getNotifSettings() {
        try { return JSON.parse(localStorage.getItem('cnh_notif_settings') || '{"enabled":false,"hour":8}'); }
        catch { return { enabled: false, hour: 8 }; }
    },
    setNotifSettings(obj) { localStorage.setItem('cnh_notif_settings', JSON.stringify(obj)); }
};
