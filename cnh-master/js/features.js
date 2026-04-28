// ========================================
// CNH MASTER - FEATURES EXTRAS (GRÁTIS)
// ========================================

// ============ FLASHCARDS ============
const Flashcards = {
    cards: [
        { front: '🚦 Semáforo amarelo', back: 'ATENÇÃO — o sinal vai fechar. Reduza a velocidade e prepare-se para parar.' },
        { front: '⚖️ Limite vias urbanas locais', back: '30 km/h quando não houver sinalização (Art. 61 CTB).' },
        { front: '🚗 Quantos pontos suspendem a CNH?', back: '20 pontos acumulados em 12 meses suspendem o direito de dirigir.' },
        { front: '🍺 Lei Seca — o que é?', back: 'Tolerância ZERO de álcool. Acima de 0,05 mg/L no ar alveolar já é infração.' },
        { front: '📵 Usar celular ao volante é...', back: 'Infração GRAVÍSSIMA — 7 pontos na CNH + multa (Art. 252 CTB).' },
        { front: '👶 Crianças < 10 anos no banco dianteiro', back: 'Infração GRAVÍSSIMA (Art. 64 CTB). Menores de 10 anos somente no banco traseiro.' },
        { front: '🛑 Placa R-1 (PARE) — formato?', back: 'OCTOGONAL (8 lados) — única placa com esse formato para fácil reconhecimento.' },
        { front: '💡 Farol baixo em rodovias é...', back: 'OBRIGATÓRIO dia e noite em todas as rodovias (Lei 13.290/2016).' },
        { front: '🩺 SAMU — qual o número?', back: '192 — Serviço de Atendimento Móvel de Urgência.' },
        { front: '🤕 Capacete em acidente — devo tirar?', back: 'NÃO! Nunca retire o capacete de acidentado — pode agravar lesão na coluna cervical.' },
        { front: '🚦 Infração gravíssima = quantos pontos?', back: '7 pontos na CNH. Ex: celular, avançar sinal vermelho, ultrapassagem proibida.' },
        { front: '🏎️ Limite rodovias (automóvel)', back: '110 km/h quando não houver sinalização específica (Art. 61 CTB).' },
        { front: '💧 O que é aquaplanagem?', back: 'Camada de água entre pneu e pavimento — perda total de aderência e direção.' },
        { front: '🔴 Alcoolemia que configura CRIME', back: 'Acima de 0,6 dg/L de sangue ou 0,3 mg/L no ar alveolar (Art. 306 CTB).' },
        { front: '📋 Validade da PPD', back: '1 ano. Se não cometer infração grave, converte-se em CNH definitiva.' },
        { front: '🔧 ABS — pra que serve?', back: 'Evita o bloqueio das rodas em frenagem brusca, mantendo o controle direcional.' },
        { front: '👁️ Ponto cego do veículo', back: 'Área ao redor do veículo não visível pelos espelhos retrovisores.' },
        { front: '⛽ Placas de serviços auxiliares — cor?', back: 'AZUL — hospitais, postos de combustível, telefones públicos etc.' },
        { front: '📐 Placas de advertência — formato?', back: 'LOSANGO (quadrado na diagonal) com fundo amarelo.' },
        { front: '🌿 5 elementos da Direção Defensiva', back: 'Conhecimento, Atenção, Previsão, Habilidade e Ação.' },
        { front: '🔥 Queimadura — o que fazer?', back: 'Resfriar com água corrente em temp. ambiente. NUNCA gelo, pasta de dente ou estourar bolhas.' },
        { front: '🏥 Vítima com suspeita de fratura na coluna', back: 'NÃO mova, exceto em risco iminente (incêndio/explosão). Chame o SAMU (192).' },
        { front: '🌫️ Com neblina intensa, o que fazer?', back: 'Farol BAIXO (nunca alto — reflete) + velocidade reduzida.' },
        { front: '⚡ Regra dos 2 segundos', back: 'Distância segura: ao menos 2 segundos atrás do veículo da frente em condições normais.' },
        { front: '🏁 CNH Categoria B — validade', back: '5 anos para condutores com menos de 50 anos.' },
        { front: '📊 Acertos mínimos no simulado DETRAN', back: '21 de 30 questões (70%) para ser aprovado.' },
        { front: '🚧 Linha contínua amarela no centro', back: 'PROIBIDO ultrapassar em ambos os sentidos.' },
        { front: '👮 Dirigir sem habilitação — penalidade', back: 'Multa gravíssima ×7 + apreensão do veículo (Art. 162 CTB).' },
        { front: '🎯 Principal causa de acidentes', back: 'Fator HUMANO (≈ 90% dos acidentes têm comportamento do condutor como causa).' },
        { front: '🛞 Pneu furado em alta velocidade', back: 'Segure o volante firme, tire o pé do acelerador, pare gradualmente (nunca frear bruscamente).' },
    ],
    currentIndex: 0,
    flipped: false,
    shuffled: [],

    init() {
        this.shuffled = [...this.cards].sort(() => Math.random() - 0.5);
        this.currentIndex = 0;
        this.flipped = false;
        this.render();
    },

    render() {
        const card = this.shuffled[this.currentIndex];
        const cardEl = document.getElementById('flashcard-card');
        const frontEl = document.getElementById('flashcard-front-text');
        const backEl = document.getElementById('flashcard-back-text');
        const countEl = document.getElementById('flashcard-count');

        if (frontEl) frontEl.textContent = card.front;
        if (backEl) backEl.textContent = card.back;
        if (countEl) countEl.textContent = `${this.currentIndex + 1} / ${this.shuffled.length}`;

        if (cardEl) {
            cardEl.classList.remove('flipped');
            this.flipped = false;
        }
        this.updateNav();
    },

    flip() {
        const cardEl = document.getElementById('flashcard-card');
        if (!cardEl) return;
        this.flipped = !this.flipped;
        cardEl.classList.toggle('flipped', this.flipped);
    },

    next() {
        if (this.currentIndex < this.shuffled.length - 1) {
            this.currentIndex++;
        } else {
            this.currentIndex = 0;
            this.shuffled = [...this.cards].sort(() => Math.random() - 0.5);
        }
        this.flipped = false;
        this.render();
    },

    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.flipped = false;
            this.render();
        }
    },

    updateNav() {
        const prevBtn = document.getElementById('flashcard-prev');
        if (prevBtn) prevBtn.disabled = this.currentIndex === 0;
    }
};

