let currentSpeed = 1;
let activeCategory = 'todas';
let showOnlyStarred = false;

// Base de dados de vocabulário corrigida e unificada
const vocabularyData = [
    // Verbos Modais
    { hanzi: "会", pinyin: "huì", translation: "Saber / Ir (futuro)", pronuncia: "rway", explanation: "Habilidade aprendida ou probabilidade." },
    { hanzi: "能", pinyin: "néng", translation: "Poder / Ser capaz", pronuncia: "nung", explanation: "Capacidade física ou permissão." },
    { hanzi: "可以", pinyin: "kěyǐ", translation: "Poder / Ter permissão", pronuncia: "kuh-ee", explanation: "Permissão explícita ou habilidade moderada." },
    { hanzi: "想", pinyin: "xiǎng", translation: "Gostaria de / Pensar em", pronuncia: "shy-ang", explanation: "Desejo mais suave ou intenção." },
    { hanzi: "要", pinyin: "yào", translation: "Querer / Precisar", pronuncia: "yao", explanation: "Vontade forte, intenção ou necessidade." },
    { hanzi: "应该", pinyin: "yīnggāi", translation: "Dever / Deveria", pronuncia: "ying-gai", explanation: "Obrigação moral ou conselho." },
    { hanzi: "必须", pinyin: "bìxū", translation: "Ter que / Ser obrigatório", pronuncia: "bee-shü", explanation: "Necessidade forte ou ordem expressa." },
    { hanzi: "得", pinyin: "děi", translation: "Ter que / Precisar", pronuncia: "dei", explanation: "Necessidade prática do dia a dia." },
    { hanzi: "可能", pinyin: "kěnnéng", translation: "Ser possível / Talvez", pronuncia: "kuh-nung", explanation: "Probabilidade ou possibilidade." },
    { hanzi: "敢", pinyin: "gǎn", translation: "Osar / Ter coragem de", pronuncia: "gan", explanation: "Coragem para realizar uma ação." },

    // Verbos (HSK 1)
    { hanzi: "爱", pinyin: "ài", translation: "Amar", pronuncia: "ai", explanation: "Radical: 爫 (Garra)" },
    { hanzi: "吃", pinyin: "chī", translation: "Comer", pronuncia: "tchir", explanation: "Radical: 口 (Boca)" },
    { hanzi: "喝", pinyin: "hē", translation: "Beber", pronuncia: "rrê", explanation: "Radical: 口 (Boca)" },
    { hanzi: "叫", pinyin: "jiào", translation: "Chamar-se / Chamar", pronuncia: "dji-ao", explanation: "Radical: 口 (Boca)" },
    { hanzi: "看", pinyin: "kàn", translation: "Ver / Ler / Assistir", pronuncia: "kan", explanation: "Radical: 目 (Olho)" },
    { hanzi: "说", pinyin: "shuō", translation: "Falar", pronuncia: "shwo", explanation: "Radical: 讠 (Fala)" },
    { hanzi: "听", pinyin: "tīng", translation: "Ouvir", pronuncia: "ting", explanation: "Radical: 口 (Boca)" },
    { hanzi: "买", pinyin: "mǎi", translation: "Comprar", pronuncia: "mai", explanation: "Radical: 乛 (Gancho)" },
    { hanzi: "来", pinyin: "lái", translation: "Vir", pronuncia: "lai", explanation: "Radical: 人 (Pessoa)" },
    { hanzi: "去", pinyin: "qù", translation: "Ir", pronuncia: "tchü", explanation: "Radical: 土 (Terra)" },
    { hanzi: "回", pinyin: "huí", translation: "Voltar / Retornar", pronuncia: "rway", explanation: "Radical: 囗 (Cerco)" },
    { hanzi: "是", pinyin: "shì", translation: "Ser", pronuncia: "shuh", explanation: "Radical: 日 (Sol)" },
    { hanzi: "有", pinyin: "yǒu", translation: "Ter", pronuncia: "yo", explanation: "Radical: 月 (Carne / Lua)" },
    { hanzi: "坐", pinyin: "zuò", translation: "Sentar", pronuncia: "dzuô", explanation: "Radical: 土 (Terra)" },
    { hanzi: "做", pinyin: "zuò", translation: "Fazer", pronuncia: "dzuô", explanation: "Radical: 亻 (Pessoa)" },
    { hanzi: "学习", pinyin: "xuéxí", translation: "Estudar", pronuncia: "shü-ê shee", explanation: "Radical: 子 (Filho)" },
    { hanzi: "认识", pinyin: "rènshi", translation: "Conhecer (alguém)", pronuncia: "run-shuh", explanation: "Radical: 讠 (Fala)" },
    { hanzi: "睡觉", pinyin: "shuìjiào", translation: "Dormir", pronuncia: "shway-djyao", explanation: "Radical: 目 (Olho)" },
    { hanzi: "在", pinyin: "zài", translation: "Estar / Estar em", pronuncia: "dzai", explanation: "Radical: 土 (Terra)" },

    // Advérbios
    { hanzi: "很", pinyin: "hěn", translation: "Muito", pronuncia: "run", explanation: "Radical: 彳 (Passo)" },
    { hanzi: "不", pinyin: "bù", translation: "Não", pronuncia: "boo", explanation: "Radical: 一 (Um)" },
    { hanzi: "也", pinyin: "yě", translation: "Também", pronuncia: "yé", explanation: "Uso: Antes do verbo." },
    { hanzi: "都", pinyin: "dōu", translation: "Todos", pronuncia: "dou", explanation: "Radical: 阝 (Colina)" },
    { hanzi: "就", pinyin: "jiù", translation: "Então / Apenas", pronuncia: "djiôu", explanation: "Uso: Essencial para fluência." },
    { hanzi: "还", pinyin: "hái", translation: "Ainda", pronuncia: "rai", explanation: "Radical: 辶 (Movimento)" },
    { hanzi: "再", pinyin: "zài", translation: "Novamente", pronuncia: "dzai", explanation: "Uso: Repetição de ação." },
    { hanzi: "已经", pinyin: "yǐjīng", translation: "Já", pronuncia: "ee-djing", explanation: "Radical: 已 / 纟" },
    { hanzi: "最", pinyin: "zuì", translation: "O mais", pronuncia: "dzway", explanation: "Uso: Superlativo." },
    { hanzi: "太", pinyin: "tài", translation: "Muito (intensidade)", pronuncia: "tai", explanation: "Radical: 大 (Grande)" },
    { hanzi: "非常", pinyin: "fēicháng", translation: "Extremamente", pronuncia: "fêi-tchang", explanation: "Radical: 非 / 巾" },
    { hanzi: "有点", pinyin: "yǒudiǎn", translation: "Um pouco", pronuncia: "yo-dyen", explanation: "Radical: 月 / 灬" },
    { hanzi: "常常", pinyin: "chángcháng", translation: "Frequentemente", pronuncia: "tchang-tchang", explanation: "Radical: 巾 (Pano)" },
    { hanzi: "经常", pinyin: "jīngcháng", translation: "Regularmente", pronuncia: "djing-tchang", explanation: "Radical: 纟 / 巾" },
    { hanzi: "很少", pinyin: "hěn shǎo", translation: "Raramente", pronuncia: "run-shao", explanation: "Radical: 彳 / 小" },
    { hanzi: "真", pinyin: "zhēn", translation: "Realmente", pronuncia: "djun", explanation: "Uso: Ênfase." },
    { hanzi: "一起", pinyin: "yìqǐ", translation: "Juntos", pronuncia: "ee-tchee", explanation: "Uso: Companhia." },
    { hanzi: "马上", pinyin: "mǎshàng", translation: "Imediatamente", pronuncia: "ma-shang", explanation: "Uso: Ação imediata." },
    { hanzi: "当然", pinyin: "dāngrán", translation: "Claro, naturalmente", pronuncia: "dang-ran", explanation: "Uso: Certeza." },
    { hanzi: "一定", pinyin: "yídìng", translation: "Certamente", pronuncia: "ee-ding", explanation: "Uso: Afirmação categórica." },
    { hanzi: "可能", pinyin: "kěnéng", translation: "Possivelmente", pronuncia: "kuh-nung", explanation: "Uso: Probabilidade." },
    { hanzi: "其实", pinyin: "qíshí", translation: "Na verdade", pronuncia: "tchee-shuh", explanation: "Uso: Contraponto." },
    { hanzi: "终于", pinyin: "zhōngyú", translation: "Finalmente", pronuncia: "djong-yü", explanation: "Uso: Conclusão aguardada." },
    { hanzi: "刚 / 刚刚", pinyin: "gāng / gānggāng", translation: "Acabou de / Há pouco", pronuncia: "gang", explanation: "Uso: Passado recente." },
    { hanzi: "甚至", pinyin: "shènzhì", translation: "Até mesmo", pronuncia: "shun-djuh", explanation: "Uso: Extremo." },
    { hanzi: "特别", pinyin: "tèbié", translation: "Especialmente", pronuncia: "tuh-byeh", explanation: "Uso: Destaque." },
    { hanzi: "比较", pinyin: "bǐjiào", translation: "Relativamente", pronuncia: "bee-djyao", explanation: "Uso: Comparativo moderado." },
    { hanzi: "从来", pinyin: "cónglái", translation: "Jamais / Sempre (negação)", pronuncia: "tsong-lai", explanation: "Uso: Em frases negativas." },
    { hanzi: "一直 / 总是", pinyin: "yìzhí / zǒngshì", translation: "Sempre / Continuamente", pronuncia: "ee-djuh", explanation: "Uso: Continuidade." },
    { hanzi: "往往", pinyin: "wǎngwǎng", translation: "Frequentemente", pronuncia: "wang-wang", explanation: "Uso: Tendência habitual." },
    { hanzi: "大约 / 差不多", pinyin: "dàyuē / chàbuduō", translation: "Aproximadamente / Quase", pronuncia: "da-yü-eh", explanation: "Uso: Estimativa." },
    { hanzi: "一共", pinyin: "yígòng", translation: "Ao todo", pronuncia: "ee-gong", explanation: "Uso: Soma total." },
    { hanzi: "仍然 / 已然", pinyin: "réngrán / yǐrán", translation: "Ainda / Já (formal)", pronuncia: "rung-ran", explanation: "Uso: Formal." },
    { hanzi: "立刻 / 赶紧", pinyin: "lìkè / gǎnjǐn", translation: "Imediatamente / Rapidamente", pronuncia: "lee-kuh", explanation: "Uso: Agilidade." },
    { hanzi: "故意", pinyin: "gùyì", translation: "De propósito", pronuncia: "goo-ee", explanation: "Uso: Intencionalidade." },
    { hanzi: "偶尔", pinyin: "ǒu'ěr", translation: "Ocasionalmente", pronuncia: "oh-er", explanation: "Uso: Baixa frequência." },
    { hanzi: "根本 / 决不", pinyin: "gēnběn / juébù", translation: "De forma alguma / Jamais", pronuncia: "gun-bun", explanation: "Uso: Negação enfática." },
    { hanzi: "必须", pinyin: "bìxū", translation: "Necessariamente", pronuncia: "bee-shü", explanation: "Uso: Obrigação." },
    { hanzi: "幸好 / 果然", pinyin: "xìnghǎo / guǒrán", translation: "Felizmente / Como esperado", pronuncia: "shing-hao", explanation: "Uso: Expectativa." },
    { hanzi: "尤其 / 几乎", pinyin: "yóuqí / jīhū", translation: "Especialmente / Quase", pronuncia: "yo-tchee", explanation: "Uso: Escala." },
    { hanzi: "绝对", pinyin: "juéduì", translation: "Absolutamente", pronuncia: "jü-eh-dway", explanation: "Uso: Certeza absoluta." },
    { hanzi: "互相 / 单单 / 才", pinyin: "hùxiāng / dāndān / cái", translation: "Mutuamente / Apenas", pronuncia: "hoo-shyang", explanation: "Uso: Restrição / Reciprocidade." },

    // Conjunções
    { hanzi: "和 / 跟", pinyin: "hé / gēn", translation: "e, com", pronuncia: "rrúh", explanation: "Função: Adição" },
    { hanzi: "以及 / 并且", pinyin: "yǐjí / bìngqiě", translation: "bem como / além disso", pronuncia: "ee-jee", explanation: "Função: Adição formal" },
    { hanzi: "但是 / 可是 / 然而 / 不过", pinyin: "dànshì / kěshì / rán'ér / búguò", translation: "mas, contudo, entretanto", pronuncia: "dan shrr", explanation: "Função: Contraste / Oposição" },
    { hanzi: "或者 / 还是", pinyin: "huòzhě / háishì", translation: "ou / ou (em perguntas)", pronuncia: "rrwo-djuh", explanation: "Função: Alternativa" },
    { hanzi: "因为...所以...", pinyin: "yīnwèi...suǒyǐ...", translation: "porque... por isso...", pronuncia: "een-wei... swo-ee...", explanation: "Função: Causa + Consequência" },
    { hanzi: "如果...就... / 要是", pinyin: "rúguǒ...jiù... / yàoshi", translation: "se... então... / caso", pronuncia: "roo-gwó... djiôu...", explanation: "Função: Condição" },
    { hanzi: "虽然", pinyin: "suīrán", translation: "embora", pronuncia: "suei ran", explanation: "Função: Concessão" },
    { hanzi: "为了", pinyin: "wèile", translation: "para, com objetivo de", pronuncia: "wei-luh", explanation: "Função: Objetivo" },
    { hanzi: "不但...而且... / 一边...一边...", pinyin: "bùdàn...érqiě... / yìbiān...yìbiān...", translation: "não só... mas também... / simultâneo", pronuncia: "boo-dan", explanation: "Função: Correlação" },

    // Negação
    { hanzi: "不", pinyin: "bù", translation: "Não (presente/futuro)", pronuncia: "boo", explanation: "Exemplo: 不吃 (Não come)" },
    { hanzi: "没", pinyin: "méi", translation: "Não (passado)", pronuncia: "mêi", explanation: "Exemplo: 没去 (Não foi)" },
    { hanzi: "没去过", pinyin: "méi qù guo", translation: "Nunca foi (experiência)", pronuncia: "mêi tchü guô", explanation: "Exemplo: 我没去过... (Eu nunca fui...)" },
    { hanzi: "没有", pinyin: "méiyǒu", translation: "Não há / Posse negativa", pronuncia: "mêi-yô", explanation: "Uso: Ausência." },
    { hanzi: "也不", pinyin: "yě bù", translation: "Também não", pronuncia: "yê boo", explanation: "Uso: Concordância negativa." },
    { hanzi: "别", pinyin: "bié", translation: "Não (proibição / ordem)", pronuncia: "byê", explanation: "Exemplo: 别担心 (Não se preocupe)" },
    { hanzi: "不能", pinyin: "bù néng", translation: "Impossibilidade / Proibido", pronuncia: "boo nung", explanation: "Exemplo: 不能跳水 (Proibido mergulhar)" },
    { hanzi: "不要", pinyin: "bú yào", translation: "Não querer / Instrução", pronuncia: "boo yao", explanation: "Exemplo: 不要说 (Não fale)" },
    { hanzi: "不在 / 不该", pinyin: "bú zài / bù gāi", translation: "Não estar / Não deveria", pronuncia: "boo dzai", explanation: "Uso: Ausência ou dever negado." },

    // Preposições
    { hanzi: "的", pinyin: "de", translation: "Posse", pronuncia: "duh", explanation: "Exemplo: 我的书 (Meu livro)" },
    { hanzi: "在", pinyin: "zài", translation: "Em / Estar em", pronuncia: "dzai", explanation: "Exemplo: 我在家 (Estou em casa)" },
    { hanzi: "给", pinyin: "gěi", translation: "Para / A", pronuncia: "gay", explanation: "Exemplo: 给我 (Para mim)" },
    { hanzi: "对", pinyin: "duì", translation: "Para / Em relação a", pronuncia: "dway", explanation: "Exemplo: 对我很好 (É bom comigo)" },
    { hanzi: "跟 / 和", pinyin: "gēn / hé", translation: "Com / E", pronuncia: "guen", explanation: "Exemplo: 跟朋友一起 (Com amigos)" },
    { hanzi: "从 / 到", pinyin: "cóng / dào", translation: "De / Até (origem e destino)", pronuncia: "tsong", explanation: "Exemplo: 从北京到上海 (De Pequim a Xangai)" },
    { hanzi: "向 / 往", pinyin: "xiàng / wǎng", translation: "Em direção a / Rumo a", pronuncia: "shyang", explanation: "Exemplo: 往右转 (Vire à direita)" },
    { hanzi: "离", pinyin: "lí", translation: "Distante de", pronuncia: "lee", explanation: "Exemplo: 离公司很近 (Perto da empresa)" },
    { hanzi: "比", pinyin: "bǐ", translation: "Comparado com", pronuncia: "bee", explanation: "Exemplo: 我比你高 (Sou mais alto que você)" },
    { hanzi: "把 / 被", pinyin: "bǎ / bèi", translation: "Marcador de objeto / Passiva", pronuncia: "ba", explanation: "Uso: Estruturas gramaticais avançadas." },
    { hanzi: "为 / 为了", pinyin: "wèi / wèile", translation: "Para / Com o objetivo de", pronuncia: "wei", explanation: "Exemplo: 为了学习 (Para estudar)" },
    { hanzi: "按照 / 根据 / 通过 / 关于", pinyin: "ànzhào / gēnjù / tōngguò / guānyú", translation: "Conforme / Baseado / Através / Sobre", pronuncia: "an-djao", explanation: "Uso: Contextos formais." },

    // Tempo e Aspecto
    { hanzi: "了", pinyin: "le", translation: "Perfectivo (passado/mudança)", pronuncia: "luh", explanation: "Exemplo: 吃了 (Comeu)" },
    { hanzi: "过", pinyin: "guo", translation: "Experiencial", pronuncia: "gwô", explanation: "Exemplo: 去过 (Já foi)" },
    { hanzi: "着", pinyin: "zhe", translation: "Durativo / Estado resultante", pronuncia: "djuh", explanation: "Exemplo: 看着 (Observando)" },
    { hanzi: "在 / 正在", pinyin: "zài / zhèngzài", translation: "Progressivo / Em andamento", pronuncia: "dzai", explanation: "Exemplo: 正在学习 (Estudando)" },
    { hanzi: "会 / 将 / 要 / 快要 / 就要", pinyin: "huì / jiāng / yào / kuàiyào / jiùyào", translation: "Futuros (provável / iminente)", pronuncia: "rway", explanation: "Uso: Nuances de futuro." }
];

