tailwind.config = {
	theme: {
		extend: {
			colors: {
				brand: {
					red: '#cc2229',
					darkRed: '#b31b21',
					badgeYellow: '#f5cc27',
					yellowHover: '#e0b716'
				}
			},
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
				chinese: ['Noto Sans SC', 'sans-serif']
			}
		}
	}
}

 let currentSpeed = 1;
        let activeCategory = 'todas';
        let showOnlyStarred = false;

        // Extração dos dados para os Flashcards e Quiz
        const flashcardsData = [];
        document.querySelectorAll('#cardsGrid .card').forEach((card, index) => {
            flashcardsData.push({
                id: index,
                hanzi: card.querySelector('.hanzi').innerText,
                pinyin: card.querySelector('.pinyin').innerText,
                translation: card.querySelector('.translation').innerText,
                category: card.querySelector('.category-badge').innerText
            });
        });

        // Inicialização padrão para exibir apenas o Vocabulário ao carregar
        window.addEventListener('DOMContentLoaded', () => {
            switchTab('vocab');
        });

        // Alternância de Abas (Header Funcional)
        function switchTab(tab) {
            document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
            document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active-section'));
            
            // Reseta estilo dos botões da nav
            document.getElementById('btnTabVocab').className = "nav-btn bg-brand-darkRed hover:bg-red-800 text-white font-medium px-4 py-2 rounded-full text-sm flex items-center gap-2 transition border border-red-400/30";
            document.getElementById('btnTabFlashcards').className = "nav-btn bg-brand-darkRed hover:bg-red-800 text-white font-medium px-4 py-2 rounded-full text-sm flex items-center gap-2 transition border border-red-400/30";
            document.getElementById('btnTabQuiz').className = "nav-btn bg-brand-darkRed hover:bg-red-800 text-white font-medium px-4 py-2 rounded-full text-sm flex items-center gap-2 transition border border-red-400/30";

            if (tab === 'vocab') {
                const sec = document.getElementById('section-vocab');
                sec.classList.remove('hidden');
                sec.classList.add('active-section');
                document.getElementById('btnTabVocab').className = "nav-btn bg-white text-brand-red font-semibold px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow hover:bg-gray-100 transition";
            } else if (tab === 'flashcards') {
                const sec = document.getElementById('section-flashcards');
                sec.classList.remove('hidden');
                sec.classList.add('active-section');
                document.getElementById('btnTabFlashcards').className = "nav-btn bg-white text-brand-red font-semibold px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow hover:bg-gray-100 transition";
                renderFlashcard();
            } else if (tab === 'quiz') {
                const sec = document.getElementById('section-quiz');
                sec.classList.remove('hidden');
                sec.classList.add('active-section');
                document.getElementById('btnTabQuiz').className = "nav-btn bg-white text-brand-red font-semibold px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow hover:bg-gray-100 transition";
                startQuiz();
            }
        }

        // --- FILTROS DE VOCABULÁRIO ---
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
                document.querySelectorAll('.pill').forEach(p => {
                    p.className = "pill bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shadow-sm transition flex items-center gap-1.5";
                });
                pill.className = "pill active bg-brand-red text-white px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shadow-sm transition flex items-center gap-1.5";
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
            if (showOnlyStarred) {
                btnStarFilter.className = "flex items-center gap-1.5 bg-amber-50 border border-amber-300 px-4 py-1.5 rounded-full text-sm font-medium text-amber-800 shadow-sm transition";
            } else {
                btnStarFilter.className = "flex items-center gap-1.5 bg-white border border-gray-300 px-4 py-1.5 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition";
            }
            filterCards();
        });

        document.querySelectorAll('#speedOptions span').forEach(span => {
            span.addEventListener('click', (e) => {
                document.querySelectorAll('#speedOptions span').forEach(s => {
                    s.className = "cursor-pointer px-2 py-0.5 rounded-full hover:bg-gray-100 text-gray-700 font-medium";
                });
                span.className = "cursor-pointer px-2 py-0.5 rounded-full bg-gray-200 text-gray-900 font-bold";
                currentSpeed = parseFloat(span.getAttribute('data-speed'));
            });
        });

        function speakHanzi(text) {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'zh-CN';
                utterance.rate = currentSpeed;
                window.speechSynthesis.speak(utterance);
            } else {
                alert('O seu navegador não suporta a funcionalidade de reprodução de áudio.');
            }
        }

        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = btn.closest('.card');
                const hanziText = card.querySelector('.hanzi').innerText;
                speakHanzi(hanziText);
            });
        });

        // --- FLASHCARDS ---
        let currentFcIndex = 0;

        function renderFlashcard() {
            const card = flashcardsData[currentFcIndex];
            document.getElementById('flashcard').classList.remove('flipped');
            document.getElementById('fc-category').innerText = card.category;
            document.getElementById('fc-hanzi').innerText = card.hanzi;
            document.getElementById('fc-pinyin').innerText = card.pinyin;
            document.getElementById('fc-translation').innerText = card.translation;
            document.getElementById('fc-counter').innerText = `${currentFcIndex + 1} / ${flashcardsData.length}`;
        }

        function flipCard() {
            document.getElementById('flashcard').classList.toggle('flipped');
        }

        function playFcAudio(e) {
            e.stopPropagation();
            speakHanzi(flashcardsData[currentFcIndex].hanzi);
        }

        function nextFlashcard() {
            currentFcIndex = (currentFcIndex + 1) % flashcardsData.length;
            renderFlashcard();
        }

        function prevFlashcard() {
            currentFcIndex = (currentFcIndex - 1 + flashcardsData.length) % flashcardsData.length;
            renderFlashcard();
        }

        // --- QUIZ & TREINO ---
        let quizCurrentIndex = 0;
        let quizScore = 0;
        let quizQuestions = [];

        function startQuiz() {
            quizScore = 0;
            quizCurrentIndex = 0;
            document.getElementById('quiz-score').innerText = quizScore;
            quizQuestions = [...flashcardsData].sort(() => Math.random() - 0.5);
            loadQuizQuestion();
        }

        function loadQuizQuestion() {
            document.getElementById('btnNextQuiz').classList.add('hidden');
            const currentItem = quizQuestions[quizCurrentIndex];
            document.getElementById('quiz-progress').innerText = `Questão ${quizCurrentIndex + 1} de ${quizQuestions.length}`;
            document.getElementById('quiz-question').innerText = `Qual é a tradução de "${currentItem.hanzi}" (${currentItem.pinyin})?`;

            let options = [currentItem];
            while (options.length < 4) {
                let randomItem = flashcardsData[Math.floor(Math.random() * flashcardsData.length)];
                if (!options.find(o => o.id === randomItem.id)) {
                    options.push(randomItem);
                }
            }
            options.sort(() => Math.random() - 0.5);

            const optionsContainer = document.getElementById('quiz-options');
            optionsContainer.innerHTML = '';

            options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'quiz-option-btn w-full text-left p-4 rounded-xl border-2 border-gray-200 hover:border-brand-red hover:bg-red-50/50 font-medium text-gray-700 transition flex items-center justify-between';
                btn.innerHTML = `<span>${opt.translation}</span> <i class="fa-regular fa-circle text-gray-300"></i>`;
                btn.onclick = () => checkAnswer(btn, opt.id === currentItem.id);
                optionsContainer.appendChild(btn);
            });
        }

        function checkAnswer(selectedBtn, isCorrect) {
            const buttons = document.querySelectorAll('.quiz-options button');
            buttons.forEach(btn => btn.disabled = true);

            if (isCorrect) {
                selectedBtn.className = "quiz-option-btn w-full text-left p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 font-medium text-emerald-900 flex items-center justify-between";
                selectedBtn.querySelector('i').className = "fa-solid fa-circle-check text-emerald-600";
                quizScore += 10;
                document.getElementById('quiz-score').innerText = quizScore;
            } else {
                selectedBtn.className = "quiz-option-btn w-full text-left p-4 rounded-xl border-2 border-red-500 bg-red-50 font-medium text-red-900 flex items-center justify-between";
                selectedBtn.querySelector('i').className = "fa-solid fa-circle-xmark text-red-600";
            }

            document.getElementById('btnNextQuiz').classList.remove('hidden');
        }

        function nextQuestion() {
            quizCurrentIndex++;
            if (quizCurrentIndex < quizQuestions.length) {
                loadQuizQuestion();
            } else {
                alert(`Quiz concluído! Sua pontuação final foi: ${quizScore} pontos.`);
                startQuiz();
            }
        }