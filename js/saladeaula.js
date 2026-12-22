 let currentSpeed = 1;
        let activeCategory = 'todas';
        let showOnlyStarred = false;

        // Base de dados de vocabulário e expressões extraída dos cards para os flashcards e quiz
        const vocabularyData = [
            { hanzi: "老师", pinyin: "lǎoshī", translation: "Professor" },
            { hanzi: "学生", pinyin: "xuéshēng", translation: "Aluno" },
            { hanzi: "班", pinyin: "bān", translation: "Grupo / Turma" },
            { hanzi: "教室", pinyin: "jiàoshì", translation: "Sala de aula" },
            { hanzi: "学习", pinyin: "xuéxí", translation: "Aprender" },
            { hanzi: "教", pinyin: "jiāo", translation: "Ensinar" },
            { hanzi: "你好", pinyin: "Nǐ hǎo!", translation: "Olá! / Como vai?" },
            { hanzi: "老师好", pinyin: "Lǎoshī hǎo!", translation: "Olá, professor(a)!" },
            { hanzi: "上课", pinyin: "Shàng kè.", translation: "Vamos começar a aula." },
            { hanzi: "下课", pinyin: "Xià kè.", translation: "A aula acabou." },
            { hanzi: "打开书", pinyin: "Dǎ kāi shū.", translation: "Abram o livro." },
            { hanzi: "我说，你们听", pinyin: "Wǒ shuō, nǐmen tīng.", translation: "Eu falo, vocês escutam." },
            { hanzi: "看黑板/白板", pinyin: "Kàn hēibǎn/báibǎn.", translation: "Olhem para o quadro." },
            { hanzi: "对不对？", pinyin: "Duì bu duì?", translation: "Está correto? / Está certo?" },
            { hanzi: "对！", pinyin: "Duì!", translation: "Certo! / Correto!" },
            { hanzi: "很好！", pinyin: "Hěn hǎo!", translation: "Muito bem!" },
            { hanzi: "请跟我说。", pinyin: "Qǐng gēn wǒ shuō.", translation: "Por favor, repita depois de mim." },
            { hanzi: "再说一遍。", pinyin: "Zài shuō yí biàn.", translation: "Diga mais uma vez." },
            { hanzi: "懂不懂？", pinyin: "Dǒng bu dǒng?", translation: "Entenderam? / Você entende?" },
            { hanzi: "再见！", pinyin: "Zàijiàn!", translation: "Tchau! / Adeus!" }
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

            const correctItem = vocabularyData[Math.floor(Math.random() * vocabularyData.length)];
            questionBox.innerHTML = `Qual é a tradução correta para: <span style="color: var(--primary-red); font-size: 1.5rem;">${correctItem.hanzi}</span> (${correctItem.pinyin})?`;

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

        document.querySelectorAll('.pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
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
            span.addEventListener('click', () => {
                document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
                span.classList.add('active');
                currentSpeed = parseFloat(span.getAttribute('data-speed'));
            });
        });

        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = btn.closest('.card');
                const hanziText = card.querySelector('.hanzi').innerText;

                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(hanziText);
                    utterance.lang = 'zh-CN';
                    utterance.rate = currentSpeed;
                    window.speechSynthesis.speak(utterance);
                } else {
                    alert('O seu navegador não suporta reprodução de áudio.');
                }
            });
        });