// Alternância de Abas (Garantindo acesso global no window)
window.switchTab = function(tabName) {
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.header-btn').forEach(btn => btn.classList.remove('active'));

    if (tabName === 'vocab') {
        document.getElementById('viewFrases').classList.add('active');
        document.getElementById('btnNavVocab').classList.add('active');
    } else if (tabName === 'flashcards') {
        document.getElementById('viewFlashcards').classList.add('active');
        document.getElementById('btnNavFlash').classList.add('active');
        initFlashcards();
    } else if (tabName === 'quiz') {
        document.getElementById('viewQuiz').classList.add('active');
        document.getElementById('btnNavQuiz').classList.add('active');
        initQuiz();
    }
}

// --- FLASHCARDS LOGIC ---
let currentFCIndex = 0;
let isFlipped = false;

function initFlashcards() {
    currentFCIndex = 0;
    isFlipped = false;
    renderFlashcard();
}

function renderFlashcard() {
    const item = vocabularyData[currentFCIndex];
    document.getElementById('fcHanzi').innerText = item.hanzi;
    document.getElementById('fcPinyin').innerText = item.pinyin;
    document.getElementById('fcTranslation').innerText = item.translation;
    document.getElementById('fcPronuncia').innerText = "Pronúncia: " + item.pronuncia;
    document.getElementById('fcProgress').innerText = `Cartão ${currentFCIndex + 1} de ${vocabularyData.length}`;

    isFlipped = false;
    document.getElementById('fcContentFront').style.display = 'block';
    document.getElementById('fcContentBack').style.display = 'none';
}