// ============ CALCULADORA DE PONTOS ============
const PontosCalc = {
    infractions: [
        { id: 'grave', label: 'Grave (5 pts) — ex: não usar cinto', points: 5, color: '#FF9500' },
        { id: 'gravissima', label: 'Gravíssima (7 pts) — ex: celular, sinais', points: 7, color: '#FF3B30' },
        { id: 'media', label: 'Média (4 pts) — ex: buzinar em silêncio', points: 4, color: '#FFB347' },
        { id: 'leve', label: 'Leve (3 pts) — ex: luz de placa apagada', points: 3, color: '#FFCC02' },
    ],

    counts: { grave: 0, gravissima: 0, media: 0, leve: 0 },

    total() {
        return Object.entries(this.counts).reduce((sum, [id, count]) => {
            const inf = this.infractions.find(i => i.id === id);
            return sum + (inf ? inf.points * count : 0);
        }, 0);
    },

    update(id, delta) {
        this.counts[id] = Math.max(0, (this.counts[id] || 0) + delta);
        this.renderResult();
    },

    renderResult() {
        const total = this.total();
        const resultEl = document.getElementById('pontos-result');
        const barEl = document.getElementById('pontos-bar');
        const statusEl = document.getElementById('pontos-status');

        if (!resultEl) return;

        resultEl.textContent = total;

        const pct = Math.min((total / 20) * 100, 100);
        if (barEl) {
            barEl.style.width = pct + '%';
            barEl.style.background = total >= 20 ? '#FF3B30' : total >= 15 ? '#FF9500' : total >= 10 ? '#FFCC02' : '#34C759';
        }

        // Update counters display
        this.infractions.forEach(inf => {
            const el = document.getElementById(`count-${inf.id}`);
            if (el) el.textContent = this.counts[inf.id];
        });

        if (statusEl) {
            if (total >= 20) {
                statusEl.innerHTML = `<span style="color:#FF3B30">🚫 SUSPENSO! Sua CNH seria cassada.</span>`;
            } else if (total >= 15) {
                statusEl.innerHTML = `<span style="color:#FF9500">⚠️ ATENÇÃO! Faltam apenas ${20 - total} pontos para suspensão.</span>`;
            } else if (total >= 10) {
                statusEl.innerHTML = `<span style="color:#FFCC02">⚡ Cuidado! Você está acumulando pontos.</span>`;
            } else if (total > 0) {
                statusEl.innerHTML = `<span style="color:#34C759">✅ Seguro por enquanto. Dirija com responsabilidade!</span>`;
            } else {
                statusEl.innerHTML = `<span style="color:var(--text-muted)">Adicione infrações para calcular.</span>`;
            }
        }
    },

    reset() {
        this.counts = { grave: 0, gravissima: 0, media: 0, leve: 0 };
        this.renderResult();
    }
};

