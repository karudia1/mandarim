 let currentSpeed = 1;
        let activeCategory = 'todas';
        let showOnlyStarred = false;

        // Base de dados de vocabulário extraída dos cards para os flashcards e quiz
        const vocabularyData = [
            { hanzi: "快乐", pinyin: "kuàilè", translation: "Alegre" },
            { hanzi: "美", pinyin: "měi", translation: "Belo" },
            { hanzi: "帅", pinyin: "shuài", translation: "Bonito (homem)" },
            { hanzi: "胖", pinyin: "pàng", translation: "Gordo" },
            { hanzi: "瘦", pinyin: "shòu", translation: "Magro" },
            { hanzi: "强", pinyin: "qiáng", translation: "Forte" },
            { hanzi: "弱", pinyin: "ruò", translation: "Fraco" },
            { hanzi: "真", pinyin: "zhēn", translation: "Verdadeiro" },
            { hanzi: "安静", pinyin: "ānjìng", translation: "Silencioso" },
            { hanzi: "吵", pinyin: "chǎo", translation: "Barulhento" },
            { hanzi: "好", pinyin: "hǎo", translation: "Bom" },
            { hanzi: "大", pinyin: "dà", translation: "Grande" },
            { hanzi: "小", pinyin: "xiǎo", translation: "Pequeno" },
            { hanzi: "多", pinyin: "duō", translation: "Muito" },
            { hanzi: "少", pinyin: "shǎo", translation: "Pouco" },
            { hanzi: "高", pinyin: "gāo", translation: "Alto" },
            { hanzi: "忙", pinyin: "máng", translation: "Ocupado" },
            { hanzi: "累", pinyin: "lèi", translation: "Cansado" },
            { hanzi: "快", pinyin: "kuài", translation: "Rápido" },
            { hanzi: "慢", pinyin: "màn", translation: "Lento" }
        ];

        // Alternância de Abas/Visões (Vocabulário, Flashcards, Quiz)
        function switchView(viewName) {
            document.getElementById('viewVocab').classList.remove('active-view');
            document.getElementById('viewFlashcards').classList.remove('active-view');
            document.getElementById('viewQuiz').classList.remove('active-view');

            document.getElementById('btnNavVocab').classList.remove('active');
            document.getElementById('btnNavFlash').classList.remove('active');
            document.getElementById('btnNavQuiz').classList.remove('active');

            if (viewName === 'vocab') {
                document.getElementById('viewVocab').classList.add('active-view');
                document.getElementById('btnNavVocab').classList.add('active');
            } else if (viewName === 'flashcards') {
                document.getElementById('viewFlashcards').classList.add('active-view');
                document.getElementById('btnNavFlash').classList.add('active');
                initFlashcards();
            } else if (viewName === 'quiz') {
                document.getElementById('viewQuiz').classList.add('active-view');
                document.getElementById('btnNavQuiz').classList.add('active');
                loadQuizQuestion();
            }
        }

        // Lógica de Flashcards
        let currentFcIndex = 0;
        let isFlipped = false;

        function initFlashcards() {
            currentFcIndex = 0;
            isFlipped = false;
            renderFlashcard();
        }

        function renderFlashcard() {
            const item = vocabularyData[currentFcIndex];
            isFlipped = false;
            document.getElementById('fcContent').innerText = item.hanzi;
            document.getElementById('fcSub').innerText = `${item.pinyin} - Clique para ver a tradução`;
        }

        function flipFlashcard() {
            const item = vocabularyData[currentFcIndex];
            if (!isFlipped) {
                document.getElementById('fcContent').innerText = item.translation;
                document.getElementById('fcSub').innerText = `${item.hanzi} (${item.pinyin})`;
                isFlipped = true;
            } else {
                renderFlashcard();
            }
        }

        function nextFlashcard() {
            currentFcIndex = (currentFcIndex + 1) % vocabularyData.length;
            renderFlashcard();
        }

        function prevFlashcard() {
            currentFcIndex = (currentFcIndex - 1 + vocabularyData.length) % vocabularyData.length;
            renderFlashcard();
        }

        // Lógica do Quiz
        function loadQuizQuestion() {
            const questionBox = document.getElementById('quizQuestionBox');
            const optionsBox = document.getElementById('quizOptionsBox');
            optionsBox.innerHTML = '';

            // Seleciona uma palavra aleatória para a pergunta
            const correctItem = vocabularyData[Math.floor(Math.random() * vocabularyData.length)];
            questionBox.innerHTML = `Qual é a tradução correta para o adjetivo: <span style="color: var(--primary-red); font-size: 1.5rem;">${correctItem.hanzi}</span> (${correctItem.pinyin})?`;

            // Cria opções de respostas (1 correta e 3 erradas)
            let options = [correctItem.translation];
            while (options.length < 4) {
                const randomItem = vocabularyData[Math.floor(Math.random() * vocabularyData.length)];
                if (!options.includes(randomItem.translation)) {
                    options.push(randomItem.translation);
                }
            }
            options.sort(() => Math.random() - 0.5);

            options.forEach(opt => {
                const btn = document.createElement('div');
                btn.className = 'quiz-option';
                btn.innerText = opt;
                btn.onclick = () => {
                    // Impede múltiplos cliques
                    const allOpts = optionsBox.querySelectorAll('.quiz-option');
                    allOpts.forEach(o => o.style.pointerEvents = 'none');

                    if (opt === correctItem.translation) {
                        btn.classList.add('correct');
                    } else {
                        btn.classList.add('incorrect');
                        allOpts.forEach(o => {
                            if (o.innerText === correctItem.translation) o.classList.add('correct');
                        });
                    }
                };
                optionsBox.appendChild(btn);
            });
        }

        // Reprodução de áudio nativo (Text-To-Speech)
        function speakText(text) {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'zh-CN';
                utterance.rate = currentSpeed;
                window.speechSynthesis.speak(utterance);
            } else {
                alert('Sua navegação não suporta reprodução de áudio.');
            }
        }

        // Função de Filtragem Global
        function filterCards() {
            const term = document.getElementById('searchInput').value.toLowerCase();
            const cards = document.querySelectorAll('.card');
            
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

        // 1. Evento de Pesquisa
        document.getElementById('searchInput').addEventListener('input', filterCards);

        // 2. Filtro por Categoria (Pílulas)
        document.querySelectorAll('.pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                activeCategory = pill.getAttribute('data-category');
                filterCards();
            });
        });

        // 3. Contagem de Favoritos
        function updateStarCount() {
            const starredCount = document.querySelectorAll('.star-icon.active').length;
            document.getElementById('starCount').innerText = starredCount;
        }

        // 4. Marcar/Desmarcar Favoritos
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

        // 5. Botão do Filtro de Favoritos
        const btnStarFilter = document.getElementById('btnStarFilter');
        btnStarFilter.addEventListener('click', () => {
            showOnlyStarred = !showOnlyStarred;
            btnStarFilter.style.backgroundColor = showOnlyStarred ? '#fff3cd' : '#fff';
            btnStarFilter.style.borderColor = showOnlyStarred ? '#ffc107' : 'var(--border-color)';
            filterCards();
        });

        // 6. Controlo de Velocidade de Pronúncia
        document.querySelectorAll('.speed-options span').forEach(span => {
            span.addEventListener('click', () => {
                document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
                span.classList.add('active');
                currentSpeed = parseFloat(span.getAttribute('data-speed'));
            });
        });