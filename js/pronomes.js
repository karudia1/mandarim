 let currentSpeed = 1;
        let activeCategory = 'todas';
        let showOnlyStarred = false;

        // Extrai o conteúdo dos cards automaticamente para alimentar o Quiz e Flashcards
        function getCardData() {
            const cards = document.querySelectorAll('.card');
            const data = [];
            cards.forEach(card => {
                const hanziEl = card.querySelector('.hanzi');
                const pinyinEl = card.querySelector('.pinyin');
                const translationEl = card.querySelector('.translation');
                if (hanziEl && pinyinEl && translationEl) {
                    data.push({
                        hanzi: hanziEl.innerText.trim(),
                        pinyin: pinyinEl.innerText.trim(),
                        translation: translationEl.innerText.trim()
                    });
                }
            });
            return data;
        }

        /* NAVEGAÇÃO DOS MÓDULOS (Abas do Header) */
        function switchView(view) {
            const btnVocab = document.getElementById('btnViewVocab');
            const btnFc = document.getElementById('btnViewFlashcards');
            const btnQuiz = document.getElementById('btnViewQuiz');
            
            if(btnVocab) btnVocab.classList.remove('active');
            if(btnFc) btnFc.classList.remove('active');
            if(btnQuiz) btnQuiz.classList.remove('active');

            const vocabSec = document.getElementById('vocabSection');
            const fcSec = document.getElementById('flashcardSection');
            const quizSec = document.getElementById('quizSection');

            if(vocabSec) vocabSec.style.display = 'none';
            if(fcSec) fcSec.style.display = 'none';
            if(quizSec) quizSec.style.display = 'none';

            if(view === 'vocab') {
                if(btnVocab) btnVocab.classList.add('active');
                if(vocabSec) vocabSec.style.display = 'block';
            } else if(view === 'flashcards') {
                if(btnFc) btnFc.classList.add('active');
                if(fcSec) fcSec.style.display = 'block';
                initFlashcards();
            } else if(view === 'quiz') {
                if(btnQuiz) btnQuiz.classList.add('active');
                if(quizSec) quizSec.style.display = 'block';
                initQuiz();
            }
        }

        /* LÓGICA DE FLASHCARDS */
        let flashcardsData = [];
        let currentFcIndex = 0;

        function initFlashcards() {
            flashcardsData = getCardData();
            currentFcIndex = 0;
            if (flashcardsData.length > 0) {
                showFlashcard();
            }
        }

        function showFlashcard() {
            if (flashcardsData.length === 0) return;
            const card = flashcardsData[currentFcIndex];
            const fcInnerWrapper = document.getElementById('flashcardInner');
            if(fcInnerWrapper && fcInnerWrapper.parentElement) {
                fcInnerWrapper.parentElement.classList.remove('flipped');
            }
            setTimeout(() => {
                const hEl = document.getElementById('fcHanzi');
                const pEl = document.getElementById('fcPinyin');
                const tEl = document.getElementById('fcTranslation');
                if(hEl) hEl.innerText = card.hanzi;
                if(pEl) pEl.innerText = card.pinyin;
                if(tEl) tEl.innerText = card.translation;
            }, 150);
        }

        function flipFlashcard() {
            const fcInnerWrapper = document.getElementById('flashcardInner');
            if(fcInnerWrapper && fcInnerWrapper.parentElement) {
                fcInnerWrapper.parentElement.classList.toggle('flipped');
            }
        }

        function nextFlashcard() {
            if (flashcardsData.length === 0) return;
            currentFcIndex = (currentFcIndex + 1) % flashcardsData.length;
            showFlashcard();
        }

        function prevFlashcard() {
            if (flashcardsData.length === 0) return;
            currentFcIndex = (currentFcIndex - 1 + flashcardsData.length) % flashcardsData.length;
            showFlashcard();
        }

        /* LÓGICA DE QUIZ */
        let quizData = [];
        let currentQuizIndex = 0;

        function initQuiz() {
            quizData = getCardData();
            quizData.sort(() => Math.random() - 0.5);
            currentQuizIndex = 0;
            showQuizQuestion();
        }

        function showQuizQuestion() {
            if (quizData.length === 0) return;
            const currentItem = quizData[currentQuizIndex];
            const nextBtn = document.getElementById('quizNextBtn');
            const qEl = document.getElementById('quizQuestion');
            if(nextBtn) nextBtn.style.display = 'none';
            if(qEl) qEl.innerText = `Qual a tradução correta de "${currentItem.hanzi}" (${currentItem.pinyin})?`;
            
            let options = [currentItem.translation];
            while(options.length < 4 && options.length < quizData.length) {
                const randomItem = quizData[Math.floor(Math.random() * quizData.length)];
                if(!options.includes(randomItem.translation)) {
                    options.push(randomItem.translation);
                }
            }
            options.sort(() => Math.random() - 0.5);

            const optionsContainer = document.getElementById('quizOptions');
            if(optionsContainer) {
                optionsContainer.innerHTML = '';
                options.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.className = 'quiz-opt-btn';
                    btn.innerText = opt;
                    btn.onclick = () => selectQuizAnswer(btn, opt, currentItem.translation);
                    optionsContainer.appendChild(btn);
                });
            }
        }

        function selectQuizAnswer(selectedBtn, selectedOpt, correctOpt) {
            const allBtns = document.querySelectorAll('.quiz-opt-btn');
            allBtns.forEach(btn => btn.disabled = true);

            if(selectedOpt === correctOpt) {
                selectedBtn.classList.add('correct');
            } else {
                selectedBtn.classList.add('wrong');
                allBtns.forEach(btn => {
                    if(btn.innerText === correctOpt) btn.classList.add('correct');
                });
            }
            const nextBtn = document.getElementById('quizNextBtn');
            if(nextBtn) nextBtn.style.display = 'block';
        }

        function nextQuizQuestion() {
            if (quizData.length === 0) return;
            currentQuizIndex = (currentQuizIndex + 1) % quizData.length;
            showQuizQuestion();
        }

        /* LÓGICA DE FILTRAGEM E CONTROLES DE VOCABULÁRIO */
        function filterCards() {
            const searchInput = document.getElementById('searchInput');
            const term = searchInput ? searchInput.value.toLowerCase() : '';
            const cards = document.querySelectorAll('.card');
            const infoSection = document.getElementById('infoSectionInterrogativo');
            
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                const cardCategory = card.getAttribute('data-category');
                const starIcon = card.querySelector('.star-icon');
                const isStarred = starIcon ? starIcon.classList.contains('active') : false;

                const matchesSearch = text.includes(term);
                const matchesCategory = (activeCategory === 'todas') || (cardCategory === activeCategory);
                const matchesStar = !showOnlyStarred || isStarred;

                if (matchesSearch && matchesCategory && matchesStar) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            if (infoSection) {
                if (activeCategory === 'todas' || activeCategory === 'interrogativo') {
                    const infoText = infoSection.innerText.toLowerCase();
                    const matchesSearch = infoText.includes(term);
                    const matchesStar = !showOnlyStarred;

                    if (matchesSearch && matchesStar) {
                        infoSection.style.display = 'block';
                    } else {
                        infoSection.style.display = 'none';
                    }
                } else {
                    infoSection.style.display = 'none';
                }
            }
        }

        const searchInputEl = document.getElementById('searchInput');
        if(searchInputEl) {
            searchInputEl.addEventListener('input', filterCards);
        }

        document.querySelectorAll('.pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                activeCategory = pill.getAttribute('data-category') || 'todas';
                filterCards();
            });
        });

        function updateStarCount() {
            const starredCount = document.querySelectorAll('.star-icon.active').length;
            const starCountEl = document.getElementById('starCount');
            if(starCountEl) starCountEl.innerText = starredCount;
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
        if(btnStarFilter) {
            btnStarFilter.addEventListener('click', () => {
                showOnlyStarred = !showOnlyStarred;
                btnStarFilter.style.backgroundColor = showOnlyStarred ? '#fff3cd' : '#fff';
                btnStarFilter.style.borderColor = showOnlyStarred ? '#ffc107' : 'var(--border-color)';
                filterCards();
            });
        }

        document.querySelectorAll('.speed-options span').forEach(span => {
            span.addEventListener('click', (e) => {
                document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
                span.classList.add('active');
                currentSpeed = parseFloat(span.getAttribute('data-speed')) || 1;
            });
        });

        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = btn.closest('.card');
                if(!card) return;
                const hanziEl = card.querySelector('.hanzi');
                const hanziText = hanziEl ? hanziEl.innerText.split('/')[0].trim() : '';

                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(hanziText);
                    utterance.lang = 'zh-CN';
                    utterance.rate = currentSpeed;
                    window.speechSynthesis.speak(utterance);
                } else {
                    alert('O seu navegador não suporta síntese de voz.');
                }
            });
        });