window.flipFlashcard = function() {
    isFlipped = !isFlipped;
    if (isFlipped) {
        document.getElementById('fcContentFront').style.display = 'none';
        document.getElementById('fcContentBack').style.display = 'block';
    } else {
        document.getElementById('fcContentFront').style.display = 'block';
        document.getElementById('fcContentBack').style.display = 'none';
    }
}

window.nextFlashcard = function() {
    currentFCIndex = (currentFCIndex + 1) % vocabularyData.length;
    renderFlashcard();
}

window.prevFlashcard = function() {
    currentFCIndex = (currentFCIndex - 1 + vocabularyData.length) % vocabularyData.length;
    renderFlashcard();
}

window.speakCurrentFlashcard = function() {
    const item = vocabularyData[currentFCIndex];
    const cleanText = item.hanzi.split('/')[0].trim();
    speakText(cleanText);
}


// --- QUIZ & TREINO LOGIC ---
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;

function initQuiz() {
    quizQuestions = [...vocabularyData].sort(() => 0.5 - Math.random()).slice(0, 105);
    currentQuizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
}

function renderQuizQuestion() {
    if (currentQuizIndex >= quizQuestions.length) {
        document.getElementById('quizCardBox').innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <i class="fas fa-trophy" style="font-size: 3rem; color: #ffc107; margin-bottom: 15px;"></i>
                <h2>Quiz Concluído!</h2>
                <p style="font-size: 1.1rem; margin: 15px 0;">Sua pontuação final foi: <strong>${quizScore} / ${quizQuestions.length}</strong></p>
                <button class="fc-btn primary" onclick="initQuiz()" style="margin: 0 auto;"><i class="fas fa-redo"></i> Jogar Novamente</button>
            </div>
        `;
        return;
    }

    const q = quizQuestions[currentQuizIndex];
    document.getElementById('quizCounter').innerText = `Questão ${currentQuizIndex + 1} de ${quizQuestions.length}`;
    document.getElementById('quizScore').innerText = `Pontuação: ${quizScore}`;
    document.getElementById('quizQuestionText').innerText = `Qual é a tradução de: "${q.hanzi}" (${q.pinyin})?`;
    document.getElementById('quizNextBtn').style.display = 'none';

    let options = [q.translation];
    while (options.length < 4) {
        let randomItem = vocabularyData[Math.floor(Math.random() * vocabularyData.length)];
        if (!options.includes(randomItem.translation)) {
            options.push(randomItem.translation);
        }
    }
    options.sort(() => 0.5 - Math.random());

    const optionsList = document.getElementById('quizOptionsList');
    optionsList.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.innerText = opt;
        btn.onclick = () => selectQuizOption(btn, opt, q.translation);
        optionsList.appendChild(btn);
    });
}

function selectQuizOption(selectedBtn, selectedVal, correctVal) {
    const allBtns = document.querySelectorAll('.quiz-option-btn');
    allBtns.forEach(b => b.disabled = true);

    if (selectedVal === correctVal) {
        selectedBtn.classList.add('correct');
        quizScore++;
    } else {
        selectedBtn.classList.add('wrong');
        allBtns.forEach(b => {
            if (b.innerText === correctVal) b.classList.add('correct');
        });
    }

    document.getElementById('quizScore').innerText = `Pontuação: ${quizScore}`;
    document.getElementById('quizNextBtn').style.display = 'block';
}

window.nextQuizQuestion = function() {
    currentQuizIndex++;
    renderQuizQuestion();
}


// Função de Reprodução de Áudio (Text-to-Speech)
function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = currentSpeed;
        window.speechSynthesis.speak(utterance);
    } else {
        alert('O seu navegador não suporta síntese de voz.');
    }
}

// Configuração de eventos gerais após o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    // 1. Pesquisa em tempo real
    const searchInput = document.getElementById('searchInput');
    if(searchInput) searchInput.addEventListener('input', filterCards);

    // 2. Filtro por Categoria (Pílulas)
    document.querySelectorAll('.filter-pills .pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.filter-pills .pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeCategory = pill.getAttribute('data-category');
            filterCards();
        });
    });

    // 4. Alternar Estrelas / Favoritos
    document.querySelectorAll('.star-icon').forEach(star => {
        star.addEventListener('click', (e) => {
            e.stopPropagation();
            star.classList.toggle('active');
            star.classList.toggle('fas');
            star.classList.toggle('far');
            updateStarCount();
            filterCards();
        });
    });

    // 5. Botão de Filtro de Favoritos
    const btnStarFilter = document.getElementById('btnStarFilter');
    if(btnStarFilter) {
        btnStarFilter.addEventListener('click', () => {
            showOnlyStarred = !showOnlyStarred;
            btnStarFilter.style.backgroundColor = showOnlyStarred ? '#fff3cd' : '#fff';
            btnStarFilter.style.borderColor = showOnlyStarred ? '#ffc107' : 'var(--border-color)';
            filterCards();
        });
    }

    // 6. Controlo de Velocidade de Áudio
    document.querySelectorAll('.speed-options span').forEach(span => {
        span.addEventListener('click', (e) => {
            document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
            span.classList.add('active');
            currentSpeed = parseFloat(span.getAttribute('data-speed'));
        });
    });

    // 7. Event Listener para os botões de áudio nos cards
    document.querySelectorAll('.cards-grid .audio-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.card');
            const hanziText = card.querySelector('.hanzi').innerText.split('/')[0].trim();
            speakText(hanziText);
        });
    });
});

function filterCards() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.cards-grid .card');
    
    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        const cardCategory = card.getAttribute('data-category');
        const isStarred = card.querySelector('.star-icon').classList.contains('active');

        const matchesSearch = text.includes(term);
        const matchesCategory = activeCategory === 'todas' || cardCategory === activeCategory;
        const matchesStar = !showOnlyStarred || isStarred;

        if (matchesSearch && matchesCategory && matchesStar) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function updateStarCount() {
    const starredCount = document.querySelectorAll('.star-icon.active').length;
    document.getElementById('starCount').innerText = starredCount;
}