  let currentSpeed = 1;
        let showOnlyStarred = false;

        // Base de dados de vocabulário extraída dos cards para o Flashcard e Quiz
        const vocabularyData = [
            { hanzi: "真的吗", pinyin: "zhēn de ma", pronuncia: "tjen-de-ma", translation: "Sério? / De verdade?" },
            { hanzi: "什么", pinyin: "shén me", pronuncia: "shen-ma", translation: "O quê?" },
            { hanzi: "不可能", pinyin: "bù kě néng", pronuncia: "bu-ke-neng", translation: "Sem chance! / Impossível!" },
            { hanzi: "天呐", pinyin: "tiān nà", pronuncia: "tian-na", translation: "Meu Deus!" },
            { hanzi: "为什么", pinyin: "wèi shén me", pronuncia: "uei-shen-ma", translation: "Por quê?" },
            { hanzi: "走吧", pinyin: "zǒu ba", pronuncia: "dzou-ba", translation: "Vamos!" },
            { hanzi: "怎么了", pinyin: "zěn me le", pronuncia: "dzen-ma-le", translation: "O que foi? / Qual o problema?" },
            { hanzi: "你呢", pinyin: "nǐ ne", pronuncia: "ni-ne", translation: "E você?" },
            { hanzi: "我知道", pinyin: "wǒ zhī dào", pronuncia: "uô-dji-dao", translation: "Eu sei" },
            { hanzi: "我理解", pinyin: "wǒ lǐ jiě", pronuncia: "uô-li-djiê", translation: "Eu entendo" },
            { hanzi: "稍等", pinyin: "shāo děng", pronuncia: "shau-deng", translation: "Espere um pouco" },
            { hanzi: "你确定吗", pinyin: "nǐ què dìng ma", pronuncia: "ni-tchiue-ding-ma", translation: "Tem certeza?" },
            { hanzi: "我同意", pinyin: "wǒ tóng yì", pronuncia: "uô-tong-i", translation: "Eu concordo" },
            { hanzi: "好主意", pinyin: "hǎo zhǔ yì", pronuncia: "rao-dju-i", translation: "Boa ideia!" },
            { hanzi: "很好", pinyin: "hěn hǎo", pronuncia: "ren-rao", translation: "Muito bom!" },
            { hanzi: "我道歉", pinyin: "wǒ dào qiàn", pronuncia: "uô-dao-tchien", translation: "Peço desculpas" },
            { hanzi: "原谅我", pinyin: "yuán liàng wǒ", pronuncia: "iuen-liang-uô", translation: "Me perdoe" },
            { hanzi: "我的错", pinyin: "wǒ de cuò", pronuncia: "uô-de-tsuo", translation: "Minha culpa" },
            { hanzi: "我请客", pinyin: "wǒ qǐng kè", pronuncia: "uô-tching-ke", translation: "É por minha conta" },
            { hanzi: "随便", pinyin: "suí biàn", pronuncia: "suei-pien", translation: "Tanto faz" },
            { hanzi: "太好了", pinyin: "tài hǎo le", pronuncia: "tai-rao-le", translation: "Que ótimo!" },
            { hanzi: "没办法", pinyin: "méi bàn fǎ", pronuncia: "mei-ban-fa", translation: "Não tem jeito / Sem solução" },
            { hanzi: "小心", pinyin: "xiǎo xīn", pronuncia: "siau-xin", translation: "Cuidado!" }
        ];

        // Alternância de Abas
        function switchTab(tabName) {
            document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
            document.querySelectorAll('.header-btn').forEach(btn => btn.classList.remove('active'));

            if (tabName === 'comunicacao') {
                document.getElementById('viewComunicacao').classList.add('active');
                document.getElementById('tabBtnComunicacao').classList.add('active');
            } else if (tabName === 'flashcards') {
                document.getElementById('viewFlashcards').classList.add('active');
                document.getElementById('tabBtnFlashcards').classList.add('active');
                initFlashcards();
            } else if (tabName === 'quiz') {
                document.getElementById('viewQuiz').classList.add('active');
                document.getElementById('tabBtnQuiz').classList.add('active');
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

        function flipFlashcard() {
            isFlipped = !isFlipped;
            if (isFlipped) {
                document.getElementById('fcContentFront').style.display = 'none';
                document.getElementById('fcContentBack').style.display = 'block';
            } else {
                document.getElementById('fcContentFront').style.display = 'block';
                document.getElementById('fcContentBack').style.display = 'none';
            }
        }

        function nextFlashcard() {
            currentFCIndex = (currentFCIndex + 1) % vocabularyData.length;
            renderFlashcard();
        }

        function prevFlashcard() {
            currentFCIndex = (currentFCIndex - 1 + vocabularyData.length) % vocabularyData.length;
            renderFlashcard();
        }

        function speakCurrentFlashcard() {
            const item = vocabularyData[currentFCIndex];
            const cleanText = item.hanzi.split('/')[0].trim();
            speakText(cleanText);
        }

        // --- QUIZ & TREINO LOGIC ---
        let quizQuestions = [];
        let currentQuizIndex = 0;
        let quizScore = 0;

        function initQuiz() {
            quizQuestions = [...vocabularyData].sort(() => 0.5 - Math.random()).slice(0, 10);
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

        function nextQuizQuestion() {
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

        function filterCards() {
            const term = document.getElementById('searchInput').value.toLowerCase();
            const cards = document.querySelectorAll('#cardsGrid .card');
            
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                const isStarred = card.querySelector('.star-icon').classList.contains('active');

                const matchesSearch = text.includes(term);
                const matchesStar = !showOnlyStarred || isStarred;

                if (matchesSearch && matchesStar) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        document.getElementById('searchInput').addEventListener('input', filterCards);

        function updateStarCount() {
            const starredCount = document.querySelectorAll('.star-icon.active').length;
            document.getElementById('starCount').innerText = starredCount;
        }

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

        const btnStarFilter = document.getElementById('btnStarFilter');
        btnStarFilter.addEventListener('click', () => {
            showOnlyStarred = !showOnlyStarred;
            btnStarFilter.style.backgroundColor = showOnlyStarred ? '#fff3cd' : '#fff';
            btnStarFilter.style.borderColor = showOnlyStarred ? '#ffc107' : 'var(--border-color)';
            filterCards();
        });

        document.querySelectorAll('.speed-options span').forEach(span => {
            span.addEventListener('click', (e) => {
                document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
                span.classList.add('active');
                currentSpeed = parseFloat(span.getAttribute('data-speed'));
            });
        });

        document.querySelectorAll('#cardsGrid .audio-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = btn.closest('.card');
                const hanziText = card.querySelector('.hanzi').innerText;
                speakText(hanziText);
            });
        });