 let currentSpeed = 1;
        let activeCategory = 'todas';
        let showOnlyStarred = false;

        // Base de dados de vocabulário extraída dos cards para o Flashcard e Quiz
        const vocabularyData = [
            { hanzi: "个", pinyin: "gè", pronuncia: "gã", translation: "Classificador genérico" },
            { hanzi: "本", pinyin: "běn", pronuncia: "bãn", translation: "Livros, revistas e cadernos" },
            { hanzi: "岁", pinyin: "suì", pronuncia: "suêi", translation: "Anos de idade" },
            { hanzi: "张", pinyin: "zhāng", pronuncia: "djang", translation: "Folhas, fotos e mesas" },
            { hanzi: "些", pinyin: "xiē", pronuncia: "shy-ê", translation: "Pequenas quantidades" },
            { hanzi: "块", pinyin: "kuài", pronuncia: "kwai", translation: "Pedaços (de bolo, etc.)" },
            { hanzi: "一点儿", pinyin: "yīdiǎnr", pronuncia: "ee-dyen-er", translation: "Um pouco" },
            { hanzi: "只", pinyin: "zhī", pronuncia: "djr", translation: "Animais e itens de um par" },
            { hanzi: "条", pinyin: "tiáo", pronuncia: "tiáu", translation: "Peixes, rios, calças e estradas" },
            { hanzi: "位", pinyin: "wèi", pronuncia: "uêi", translation: "Pessoas (forma respeitosa)" },
            { hanzi: "件", pinyin: "jiàn", pronuncia: "tchiên", translation: "Roupas e assuntos" },
            { hanzi: "辆", pinyin: "liàng", pronuncia: "liang", translation: "Veículos" },
            { hanzi: "台", pinyin: "tái", pronuncia: "tái", translation: "Máquinas e eletrônicos" },
            { hanzi: "杯", pinyin: "bēi", pronuncia: "bêi", translation: "Copos e xícaras de bebidas" },
            { hanzi: "瓶", pinyin: "píng", pronuncia: "ping", translation: "Garrafas" },
            { hanzi: "把", pinyin: "bǎ", pronuncia: "bá", translation: "Objetos com cabo" },
            { hanzi: "双", pinyin: "shuāng", pronuncia: "chuang", translation: "Pares (sapatos, olhos, etc.)" },
            { hanzi: "间", pinyin: "jiān", pronuncia: "tchién", translation: "Salas e cômodos" },
            { hanzi: "家", pinyin: "jiā", pronuncia: "tchiá", translation: "Empresas, lojas e hotéis" }
        ];

        // Alternância de Abas
        function switchTab(tabName) {
            document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
            document.querySelectorAll('.header-btn').forEach(btn => btn.classList.remove('active'));

            if (tabName === 'classificadores') {
                document.getElementById('viewClassificadores').classList.add('active');
                document.getElementById('tabBtnClassificadores').classList.add('active');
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

        document.getElementById('searchInput').addEventListener('input', filterCards);

        document.querySelectorAll('.filter-pills .pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.filter-pills .pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                activeCategory = pill.getAttribute('data-category');
                filterCards();
            });
        });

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