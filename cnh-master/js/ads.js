// ========================================
// CNH MASTER - SISTEMA DE ANÚNCIOS
// Integração pronta para AdMob / Google Ads
// ========================================

const Ads = {

    // ────────────────────────────────────────
    // CONFIGURAÇÃO — troque pelos seus IDs reais
    // AdMob: substitua os valores abaixo após
    // criar seu app em admob.google.com
    // ────────────────────────────────────────
    config: {
        // IDs de TESTE (seguros para desenvolvimento)
        // Em produção, troque pelos seus IDs reais do AdMob
        bannerId:       'ca-app-pub-3940256099942544/6300978111',  // teste
        interstitialId: 'ca-app-pub-3940256099942544/1033173712',  // teste
        rewardedId:     'ca-app-pub-3940256099942544/5224354917',  // teste

        // Frequência do intersticial (a cada N simulados)
        interstitialFrequency: 2,
    },

    _simuladoCount: 0,
    _interstitialReady: false,

    // ────────────────────────────────────────
    // INICIALIZAÇÃO
    // ────────────────────────────────────────
    init() {
        this._simuladoCount = parseInt(localStorage.getItem('cnh_ad_count') || '0');
        this.renderBanners();

        // Se estiver rodando como app nativo (Capacitor/Cordova),
        // inicializa o SDK do AdMob aqui
        if (window.admob) {
            this._initAdMobNative();
        }
    },

    // ────────────────────────────────────────
    // BANNER — renderiza slots nos containers
    // ────────────────────────────────────────
    renderBanners() {
        const containers = document.querySelectorAll('.ad-banner-slot');
        containers.forEach(el => {
            // Em ambiente web: exibe placeholder visual profissional
            // Em app nativo com AdMob SDK: SDK sobrepõe com anúncio real
            if (!window.admob) {
                el.innerHTML = this._bannerPlaceholder();
            }
        });
    },

    _bannerPlaceholder() {
        // Placeholder visual para testes — substitua por tag real do AdSense
        // ou deixe vazio e o AdMob SDK preencherá automaticamente
        return `
            <div class="ad-placeholder">
                <span class="ad-label">Publicidade</span>
                <div class="ad-placeholder-inner">
                    <!-- 
                        PARA WEB (AdSense): cole aqui o código do Google AdSense
                        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                        <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="XXXXXXXXXX" data-ad-format="auto"></ins>
                        <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
                        
                        PARA APP NATIVO (AdMob): o SDK preenche automaticamente
                    -->
                    <i class="fas fa-ad"></i>
                    <span>Seu anúncio aqui</span>
                </div>
            </div>
        `;
    },

    // ────────────────────────────────────────
    // INTERSTICIAL — exibe após simulados
    // ────────────────────────────────────────
    showInterstitial() {
        this._simuladoCount++;
        localStorage.setItem('cnh_ad_count', this._simuladoCount);

        // Só exibe a cada N simulados
        if (this._simuladoCount % this.config.interstitialFrequency !== 0) return;

        if (window.admob) {
            // App nativo: usa SDK do AdMob
            this._showAdMobInterstitial();
        } else {
            // Web/PWA: exibe modal de anúncio simulado
            this._showWebInterstitial();
        }
    },

    _showWebInterstitial() {
        // Modal de intersticial para web/PWA
        // Em produção web, substitua o conteúdo pelo código do AdSense
        const overlay = document.getElementById('ad-interstitial-overlay');
        if (!overlay) return;

        overlay.style.display = 'flex';

        // Auto-fecha após 5 segundos
        let countdown = 5;
        const btn = document.getElementById('ad-skip-btn');
        const timer = document.getElementById('ad-countdown');

        if (btn) btn.disabled = true;
        if (timer) timer.textContent = countdown;

        const interval = setInterval(() => {
            countdown--;
            if (timer) timer.textContent = countdown;
            if (countdown <= 0) {
                clearInterval(interval);
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = 'Fechar anúncio ✕';
                }
            }
        }, 1000);
    },

    closeInterstitial() {
        const overlay = document.getElementById('ad-interstitial-overlay');
        if (overlay) overlay.style.display = 'none';
    },

    // ────────────────────────────────────────
    // INTEGRAÇÃO NATIVA ADMOB (Capacitor/Cordova)
    // Descomente e adapte quando publicar como app
    // ────────────────────────────────────────
    _initAdMobNative() {
        /* 
        // Exemplo com @capacitor-community/admob
        AdMob.initialize({
            requestTrackingAuthorization: true,
            testingDevices: ['DEVICE_ID_AQUI'],
            initializeForTesting: true  // mude para false em produção
        });

        // Carrega banner
        AdMob.showBanner({
            adId: this.config.bannerId,
            adSize: BannerAdSize.BANNER,
            position: BannerAdPosition.BOTTOM_CENTER,
            margin: 0,
        });
        */
    },

    _showAdMobInterstitial() {
        /*
        // Exemplo com @capacitor-community/admob
        AdMob.prepareInterstitial({ adId: this.config.interstitialId });
        AdMob.showInterstitial();
        */
    }
};