// ============ QUIZ DE SINAIS ============
const QuizSinais = {
    _originalSinais: [
        {
            // R-19 Velocidade Máxima 60 - placa circular brasileira real
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <circle cx="61" cy="62" r="52" fill="rgba(0,0,0,0.13)"/>
  <!-- Fundo branco -->
  <circle cx="60" cy="60" r="52" fill="white"/>
  <!-- Borda vermelha dupla (anel externo) -->
  <circle cx="60" cy="60" r="52" fill="none" stroke="#CC0000" stroke-width="10"/>
  <!-- Número -->
  <text x="60" y="74" text-anchor="middle" font-size="38" font-weight="900" fill="#1a1a1a" font-family="Arial Black, sans-serif" letter-spacing="-2">60</text>
</svg>`,
            pergunta: 'O que significa este sinal circular com bordas vermelhas?',
            opcoes: ['Velocidade mínima 60 km/h', 'Velocidade máxima 60 km/h', 'Proibido em pista dupla acima de 60', 'Recomendação de 60 km/h'],
            correta: 1,
            explicacao: 'R-19 — Velocidade Máxima Permitida. Placa circular, fundo branco, borda vermelha = regulamentação. O número indica a velocidade MÁXIMA.'
        },
        {
            // R-1 PARE - octogonal vermelha
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <polygon points="62,6 97,19 110,54 97,89 62,102 27,89 14,54 27,19" fill="rgba(0,0,0,0.13)" transform="translate(1,2)"/>
  <!-- Octógono vermelho -->
  <polygon points="62,6 97,19 110,54 97,89 62,102 27,89 14,54 27,19" fill="#CC0000"/>
  <!-- Borda interna branca -->
  <polygon points="62,14 91,25 102,54 91,83 62,94 33,83 22,54 33,25" fill="none" stroke="white" stroke-width="3"/>
  <!-- PARE -->
  <text x="62" y="66" text-anchor="middle" font-size="26" font-weight="900" fill="white" font-family="Arial Black, sans-serif" letter-spacing="1">PARE</text>
</svg>`,
            pergunta: 'Esta placa octogonal vermelha determina:',
            opcoes: ['Reduza a velocidade', 'Dê a preferência', 'Pare completamente antes de prosseguir', 'Proibido ultrapassar'],
            correta: 2,
            explicacao: 'R-1 — PARE. Única placa octogonal do trânsito brasileiro. O condutor deve parar completamente e só avançar quando for seguro.'
        },
        {
            // R-2 Dê a Preferência - triângulo invertido
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <polygon points="60,108 6,16 114,16" fill="rgba(0,0,0,0.13)" transform="translate(1,2)"/>
  <!-- Triângulo branco invertido -->
  <polygon points="60,108 6,16 114,16" fill="white"/>
  <!-- Borda vermelha -->
  <polygon points="60,108 6,16 114,16" fill="none" stroke="#CC0000" stroke-width="8"/>
  <!-- Borda interna vermelha fina -->
  <polygon points="60,96 15,24 105,24" fill="none" stroke="#CC0000" stroke-width="3"/>
  <!-- Texto -->
  <text x="60" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#CC0000" font-family="Arial, sans-serif">DÊ A</text>
  <text x="60" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#CC0000" font-family="Arial, sans-serif">PREFERÊNCIA</text>
</svg>`,
            pergunta: 'Esta placa triangular invertida com bordas vermelhas significa:',
            opcoes: ['Perigo à frente', 'Dê a preferência a quem vem da direita', 'Reduza a velocidade obrigatoriamente', 'Cruzamento perigoso'],
            correta: 1,
            explicacao: 'R-2 — Dê a Preferência. Triângulo invertido com borda vermelha. Você deve ceder passagem aos veículos da via prioritária.'
        },
        {
            // A-1a Curva perigosa à direita - losango amarelo
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <rect x="20" y="20" width="82" height="82" rx="6" fill="rgba(0,0,0,0.13)" transform="rotate(45 61 61) translate(1,2)"/>
  <!-- Losango amarelo -->
  <rect x="18" y="18" width="84" height="84" rx="5" fill="#FFCC00" transform="rotate(45 60 60)"/>
  <!-- Borda preta fina -->
  <rect x="18" y="18" width="84" height="84" rx="5" fill="none" stroke="#1a1a1a" stroke-width="2.5" transform="rotate(45 60 60)"/>
  <!-- Seta de curva à direita -->
  <path d="M52,78 L52,52 Q52,40 64,40 L70,40" fill="none" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="64,33 72,40 64,47" fill="none" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
            pergunta: 'Esta placa em forma de losango amarelo com seta indica:',
            opcoes: ['Proibido virar à direita', 'Advertência: curva perigosa à direita', 'Retorno obrigatório', 'Pista em obras à frente'],
            correta: 1,
            explicacao: 'A-1a — Curva Perigosa à Direita. Losango amarelo = ADVERTÊNCIA. Avisa que há uma curva perigosa à frente. Reduza a velocidade!'
        },
        {
            // R-6a Proibido Estacionar - círculo com E barrado
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <circle cx="61" cy="62" r="52" fill="rgba(0,0,0,0.13)"/>
  <!-- Fundo branco -->
  <circle cx="60" cy="60" r="52" fill="white"/>
  <!-- Borda vermelha -->
  <circle cx="60" cy="60" r="52" fill="none" stroke="#CC0000" stroke-width="8"/>
  <!-- Letra E azul -->
  <text x="60" y="74" text-anchor="middle" font-size="46" font-weight="900" fill="#003399" font-family="Arial Black, sans-serif">E</text>
  <!-- Barra diagonal vermelha -->
  <line x1="20" y1="88" x2="100" y2="32" stroke="#CC0000" stroke-width="8" stroke-linecap="round"/>
</svg>`,
            pergunta: 'A placa circular com E azul e barra vermelha indica:',
            opcoes: ['Estacionamento permitido', 'Proibido estacionar', 'Proibido parar e estacionar', 'Estacionamento pago'],
            correta: 1,
            explicacao: 'R-6a — Proibido Estacionar. O E azul barrado significa que é proibido deixar o veículo parado. Diferente de R-6b (proibido parar E estacionar).'
        },
        {
            // Semáforo brasileiro com caixa cinza
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra da caixa -->
  <rect x="35" y="7" width="52" height="108" rx="10" fill="rgba(0,0,0,0.18)" transform="translate(2,2)"/>
  <!-- Caixa do semáforo cinza-escuro -->
  <rect x="35" y="7" width="52" height="108" rx="10" fill="#2d2d2d"/>
  <!-- Borda da caixa -->
  <rect x="35" y="7" width="52" height="108" rx="10" fill="none" stroke="#1a1a1a" stroke-width="2"/>
  <!-- Luz vermelha apagada -->
  <circle cx="61" cy="33" r="17" fill="#4a0000"/>
  <circle cx="61" cy="33" r="17" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
  <!-- Luz AMARELA acesa -->
  <circle cx="61" cy="61" r="17" fill="#FF9500"/>
  <circle cx="61" cy="61" r="17" fill="none" stroke="#CC7700" stroke-width="1.5"/>
  <!-- Brilho na amarela -->
  <ellipse cx="55" cy="55" rx="7" ry="5" fill="rgba(255,255,200,0.35)"/>
  <!-- Luz verde apagada -->
  <circle cx="61" cy="89" r="17" fill="#004a00"/>
  <circle cx="61" cy="89" r="17" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
</svg>`,
            pergunta: 'O semáforo com a luz AMARELA acesa determina que o condutor deve:',
            opcoes: ['Acelerar para passar antes de fechar', 'Atenção — preparar-se para parar', 'Parar imediatamente em qualquer situação', 'Ligar o pisca-alerta e avançar'],
            correta: 1,
            explicacao: 'Luz amarela = ATENÇÃO. O sinal está prestes a fechar. Reduza a velocidade e prepare-se para parar. Nunca acelere no amarelo!'
        },
        {
            // R-4b Proibido virar à esquerda
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <circle cx="61" cy="62" r="52" fill="rgba(0,0,0,0.13)"/>
  <!-- Fundo branco -->
  <circle cx="60" cy="60" r="52" fill="white"/>
  <!-- Borda vermelha -->
  <circle cx="60" cy="60" r="52" fill="none" stroke="#CC0000" stroke-width="8"/>
  <!-- Seta virando à esquerda (preta) -->
  <path d="M72,80 L72,54 Q72,38 55,38 L48,38" fill="none" stroke="#1a1a1a" stroke-width="7" stroke-linecap="round"/>
  <polyline points="54,31 46,39 54,47" fill="none" stroke="#1a1a1a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Barra diagonal vermelha -->
  <line x1="22" y1="90" x2="98" y2="30" stroke="#CC0000" stroke-width="8" stroke-linecap="round"/>
</svg>`,
            pergunta: 'Esta placa circular com seta e barra vermelha indica:',
            opcoes: ['Sentido único à direita', 'Proibido virar à esquerda', 'Proibido seguir em frente', 'Retorno permitido'],
            correta: 1,
            explicacao: 'R-4b — Proibido Virar à Esquerda. Toda placa circular com seta barrada por linha vermelha proíbe aquele movimento específico.'
        },
        {
            // A-14 Semáforo à frente - losango amarelo
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Losango amarelo -->
  <rect x="18" y="18" width="84" height="84" rx="5" fill="#FFCC00" transform="rotate(45 60 60)"/>
  <rect x="18" y="18" width="84" height="84" rx="5" fill="none" stroke="#1a1a1a" stroke-width="2.5" transform="rotate(45 60 60)"/>
  <!-- Mini semáforo centralizado -->
  <rect x="48" y="32" width="24" height="56" rx="5" fill="#2d2d2d"/>
  <circle cx="60" cy="45" r="8" fill="#CC0000" opacity="0.6"/>
  <circle cx="60" cy="60" r="8" fill="#FF9500"/>
  <circle cx="60" cy="75" r="8" fill="#009900" opacity="0.5"/>
</svg>`,
            pergunta: 'Esta placa losangular amarela com semáforo adverte sobre:',
            opcoes: ['Semáforo com defeito', 'Semáforo à frente — prepare-se para parar', 'Cruzamento sem semáforo', 'Área com radar'],
            correta: 1,
            explicacao: 'A-14 — Semáforo à Frente. Losango amarelo = advertência. Avisa que há um semáforo próximo para que o condutor já reduza a velocidade.'
        },
        {
            // Placa de indicação verde de rodovia
            svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <rect x="5" y="7" width="152" height="88" rx="8" fill="rgba(0,0,0,0.2)"/>
  <!-- Fundo verde rodovia -->
  <rect x="4" y="5" width="152" height="88" rx="8" fill="#006633"/>
  <!-- Borda branca -->
  <rect x="4" y="5" width="152" height="88" rx="8" fill="none" stroke="white" stroke-width="3"/>
  <!-- Escudo BR -->
  <rect x="14" y="18" width="32" height="24" rx="3" fill="#003399"/>
  <text x="30" y="29" text-anchor="middle" font-size="8" fill="white" font-weight="700">BR</text>
  <text x="30" y="39" text-anchor="middle" font-size="8" fill="white" font-weight="700">101</text>
  <!-- Nome da cidade -->
  <text x="88" y="38" text-anchor="middle" font-size="14" fill="white" font-weight="700" font-family="Arial, sans-serif">São Paulo</text>
  <!-- Linha divisória -->
  <line x1="14" y1="50" x2="142" y2="50" stroke="white" stroke-width="1.5" opacity="0.6"/>
  <!-- Distância e seta -->
  <text x="75" y="70" text-anchor="middle" font-size="12" fill="white" font-family="Arial, sans-serif">350 km</text>
  <text x="135" y="70" text-anchor="middle" font-size="18" fill="white">→</text>
</svg>`,
            pergunta: 'Placas retangulares com fundo VERDE em rodovias indicam:',
            opcoes: ['Área de preservação ambiental', 'Indicação de destinos e distâncias', 'Proibição de acesso', 'Advertência de perigo'],
            correta: 1,
            explicacao: 'Placas verdes de indicação informam destinos, distâncias e rodovias. São exclusivas de rodovias federais e estaduais no Brasil.'
        },
        {
            // A-9 Lombada
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Losango amarelo -->
  <rect x="18" y="18" width="84" height="84" rx="5" fill="#FFCC00" transform="rotate(45 60 60)"/>
  <rect x="18" y="18" width="84" height="84" rx="5" fill="none" stroke="#1a1a1a" stroke-width="2.5" transform="rotate(45 60 60)"/>
  <!-- Símbolo de lombada: carro sobre elevação -->
  <rect x="30" y="70" width="60" height="5" rx="2" fill="#1a1a1a"/>
  <!-- Elevação (lombada) -->
  <path d="M35,70 Q60,50 85,70" fill="#1a1a1a"/>
  <!-- Carro simplificado -->
  <rect x="44" y="50" width="32" height="16" rx="3" fill="#1a1a1a"/>
  <rect x="49" y="43" width="22" height="12" rx="2" fill="#1a1a1a"/>
  <circle cx="50" cy="67" r="5" fill="#555"/>
  <circle cx="70" cy="67" r="5" fill="#555"/>
</svg>`,
            pergunta: 'Esta placa losangular amarela com carro sobre elevação indica:',
            opcoes: ['Proibido ultrapassar', 'Advertência: lombada ou ondulação à frente', 'Estrada em mau estado', 'Área de pedágio'],
            correta: 1,
            explicacao: 'A-9 — Lombada ou Ondulação. Losango amarelo advertindo que há lombada à frente. Reduza a velocidade para não danificar o veículo.'
        },
        {
            // R-24a Faixa de pedestres - placa retangular
            svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <!-- Sombra -->
  <circle cx="61" cy="62" r="52" fill="rgba(0,0,0,0.13)"/>
  <!-- Fundo branco -->
  <circle cx="60" cy="60" r="52" fill="white"/>
  <!-- Borda vermelha -->
  <circle cx="60" cy="60" r="52" fill="none" stroke="#CC0000" stroke-width="8"/>
  <!-- Pedestre estilizado (padrão brasileiro) -->
  <!-- Cabeça -->
  <circle cx="60" cy="28" r="8" fill="#1a1a1a"/>
  <!-- Corpo -->
  <line x1="60" y1="36" x2="60" y2="64" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
  <!-- Braços -->
  <line x1="42" y1="50" x2="78" y2="50" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
  <!-- Pernas -->
  <line x1="60" y1="64" x2="44" y2="88" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
  <line x1="60" y1="64" x2="76" y2="88" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
</svg>`,
            pergunta: 'Esta placa circular com pedestre estilizado indica:',
            opcoes: ['Área de lazer para pedestres', 'Proibido trânsito de pedestres', 'Passagem obrigatória de pedestres à frente', 'Área escolar'],
            correta: 2,
            explicacao: 'Placa de regulamentação indicando que há faixa de pedestres à frente. Reduza a velocidade e priorize o pedestre que estiver atravessando.'
        },
        {
            // Linha dupla contínua amarela - sinalização horizontal
            svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Asfalto -->
  <rect width="160" height="100" fill="#555"/>
  <!-- Textura de asfalto -->
  <rect width="160" height="100" fill="url(#asf)" opacity="0.3"/>
  <!-- Duas linhas contínuas amarelas no centro -->
  <line x1="0" y1="44" x2="160" y2="44" stroke="#FFCC00" stroke-width="5"/>
  <line x1="0" y1="56" x2="160" y2="56" stroke="#FFCC00" stroke-width="5"/>
  <!-- Bordas brancas laterais -->
  <line x1="0" y1="10" x2="160" y2="10" stroke="white" stroke-width="3" stroke-dasharray="20,15"/>
  <line x1="0" y1="90" x2="160" y2="90" stroke="white" stroke-width="3" stroke-dasharray="20,15"/>
  <!-- Legenda -->
  <rect x="4" y="4" width="152" height="92" rx="6" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
</svg>`,
            pergunta: 'A dupla linha contínua AMARELA no centro da pista indica:',
            opcoes: ['Ultrapassagem permitida para ambos os sentidos', 'Proibição total de ultrapassagem em ambos os sentidos', 'Apenas veículos pesados devem usar esta via', 'Área de pedágio à frente'],
            correta: 1,
            explicacao: 'Dupla linha contínua amarela = máxima restrição. NENHUM veículo nos dois sentidos pode cruzar ou ultrapassar. É a sinalização horizontal mais restritiva.'
        },
    ],
    sinais: [],
    current: 0,
    score: 0,
    answered: false,

    start() {
        this.sinais = [...this._originalSinais].sort(() => Math.random() - 0.5);
        this.current = 0;
        this.score = 0;
        this.answered = false;
        // Use requestAnimationFrame to ensure DOM is ready after navigate
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                this.render();
            });
        });
    },

    render() {
        const sinal = this.sinais[this.current];
        const svgEl = document.getElementById('quiz-sinais-svg');
        const pergEl = document.getElementById('quiz-sinais-pergunta');
        const optsEl = document.getElementById('quiz-sinais-opcoes');
        const countEl = document.getElementById('quiz-sinais-count');
        const scoreEl = document.getElementById('quiz-sinais-score');
        const explEl = document.getElementById('quiz-sinais-explicacao');

        if (!svgEl) {
            // DOM not ready yet, retry
            setTimeout(() => this.render(), 100);
            return;
        }

        svgEl.innerHTML = sinal.svg;
        if (pergEl) pergEl.textContent = sinal.pergunta;
        if (countEl) countEl.textContent = `${this.current + 1} / ${this.sinais.length}`;
        if (scoreEl) scoreEl.textContent = `✅ ${this.score} acertos`;
        if (explEl) explEl.style.display = 'none';

        if (!optsEl) return;
        optsEl.innerHTML = '';
        this.answered = false;

        sinal.opcoes.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-sinal-opt';
            btn.textContent = opt;
            btn.onclick = () => this.answer(i);
            optsEl.appendChild(btn);
        });
    },

    answer(idx) {
        if (this.answered) return;
        this.answered = true;

        const sinal = this.sinais[this.current];
        const opts = document.querySelectorAll('.quiz-sinal-opt');
        const explEl = document.getElementById('quiz-sinais-explicacao');

        opts.forEach((btn, i) => {
            btn.disabled = true;
            if (i === sinal.correta) btn.classList.add('correct');
            else if (i === idx) btn.classList.add('wrong');
        });

        if (idx === sinal.correta) {
            this.score++;
            const scoreEl = document.getElementById('quiz-sinais-score');
            if (scoreEl) scoreEl.textContent = `✅ ${this.score} acertos`;
            Store.addXP(5);
        }

        if (explEl) {
            explEl.textContent = '💡 ' + sinal.explicacao;
            explEl.style.display = 'block';
        }

        setTimeout(() => {
            if (this.current < this.sinais.length - 1) {
                this.current++;
                this.render();
            } else {
                this.showResult();
            }
        }, 2500);
    },

    showResult() {
        const container = document.getElementById('quiz-sinais-container');
        if (!container) return;
        const pct = Math.round((this.score / this.sinais.length) * 100);
        const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';
        const msg = pct >= 80 ? 'Excelente! Você domina os sinais!' : pct >= 60 ? 'Bom trabalho! Continue praticando.' : 'Continue estudando os sinais!';
        container.innerHTML = `
            <div style="text-align:center; padding: 32px 16px;">
                <div style="font-size:64px; margin-bottom:16px;">${emoji}</div>
                <h3 style="font-size:22px; margin-bottom:8px; color:var(--text-primary);">Quiz Finalizado!</h3>
                <div style="font-size:56px; font-weight:900; color:var(--primary); margin: 16px 0;">${this.score}<span style="font-size:24px;color:var(--text-muted);">/${this.sinais.length}</span></div>
                <p style="color:var(--text-muted); margin-bottom:8px;">${pct}% de acertos</p>
                <p style="color:var(--text-primary); font-weight:600; margin-bottom:28px;">${msg}</p>
                <button class="btn-primary" onclick="QuizSinais.start()" style="width:100%;margin-bottom:10px;">
                    <i class="fas fa-redo"></i> Jogar Novamente
                </button>
                <button class="btn-secondary" style="width:100%;" onclick="App.navigate('home')">
                    <i class="fas fa-home"></i> Ir ao Início
                </button>
            </div>
        `;
    }
};

// ============ DICA DO DIA ============
const DicaDoDia = {
    dicas: [
        { emoji: '🚦', titulo: 'Amarelo ≠ Acelere!', texto: 'Sinal amarelo significa ATENÇÃO, não "acelere antes de fechar". Reduza a velocidade e prepare-se para parar.' },
        { emoji: '📱', titulo: 'Celular ao volante', texto: 'Usar o celular dirigindo aumenta em 4× o risco de acidente. É infração GRAVÍSSIMA: 7 pontos + multa R$293,47.' },
        { emoji: '💧', titulo: 'Chuva = Distância dobrada', texto: 'Em piso molhado, dobre a distância de segurança para o veículo da frente. A frenagem leva mais tempo.' },
        { emoji: '🌙', titulo: 'Sonolência ao volante', texto: 'Pare a cada 2 horas em viagens longas. Sonolência é tão perigosa quanto a embriaguez!' },
        { emoji: '⚗️', titulo: 'Zero de álcool', texto: 'A "Lei Seca" vale para qualquer quantidade de álcool. Mesmo 1 cerveja pode resultar em multa gravíssima.' },
        { emoji: '🔦', titulo: 'Farol baixo de dia', texto: 'Em rodovias, o farol baixo é obrigatório até mesmo durante o dia, para aumentar a visibilidade.' },
        { emoji: '🏁', titulo: 'Regra dos 2 segundos', texto: 'Para medir distância segura: quando o carro da frente passar por um ponto fixo, conte 2 segundos antes de passar pelo mesmo ponto.' },
        { emoji: '🧯', titulo: 'Extintor no carro', texto: 'Veículos de uso particular não são mais obrigados a ter extintor, mas é altamente recomendado ter um de 1 kg ABC.' },
        { emoji: '🛞', titulo: 'Calibre dos pneus', texto: 'Pneus com pressão incorreta aumentam o consumo de combustível, reduzem a vida útil e podem causar aquaplanagem.' },
        { emoji: '👁️', titulo: 'Pontos cegos', texto: 'Caminhões têm grandes zonas cegas. Nunca dirija na lateral ou muito perto da traseira de um veículo pesado.' },
        { emoji: '🚗', titulo: 'Antes de partir', texto: 'Verifique pneus, espelhos, cinto e documentos (CNH + CRLV) antes de cada viagem. Prevenção salva vidas.' },
        { emoji: '🌧️', titulo: 'Aquaplanagem', texto: 'Se aquaplaning ocorrer: tire o pé do acelerador suavemente, não freine bruscamente, mantenha o volante reto.' },
        { emoji: '🚸', titulo: 'Zonas escolares', texto: 'Ao ver placa de área escolar: reduza velocidade, redobre atenção. Crianças podem surgir de lugares inesperados.' },
        { emoji: '💡', titulo: 'Luz de freio queimada', texto: 'Antes de ligar o carro, peça a alguém verificar se todas as luzes traseiras e de freio estão funcionando.' },
    ],

    get() {
        const dayIndex = new Date().getDate() % this.dicas.length;
        return this.dicas[dayIndex];
    },

    render() {
        const dica = this.get();
        const el = document.getElementById('dica-do-dia-card');
        if (!el) return;
        el.innerHTML = `
            <div class="dica-emoji">${dica.emoji}</div>
            <div class="dica-content">
                <div class="dica-titulo">${dica.titulo}</div>
                <div class="dica-texto">${dica.texto}</div>
            </div>
        `;
    }
};

// ============ HISTÓRICO DE SIMULADOS (CHART) ============
const HistoricoChart = {
    render() {
        const stats = Store.getStats();
        const history = stats.history || [];
        const container = document.getElementById('historico-chart');
        if (!container) return;

        if (history.length === 0) {
            container.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:32px 0;">Faça seu primeiro simulado para ver o histórico!</p>';
            return;
        }

        const last10 = history.slice(-10);
        const maxScore = 30;

        let bars = last10.map((h, i) => {
            const pct = (h.correct / maxScore) * 100;
            const color = h.passed ? 'var(--success)' : '#FF6B6B';
            const date = new Date(h.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
            return `
                <div class="hist-bar-wrap" title="${h.correct}/30 em ${date}">
                    <div class="hist-bar-val">${h.correct}</div>
                    <div class="hist-bar-outer">
                        <div class="hist-bar-inner" style="height:${pct}%; background:${color};"></div>
                    </div>
                    <div class="hist-bar-date">${date}</div>
                </div>
            `;
        }).join('');

        const avgCorrect = last10.reduce((s, h) => s + h.correct, 0) / last10.length;
        const passRate = Math.round((last10.filter(h => h.passed).length / last10.length) * 100);

        container.innerHTML = `
            <div class="hist-summary">
                <div class="hist-sum-item">
                    <span class="hist-sum-val">${Math.round(avgCorrect)}/30</span>
                    <span class="hist-sum-label">Média</span>
                </div>
                <div class="hist-sum-item">
                    <span class="hist-sum-val">${passRate}%</span>
                    <span class="hist-sum-label">Aprovações</span>
                </div>
                <div class="hist-sum-item">
                    <span class="hist-sum-val">${history.length}</span>
                    <span class="hist-sum-label">Simulados</span>
                </div>
            </div>
            <div class="hist-bars">${bars}</div>
            <div class="hist-legend">
                <span class="hist-leg-item"><span class="hist-dot" style="background:var(--success)"></span> Aprovado (≥21)</span>
                <span class="hist-leg-item"><span class="hist-dot" style="background:#FF6B6B"></span> Reprovado</span>
            </div>
        `;
    }
};
