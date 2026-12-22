const radicalsData = [
	{ id: 1, char: "朋", pinyin: "péng", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Amigo", icon: "👥", story: "Dois ideogramas da lua (月) lado a lado, simbolizando dois companheiros caminhando juntos sob o luar.", dominated: false },
	{ id: 2, char: "朋友", pinyin: "péng you", tone: 2, toneText: "2º Tom + Tom Neutro", translation: "Amigo", icon: "🤝", story: "Combinação do radical duplo da lua (朋) com a mão estendida de um companheiro (友).", dominated: false },
	{ id: 3, char: "人", pinyin: "rén", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Pessoa", icon: "🚶", story: "Desenho simplificado de um ser humano visto de lado com duas pernas dando um passo à frente.", dominated: true },
	{ id: 4, char: "口", pinyin: "kǒu", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Boca", icon: "👄", story: "Desenho da abertura de uma boca humana aberta ou uma abertura/portal.", dominated: false },
	{ id: 5, char: "水", pinyin: "shuǐ", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Água", icon: "💧", story: "Representa o fluxo de um rio no centro com gotículas ou correntes de água caindo dos lados.", dominated: false },
	{ id: 6, char: "木", pinyin: "mù", tone: 4, toneText: "4º Tom (Descendente)", translation: "Árvore / Madeira", icon: "🌳", story: "Mostra o tronco central de uma árvore com seus galhos no topo e as raízes se fixando no solo na base.", dominated: false },
	{ id: 7, char: "火", pinyin: "huǒ", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Fogo", icon: "🔥", story: "Representa chamas subindo de uma fogueira no chão espalhando faíscas.", dominated: false },
	{ id: 8, char: "日", pinyin: "rì", tone: 4, toneText: "4º Tom (Descendente)", translation: "Sol / Dia", icon: "☀️", story: "O círculo do sol original com um ponto no meio evoluiu para esta caixa com um traço central.", dominated: false },
	{ id: 9, char: "月", pinyin: "yuè", tone: 4, toneText: "4º Tom (Descendente)", translation: "Lua / Mês", icon: "🌙", story: "Representa a forma graciosa da lua crescente parcialmente coberta por nuvens leves.", dominated: false },
	{ id: 10, char: "女", pinyin: "nǚ", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Mulher", icon: "👩", story: "Projeção de uma mulher curvada respeitosamente ou dançando com braços entrelaçados.", dominated: false },
	{ id: 11, char: "子", pinyin: "zǐ", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Criança / Filho", icon: "👶", story: "Ilustração de um bebê envolvido em panos estendendo os dois braços para ser pego no colo.", dominated: false },
	{ id: 12, char: "山", pinyin: "shān", tone: 1, toneText: "1º Tom (Plano)", translation: "Montanha", icon: "⛰️", story: "Desenho dos três picos proeminentes de uma cordilheira montanhosa.", dominated: false },
	{ id: 13, char: "手", pinyin: "shǒu", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Mão", icon: "✋", story: "Desenho dos cinco dedos estendidos e as linhas visíveis da palma da mão.", dominated: false },
	{ id: 14, char: "心", pinyin: "xīn", tone: 1, toneText: "1º Tom (Plano)", translation: "Coração / Mente", icon: "❤️", story: "Representação anatômica antiga do coração físico humano com suas artérias principais.", dominated: false },
	{ id: 15, char: "言", pinyin: "yán", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Palavra / Fala", icon: "💬", story: "Ondas sonoras e palavras saindo de uma boca aberta.", dominated: false },
	{ id: 16, char: "目", pinyin: "mù", tone: 4, toneText: "4º Tom (Descendente)", translation: "Olho", icon: "👁️", story: "Representa o olho humano virado verticalmente com a pupila contida no centro.", dominated: false },
	{ id: 17, char: "田", pinyin: "tián", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Campo de Cultivo", icon: "🌾", story: "Visão aérea de um lote de terra agrícola dividido em quatro seções organizadas.", dominated: false },
	{ id: 18, char: "石", pinyin: "shí", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Pedra / Rocha", icon: "🪨", story: "Uma rocha pesada situada na base de um penhasco pronunciado.", dominated: false },
	{ id: 19, char: "竹", pinyin: "zhú", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Bambu", icon: "🎋", story: "Duas hastes de bambu penduradas com suas folhas pontiagudas voltadas para baixo.", dominated: false },
	{ id: 20, char: "糸", pinyin: "mì", tone: 4, toneText: "4º Tom (Descendente)", translation: "Seda / Fio", icon: "🧵", story: "Fios delicados de seda trançados juntos saindo de um casulo.", dominated: false },
	{ id: 21, char: "耳", pinyin: "ěr", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Orelha", icon: "👂", story: "Desenho detalhado das dobras da orelha humana e do canal auditivo.", dominated: false },
	{ id: 22, char: "車", pinyin: "chē", tone: 1, toneText: "1º Tom (Plano)", translation: "Carro / Carruagem", icon: "🚗", story: "Visão superior de uma carruagem antiga com duas rodas ligadas por um eixo central.", dominated: false },
	{ id: 23, char: "金", pinyin: "jīn", tone: 1, toneText: "1º Tom (Plano)", translation: "Ouro / Metal", icon: "🪙", story: "Pepitas de ouro brilhantes enterradas com segurança sob a camada de terra sob um telhado protetor.", dominated: false },
	{ id: 24, char: "門", pinyin: "mén", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Portão / Porta", icon: "🚪", story: "Uma grande porta dupla tradicional chinesa com duas folhas salientes.", dominated: false },
	{ id: 25, char: "雨", pinyin: "yǔ", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Chuva", icon: "🌧️", story: "Gotas de chuva caindo do céu através das nuvens carregadas.", dominated: false },
	{ id: 26, char: "魚", pinyin: "yú", tone: 2, toneText: "2º Tom (Ascendente)", translation: "Peixe", icon: "🐟", story: "Cabeça de peixe no topo, corpo escamado no meio e cauda ágil na parte inferior.", dominated: false },
	{ id: 27, char: "鳥", pinyin: "niǎo", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Pássaro", icon: "🐦", story: "Um pássaro de perfil com penas, cauda proeminente e olhos atentos.", dominated: false },
	{ id: 28, char: "刀", pinyin: "dāo", tone: 1, toneText: "1º Tom (Plano)", translation: "Faca / Lâmina", icon: "🔪", story: "Lâmina afiada curva com cabo forte projetada para corte.", dominated: false },
	{ id: 29, char: "力", pinyin: "lì", tone: 4, toneText: "4º Tom (Descendente)", translation: "Força / Poder", icon: "💪", story: "Desenho do músculo do braço contraído ou um arado antigo exigindo força braçal.", dominated: false },
	{ id: 30, char: "土", pinyin: "tǔ", tone: 3, toneText: "3º Tom (Desc/Asc)", translation: "Terra / Solo", icon: "🪴", story: "Um broto vegetal emergindo da camada fofa de solo fresco.", dominated: false }
];

let currentFlashcardIndex = 0;
let currentToneFilter = 'all';
let audioRateValue = 1.0;
let quizCurrent = null;
let quizScore = 0;
let isFlipped = false;
let currentFlashcard = radicalsData[0];

function setAudioRate(rate, evt) {
	audioRateValue = rate;
	document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
	if (evt && evt.target) {
		evt.target.classList.add('active');
	}
}

function playAudio(text) {
	if ('speechSynthesis' in window) {
		window.speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = 'zh-CN';
		utterance.rate = audioRateValue;
		window.speechSynthesis.speak(utterance);
	} else {
		alert("Seu navegador não suporta a API de áudio.");
	}
}

function renderRadicalsGrid(data) {
	const container = document.getElementById('radicals-grid');
	const noResults = document.getElementById('no-results');
	container.innerHTML = '';

	if (data.length === 0) {
		noResults.classList.remove('hidden');
		return;
	} else {
		noResults.classList.add('hidden');
	}

	data.forEach((item) => {
		let toneColorClass = 'text-tone-' + item.tone;
		const card = document.createElement('div');
		card.className = 'card';
		card.innerHTML = `
			<div>
				<div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px;">
					<div style="display: flex; align-items: center; gap: 12px;">
						<button onclick="playAudio('${item.char}')" style="width: 38px; height: 38px; border-radius: 50%; background: #fef2f2; color: var(--primary-red); border: none; display: flex; align-items: center; justify-content: center; cursor: pointer;" title="Ouvir">
							<i class="fa-solid fa-volume-high"></i>
						</button>
						<div>
							<div style="font-size: 1.1rem; font-weight: bold;" class="${toneColorClass}">${item.pinyin}</div>
							<div style="font-size: 0.75rem; color: #94a3b8; font-weight: 500;">${item.toneText}</div>
						</div>
					</div>
					<span style="padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: bold; background: #fef2f2; color: var(--primary-red); border: 1px solid #fee2e2;">
						${item.translation}
					</span>
				</div>

				<div style="background: #f8fafc; border-radius: 16px; padding: 20px; display: flex; align-items: center; justify-content: space-around; margin-bottom: 16px; border: 1px solid var(--border-color);">
					<span class="font-chinese" style="font-size: 3.5rem; color: #1e293b; line-height: 1;">${item.char}</span>
					<div style="font-size: 2.5rem;">${item.icon}</div>
				</div>
			</div>

			<div style="border-top: 1px solid var(--border-color); padding-top: 10px;">
				<details style="cursor: pointer;">
					<summary style="font-size: 0.75rem; font-weight: bold; color: #94a3b8; outline: none;">LÓGICA MNEMÔNICA</summary>
					<p style="font-size: 0.8rem; color: #475569; line-height: 1.4; margin-top: 8px; background: #f8fafc; padding: 10px; border-radius: 10px; border: 1px solid var(--border-color);">
						${item.story}
					</p>
				</details>
			</div>
		`;
		container.appendChild(card);
	});
}

function filterRadicals() {
	const query = document.getElementById('search-input').value.toLowerCase();
	const filtered = radicalsData.filter(item => {
		const matchesQuery = item.char.includes(query) || 
							 item.pinyin.toLowerCase().includes(query) || 
							 item.translation.toLowerCase().includes(query);
		let matchesFilter = true;
		if (currentToneFilter !== 'all') {
			matchesFilter = item.tone === currentToneFilter;
		}
		return matchesQuery && matchesFilter;
	});
	renderRadicalsGrid(filtered);
}

function filterTone(tone, evt) {
	currentToneFilter = tone;
	document.querySelectorAll('.category-filter-btn').forEach(btn => {
		btn.classList.remove('active');
	});
	if (evt && evt.currentTarget) {
		evt.currentTarget.classList.add('active');
	}
	filterRadicals();
}

function switchTab(tabKey) {
	document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
	document.querySelectorAll('.header-actions button').forEach(btn => {
		btn.classList.remove('active');
	});

	const activeBtn = document.getElementById(`tab-${tabKey}`);
	const activeContent = document.getElementById(`view-${tabKey}`);
	
	if (activeBtn && activeContent) {
		activeBtn.classList.add('active');
		activeContent.classList.remove('hidden');
	}

	if (tabKey === 'flashcards') {
		updateFlashcardUI();
	} else if (tabKey === 'quiz') {
		quizScore = 0;
		document.getElementById('quiz-score').textContent = quizScore;
		generateQuizQuestion();
	}
}

function flipCard() {
	const inner = document.getElementById('flashcard-inner');
	isFlipped = !isFlipped;
	if (isFlipped) {
		inner.classList.add('rotate-y-180');
	} else {
		inner.classList.remove('rotate-y-180');
	}
}

function updateFlashcardUI() {
	isFlipped = false;
	document.getElementById('flashcard-inner').classList.remove('rotate-y-180');
	currentFlashcard = radicalsData[currentFlashcardIndex];
	
	document.getElementById('fc-char').textContent = currentFlashcard.char;
	document.getElementById('fc-pinyin').textContent = currentFlashcard.pinyin;
	document.getElementById('fc-tag').textContent = currentFlashcard.translation;
	document.getElementById('fc-meaning').textContent = currentFlashcard.translation;
	document.getElementById('fc-svg').textContent = currentFlashcard.icon;
	document.getElementById('fc-mnemonic').textContent = currentFlashcard.story;
	document.getElementById('flashcard-counter').textContent = `${currentFlashcardIndex + 1} / ${radicalsData.length}`;
}

function nextFlashcard() {
	currentFlashcardIndex = (currentFlashcardIndex + 1) % radicalsData.length;
	updateFlashcardUI();
}

function prevFlashcard() {
	currentFlashcardIndex = (currentFlashcardIndex - 1 + radicalsData.length) % radicalsData.length;
	updateFlashcardUI();
}

function shuffleFlashcards() {
	currentFlashcardIndex = Math.floor(Math.random() * radicalsData.length);
	updateFlashcardUI();
}

function generateQuizQuestion() {
	const feedbackEl = document.getElementById('quiz-feedback');
	const nextBtn = document.getElementById('quiz-next-btn');
	feedbackEl.classList.add('hidden');
	nextBtn.classList.add('hidden');

	quizCurrent = radicalsData[Math.floor(Math.random() * radicalsData.length)];
	document.getElementById('quiz-char').textContent = quizCurrent.char;
	document.getElementById('quiz-pinyin').textContent = quizCurrent.pinyin;

	let options = [quizCurrent];
	while (options.length < 4 && options.length < radicalsData.length) {
		const randOption = radicalsData[Math.floor(Math.random() * radicalsData.length)];
		if (!options.find(o => o.id === randOption.id)) {
			options.push(randOption);
		}
	}
	options.sort(() => Math.random() - 0.5);

	const optionsContainer = document.getElementById('quiz-options');
	optionsContainer.innerHTML = '';

	options.forEach(opt => {
		const btn = document.createElement('button');
		btn.style.cssText = 'padding: 14px 16px; border-radius: 14px; border: 1px solid var(--border-color); background: #f8fafc; text-align: left; font-weight: 600; color: #1e293b; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: all 0.2s;';
		btn.innerHTML = `<span>${opt.translation}</span><span style="font-size: 1.25rem;">${opt.icon}</span>`;
		btn.onmouseover = () => { btn.style.background = '#fff'; btn.style.borderColor = 'var(--primary-red)'; };
		btn.onmouseout = () => { btn.style.background = '#f8fafc'; btn.style.borderColor = 'var(--border-color)'; };
		btn.onclick = () => checkQuizAnswer(opt, btn);
		optionsContainer.appendChild(btn);
	});
}

function checkQuizAnswer(selected, button) {
	const feedbackEl = document.getElementById('quiz-feedback');
	const nextBtn = document.getElementById('quiz-next-btn');
	const allButtons = document.querySelectorAll('#quiz-options button');

	allButtons.forEach(b => b.disabled = true);

	if (selected.id === quizCurrent.id) {
		quizScore += 10;
		document.getElementById('quiz-score').textContent = quizScore;
		button.style.background = '#f0fdf4';
		button.style.borderColor = '#22c55e';
		button.style.color = '#15803d';
		
		feedbackEl.textContent = "✨ Correto! Excelente memorização.";
		feedbackEl.style.background = '#f0fdf4';
		feedbackEl.style.color = '#15803d';
		feedbackEl.style.border = '1px solid #bbf7d0';
	} else {
		button.style.background = '#fef2f2';
		button.style.borderColor = '#ef4444';
		button.style.color = '#b91c1c';
		
		feedbackEl.textContent = `❌ Incorreto. O significado correto é "${quizCurrent.translation}".`;
		feedbackEl.style.background = '#fef2f2';
		feedbackEl.style.color = '#b91c1c';
		feedbackEl.style.border = '1px solid #fecaca';
	}

	feedbackEl.classList.remove('hidden');
	nextBtn.classList.remove('hidden');
}

// Executa ao carregar a página
window.onload = function() {
	renderRadicalsGrid(radicalsData);
};