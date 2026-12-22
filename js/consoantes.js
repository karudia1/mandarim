 tailwind.config = {
	theme: {
		extend: {
			colors: {
				brand: {
					red: '#cc1e23',
					redDark: '#a3161a',
					yellow: '#fcc419',
					yellowLight: '#fff9db'
				}
			},
			fontFamily: {
				sans: ['Inter', 'sans-serif']
			}
		}
	}
}

   // BASE DE DADOS INTEGRAL DE CONSOANTES
        const consonantsData = [
            // Grupo 1
            { group: "1º Grupo", groupId: "g1", letter: "B", pt: "(pó) de Pombo", articulation: "Som não aspirado (não assopra)", sound: "bo" },
            { group: "1º Grupo", groupId: "g1", letter: "P", pt: "(póó)", articulation: "Som aspirado (assopra, sai bastante ar)", sound: "po" },
            { group: "1º Grupo", groupId: "g1", letter: "M", pt: "(mó) de morango", articulation: "Som nasal, similar ao português", sound: "mo" },
            { group: "1º Grupo", groupId: "g1", letter: "F", pt: "(Fó) de formiga", articulation: "Fricativo labiodental", sound: "fo" },
            
            // Grupo 2
            { group: "2º Grupo", groupId: "g2", letter: "D", pt: "tubarão", articulation: "A diferença entre D e T é que D não é aspirado", sound: "de" },
            { group: "2º Grupo", groupId: "g2", letter: "T", pt: "tartaruga", articulation: "Aspirado (Tian e Dian podem ser confundidos)", sound: "te" },
            { group: "2º Grupo", groupId: "g2", letter: "N", pt: "novelo", articulation: "Alveolar nasal", sound: "ne" },
            { group: "2º Grupo", groupId: "g2", letter: "L", pt: "leão", articulation: "Lateral alveolar", sound: "le" },

            // Grupo 3
            { group: "3º Grupo", groupId: "g3", letter: "G", pt: "vaca (som de K brando)", articulation: "Não aspirado (parece o 'k' sem sopro)", sound: "ge" },
            { group: "3º Grupo", groupId: "g3", letter: "K", pt: "quero-quero", articulation: "Aspirado (forte sopro de ar na garganta)", sound: "ke" },
            { group: "3º Grupo", groupId: "g3", letter: "H", pt: "rato", articulation: "Geralmente pronuncia-se rascante na garganta", sound: "he" },

            // Grupo 4
            { group: "4º Grupo", groupId: "g4", letter: "J", pt: "jeep (pronúncia original)", articulation: "Palatal, sem aspiração", sound: "ji" },
            { group: "4º Grupo", groupId: "g4", letter: "Q", pt: "tigre (sotaque chiado carioca)", articulation: "Palatal e aspirado (chiado forte)", sound: "qi" },
            { group: "4º Grupo", groupId: "g4", letter: "X", pt: "xixi (fala de bebê)", articulation: "Palatal com cantos dos lábios puxados", sound: "xi" },

            // Grupo 5
            { group: "5º Grupo", groupId: "g5", letter: "ZH", pt: "jeans", articulation: "Retroflexa branda (língua dobrada para trás)", sound: "zhi" },
            { group: "5º Grupo", groupId: "g5", letter: "CH", pt: "tchau; ciao (italiano)", articulation: "Retroflexa aspirada (língua dobrada e ar)", sound: "chi" },
            { group: "5º Grupo", groupId: "g5", letter: "SH", pt: "shampoo", articulation: "Retroflexa fricativa", sound: "shi" },
            { group: "5º Grupo", groupId: "g5", letter: "R", pt: "\"sir\" (inglês)", articulation: "Retroflexa sonora (língua dobrada vibrante)", sound: "ri" },

            // Grupo 6
            { group: "6º Grupo", groupId: "g6", letter: "Z", pt: "zebra", articulation: "Dental branda (som de 'ds')", sound: "zi" },
            { group: "6º Grupo", groupId: "g6", letter: "C", pt: "Lao Tse", articulation: "Dental aspirada (som de 'ts' forte)", sound: "ci" },
            { group: "6º Grupo", groupId: "g6", letter: "S", pt: "serpente", articulation: "Dental fricativa (som simples de 's')", sound: "si" },

            // Grupo 7
            { group: "7º Grupo", groupId: "g7", letter: "Y", pt: "índio", articulation: "Semiconsoante / Vogal inicial (i)", sound: "yi" },
            { group: "7º Grupo", groupId: "g7", letter: "W", pt: "urso", articulation: "Semiconsoante / Vogal inicial (u)", sound: "wu" }
        ];

        // ESTADOS DA APLICAÇÃO
        let currentMode = 'vocab'; // 'vocab', 'flashcards', 'quiz'
        let activeGroupFilter = 'todos';
        let searchQuery = '';
        let currentFlashcardIndex = 0;
        let filteredCards = [...consonantsData];

        // ESTADO DO QUIZ
        let quizQuestions = [];
        let currentQuizIndex = 0;
        let score = 0;

        // INICIALIZAÇÃO
        window.onload = function() {
            renderTables();
            updateFlashcard();
            startQuiz();
        };

        // ALTERNAR MODO DE ESTUDO (VOCAB / FLASHCARDS / QUIZ)
        function setMode(mode) {
            currentMode = mode;
            
            // Atualizar botões
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('bg-white', 'text-brand-red');
                btn.classList.add('bg-brand-redDark', 'text-white');
            });

            const activeBtn = document.getElementById(`btn-mode-${mode}`);
            if(activeBtn) {
                activeBtn.classList.remove('bg-brand-redDark', 'text-white');
                activeBtn.classList.add('bg-white', 'text-brand-red');
            }

            // Alternar Views
            document.getElementById('view-vocab').classList.add('hidden');
            document.getElementById('view-flashcards').classList.add('hidden');
            document.getElementById('view-quiz').classList.add('hidden');

            if(mode === 'vocab') document.getElementById('view-vocab').classList.remove('hidden');
            if(mode === 'flashcards') document.getElementById('view-flashcards').classList.remove('hidden');
            if(mode === 'quiz') document.getElementById('view-quiz').classList.remove('hidden');
        }

        // RENDERIZAR TABELAS DE CONSOANTES
        function renderTables() {
            const container = document.getElementById('groups-container');
            container.innerHTML = '';

            // Agrupar itens
            const groupsMap = {};
            consonantsData.forEach(item => {
                if(!groupsMap[item.group]) {
                    groupsMap[item.group] = { id: item.groupId, items: [] };
                }
                groupsMap[item.group].items.push(item);
            });

            Object.keys(groupsMap).forEach(groupName => {
                const groupObj = groupsMap[groupName];

                // Filtros de Grupo e Pesquisa
                if(activeGroupFilter !== 'todos' && groupObj.id !== activeGroupFilter) return;

                const matchingItems = groupObj.items.filter(item => {
                    return item.letter.toLowerCase().includes(searchQuery) ||
                           item.pt.toLowerCase().includes(searchQuery) ||
                           item.articulation.toLowerCase().includes(searchQuery);
                });

                if(matchingItems.length === 0) return;

                // Construir Card do Grupo
                const groupHtml = `
                    <div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        <div class="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-3 text-white flex items-center justify-between">
                            <h3 class="font-bold text-lg flex items-center space-x-2">
                                <span class="w-3 h-3 rounded-full bg-brand-yellow inline-block"></span>
                                <span>${groupName}</span>
                            </h3>
                            <span class="text-xs bg-gray-700 px-3 py-1 rounded-full text-gray-300 font-medium">${matchingItems.length} consoantes</span>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr class="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        <th class="py-3 px-6 w-24">Letra</th>
                                        <th class="py-3 px-6">Equivalente em Português</th>
                                        <th class="py-3 px-6">Característica de Articulação</th>
                                        <th class="py-3 px-6 text-center w-20">Ouvir</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100 text-sm">
                                    ${matchingItems.map(item => `
                                        <tr class="hover:bg-red-50/40 transition">
                                            <td class="py-3.5 px-6 font-black text-lg text-brand-red">
                                                <span class="inline-block bg-red-100 text-brand-red px-3 py-1 rounded-lg">${item.letter}</span>
                                            </td>
                                            <td class="py-3.5 px-6 font-semibold text-gray-800">${item.pt}</td>
                                            <td class="py-3.5 px-6 text-gray-600">${item.articulation}</td>
                                            <td class="py-3.5 px-6 text-center">
                                                <button onclick="speakLetter('${item.sound}')" class="text-brand-red hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition" title="Ouvir som">
                                                    <i class="fas fa-volume-up"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                container.insertAdjacentHTML('beforeend', groupHtml);
            });
        }

        // FILTRAGEM POR CATEGORIA E BUSCA
        function filterGroup(groupId) {
            activeGroupFilter = groupId;
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active', 'bg-brand-red', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            event.target.classList.remove('bg-gray-100', 'text-gray-700');
            event.target.classList.add('active', 'bg-brand-red', 'text-white');

            updateFilteredData();
            renderTables();
        }

        function filterContent() {
            searchQuery = document.getElementById('searchInput').value.toLowerCase().trim();
            updateFilteredData();
            renderTables();
        }

        function updateFilteredData() {
            filteredCards = consonantsData.filter(item => {
                const matchesGroup = activeGroupFilter === 'todos' || item.groupId === activeGroupFilter;
                const matchesSearch = item.letter.toLowerCase().includes(searchQuery) ||
                                     item.pt.toLowerCase().includes(searchQuery) ||
                                     item.articulation.toLowerCase().includes(searchQuery);
                return matchesGroup && matchesSearch;
            });
            currentFlashcardIndex = 0;
            updateFlashcard();
        }

        // LÓGICA DE FLASHCARDS
        function updateFlashcard() {
            if (filteredCards.length === 0) return;
            const item = filteredCards[currentFlashcardIndex];
            
            document.getElementById('flashcard-counter').innerText = `Carta ${currentFlashcardIndex + 1} de ${filteredCards.length}`;
            document.getElementById('fc-group-title').innerText = item.group;
            document.getElementById('fc-letter').innerText = item.letter;
            document.getElementById('fc-pt').innerText = item.pt;
            document.getElementById('fc-articulation').innerText = item.articulation;

            // Desvirar card se estiver virado
            document.getElementById('flashcard-inner').classList.remove('flipped');
        }

        function flipCard() {
            document.getElementById('flashcard-inner').classList.toggle('flipped');
        }

        function nextCard() {
            if (filteredCards.length === 0) return;
            currentFlashcardIndex = (currentFlashcardIndex + 1) % filteredCards.length;
            updateFlashcard();
        }

        function prevCard() {
            if (filteredCards.length === 0) return;
            currentFlashcardIndex = (currentFlashcardIndex - 1 + filteredCards.length) % filteredCards.length;
            updateFlashcard();
        }

        function speakCurrentCard() {
            if (filteredCards.length === 0) return;
            speakLetter(filteredCards[currentFlashcardIndex].sound);
        }

        // TEXT-TO-SPEECH (AUDIO SIMULADO/CHINESE TTS)
        function speakLetter(text) {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'zh-CN';
                utterance.rate = 0.8;
                window.speechSynthesis.speak(utterance);
            }
        }

        // LÓGICA DO QUIZ & TREINO
        function startQuiz() {
            score = 0;
            currentQuizIndex = 0;
            document.getElementById('quiz-score').innerText = score;
            document.getElementById('quiz-body').classList.remove('hidden');
            document.getElementById('quiz-result').classList.add('hidden');

            // Gerar 5 perguntas aleatórias
            const shuffled = [...consonantsData].sort(() => 0.5 - Math.random());
            quizQuestions = shuffled.slice(0, 5).map(item => {
                // Gerar opções falsas
                const wrongOptions = consonantsData
                    .filter(c => c.letter !== item.letter)
                    .sort(() => 0.5 - Math.random())
                    .slice(0, 3)
                    .map(c => c.pt);

                const options = [...wrongOptions, item.pt].sort(() => 0.5 - Math.random());
                return {
                    question: `Qual é o som/exemplo aproximado em português para a consoante '${item.letter}'?`,
                    correct: item.pt,
                    options: options,
                    item: item
                };
            });

            renderQuestion();
        }

        function renderQuestion() {
            const q = quizQuestions[currentQuizIndex];
            document.getElementById('quiz-q-num').innerText = `Pergunta ${currentQuizIndex + 1} de ${quizQuestions.length}`;
            document.getElementById('quiz-question').innerText = q.question;

            const optionsContainer = document.getElementById('quiz-options');
            optionsContainer.innerHTML = '';

            document.getElementById('quiz-feedback').classList.add('hidden');
            document.getElementById('quiz-next-btn').classList.add('hidden');

            q.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = "w-full text-left p-4 rounded-xl border border-gray-200 hover:border-brand-red hover:bg-red-50/50 font-semibold text-gray-700 transition flex items-center justify-between";
                btn.innerHTML = `<span>${opt}</span> <i class="far fa-circle text-gray-300"></i>`;
                btn.onclick = () => checkAnswer(opt, q.correct, btn);
                optionsContainer.appendChild(btn);
            });
        }

        function checkAnswer(selected, correct, btnElement) {
            const optionsButtons = document.querySelectorAll('#quiz-options button');
            optionsButtons.forEach(b => b.disabled = true);

            const feedback = document.getElementById('quiz-feedback');
            feedback.classList.remove('hidden');

            if (selected === correct) {
                score += 20;
                document.getElementById('quiz-score').innerText = score;
                btnElement.classList.remove('border-gray-200', 'hover:bg-red-50/50');
                btnElement.classList.add('bg-green-100', 'border-green-500', 'text-green-800');
                btnElement.querySelector('i').className = "fas fa-check-circle text-green-600";

                feedback.className = "mt-4 p-3 rounded-xl text-sm font-medium bg-green-100 text-green-800 border border-green-200";
                feedback.innerText = "✨ Correto! Excelente articulação.";
            } else {
                btnElement.classList.remove('border-gray-200');
                btnElement.classList.add('bg-red-100', 'border-red-500', 'text-red-800');
                btnElement.querySelector('i').className = "fas fa-times-circle text-red-600";

                // Destacar a correta
                optionsButtons.forEach(b => {
                    if (b.innerText.trim() === correct) {
                        b.classList.add('bg-green-100', 'border-green-500', 'text-green-800');
                    }
                });

                feedback.className = "mt-4 p-3 rounded-xl text-sm font-medium bg-red-100 text-red-800 border border-red-200";
                feedback.innerText = `❌ Incorreto. O som correto é: ${correct}`;
            }

            document.getElementById('quiz-next-btn').classList.remove('hidden');
        }

        function nextQuestion() {
            currentQuizIndex++;
            if (currentQuizIndex < quizQuestions.length) {
                renderQuestion();
            } else {
                // Finalizar Quiz
                document.getElementById('quiz-body').classList.add('hidden');
                document.getElementById('quiz-result').classList.remove('hidden');
                document.getElementById('final-score').innerText = `${score / 20}`;
                document.getElementById('final-total').innerText = `${quizQuestions.length}`;
            }
        }

        // SIDEBAR EXPANSÍVEL
        function toggleSidebarMenu(menuId) {
            const menu = document.getElementById(menuId);
            const icon = document.getElementById(`icon-${menuId}`);
            if (menu.classList.contains('hidden')) {
                menu.classList.remove('hidden');
                if(icon) icon.className = "fas fa-chevron-down text-xs transform transition-transform";
            } else {
                menu.classList.add('hidden');
                if(icon) icon.className = "fas fa-chevron-right text-xs";
            }
        }

        function toggleMobileSidebar() {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('hidden');
        }