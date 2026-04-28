// ========================================
// CNH MASTER - APOSTILA COMPLETA v1.0
// Conteúdo teórico completo com SVGs
// ========================================

const Apostila = {

    chapters: [
        {
            id: 'legislacao',
            title: 'Legislação de Trânsito',
            icon: '⚖️',
            color: '#6C63FF',
            desc: 'CTB, multas, habilitação e normas gerais',
            sections: [
                {
                    title: 'O que é o CTB?',
                    content: `
                        <p>O <strong>Código de Trânsito Brasileiro (CTB)</strong> é a Lei nº 9.503, de 23 de setembro de 1997. É a principal norma que regula o trânsito em todo o território nacional.</p>
                        <div class="apostila-destaque purple">
                            <i class="fas fa-gavel"></i>
                            <div>
                                <strong>CTB = Lei nº 9.503/1997</strong>
                                <p>Vigente em todo o Brasil, trata de veículos, condutores, infrações, penalidades e normas de circulação.</p>
                            </div>
                        </div>
                        <p>O CTB define os direitos e deveres de todos os usuários do trânsito: pedestres, motoristas, ciclistas e passageiros.</p>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <!-- Livro/Código -->
                        <rect x="100" y="30" width="120" height="150" rx="8" fill="#6C63FF" opacity="0.15" stroke="#6C63FF" stroke-width="2"/>
                        <rect x="108" y="40" width="104" height="130" rx="6" fill="white"/>
                        <!-- Linhas de texto simuladas -->
                        <rect x="118" y="58" width="84" height="5" rx="2" fill="#6C63FF" opacity="0.7"/>
                        <rect x="118" y="70" width="60" height="4" rx="2" fill="#999" opacity="0.5"/>
                        <rect x="118" y="80" width="74" height="4" rx="2" fill="#999" opacity="0.4"/>
                        <rect x="118" y="90" width="50" height="4" rx="2" fill="#999" opacity="0.4"/>
                        <line x1="118" y1="105" x2="202" y2="105" stroke="#6C63FF" stroke-width="1" opacity="0.3"/>
                        <rect x="118" y="112" width="84" height="4" rx="2" fill="#999" opacity="0.4"/>
                        <rect x="118" y="122" width="66" height="4" rx="2" fill="#999" opacity="0.4"/>
                        <rect x="118" y="132" width="78" height="4" rx="2" fill="#999" opacity="0.4"/>
                        <rect x="118" y="142" width="55" height="4" rx="2" fill="#999" opacity="0.4"/>
                        <!-- Lacre dourado -->
                        <circle cx="160" cy="52" r="8" fill="#FFB347"/>
                        <text x="160" y="56" text-anchor="middle" font-size="8" fill="white" font-weight="bold">BR</text>
                        <!-- Label -->
                        <text x="160" y="185" text-anchor="middle" font-size="11" fill="#6C63FF" font-weight="600">Código de Trânsito Brasileiro</text>
                        <text x="160" y="197" text-anchor="middle" font-size="9" fill="#888">Lei nº 9.503/1997</text>
                    </svg>`
                },
                {
                    title: 'Categorias de Habilitação',
                    content: `
                        <p>A CNH é dividida em <strong>categorias</strong>, cada uma autorizando um tipo diferente de veículo:</p>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Categoria</th><th>Veículos Permitidos</th></tr></thead>
                                <tbody>
                                    <tr><td><span class="badge-cat cat-a">A</span></td><td>Motocicletas, motonetas, ciclomotores</td></tr>
                                    <tr><td><span class="badge-cat cat-b">B</span></td><td>Automóveis e camionetes (até 3.500 kg)</td></tr>
                                    <tr><td><span class="badge-cat cat-c">C</span></td><td>Veículos de carga (acima de 3.500 kg)</td></tr>
                                    <tr><td><span class="badge-cat cat-d">D</span></td><td>Veículos de passageiros (mais de 8 lugares)</td></tr>
                                    <tr><td><span class="badge-cat cat-e">E</span></td><td>Combinação de veículos (carretas, bitrens)</td></tr>
                                    <tr><td><span class="badge-cat cat-ab">AB</span></td><td>Moto + Automóvel (cumulativo)</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="apostila-destaque orange">
                            <i class="fas fa-exclamation-triangle"></i>
                            <div><strong>Atenção!</strong> Categoria B não habilita para motos. Para conduzir moto e carro, é necessária a categoria AB.</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <!-- Categoria A: Moto -->
                        <g transform="translate(20, 20)">
                            <circle cx="30" cy="30" r="28" fill="#6C63FF" opacity="0.15" stroke="#6C63FF" stroke-width="2"/>
                            <text x="30" y="35" text-anchor="middle" font-size="22" font-weight="bold" fill="#6C63FF">A</text>
                            <!-- Moto icon -->
                            <ellipse cx="30" cy="56" rx="10" ry="4" fill="#6C63FF" opacity="0.4"/>
                            <circle cx="22" cy="54" r="4" fill="none" stroke="#6C63FF" stroke-width="2"/>
                            <circle cx="38" cy="54" r="4" fill="none" stroke="#6C63FF" stroke-width="2"/>
                            <line x1="22" y1="54" x2="38" y2="54" stroke="#6C63FF" stroke-width="2"/>
                            <text x="30" y="72" text-anchor="middle" font-size="8" fill="#555">Moto</text>
                        </g>
                        <!-- Categoria B: Carro -->
                        <g transform="translate(85, 20)">
                            <circle cx="30" cy="30" r="28" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" stroke-width="2"/>
                            <text x="30" y="35" text-anchor="middle" font-size="22" font-weight="bold" fill="#00C9A7">B</text>
                            <!-- Car icon -->
                            <rect x="16" y="52" width="28" height="10" rx="3" fill="#00C9A7" opacity="0.6"/>
                            <rect x="18" y="48" width="24" height="6" rx="2" fill="#00C9A7" opacity="0.4"/>
                            <circle cx="21" cy="63" r="3" fill="#00C9A7"/>
                            <circle cx="39" cy="63" r="3" fill="#00C9A7"/>
                            <text x="30" y="74" text-anchor="middle" font-size="8" fill="#555">Carro</text>
                        </g>
                        <!-- Categoria C: Caminhão -->
                        <g transform="translate(150, 20)">
                            <circle cx="30" cy="30" r="28" fill="#FF6B6B" opacity="0.15" stroke="#FF6B6B" stroke-width="2"/>
                            <text x="30" y="35" text-anchor="middle" font-size="22" font-weight="bold" fill="#FF6B6B">C</text>
                            <!-- Truck icon -->
                            <rect x="10" y="50" width="18" height="13" rx="2" fill="#FF6B6B" opacity="0.6"/>
                            <rect x="28" y="54" width="20" height="9" rx="2" fill="#FF6B6B" opacity="0.4"/>
                            <circle cx="16" cy="64" r="3" fill="#FF6B6B"/>
                            <circle cx="42" cy="64" r="3" fill="#FF6B6B"/>
                            <text x="30" y="74" text-anchor="middle" font-size="8" fill="#555">Caminhão</text>
                        </g>
                        <!-- Categoria D: Ônibus -->
                        <g transform="translate(215, 20)">
                            <circle cx="30" cy="30" r="28" fill="#FFB347" opacity="0.15" stroke="#FFB347" stroke-width="2"/>
                            <text x="30" y="35" text-anchor="middle" font-size="22" font-weight="bold" fill="#FFB347">D</text>
                            <!-- Bus icon -->
                            <rect x="13" y="48" width="34" height="15" rx="3" fill="#FFB347" opacity="0.5"/>
                            <rect x="16" y="51" width="6" height="5" rx="1" fill="white" opacity="0.8"/>
                            <rect x="24" y="51" width="6" height="5" rx="1" fill="white" opacity="0.8"/>
                            <rect x="32" y="51" width="6" height="5" rx="1" fill="white" opacity="0.8"/>
                            <circle cx="19" cy="64" r="3" fill="#FFB347"/>
                            <circle cx="41" cy="64" r="3" fill="#FFB347"/>
                            <text x="30" y="74" text-anchor="middle" font-size="8" fill="#555">Ônibus</text>
                        </g>
                        <!-- Categoria E: Carreta -->
                        <g transform="translate(55, 110)">
                            <circle cx="30" cy="30" r="28" fill="#51CF66" opacity="0.15" stroke="#51CF66" stroke-width="2"/>
                            <text x="30" y="35" text-anchor="middle" font-size="22" font-weight="bold" fill="#51CF66">E</text>
                            <!-- Trailer icon -->
                            <rect x="10" y="52" width="14" height="10" rx="2" fill="#51CF66" opacity="0.6"/>
                            <rect x="25" y="50" width="22" height="12" rx="2" fill="#51CF66" opacity="0.4"/>
                            <circle cx="16" cy="63" r="3" fill="#51CF66"/>
                            <circle cx="38" cy="63" r="3" fill="#51CF66"/>
                            <text x="30" y="74" text-anchor="middle" font-size="8" fill="#555">Carreta</text>
                        </g>
                        <!-- CNH card illustration -->
                        <g transform="translate(150, 110)">
                            <rect x="0" y="0" width="140" height="80" rx="8" fill="white" stroke="#e0e0e0" stroke-width="1.5"/>
                            <rect x="0" y="0" width="140" height="20" rx="8" fill="#6C63FF" opacity="0.9"/>
                            <rect x="0" y="12" width="140" height="8" fill="#6C63FF" opacity="0.9"/>
                            <text x="70" y="14" text-anchor="middle" font-size="8" fill="white" font-weight="bold">CARTEIRA NACIONAL DE HABILITAÇÃO</text>
                            <rect x="8" y="26" width="30" height="40" rx="3" fill="#eee" stroke="#ddd"/>
                            <circle cx="23" cy="38" r="8" fill="#ddd"/>
                            <rect x="14" y="48" width="18" height="14" rx="3" fill="#ddd"/>
                            <rect x="45" y="26" width="60" height="5" rx="2" fill="#ddd"/>
                            <rect x="45" y="35" width="48" height="4" rx="2" fill="#ddd"/>
                            <rect x="45" y="43" width="54" height="4" rx="2" fill="#ddd"/>
                            <text x="105" y="60" text-anchor="middle" font-size="14" font-weight="bold" fill="#6C63FF">B</text>
                            <text x="70" y="75" text-anchor="middle" font-size="7" fill="#888">DETRAN BRASIL</text>
                        </g>
                    </svg>`
                },
                {
                    title: 'Limites de Velocidade',
                    content: `
                        <p>O CTB estabelece limites máximos de velocidade para cada tipo de via. Conhecer esses limites é <strong>essencial para a prova!</strong></p>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Tipo de Via</th><th>Limite Máximo</th></tr></thead>
                                <tbody>
                                    <tr class="tr-destaque"><td>🛣️ Rodovias (automóveis)</td><td><strong>110 km/h</strong></td></tr>
                                    <tr><td>🛣️ Rodovias (demais veículos)</td><td><strong>90 km/h</strong></td></tr>
                                    <tr class="tr-destaque"><td>🏙️ Vias Expressas Urbanas</td><td><strong>80 km/h</strong></td></tr>
                                    <tr><td>🏙️ Vias Arteriais Urbanas</td><td><strong>60 km/h</strong></td></tr>
                                    <tr class="tr-destaque"><td>🏙️ Vias Coletoras</td><td><strong>40 km/h</strong></td></tr>
                                    <tr><td>🏘️ Vias Locais (residenciais)</td><td><strong>30 km/h</strong></td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="apostila-destaque blue">
                            <i class="fas fa-tachometer-alt"></i>
                            <div><strong>Tolerância de radar:</strong> Fixo = 7% | Portátil = 5% | Lombada eletrônica = 20%</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Limites de Velocidade</text>
                        <!-- Velocímetro estilo -->
                        <!-- Barra 30 -->
                        <rect x="20" y="38" width="46" height="26" rx="5" fill="#51CF66" opacity="0.2" stroke="#51CF66" stroke-width="1.5"/>
                        <text x="43" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#51CF66">30</text>
                        <text x="43" y="58" text-anchor="middle" font-size="7" fill="#51CF66">km/h</text>
                        <text x="43" y="73" text-anchor="middle" font-size="7" fill="#555">Via Local</text>
                        <!-- Barra 40 -->
                        <rect x="75" y="35" width="46" height="30" rx="5" fill="#A3CF51" opacity="0.2" stroke="#A3CF51" stroke-width="1.5"/>
                        <text x="98" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#A3CF51">40</text>
                        <text x="98" y="57" text-anchor="middle" font-size="7" fill="#A3CF51">km/h</text>
                        <text x="98" y="72" text-anchor="middle" font-size="7" fill="#555">Coletora</text>
                        <!-- Barra 60 -->
                        <rect x="130" y="30" width="46" height="36" rx="5" fill="#FFB347" opacity="0.2" stroke="#FFB347" stroke-width="1.5"/>
                        <text x="153" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#FFB347">60</text>
                        <text x="153" y="55" text-anchor="middle" font-size="7" fill="#FFB347">km/h</text>
                        <text x="153" y="70" text-anchor="middle" font-size="7" fill="#555">Arterial</text>
                        <!-- Barra 80 -->
                        <rect x="185" y="25" width="46" height="42" rx="5" fill="#FF8C42" opacity="0.2" stroke="#FF8C42" stroke-width="1.5"/>
                        <text x="208" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#FF8C42">80</text>
                        <text x="208" y="53" text-anchor="middle" font-size="7" fill="#FF8C42">km/h</text>
                        <text x="208" y="68" text-anchor="middle" font-size="7" fill="#555">Expressa</text>
                        <!-- Barra 110 -->
                        <rect x="240" y="18" width="60" height="52" rx="5" fill="#FF6B6B" opacity="0.2" stroke="#FF6B6B" stroke-width="1.5"/>
                        <text x="270" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#FF6B6B">110</text>
                        <text x="270" y="52" text-anchor="middle" font-size="7" fill="#FF6B6B">km/h</text>
                        <text x="270" y="68" text-anchor="middle" font-size="7" fill="#555">Rodovia</text>
                        <!-- Base line -->
                        <line x1="15" y1="78" x2="305" y2="78" stroke="#ddd" stroke-width="1"/>
                        <!-- Sinais de velocidade ilustrados -->
                        <g transform="translate(20, 90)">
                            <circle cx="20" cy="30" r="25" fill="white" stroke="#FF0000" stroke-width="3"/>
                            <text x="20" y="35" text-anchor="middle" font-size="16" font-weight="800" fill="#333">30</text>
                            <text x="20" y="66" text-anchor="middle" font-size="8" fill="#555">Placa de Regulamentação</text>
                        </g>
                        <!-- Explicação -->
                        <rect x="80" y="92" width="220" height="80" rx="8" fill="white" stroke="#e8e8e8" stroke-width="1"/>
                        <text x="90" y="110" font-size="9" fill="#555">• Placa circular = regulamentação (obrigatória)</text>
                        <text x="90" y="124" font-size="9" fill="#555">• Velocidade máxima: fundo branco, número preto</text>
                        <text x="90" y="138" font-size="9" fill="#555">• Velocidade mínima: fundo azul, número branco</text>
                        <text x="90" y="152" font-size="9" fill="#6C63FF">• Na prova: decore os limites sem sinalização!</text>
                        <text x="90" y="166" font-size="9" fill="#555">• Com sinalização: vale o que a placa indica</text>
                    </svg>`
                },
                {
                    title: 'Sistema de Pontuação da CNH',
                    content: `
                        <p>Toda infração gera pontos na CNH. O acúmulo de pontos pode levar à <strong>suspensão do direito de dirigir</strong>.</p>
                        <div class="apostila-grid-2">
                            <div class="apostila-card-info purple">
                                <h4>🟣 Gravíssima</h4>
                                <p class="big-number">7 pts</p>
                                <small>Ex: celular, álcool, sinal vermelho</small>
                            </div>
                            <div class="apostila-card-info red">
                                <h4>🔴 Grave</h4>
                                <p class="big-number">5 pts</p>
                                <small>Ex: excesso de 20% a 50% da velocidade</small>
                            </div>
                            <div class="apostila-card-info orange">
                                <h4>🟠 Média</h4>
                                <p class="big-number">4 pts</p>
                                <small>Ex: não usar capacete</small>
                            </div>
                            <div class="apostila-card-info green">
                                <h4>🟢 Leve</h4>
                                <p class="big-number">3 pts</p>
                                <small>Ex: não usar cinto (para passageiros)</small>
                            </div>
                        </div>
                        <div class="apostila-destaque red">
                            <i class="fas fa-ban"></i>
                            <div><strong>Suspensão:</strong> 20 pontos em 12 meses geram suspensão. (40 pts se não houver infração grave nos últimos 12 meses antes)</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="180" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Pontuação da CNH</text>
                        <!-- Termômetro de pontos -->
                        <rect x="140" y="30" width="40" height="120" rx="20" fill="#eee"/>
                        <!-- Fill termômetro até 20 pts (suspenso) -->
                        <rect x="140" y="70" width="40" height="80" rx="20" fill="url(#gradPts)"/>
                        <defs>
                            <linearGradient id="gradPts" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#FF6B6B"/>
                                <stop offset="100%" stop-color="#FFB347"/>
                            </linearGradient>
                        </defs>
                        <!-- Linhas de marcação -->
                        <line x1="178" y1="70" x2="195" y2="70" stroke="#FF6B6B" stroke-width="2"/>
                        <text x="198" y="74" font-size="9" fill="#FF6B6B" font-weight="700">20 pts - SUSPENSO!</text>
                        <line x1="178" y1="95" x2="190" y2="95" stroke="#FFB347" stroke-width="1.5"/>
                        <text x="193" y="99" font-size="8" fill="#FFB347">15 pts - Atenção</text>
                        <line x1="178" y1="120" x2="190" y2="120" stroke="#51CF66" stroke-width="1.5"/>
                        <text x="193" y="124" font-size="8" fill="#51CF66">10 pts - Normal</text>
                        <!-- Bolha do termômetro -->
                        <circle cx="160" cy="158" r="16" fill="#FF6B6B"/>
                        <text x="160" y="163" text-anchor="middle" font-size="9" fill="white" font-weight="700">PTS</text>
                        <!-- Marcações de infração à esquerda -->
                        <text x="128" y="44" text-anchor="end" font-size="8" fill="#6C63FF">7 pts</text>
                        <rect x="80" y="38" width="40" height="12" rx="3" fill="#6C63FF" opacity="0.15"/>
                        <text x="100" y="48" text-anchor="middle" font-size="7" fill="#6C63FF">GRAVÍSSIMA</text>
                        <text x="128" y="62" text-anchor="end" font-size="8" fill="#FF6B6B">5 pts</text>
                        <rect x="80" y="56" width="40" height="12" rx="3" fill="#FF6B6B" opacity="0.15"/>
                        <text x="100" y="66" text-anchor="middle" font-size="7" fill="#FF6B6B">GRAVE</text>
                        <text x="128" y="80" text-anchor="end" font-size="8" fill="#FFB347">4 pts</text>
                        <rect x="80" y="74" width="40" height="12" rx="3" fill="#FFB347" opacity="0.15"/>
                        <text x="100" y="84" text-anchor="middle" font-size="7" fill="#FFB347">MÉDIA</text>
                        <text x="128" y="98" text-anchor="end" font-size="8" fill="#51CF66">3 pts</text>
                        <rect x="80" y="92" width="40" height="12" rx="3" fill="#51CF66" opacity="0.15"/>
                        <text x="100" y="102" text-anchor="middle" font-size="7" fill="#51CF66">LEVE</text>
                    </svg>`
                }
            ]
        },
        {
            id: 'sinalizacao',
            title: 'Sinalização de Trânsito',
            icon: '🚦',
            color: '#FF6584',
            desc: 'Placas, semáforos, marcas e gestos',
            sections: [
                {
                    title: 'Tipos de Sinalização',
                    content: `
                        <p>A sinalização de trânsito é o conjunto de sinais e dispositivos que <strong>regulam, advertem e informam</strong> os usuários da via.</p>
                        <p>Existem <strong>5 tipos principais</strong> de sinalização:</p>
                        <div class="apostila-lista-numeros">
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#6C63FF">1</span>
                                <div><strong>Vertical</strong> — Placas fixadas em postes e suportes</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FF6584">2</span>
                                <div><strong>Horizontal</strong> — Marcas pintadas no pavimento</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#00C9A7">3</span>
                                <div><strong>Semafórica</strong> — Semáforos de veículos e pedestres</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FFB347">4</span>
                                <div><strong>Dispositivos Auxiliares</strong> — Sonorizadores, tachões, etc.</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FF6B6B">5</span>
                                <div><strong>Gestos</strong> — De agentes de trânsito e condutores</div>
                            </div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Tipos de Sinalização</text>
                        <!-- Placa vertical -->
                        <g transform="translate(20, 30)">
                            <rect x="10" y="0" width="44" height="44" rx="22" fill="white" stroke="#FF0000" stroke-width="3"/>
                            <text x="32" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#333">60</text>
                            <line x1="32" y1="44" x2="32" y2="70" stroke="#888" stroke-width="3"/>
                            <rect x="24" y="70" width="16" height="4" rx="2" fill="#888"/>
                            <text x="32" y="86" text-anchor="middle" font-size="8" fill="#555">VERTICAL</text>
                        </g>
                        <!-- Sinalização horizontal -->
                        <g transform="translate(105, 110)">
                            <rect x="0" y="0" width="60" height="30" rx="3" fill="#666"/>
                            <line x1="10" y1="0" x2="10" y2="30" stroke="#FFD700" stroke-width="3"/>
                            <line x1="20" y1="0" x2="20" y2="30" stroke="white" stroke-width="2" stroke-dasharray="5,3"/>
                            <rect x="25" y="8" width="25" height="14" rx="1" fill="white" opacity="0.9"/>
                            <text x="37" y="18" text-anchor="middle" font-size="6" fill="#333" font-weight="700">PARE</text>
                            <text x="30" y="44" text-anchor="middle" font-size="8" fill="#555">HORIZONTAL</text>
                        </g>
                        <!-- Semáforo -->
                        <g transform="translate(200, 20)">
                            <rect x="10" y="0" width="36" height="90" rx="8" fill="#333"/>
                            <circle cx="28" cy="18" r="11" fill="#FF4444"/>
                            <circle cx="28" cy="45" r="11" fill="#FFD700" opacity="0.4"/>
                            <circle cx="28" cy="72" r="11" fill="#44BB44" opacity="0.4"/>
                            <line x1="28" y1="90" x2="28" y2="110" stroke="#888" stroke-width="3"/>
                            <text x="28" y="120" text-anchor="middle" font-size="8" fill="#555">SEMÁFORO</text>
                        </g>
                        <!-- Agente de trânsito (gestos) -->
                        <g transform="translate(20, 110)">
                            <circle cx="32" cy="15" r="12" fill="#FFB347" opacity="0.5"/>
                            <rect x="26" y="27" width="12" height="25" rx="4" fill="#6C63FF" opacity="0.4"/>
                            <line x1="14" y1="35" x2="50" y2="35" stroke="#6C63FF" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
                            <text x="32" y="68" text-anchor="middle" font-size="8" fill="#555">GESTOS</text>
                        </g>
                    </svg>`
                },
                {
                    title: 'Placas de Regulamentação',
                    content: `
                        <p>As <strong>placas de regulamentação</strong> (série R) impõem obrigações, proibições ou restrições ao trânsito. São de cumprimento obrigatório!</p>
                        <div class="apostila-destaque purple">
                            <i class="fas fa-circle"></i>
                            <div><strong>Formato:</strong> Circular | <strong>Cor:</strong> Branco com borda vermelha (exceto R-1 PARE e R-2 DÊ A PREFERÊNCIA)</div>
                        </div>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Placa</th><th>Nome</th><th>Formato</th></tr></thead>
                                <tbody>
                                    <tr><td>R-1</td><td>PARE</td><td>Octogonal (8 lados) - vermelho</td></tr>
                                    <tr><td>R-2</td><td>Dê a Preferência</td><td>Triangular invertido - branco/vermelho</td></tr>
                                    <tr><td>R-6a</td><td>Proibido Estacionar</td><td>Circular - branco com E riscado</td></tr>
                                    <tr><td>R-19</td><td>Velocidade Máxima</td><td>Circular - número no centro</td></tr>
                                    <tr><td>R-26</td><td>Proibido Uso de Buzina</td><td>Circular - símbolo buzina riscada</td></tr>
                                </tbody>
                            </table>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Placas de Regulamentação</text>
                        <!-- R-1: PARE (octogonal) -->
                        <g transform="translate(18, 28)">
                            <polygon points="14,2 34,2 46,14 46,34 34,46 14,46 2,34 2,14" fill="#CC0000"/>
                            <text x="24" y="30" text-anchor="middle" font-size="10" font-weight="800" fill="white">PARE</text>
                            <text x="24" y="58" text-anchor="middle" font-size="7" fill="#555">R-1 (octogonal)</text>
                        </g>
                        <!-- R-2: Dê a Preferência (triângulo invertido) -->
                        <g transform="translate(82, 28)">
                            <polygon points="24,44 2,5 46,5" fill="white" stroke="#CC0000" stroke-width="3"/>
                            <text x="24" y="58" text-anchor="middle" font-size="7" fill="#555">R-2 (triângulo)</text>
                        </g>
                        <!-- R-6a: Proibido Estacionar -->
                        <g transform="translate(145, 28)">
                            <circle cx="24" cy="24" r="22" fill="white" stroke="#CC0000" stroke-width="3"/>
                            <text x="24" y="29" text-anchor="middle" font-size="18" font-weight="800" fill="#CC0000">E</text>
                            <line x1="6" y1="6" x2="42" y2="42" stroke="#CC0000" stroke-width="3"/>
                            <text x="24" y="58" text-anchor="middle" font-size="7" fill="#555">R-6a (circular)</text>
                        </g>
                        <!-- R-19: Velocidade Máx -->
                        <g transform="translate(210, 28)">
                            <circle cx="24" cy="24" r="22" fill="white" stroke="#CC0000" stroke-width="3"/>
                            <text x="24" y="29" text-anchor="middle" font-size="14" font-weight="800" fill="#333">60</text>
                            <text x="24" y="58" text-anchor="middle" font-size="7" fill="#555">R-19 (vel. máx)</text>
                        </g>
                        <!-- Linha divisória -->
                        <line x1="15" y1="80" x2="305" y2="80" stroke="#eee" stroke-width="1"/>
                        <!-- Placas de advertência -->
                        <text x="160" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#FFB347">Placas de Advertência</text>
                        <g transform="translate(28, 108)">
                            <polygon points="24,0 48,42 0,42" fill="#FFDD00" stroke="#555" stroke-width="1.5"/>
                            <text x="24" y="32" text-anchor="middle" font-size="8" fill="#333">⚠</text>
                            <text x="24" y="55" text-anchor="middle" font-size="7" fill="#555">Curva Perigosa</text>
                        </g>
                        <g transform="translate(95, 108)">
                            <polygon points="24,0 48,42 0,42" fill="#FFDD00" stroke="#555" stroke-width="1.5"/>
                            <text x="24" y="30" text-anchor="middle" font-size="8" fill="#333">🚶</text>
                            <text x="24" y="55" text-anchor="middle" font-size="7" fill="#555">Travessia Pedestre</text>
                        </g>
                        <g transform="translate(162, 108)">
                            <polygon points="24,0 48,42 0,42" fill="#FFDD00" stroke="#555" stroke-width="1.5"/>
                            <text x="24" y="32" text-anchor="middle" font-size="8" fill="#333">🏫</text>
                            <text x="24" y="55" text-anchor="middle" font-size="7" fill="#555">Área Escolar</text>
                        </g>
                        <g transform="translate(229, 108)">
                            <polygon points="24,0 48,42 0,42" fill="#FFDD00" stroke="#555" stroke-width="1.5"/>
                            <text x="24" y="32" text-anchor="middle" font-size="8" fill="#333">🐄</text>
                            <text x="24" y="55" text-anchor="middle" font-size="7" fill="#555">Animais na Pista</text>
                        </g>
                        <text x="160" y="180" text-anchor="middle" font-size="8" fill="#888">Advertência = Losango amarelo com símbolo preto</text>
                    </svg>`
                },
                {
                    title: 'Semáforos e Marcas no Pavimento',
                    content: `
                        <p>O <strong>semáforo</strong> tem prioridade sobre qualquer outra sinalização. Mesmo com placa de PARE, se o semáforo estiver verde, pode avançar.</p>
                        <div class="apostila-grid-2">
                            <div class="apostila-card-info red">
                                <h4>🔴 Vermelho</h4>
                                <p>PARE obrigatório</p>
                            </div>
                            <div class="apostila-card-info orange">
                                <h4>🟡 Amarelo</h4>
                                <p>ATENÇÃO — sinal fechando. Pare se puder com segurança</p>
                            </div>
                            <div class="apostila-card-info green">
                                <h4>🟢 Verde</h4>
                                <p>SIGA com atenção</p>
                            </div>
                            <div class="apostila-card-info blue">
                                <h4>🟡 Amarelo piscante</h4>
                                <p>Reduza velocidade — cautela máxima</p>
                            </div>
                        </div>
                        <p><strong>Marcas no pavimento importantes:</strong></p>
                        <ul class="apostila-ul">
                            <li><strong>Linha contínua amarela</strong> = proibido ultrapassar (sentidos opostos)</li>
                            <li><strong>Linha tracejada branca</strong> = separação de faixas (mesmo sentido)</li>
                            <li><strong>Linha contínua branca</strong> = borda da pista ou faixa exclusiva</li>
                            <li><strong>Faixa de pedestres</strong> = listras brancas — pedestre tem prioridade</li>
                        </ul>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Marcas no Pavimento</text>
                        <!-- Simulação de pista -->
                        <rect x="15" y="30" width="290" height="130" rx="8" fill="#555"/>
                        <!-- Faixas -->
                        <rect x="15" y="30" width="290" height="43" rx="0" fill="#666" opacity="0.8"/>
                        <rect x="15" y="117" width="290" height="43" rx="0" fill="#666" opacity="0.8"/>
                        <!-- Linha contínua amarela (centro, mão dupla) -->
                        <line x1="15" y1="95" x2="305" y2="95" stroke="#FFD700" stroke-width="4"/>
                        <!-- Label -->
                        <text x="160" y="106" text-anchor="middle" font-size="7" fill="#FFD700" font-weight="700">LINHA CONTÍNUA AMARELA = Proibido ultrapassar</text>
                        <!-- Linha tracejada branca (mesma direção) -->
                        <line x1="15" y1="73" x2="305" y2="73" stroke="white" stroke-width="2" stroke-dasharray="20,15" opacity="0.7"/>
                        <text x="80" y="65" font-size="7" fill="white" opacity="0.9">Linha tracejada branca = pode ultrapassar (se seguro)</text>
                        <!-- Linha tracejada baixo -->
                        <line x1="15" y1="135" x2="305" y2="135" stroke="white" stroke-width="2" stroke-dasharray="20,15" opacity="0.7"/>
                        <!-- Faixa de pedestres -->
                        <rect x="240" y="30" width="12" height="160" rx="0" fill="white" opacity="0.9"/>
                        <rect x="258" y="30" width="12" height="160" rx="0" fill="white" opacity="0.9"/>
                        <rect x="276" y="30" width="12" height="160" rx="0" fill="white" opacity="0.9"/>
                        <text x="264" y="178" text-anchor="middle" font-size="7" fill="#333" font-weight="700">Faixa de Pedestres</text>
                        <!-- Borda esquerda linha branca -->
                        <line x1="20" y1="30" x2="20" y2="160" stroke="white" stroke-width="2" opacity="0.7"/>
                        <text x="35" y="175" font-size="7" fill="#aaa">Borda branca = limite da pista</text>
                    </svg>`
                }
            ]
        },
        {
            id: 'direcao',
            title: 'Direção Defensiva',
            icon: '🛡️',
            color: '#00C9A7',
            desc: 'Como dirigir com segurança e evitar acidentes',
            sections: [
                {
                    title: 'Os 5 Elementos da Direção Defensiva',
                    content: `
                        <p>A <strong>direção defensiva</strong> é a forma de condução que permite ao motorista tomar decisões seguras mesmo diante de situações adversas.</p>
                        <div class="apostila-lista-numeros">
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#6C63FF">1</span>
                                <div><strong>Conhecimento</strong> — Saber as leis, sinais e técnicas de condução</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#00C9A7">2</span>
                                <div><strong>Atenção</strong> — Estar sempre alerta, sem distrações (celular, cansaço)</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FFB347">3</span>
                                <div><strong>Previsão</strong> — Antecipar situações de risco antes que aconteçam</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FF6584">4</span>
                                <div><strong>Habilidade</strong> — Domínio técnico do veículo e das manobras</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FF6B6B">5</span>
                                <div><strong>Ação</strong> — Reagir corretamente quando necessário</div>
                            </div>
                        </div>
                        <div class="apostila-destaque green">
                            <i class="fas fa-lightbulb"></i>
                            <div><strong>Macete:</strong> <em>"Conhecimento, Atenção, Previsão, Habilidade e Ação"</em> — lembre: <strong>C-A-P-H-A</strong></div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <!-- Escudo central -->
                        <path d="M160,20 L200,40 L200,100 Q200,140 160,160 Q120,140 120,100 L120,40 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" stroke-width="2"/>
                        <text x="160" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#00C9A7">DIREÇÃO</text>
                        <text x="160" y="105" text-anchor="middle" font-size="11" font-weight="700" fill="#00C9A7">DEFENSIVA</text>
                        <!-- Elementos ao redor -->
                        <!-- Conhecimento -->
                        <circle cx="64" cy="50" r="24" fill="#6C63FF" opacity="0.15" stroke="#6C63FF" stroke-width="1.5"/>
                        <text x="64" y="46" text-anchor="middle" font-size="14">📚</text>
                        <text x="64" y="62" text-anchor="middle" font-size="7" fill="#6C63FF" font-weight="600">Conhecimento</text>
                        <!-- Atenção -->
                        <circle cx="256" cy="50" r="24" fill="#FF6584" opacity="0.15" stroke="#FF6584" stroke-width="1.5"/>
                        <text x="256" y="46" text-anchor="middle" font-size="14">👁️</text>
                        <text x="256" y="62" text-anchor="middle" font-size="7" fill="#FF6584" font-weight="600">Atenção</text>
                        <!-- Previsão -->
                        <circle cx="40" cy="140" r="24" fill="#FFB347" opacity="0.15" stroke="#FFB347" stroke-width="1.5"/>
                        <text x="40" y="136" text-anchor="middle" font-size="14">🔮</text>
                        <text x="40" y="152" text-anchor="middle" font-size="7" fill="#FFB347" font-weight="600">Previsão</text>
                        <!-- Habilidade -->
                        <circle cx="280" cy="140" r="24" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" stroke-width="1.5"/>
                        <text x="280" y="136" text-anchor="middle" font-size="14">🎯</text>
                        <text x="280" y="152" text-anchor="middle" font-size="7" fill="#00C9A7" font-weight="600">Habilidade</text>
                        <!-- Ação -->
                        <circle cx="160" cy="182" r="14" fill="#FF6B6B" opacity="0.15" stroke="#FF6B6B" stroke-width="1.5"/>
                        <text x="160" y="179" text-anchor="middle" font-size="10">⚡</text>
                        <text x="160" y="195" text-anchor="middle" font-size="7" fill="#FF6B6B" font-weight="600">Ação</text>
                        <!-- Linhas conectoras -->
                        <line x1="86" y1="58" x2="125" y2="65" stroke="#6C63FF" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
                        <line x1="232" y1="58" x2="195" y2="65" stroke="#FF6584" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
                        <line x1="62" y1="116" x2="125" y2="130" stroke="#FFB347" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
                        <line x1="258" y1="116" x2="195" y2="130" stroke="#00C9A7" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
                        <line x1="160" y1="160" x2="160" y2="168" stroke="#FF6B6B" stroke-width="1" stroke-dasharray="4,3" opacity="0.5"/>
                    </svg>`
                },
                {
                    title: 'Distâncias e Ponto Cego',
                    content: `
                        <p>Manter a <strong>distância segura</strong> é fundamental para evitar colisões. A regra usada é a <em>regra dos 2 segundos</em>.</p>
                        <div class="apostila-destaque blue">
                            <i class="fas fa-ruler-horizontal"></i>
                            <div>
                                <strong>Regra dos 2 segundos:</strong> Quando o veículo da frente passar por um ponto fixo (poste, placa), conte até 2. Se você chegar antes, está muito perto!
                                <br><small>Em chuva ou cansaço: aumente para 4+ segundos.</small>
                            </div>
                        </div>
                        <p><strong>Ponto Cego:</strong> É a área ao redor do veículo que <em>não aparece</em> nos espelhos retrovisores.</p>
                        <ul class="apostila-ul">
                            <li>Localiza-se principalmente nas laterais traseiras do veículo</li>
                            <li>Antes de mudar de faixa: sempre vire a cabeça para verificar</li>
                            <li>Caminhões e ônibus têm pontos cegos muito maiores</li>
                            <li>Nunca permaneça no ponto cego de veículos pesados</li>
                        </ul>
                    `,
                    svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="180" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Ponto Cego e Distância Segura</text>
                        <!-- Pista -->
                        <rect x="10" y="30" width="300" height="100" rx="8" fill="#666"/>
                        <line x1="10" y1="80" x2="310" y2="80" stroke="#FFD700" stroke-width="2" stroke-dasharray="15,10"/>
                        <!-- Carro 1 (frente) -->
                        <g transform="translate(60, 45)">
                            <rect x="0" y="0" width="50" height="28" rx="4" fill="#00C9A7"/>
                            <rect x="5" y="3" width="18" height="10" rx="2" fill="#B8F0E8" opacity="0.7"/>
                            <rect x="27" y="3" width="18" height="10" rx="2" fill="#B8F0E8" opacity="0.7"/>
                            <circle cx="8" cy="28" r="5" fill="#333"/>
                            <circle cx="42" cy="28" r="5" fill="#333"/>
                            <text x="25" y="20" text-anchor="middle" font-size="6" fill="white" font-weight="700">Veículo 1</text>
                        </g>
                        <!-- Seta de distância -->
                        <line x1="110" y1="60" x2="180" y2="60" stroke="white" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.8" marker-end="url(#arr)"/>
                        <text x="145" y="54" text-anchor="middle" font-size="7" fill="white">2 segundos</text>
                        <!-- Carro 2 (atrás) -->
                        <g transform="translate(185, 45)">
                            <rect x="0" y="0" width="50" height="28" rx="4" fill="#6C63FF"/>
                            <rect x="5" y="3" width="18" height="10" rx="2" fill="#C8C3FF" opacity="0.7"/>
                            <rect x="27" y="3" width="18" height="10" rx="2" fill="#C8C3FF" opacity="0.7"/>
                            <circle cx="8" cy="28" r="5" fill="#333"/>
                            <circle cx="42" cy="28" r="5" fill="#333"/>
                            <text x="25" y="20" text-anchor="middle" font-size="6" fill="white" font-weight="700">Veículo 2</text>
                        </g>
                        <!-- Zonas de ponto cego -->
                        <ellipse cx="240" cy="75" rx="30" ry="20" fill="#FF6B6B" opacity="0.25" stroke="#FF6B6B" stroke-width="1.5" stroke-dasharray="4,3"/>
                        <text x="240" y="78" text-anchor="middle" font-size="6" fill="#FF6B6B" font-weight="700">Ponto Cego</text>
                        <ellipse cx="240" cy="115" rx="30" ry="20" fill="#FF6B6B" opacity="0.25" stroke="#FF6B6B" stroke-width="1.5" stroke-dasharray="4,3"/>
                        <text x="240" y="118" text-anchor="middle" font-size="6" fill="#FF6B6B" font-weight="700">Ponto Cego</text>
                        <!-- Legenda -->
                        <rect x="15" y="140" width="290" height="32" rx="5" fill="white" stroke="#eee"/>
                        <circle cx="28" cy="156" r="5" fill="#00C9A7"/>
                        <text x="38" y="160" font-size="8" fill="#555">= Distância segura (2 seg)</text>
                        <circle cx="160" cy="156" r="5" fill="#FF6B6B" opacity="0.5"/>
                        <text x="170" y="160" font-size="8" fill="#555">= Zona de ponto cego</text>
                    </svg>`
                },
                {
                    title: 'Ultrapassagem e Situações de Emergência',
                    content: `
                        <p><strong>Ultrapassagem</strong> é a manobra de passar à frente de outro veículo que segue no mesmo sentido. É uma das manobras de maior risco!</p>
                        <div class="apostila-destaque red">
                            <i class="fas fa-times-circle"></i>
                            <div><strong>PROIBIDO ultrapassar em:</strong> Curvas, lombadas, interseções, faixas de pedestres, pontes, locais com linha contínua ou placas de proibição.</div>
                        </div>
                        <p><strong>Situações de emergência:</strong></p>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Situação</th><th>O que fazer</th></tr></thead>
                                <tbody>
                                    <tr><td>Pneu furado em alta velocidade</td><td>Segurar o volante firme, tirar o pé do acelerador, parar gradualmente</td></tr>
                                    <tr><td>Aquaplanagem</td><td>Não frear bruscamente, manter direção e reduzir velocidade suavemente</td></tr>
                                    <tr><td>Falha total nos freios</td><td>Freio-motor (marcha reduzida) + freio de mão + buscar área de escape</td></tr>
                                    <tr><td>Colisão frontal iminente</td><td>Desviar para a direita (acostamento), nunca para a esquerda</td></tr>
                                    <tr><td>Incêndio no veículo</td><td>Parar longe de vegetação, desligar motor, evacuar todos</td></tr>
                                </tbody>
                            </table>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Quando Ultrapassar é Proibido</text>
                        <!-- Pista reta com ultrapassagem ok -->
                        <rect x="10" y="28" width="130" height="70" rx="5" fill="#444"/>
                        <line x1="10" y1="63" x2="140" y2="63" stroke="white" stroke-width="1.5" stroke-dasharray="10,8" opacity="0.6"/>
                        <text x="75" y="108" text-anchor="middle" font-size="8" fill="#51CF66" font-weight="600">✅ PERMITIDO</text>
                        <text x="75" y="118" text-anchor="middle" font-size="7" fill="#555">Pista reta, boa visibilidade</text>
                        <!-- Carro ultrapassando -->
                        <rect x="20" y="38" width="36" height="18" rx="3" fill="#00C9A7" opacity="0.8"/>
                        <rect x="80" y="45" width="36" height="18" rx="3" fill="#888" opacity="0.7"/>
                        <path d="M56,42 Q68,35 80,42" stroke="#FFD700" stroke-width="1.5" fill="none" stroke-dasharray="3,2"/>
                        <!-- Sinal de ok -->
                        <circle cx="125" cy="42" r="8" fill="#51CF66"/>
                        <text x="125" y="46" text-anchor="middle" font-size="10" fill="white">✓</text>
                        <!-- Curva proibida -->
                        <g transform="translate(170, 28)">
                            <path d="M0,60 Q65,60 130,10" stroke="#444" stroke-width="25" fill="none" stroke-linecap="round"/>
                            <path d="M0,60 Q65,60 130,10" stroke="#555" stroke-width="20" fill="none" stroke-linecap="round"/>
                            <path d="M0,60 Q65,60 130,10" stroke="white" stroke-width="2" fill="none" stroke-dasharray="10,8" stroke-linecap="round" opacity="0.6"/>
                            <!-- Linha contínua amarela (proibição) -->
                            <path d="M0,65 Q65,65 130,15" stroke="#FFD700" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                            <!-- X de proibição -->
                            <circle cx="65" cy="38" r="12" fill="#FF6B6B" opacity="0.9"/>
                            <line x1="57" y1="30" x2="73" y2="46" stroke="white" stroke-width="2.5"/>
                            <line x1="73" y1="30" x2="57" y2="46" stroke="white" stroke-width="2.5"/>
                        </g>
                        <text x="235" y="108" text-anchor="middle" font-size="8" fill="#FF6B6B" font-weight="600">❌ PROIBIDO</text>
                        <text x="235" y="118" text-anchor="middle" font-size="7" fill="#555">Curva / sem visibilidade</text>
                        <!-- Regra geral -->
                        <rect x="10" y="128" width="300" height="62" rx="8" fill="white" stroke="#eee" stroke-width="1"/>
                        <text x="20" y="144" font-size="9" fill="#555" font-weight="600">Regra da ultrapassagem segura:</text>
                        <text x="20" y="158" font-size="8" fill="#555">1. Certifique-se de que há espaço e visibilidade suficientes</text>
                        <text x="20" y="170" font-size="8" fill="#555">2. Sinalize antes de mudar de faixa (seta)</text>
                        <text x="20" y="182" font-size="8" fill="#555">3. Retorne quando ver o veículo ultrapassado no retrovisor</text>
                    </svg>`
                }
            ]
        },
        {
            id: 'primeiros',
            title: 'Primeiros Socorros',
            icon: '🏥',
            color: '#FFB347',
            desc: 'O que fazer em caso de acidente',
            sections: [
                {
                    title: 'Conduta no Local do Acidente',
                    content: `
                        <p>Ao chegar a um acidente, siga sempre a ordem <strong>P-S-C: Proteger, Socorrer, Comunicar</strong>.</p>
                        <div class="apostila-lista-numeros">
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FF6B6B">1</span>
                                <div><strong>PROTEGER o local</strong> — Sinalize o acidente para evitar novos acidentes. Use o triângulo de segurança a pelo menos 30m antes</div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#FFB347">2</span>
                                <div><strong>CHAMAR o socorro</strong> — SAMU: <strong>192</strong> | Bombeiros: <strong>193</strong> | Polícia: <strong>190</strong> | PRF: <strong>191</strong></div>
                            </div>
                            <div class="lista-num-item">
                                <span class="num-badge" style="background:#51CF66">3</span>
                                <div><strong>SOCORRER as vítimas</strong> — Apenas se tiver conhecimento. Nunca mova vítima com suspeita de fratura na coluna!</div>
                            </div>
                        </div>
                        <div class="apostila-destaque red">
                            <i class="fas fa-exclamation-circle"></i>
                            <div><strong>NUNCA:</strong> Dê água, alimentos ou medicamentos a vítimas de acidente. Podem precisar de cirurgia!</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Sequência de Atendimento</text>
                        <!-- Passo 1: Proteger -->
                        <g transform="translate(15, 28)">
                            <circle cx="40" cy="40" r="35" fill="#FF6B6B" opacity="0.12" stroke="#FF6B6B" stroke-width="2"/>
                            <text x="40" y="28" text-anchor="middle" font-size="20">⚠️</text>
                            <text x="40" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#FF6B6B">1. PROTEGER</text>
                            <text x="40" y="60" text-anchor="middle" font-size="7" fill="#555">Sinalize o local</text>
                            <text x="40" y="70" text-anchor="middle" font-size="7" fill="#555">30m antes</text>
                        </g>
                        <!-- Seta -->
                        <text x="104" y="68" font-size="16" fill="#888">→</text>
                        <!-- Passo 2: Chamar -->
                        <g transform="translate(115, 28)">
                            <circle cx="40" cy="40" r="35" fill="#6C63FF" opacity="0.12" stroke="#6C63FF" stroke-width="2"/>
                            <text x="40" y="28" text-anchor="middle" font-size="20">📞</text>
                            <text x="40" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#6C63FF">2. LIGAR</text>
                            <text x="40" y="60" text-anchor="middle" font-size="8" fill="#6C63FF" font-weight="600">SAMU: 192</text>
                            <text x="40" y="70" text-anchor="middle" font-size="7" fill="#555">Bombeiros: 193</text>
                        </g>
                        <!-- Seta -->
                        <text x="204" y="68" font-size="16" fill="#888">→</text>
                        <!-- Passo 3: Socorrer -->
                        <g transform="translate(215, 28)">
                            <circle cx="40" cy="40" r="35" fill="#51CF66" opacity="0.12" stroke="#51CF66" stroke-width="2"/>
                            <text x="40" y="28" text-anchor="middle" font-size="20">🤲</text>
                            <text x="40" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#51CF66">3. SOCORRER</text>
                            <text x="40" y="60" text-anchor="middle" font-size="7" fill="#555">Com cuidado</text>
                            <text x="40" y="70" text-anchor="middle" font-size="7" fill="#555">e conhecimento</text>
                        </g>
                        <!-- Proibições -->
                        <rect x="15" y="118" width="290" height="72" rx="8" fill="white" stroke="#FF6B6B" stroke-width="1.5" stroke-dasharray="4,3"/>
                        <text x="160" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#FF6B6B">❌ O QUE NÃO FAZER</text>
                        <text x="20" y="150" font-size="8" fill="#555">• Não dê água, alimentos ou remédios à vítima</text>
                        <text x="20" y="163" font-size="8" fill="#555">• Não retire o capacete do motociclista (pode lesionar a coluna)</text>
                        <text x="20" y="176" font-size="8" fill="#555">• Não mova vítimas com suspeita de fratura na coluna</text>
                    </svg>`
                },
                {
                    title: 'RCP e Técnicas de Primeiros Socorros',
                    content: `
                        <p>A <strong>Reanimação Cardiopulmonar (RCP)</strong> pode salvar vidas! Quando uma vítima está inconsciente e sem respirar, é hora de agir.</p>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Técnica</th><th>Como Fazer</th></tr></thead>
                                <tbody>
                                    <tr><td>🫀 RCP (compressões)</td><td>100 a 120 compressões/min, profundidade 5-6 cm, no centro do peito</td></tr>
                                    <tr><td>🩸 Hemorragia</td><td>Compressão direta com pano limpo, nunca torniquete sem treinamento</td></tr>
                                    <tr><td>🔥 Queimadura</td><td>Água corrente em temperatura ambiente (15 min). Nunca gelo!</td></tr>
                                    <tr><td>🦴 Fratura</td><td>Imobilize como está, não tente alinhar. Chame socorro.</td></tr>
                                    <tr><td>🫁 Vítima inconsciente que respira</td><td>Posição Lateral de Segurança (PLS) — deitada de lado</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="apostila-destaque orange">
                            <i class="fas fa-info-circle"></i>
                            <div><strong>VOS:</strong> Para verificar se a vítima respira — <strong>V</strong>er o tórax, <strong>O</strong>uvir sons, <strong>S</strong>entir o ar na face.</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="190" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Posição Lateral de Segurança (PLS)</text>
                        <!-- Pessoa deitada de lado (PLS) -->
                        <g transform="translate(50, 30)">
                            <!-- Corpo -->
                            <ellipse cx="110" cy="60" rx="90" ry="22" fill="#FFB347" opacity="0.3" stroke="#FFB347" stroke-width="1.5"/>
                            <!-- Cabeça -->
                            <circle cx="28" cy="52" r="18" fill="#FFDDB0" stroke="#FFB347" stroke-width="1.5"/>
                            <!-- Cabelo -->
                            <path d="M12,44 Q28,30 44,44" fill="#8B6914" stroke="none"/>
                            <!-- Corpo -->
                            <rect x="44" y="42" width="130" height="34" rx="15" fill="#6C63FF" opacity="0.4"/>
                            <!-- Braço sobre -->
                            <path d="M55,42 Q80,20 110,35" stroke="#FFDDB0" stroke-width="8" fill="none" stroke-linecap="round"/>
                            <!-- Joelho dobrado -->
                            <path d="M140,58 Q165,42 185,55 Q200,65 190,76" stroke="#6C63FF" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.5"/>
                        </g>
                        <!-- Seta apontando para a boca -->
                        <line x1="85" y1="95" x2="97" y2="82" stroke="#FF6584" stroke-width="1.5" stroke-dasharray="4,2"/>
                        <text x="60" y="108" font-size="8" fill="#FF6584" font-weight="600">Boca para baixo</text>
                        <text x="60" y="118" font-size="7" fill="#555">Evita aspiração de vômito</text>
                        <!-- Checklist -->
                        <rect x="15" y="130" width="290" height="52" rx="8" fill="white" stroke="#eee"/>
                        <text x="160" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="#FFB347">Quando usar PLS?</text>
                        <text x="25" y="158" font-size="8" fill="#555">✅ Vítima inconsciente MAS respira normalmente</text>
                        <text x="25" y="170" font-size="8" fill="#555">❌ Se não respira: iniciar RCP em vez de PLS</text>
                        <text x="25" y="180" font-size="8" fill="#555">❌ Suspeita de fratura na coluna: não mova a vítima</text>
                    </svg>`
                }
            ]
        },
        {
            id: 'mecanica',
            title: 'Mecânica Básica',
            icon: '🔧',
            color: '#FF6B6B',
            desc: 'O que todo motorista deve saber do veículo',
            sections: [
                {
                    title: 'Sistemas Essenciais do Veículo',
                    content: `
                        <p>Todo condutor deve conhecer os sistemas básicos do veículo para <strong>identificar problemas</strong> e agir com segurança.</p>
                        <div class="apostila-grid-2">
                            <div class="apostila-card-info red">
                                <h4>🛞 Sistema de Freios</h4>
                                <p>Freios hidráulicos a disco e a tambor. ABS evita bloqueio das rodas. Verifique pastilhas e fluido regularmente.</p>
                            </div>
                            <div class="apostila-card-info orange">
                                <h4>🔧 Motor e Lubrificação</h4>
                                <p>Verifique o nível de óleo a cada abastecimento. Óleo baixo = superaquecimento e danos graves.</p>
                            </div>
                            <div class="apostila-card-info blue">
                                <h4>💧 Sistema de Arrefecimento</h4>
                                <p>Radiador + fluido coolant. Motor superaquecendo? Pare, desligue e aguarde esfriar ANTES de abrir o radiador.</p>
                            </div>
                            <div class="apostila-card-info green">
                                <h4>🔋 Sistema Elétrico</h4>
                                <p>Bateria, alternador, fusíveis. Luz de bateria acesa = não carregando. Faróis apagam = problema sério.</p>
                            </div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Sistemas do Veículo</text>
                        <!-- Silhueta de carro -->
                        <path d="M30,120 L60,80 L260,80 L290,120 L290,148 L30,148 Z" fill="#e0e0e0" stroke="#aaa" stroke-width="1.5"/>
                        <path d="M70,80 L90,52 L230,52 L250,80" fill="#ccc" stroke="#aaa" stroke-width="1"/>
                        <!-- Janelas -->
                        <path d="M80,80 L98,58 L155,58 L155,80 Z" fill="#B8E0FF" opacity="0.8"/>
                        <path d="M160,80 L160,58 L220,58 L240,80 Z" fill="#B8E0FF" opacity="0.8"/>
                        <!-- Rodas -->
                        <circle cx="80" cy="148" r="24" fill="#333"/>
                        <circle cx="80" cy="148" r="14" fill="#888"/>
                        <circle cx="240" cy="148" r="24" fill="#333"/>
                        <circle cx="240" cy="148" r="14" fill="#888"/>
                        <!-- Motor (frente) -->
                        <rect x="35" y="88" width="50" height="55" rx="4" fill="#FF6B6B" opacity="0.3" stroke="#FF6B6B" stroke-width="1.5"/>
                        <text x="60" y="114" text-anchor="middle" font-size="7" fill="#FF6B6B" font-weight="700">MOTOR</text>
                        <text x="60" y="124" text-anchor="middle" font-size="7" fill="#FF6B6B">🔧</text>
                        <!-- Freios (rodas) -->
                        <rect x="56" y="156" width="48" height="20" rx="3" fill="#FFB347" opacity="0.3" stroke="#FFB347" stroke-width="1.5"/>
                        <text x="80" y="169" text-anchor="middle" font-size="7" fill="#FFB347" font-weight="700">FREIOS</text>
                        <rect x="216" y="156" width="48" height="20" rx="3" fill="#FFB347" opacity="0.3" stroke="#FFB347" stroke-width="1.5"/>
                        <text x="240" y="169" text-anchor="middle" font-size="7" fill="#FFB347" font-weight="700">FREIOS</text>
                        <!-- Bateria -->
                        <rect x="230" y="90" width="52" height="35" rx="4" fill="#6C63FF" opacity="0.3" stroke="#6C63FF" stroke-width="1.5"/>
                        <text x="256" y="106" text-anchor="middle" font-size="7" fill="#6C63FF" font-weight="700">BATERIA</text>
                        <text x="256" y="116" text-anchor="middle" font-size="7" fill="#6C63FF">🔋</text>
                        <!-- Radiador -->
                        <rect x="35" y="76" width="50" height="14" rx="3" fill="#00C9A7" opacity="0.3" stroke="#00C9A7" stroke-width="1.5"/>
                        <text x="60" y="87" text-anchor="middle" font-size="6" fill="#00C9A7" font-weight="700">RADIADOR</text>
                    </svg>`
                },
                {
                    title: 'Pneus e Manutenção Preventiva',
                    content: `
                        <p>Os <strong>pneus</strong> são o único contato do veículo com o solo. Sua manutenção é crítica para a segurança!</p>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Item</th><th>Verificação</th><th>Frequência</th></tr></thead>
                                <tbody>
                                    <tr><td>Pressão dos pneus</td><td>Conforme manual do veículo (normalmente 30-35 psi)</td><td>Semanal (a frio)</td></tr>
                                    <tr><td>Profundidade do sulco</td><td>Mínimo de 1,6 mm (indicador de desgaste)</td><td>Mensal</td></tr>
                                    <tr><td>Nível de óleo do motor</td><td>Entre as marcas mín/máx na vareta</td><td>A cada abastecimento</td></tr>
                                    <tr><td>Água do radiador</td><td>No reservatório de expansão</td><td>Semanal</td></tr>
                                    <tr><td>Fluido de freio</td><td>No reservatório (tampa perto do painel)</td><td>Mensal</td></tr>
                                    <tr><td>Lâmpadas e faróis</td><td>Verificação visual</td><td>Semanal</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="apostila-destaque red">
                            <i class="fas fa-exclamation-triangle"></i>
                            <div><strong>Pneu careca = crime!</strong> Art. 230 CTB: infração gravíssima. Pneu liso aumenta 3x o risco de aquaplanagem.</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="180" fill="#f8f9ff" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#333">Anatomia do Pneu</text>
                        <!-- Pneu bom -->
                        <g transform="translate(20, 30)">
                            <circle cx="55" cy="55" r="52" fill="#333" stroke="#222" stroke-width="2"/>
                            <circle cx="55" cy="55" r="30" fill="#888"/>
                            <circle cx="55" cy="55" r="18" fill="#555"/>
                            <!-- Sulcos do pneu -->
                            <line x1="55" y1="3" x2="55" y2="107" stroke="#555" stroke-width="3"/>
                            <line x1="3" y1="55" x2="107" y2="55" stroke="#555" stroke-width="3"/>
                            <line x1="17" y1="17" x2="93" y2="93" stroke="#555" stroke-width="2"/>
                            <line x1="93" y1="17" x2="17" y2="93" stroke="#555" stroke-width="2"/>
                            <text x="55" y="130" text-anchor="middle" font-size="9" fill="#51CF66" font-weight="700">✅ Pneu Bom</text>
                            <text x="55" y="142" text-anchor="middle" font-size="7" fill="#555">Sulcos visíveis &gt; 1,6mm</text>
                        </g>
                        <!-- Pneu careca -->
                        <g transform="translate(180, 30)">
                            <circle cx="55" cy="55" r="52" fill="#555" stroke="#333" stroke-width="2"/>
                            <circle cx="55" cy="55" r="30" fill="#888"/>
                            <circle cx="55" cy="55" r="18" fill="#555"/>
                            <!-- Sem sulcos (liso) -->
                            <text x="55" y="130" text-anchor="middle" font-size="9" fill="#FF6B6B" font-weight="700">❌ Pneu Careca</text>
                            <text x="55" y="142" text-anchor="middle" font-size="7" fill="#555">Sulcos &lt; 1,6mm = ilegal</text>
                        </g>
                        <!-- Alerta -->
                        <rect x="15" y="158" width="290" height="18" rx="5" fill="#FF6B6B" opacity="0.1" stroke="#FF6B6B" stroke-width="1"/>
                        <text x="160" y="170" text-anchor="middle" font-size="8" fill="#FF6B6B" font-weight="600">⚠️ Pneu liso = aquaplanagem + infração gravíssima (Art. 230 CTB)</text>
                    </svg>`
                }
            ]
        },
        {
            id: 'meio_ambiente',
            title: 'Meio Ambiente',
            icon: '🌿',
            color: '#51CF66',
            desc: 'Impacto ambiental do trânsito e responsabilidade',
            sections: [
                {
                    title: 'Veículos e o Meio Ambiente',
                    content: `
                        <p>O <strong>trânsito de veículos</strong> é uma das principais fontes de poluição do ar nas cidades brasileiras. O CTB também trata de responsabilidades ambientais dos condutores.</p>
                        <div class="apostila-grid-2">
                            <div class="apostila-card-info green">
                                <h4>💨 Poluição do Ar</h4>
                                <p>Veículos emitem CO₂, CO, NOₓ e material particulado. A manutenção correta reduz as emissões.</p>
                            </div>
                            <div class="apostila-card-info orange">
                                <h4>🔊 Poluição Sonora</h4>
                                <p>Buzinar sem necessidade é infração (Art. 228 CTB). Limite sonoro dos veículos é regulamentado pelo CONAMA.</p>
                            </div>
                            <div class="apostila-card-info blue">
                                <h4>⛽ Combustível</h4>
                                <p>Veículos bem calibrados e revisados consomem menos. Álcool e biocombustíveis = menos poluição.</p>
                            </div>
                            <div class="apostila-card-info purple">
                                <h4>🚲 Mobilidade Sustentável</h4>
                                <p>CTB reconhece ciclistas como parte do trânsito. Infraestrutura cicloviária reduz emissões.</p>
                            </div>
                        </div>
                        <div class="apostila-destaque green">
                            <i class="fas fa-leaf"></i>
                            <div><strong>PROCONVE:</strong> Programa de Controle da Poluição do Ar por Veículos Automotores — regula os níveis de emissão no Brasil.</div>
                        </div>
                    `,
                    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="200" fill="#f0fff4" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#2d6a4f">Trânsito e Meio Ambiente</text>
                        <!-- Sol -->
                        <circle cx="270" cy="45" r="20" fill="#FFD700" opacity="0.7"/>
                        <line x1="270" y1="18" x2="270" y2="10" stroke="#FFD700" stroke-width="2"/>
                        <line x1="270" y1="72" x2="270" y2="80" stroke="#FFD700" stroke-width="2"/>
                        <line x1="243" y1="45" x2="235" y2="45" stroke="#FFD700" stroke-width="2"/>
                        <line x1="252" y1="26" x2="246" y2="20" stroke="#FFD700" stroke-width="2"/>
                        <line x1="252" y1="64" x2="246" y2="70" stroke="#FFD700" stroke-width="2"/>
                        <!-- Árvore -->
                        <rect x="20" y="130" width="10" height="40" rx="2" fill="#8B6914"/>
                        <ellipse cx="25" cy="115" rx="22" ry="28" fill="#52B788"/>
                        <ellipse cx="18" cy="125" rx="14" ry="20" fill="#40916C"/>
                        <ellipse cx="32" cy="120" rx="16" ry="22" fill="#2D6A4F"/>
                        <!-- Árvore 2 -->
                        <rect x="60" y="140" width="8" height="30" rx="2" fill="#8B6914"/>
                        <ellipse cx="64" cy="128" rx="18" ry="22" fill="#52B788"/>
                        <!-- Estrada -->
                        <rect x="80" y="150" width="220" height="40" rx="5" fill="#666"/>
                        <line x1="80" y1="170" x2="300" y2="170" stroke="white" stroke-width="2" stroke-dasharray="15,10" opacity="0.6"/>
                        <!-- Carro elétrico (verde) -->
                        <g transform="translate(100, 140)">
                            <rect x="0" y="0" width="55" height="28" rx="5" fill="#52B788"/>
                            <rect x="5" y="3" width="20" height="12" rx="3" fill="#B8FFD9" opacity="0.8"/>
                            <rect x="30" y="3" width="20" height="12" rx="3" fill="#B8FFD9" opacity="0.8"/>
                            <circle cx="10" cy="28" r="6" fill="#333"/>
                            <circle cx="45" cy="28" r="6" fill="#333"/>
                            <text x="27" y="21" text-anchor="middle" font-size="6" fill="white" font-weight="700">⚡ ECO</text>
                        </g>
                        <!-- Carro poluente com fumaça -->
                        <g transform="translate(200, 140)">
                            <rect x="0" y="0" width="55" height="28" rx="5" fill="#888"/>
                            <rect x="5" y="3" width="20" height="12" rx="3" fill="#ccc" opacity="0.7"/>
                            <rect x="30" y="3" width="20" height="12" rx="3" fill="#ccc" opacity="0.7"/>
                            <circle cx="10" cy="28" r="6" fill="#333"/>
                            <circle cx="45" cy="28" r="6" fill="#333"/>
                            <!-- Fumaça -->
                            <ellipse cx="4" cy="8" rx="8" ry="5" fill="#999" opacity="0.6"/>
                            <ellipse cx="-4" cy="2" rx="6" ry="4" fill="#888" opacity="0.4"/>
                            <ellipse cx="-10" cy="-4" rx="5" ry="3" fill="#777" opacity="0.3"/>
                            <text x="27" y="21" text-anchor="middle" font-size="6" fill="white" font-weight="700">💨 CO₂</text>
                        </g>
                        <!-- Legenda -->
                        <rect x="80" y="188" width="220" height="10" rx="3" fill="none"/>
                        <text x="160" y="198" text-anchor="middle" font-size="8" fill="#40916C">Manutenção em dia = menos poluição!</text>
                    </svg>`
                },
                {
                    title: 'Normas Ambientais e Inspeção Veicular',
                    content: `
                        <p>O Brasil tem normas rígidas de controle de emissões. A <strong>inspeção veicular</strong> é obrigatória em muitos municípios e verifica se o veículo está dentro dos limites legais.</p>
                        <div class="apostila-tabela">
                            <table>
                                <thead><tr><th>Norma/Programa</th><th>O que regula</th></tr></thead>
                                <tbody>
                                    <tr><td>PROCONVE</td><td>Emissões de poluentes por veículos automotores</td></tr>
                                    <tr><td>PROCLIMA</td><td>Emissões de motores de 2 tempos (motos antigas)</td></tr>
                                    <tr><td>CONAMA Res. 18/1986</td><td>Limites máximos de emissão de gases</td></tr>
                                    <tr><td>Inspeção Veicular</td><td>Segurança mecânica + emissões (obrigatória em SP, RJ e outros)</td></tr>
                                    <tr><td>Euro 6/P8 (Fase P)</td><td>Padrão atual de emissões para veículos novos no Brasil</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p><strong>Como dirigir de forma mais ecológica:</strong></p>
                        <ul class="apostila-ul">
                            <li>Evite acelerações e frenagens bruscas (Eco-driving)</li>
                            <li>Mantenha a pressão correta dos pneus</li>
                            <li>Faça revisões periódicas do veículo</li>
                            <li>Prefira combustíveis menos poluentes (etanol, GNV, elétrico)</li>
                            <li>Desligue o motor em paradas prolongadas</li>
                        </ul>
                    `,
                    svg: `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
                        <rect width="320" height="190" fill="#f0fff4" rx="12"/>
                        <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#2d6a4f">Eco-Driving: Dicas Verdes</text>
                        <!-- Velocímetro eco -->
                        <g transform="translate(100, 30)">
                            <path d="M60,90 A60,60 0 0,1 120,90" fill="none" stroke="#eee" stroke-width="12"/>
                            <path d="M60,90 A60,60 0 0,1 90,37" fill="none" stroke="#51CF66" stroke-width="12" stroke-linecap="round"/>
                            <path d="M90,37 A60,60 0 0,1 120,90" fill="none" stroke="#FF6B6B" stroke-width="12" stroke-linecap="round" opacity="0.3"/>
                            <!-- Agulha em zona verde -->
                            <line x1="60" y1="90" x2="72" y2="52" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>
                            <circle cx="60" cy="90" r="5" fill="#333"/>
                            <text x="60" y="106" text-anchor="middle" font-size="8" fill="#51CF66" font-weight="700">Zona ECO</text>
                            <text x="108" y="106" text-anchor="middle" font-size="7" fill="#FF6B6B">+Gasto</text>
                            <!-- Texto dentro -->
                            <text x="84" y="78" text-anchor="middle" font-size="10" fill="#2d6a4f" font-weight="700">🌿</text>
                        </g>
                        <!-- Dicas visuais -->
                        <g transform="translate(15, 130)">
                            <rect x="0" y="0" width="68" height="52" rx="6" fill="#52B788" opacity="0.15" stroke="#52B788" stroke-width="1"/>
                            <text x="34" y="18" text-anchor="middle" font-size="12">⚡</text>
                            <text x="34" y="32" text-anchor="middle" font-size="7" fill="#2d6a4f" font-weight="600">Aceleração</text>
                            <text x="34" y="42" text-anchor="middle" font-size="7" fill="#555">Suave</text>
                        </g>
                
                            <g transform="translate(90, 130)">
                            <rect x="0" y="0" width="68" height="52" rx="6" fill="#52B788" opacity="0.15" stroke="#52B788" stroke-width="1"/>
                            <text x="34" y="18" text-anchor="middle" font-size="12">🔧</text>
                            <text x="34" y="32" text-anchor="middle" font-size="7" fill="#2d6a4f" font-weight="600">Revisão</text>
                            <text x="34" y="42" text-anchor="middle" font-size="7" fill="#555">Periódica</text>
                        </g>
                        <g transform="translate(165, 130)">
                            <rect x="0" y="0" width="68" height="52" rx="6" fill="#52B788" opacity="0.15" stroke="#52B788" stroke-width="1"/>
                            <text x="34" y="18" text-anchor="middle" font-size="12">🛞</text>
                            <text x="34" y="32" text-anchor="middle" font-size="7" fill="#2d6a4f" font-weight="600">Pressão</text>
                            <text x="34" y="42" text-anchor="middle" font-size="7" fill="#555">Correta</text>
                        </g>
                        <g transform="translate(240, 130)">
                            <rect x="0" y="0" width="68" height="52" rx="6" fill="#52B788" opacity="0.15" stroke="#52B788" stroke-width="1"/>
                            <text x="34" y="18" text-anchor="middle" font-size="12">🌿</text>
                            <text x="34" y="32" text-anchor="middle" font-size="7" fill="#2d6a4f" font-weight="600">Combustível</text>
                            <text x="34" y="42" text-anchor="middle" font-size="7" fill="#555">Sustentável</text>
                        </g>
                    </svg>`
                }
            ]
        }
    ],

    // Renderiza a tela principal da apostila
    renderHome() {
        const html = `
            <div class="apostila-home">
                <div class="apostila-hero">
                    <div class="apostila-hero-icon">📖</div>
                    <h3>Apostila CNH Master</h3>
                    <p>Teoria completa com ilustrações para você aprender de verdade!</p>
                </div>
                <div class="apostila-chapters">
                    ${this.chapters.map(ch => `
                        <div class="apostila-chapter-card" onclick="Apostila.openChapter('${ch.id}')" style="border-left: 4px solid ${ch.color}">
                            <div class="chapter-icon" style="background:${ch.color}22; color:${ch.color}">${ch.icon}</div>
                            <div class="chapter-info">
                                <h4>${ch.title}</h4>
                                <p>${ch.desc}</p>
                                <span class="chapter-count">${ch.sections.length} tópicos</span>
                            </div>
                            <i class="fas fa-chevron-right" style="color:${ch.color}"></i>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        document.getElementById('apostila-home-content').innerHTML = html;
    },

    openChapter(id) {
        const chapter = this.chapters.find(c => c.id === id);
        if (!chapter) return;

        document.getElementById('screen-apostila').classList.remove('active');
        const screen = document.getElementById('screen-apostila-chapter');
        screen.classList.add('active');

        document.getElementById('apostila-chapter-title').textContent = chapter.title;

        let html = `<div class="apostila-chapter-content">`;
        chapter.sections.forEach((section, i) => {
            html += `
                <div class="apostila-section">
                    <div class="apostila-section-header" onclick="Apostila.toggleSection(this)">
                        <h4><span style="color:${chapter.color}">${i+1}.</span> ${section.title}</h4>
                        <i class="fas fa-chevron-down apostila-toggle-icon"></i>
                    </div>
                    <div class="apostila-section-body">
                        ${section.svg ? `<div class="apostila-svg-container">${section.svg}</div>` : ''}
                        <div class="apostila-text-content">${section.content}</div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;

        document.getElementById('apostila-chapter-body').innerHTML = html;
        screen.scrollTop = 0;

        // Abrir primeiro tópico automaticamente
        const firstHeader = screen.querySelector('.apostila-section-header');
        if (firstHeader) firstHeader.click();
    },

    toggleSection(header) {
        const body = header.nextElementSibling;
        const icon = header.querySelector('.apostila-toggle-icon');
        const isOpen = body.classList.contains('open');

        // Fechar todos
        document.querySelectorAll('.apostila-section-body').forEach(b => b.classList.remove('open'));
        document.querySelectorAll('.apostila-toggle-icon').forEach(ic => ic.style.transform = 'rotate(0deg)');

        if (!isOpen) {
            body.classList.add('open');
            icon.style.transform = 'rotate(180deg)';
        }
    }
};
