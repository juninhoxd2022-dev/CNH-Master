// ========================================
// CNH MASTER - SISTEMA DE CONQUISTAS
// ========================================

const AchievementsDB = {
    list: [
        {
            id: 'first_simulado',
            name: 'Primeiro Passo',
            description: 'Complete seu primeiro simulado',
            icon: '🎯',
            xp: 50,
            condition: (stats) => stats.totalSimulados >= 1
        },
        {
            id: 'five_simulados',
            name: 'Praticante',
            description: 'Complete 5 simulados',
            icon: '📝',
            xp: 100,
            condition: (stats) => stats.totalSimulados >= 5
        },
        {
            id: 'ten_simulados',
            name: 'Dedicado',
            description: 'Complete 10 simulados',
            icon: '🔥',
            xp: 200,
            condition: (stats) => stats.totalSimulados >= 10
        },
        {
            id: 'first_pass',
            name: 'Aprovado!',
            description: 'Passe em um simulado (21+ acertos)',
            icon: '✅',
            xp: 100,
            condition: (stats) => stats.bestScore >= 21
        },
        {
            id: 'perfect_score',
            name: 'Perfeição',
            description: 'Acerte todas as 30 questões em um simulado',
            icon: '💎',
            xp: 500,
            condition: (stats) => stats.bestScore >= 30
        },
        {
            id: 'score_25',
            name: 'Quase Perfeito',
            description: 'Acerte 25 ou mais questões',
            icon: '⭐',
            xp: 150,
            condition: (stats) => stats.bestScore >= 25
        },
        {
            id: 'study_10',
            name: 'Estudioso',
            description: 'Estude 10 questões no modo estudo',
            icon: '📖',
            xp: 50,
            condition: (stats) => stats.studiedQuestions >= 10
        },
        {
            id: 'study_50',
            name: 'Rato de Biblioteca',
            description: 'Estude 50 questões no modo estudo',
            icon: '🎓',
            xp: 150,
            condition: (stats) => stats.studiedQuestions >= 50
        },
        {
            id: 'study_100',
            name: 'Mestre do Conhecimento',
            description: 'Estude 100 questões',
            icon: '🧠',
            xp: 300,
            condition: (stats) => stats.studiedQuestions >= 100
        },
        {
            id: 'streak_3',
            name: 'Consistência',
            description: 'Mantenha uma sequência de 3 dias',
            icon: '🔥',
            xp: 75,
            condition: (stats) => stats.bestStreak >= 3
        },
        {
            id: 'streak_7',
            name: 'Semana de Fogo',
            description: 'Mantenha uma sequência de 7 dias',
            icon: '💪',
            xp: 200,
            condition: (stats) => stats.bestStreak >= 7
        },
        {
            id: 'streak_30',
            name: 'Lenda',
            description: 'Mantenha uma sequência de 30 dias',
            icon: '👑',
            xp: 1000,
            condition: (stats) => stats.bestStreak >= 30
        },
        {
            id: 'daily_1',
            name: 'Desafiante',
            description: 'Complete 1 desafio diário',
            icon: '🌟',
            xp: 50,
            condition: (stats) => stats.dailyChallenges >= 1
        },
        {
            id: 'daily_7',
            name: 'Desafiante Semanal',
            description: 'Complete 7 desafios diários',
            icon: '🏅',
            xp: 200,
            condition: (stats) => stats.dailyChallenges >= 7
        },
        {
            id: 'level_5',
            name: 'Subindo de Nível',
            description: 'Alcance o nível 5',
            icon: '📈',
            xp: 100,
            condition: (stats) => stats.level >= 5
        },
        {
            id: 'level_10',
            name: 'Veterano',
            description: 'Alcance o nível 10',
            icon: '🏆',
            xp: 300,
            condition: (stats) => stats.level >= 10
        },
        {
            id: 'cat_legislacao',
            name: 'Jurista',
            description: 'Estude todas questões de Legislação',
            icon: '⚖️',
            xp: 100,
            condition: (stats) => stats.categoriesCompleted && stats.categoriesCompleted.includes('legislacao')
        },
        {
            id: 'cat_sinalizacao',
            name: 'Olho Vivo',
            description: 'Estude todas questões de Sinalização',
            icon: '🚦',
            xp: 100,
            condition: (stats) => stats.categoriesCompleted && stats.categoriesCompleted.includes('sinalizacao')
        },
        {
            id: 'cat_direcao',
            name: 'Motorista Defensivo',
            description: 'Estude todas questões de Direção Defensiva',
            icon: '🛡️',
            xp: 100,
            condition: (stats) => stats.categoriesCompleted && stats.categoriesCompleted.includes('direcao')
        },
        {
            id: 'all_categories',
            name: 'Completista',
            description: 'Estude todas as categorias',
            icon: '🎖️',
            xp: 500,
            condition: (stats) => stats.categoriesCompleted && stats.categoriesCompleted.length >= 6
        }
    ]
};