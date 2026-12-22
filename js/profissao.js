 // Base de Dados Partilhada das 12 Profissões
        const vocabulary = [
            { hanzi: "医生", pinyin: "yī shēng", pt: "Médico(a)", cat: "saude" },
            { hanzi: "护士", pinyin: "hù shi", pt: "Enfermeiro(a)", cat: "saude" },
            { hanzi: "老师", pinyin: "lǎoshī", pt: "Professor(a)", cat: "educacao" },
            { hanzi: "大学生", pinyin: "dà xué shēng", pt: "Estudante Universitário", cat: "educacao" },
            { hanzi: "律师", pinyin: "lǜ shī", pt: "Advogado(a)", cat: "servicos" },
            { hanzi: "工程师", pinyin: "gōng chéng shī", pt: "Engenheiro(a)", cat: "servicos" },
            { hanzi: "厨师", pinyin: "chú shī", pt: "Chef / Cozinheiro(a)", cat: "servicos" },
            { hanzi: "服务员", pinyin: "fú wù yuán", pt: "Garçom / Atendente", cat: "servicos" },
            { hanzi: "警察", pinyin: "jǐng chá", pt: "Policial", cat: "seguranca" },
            { hanzi: "司机", pinyin: "sī jī", pt: "Motorista", cat: "servicos" },
            { hanzi: "经理", pinyin: "jīng lǐ", pt: "Gerente / Diretor", cat: "servicos" },
            { hanzi: "画家", pinyin: "huà jiā", pt: "Pintor(a) / Artista", cat: "seguranca" }
        ];

        let currentSpeed = 1;
        let activeCategory = 'todas';
        let showOnlyStarred = false;

        // Gestão de Vistas (Abas do Cabeçalho)
        function switchView(viewName) {
            document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
            document.querySelectorAll('.header-btn').forEach(btn => btn.classList.remove('active'));

            if (viewName === 'vocab') {
                document.getElementById('viewVocab').classList.add('active');
                document.getElementById('btnVocab').classList.add('active');
            } else if (viewName === 'flashcards') {
                document.getElementById('viewFlashcards').classList.add('active');
                document.getElementById('btnFlashcard').classList.add('active');
                updateCardContent();
            } else if (viewName === 'quiz') {
                document.getElementById('viewQuiz').classList.add('active');
                document.getElementById('btnQuiz').classList.add('active');
                initQuiz();
            }
        }

        // Função de Áudio TTS
        function speakText(text) {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'zh-CN';
                utterance.rate = currentSpeed;
                window.speechSynthesis.speak(utterance);
            } else {
                alert('O seu navegador não suporta reprodução de áudio.');
            }
        }

        // --- Filtros de Vocabulário ---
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
            span.addEventListener('click', (e) => {
                document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
                span.classList.add('active');
                currentSpeed = parseFloat(span.getAttribute('data-speed'));
            });
        });

        // --- Lógica de Flashcards ---
        let currentFCIndex = 0;

        function updateCardContent() {
            const card = vocabulary[currentFCIndex];
            document.getElementById('frontHanzi').innerText = card.hanzi;
            document.getElementById('backPinyin').innerText = card.pinyin;
            document.getElementById('backTranslation').innerText = card.pt;
            document.getElementById('cardCounter').innerText = `Cartão ${currentFCIndex + 1} de ${vocabulary.length}`;
            document.getElementById('flashcardElement').classList.remove('flipped');
        }

        function flipCard() {
            document.getElementById('flashcardElement').classList.toggle('flipped');
        }

        function nextCard() {
            currentFCIndex = (currentFCIndex + 1) % vocabulary.length;
            updateCardContent();
        }

        function prevCard() {
            currentFCIndex = (currentFCIndex - 1 + vocabulary.length) % vocabulary.length;
            updateCardContent();
        }

        // --- Lógica de Quiz & Treino ---
        let currentQuizIndex = 0;
        let quizScore = 0;
        let currentQuizQuestions = [];
        const totalQuizQuestions = 10;

        function shuffle(array) {
            return array.sort(() => Math.random() - 0.5);
        }

        function initQuiz() {
            currentQuizQuestions = shuffle([...vocabulary]).slice(0, totalQuizQuestions);
            currentQuizIndex = 0;
            quizScore = 0;
            document.getElementById('currentScore').innerText = quizScore;
            document.getElementById('quizCardBox').style.display = 'block';
            document.getElementById('resultsBox').style.display = 'none';
            loadQuizQuestion();
        }

        function loadQuizQuestion() {
            const q = currentQuizQuestions[currentQuizIndex];
            document.getElementById('questionCounter').innerText = `Pergunta ${currentQuizIndex + 1} de ${totalQuizQuestions}`;
            document.getElementById('targetHanzi').innerText = q.hanzi;
            
            setTimeout(() => speakText(q.hanzi), 300);

            let wrongOptions = vocabulary.filter(item => item.pt !== q.pt);
            wrongOptions = shuffle(wrongOptions).slice(0, 3);
            let options = shuffle([q, ...wrongOptions]);

            const grid = document.getElementById('optionsGrid');
            grid.innerHTML = '';

            options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerText = opt.pt;
                btn.onclick = () => selectQuizAnswer(btn, opt.pt === q.pt);
                grid.appendChild(btn);
            });

            document.getElementById('nextBtn').style.display = 'none';
        }

        function selectQuizAnswer(selectedBtn, isCorrect) {
            const buttons = document.querySelectorAll('.options-grid .option-btn');
            buttons.forEach(btn => btn.disabled = true);

            const q = currentQuizQuestions[currentQuizIndex];

            if (isCorrect) {
                selectedBtn.classList.add('correct');
                quizScore += 10;
                document.getElementById('currentScore').innerText = quizScore;
            } else {
                selectedBtn.classList.add('wrong');
                buttons.forEach(btn => {
                    if (btn.innerText === q.pt) {
                        btn.classList.add('correct');
                    }
                });
            }

            document.getElementById('nextBtn').style.display = 'inline-block';
        }

        function nextQuizQuestion() {
            currentQuizIndex++;
            if (currentQuizIndex < totalQuizQuestions) {
                loadQuizQuestion();
            } else {
                showQuizResults();
            }
        }

        function showQuizResults() {
            document.getElementById('quizCardBox').style.display = 'none';
            document.getElementById('resultsBox').style.display = 'block';
            const correctCount = quizScore / 10;
            document.getElementById('finalScoreText').innerText = `Acertou ${correctCount} de ${totalQuizQuestions} perguntas (${quizScore} pontos).`;
        }