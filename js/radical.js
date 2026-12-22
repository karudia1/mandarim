	
// Base de dados extraída da tabela de radicais
const radicalData = [
	{ radical: "口", pinyin: "kǒu", significado: "boca, abertura" },
	{ radical: "氵 水 氺", pinyin: "shuǐ", significado: "água" },
	{ radical: "亻 人", pinyin: "rén", significado: "pessoa, gente" },
	{ radical: "扌 手 龵", pinyin: "shǒu", significado: "mão, manusear" },
	{ radical: "艹 艸", pinyin: "cǎo", significado: "erva/planta" },
	{ radical: "忄 心 㣺", pinyin: "xīn", significado: "coração" },
	{ radical: "讠 言", pinyin: "yán", significado: "fala, linguagem, palavra" },
	{ radical: "木", pinyin: "mù", significado: "árvore" },
	{ radical: "纟 糸", pinyin: "sī", significado: "seda" },
	{ radical: "辶 辵", pinyin: "chuò", significado: "caminhar" },
	{ radical: "女", pinyin: "nǚ", significado: "mulher, feminino" },
	{ radical: "日", pinyin: "rì", significado: "sol, dia" },
	{ radical: "月", pinyin: "yuè", significado: "lua, mês" },
	{ radical: "宀", pinyin: "mián", significado: "telhado" },
	{ radical: "刂 刀 ⺈", pinyin: "dāo", significado: "faca, espada" },
	{ radical: "钅 金", pinyin: "jīn", significado: "metal, ouro" },
	{ radical: "火 灬", pinyin: "huǒ", significado: "fogo" },
	{ radical: "土", pinyin: "tǔ", significado: "terra, solo" },
	{ radical: "贝", pinyin: "bèi", significado: "concha, dinheiro" },
	{ radical: "禾", pinyin: "hé", significado: "grão, cereal" }
];

// Alternância de Abas (Tabela, Flashcards, Quiz)
function switchView(viewName) {
	document.getElementById('viewTabela').classList.remove('active-view');
	document.getElementById('viewFlashcards').classList.remove('active-view');
	document.getElementById('viewQuiz').classList.remove('active-view');

	document.getElementById('btnNavTabela').classList.remove('active');
	document.getElementById('btnNavFlash').classList.remove('active');
	document.getElementById('btnNavQuiz').classList.remove('active');

	if (viewName === 'tabela') {
		document.getElementById('viewTabela').classList.add('active-view');
		document.getElementById('btnNavTabela').classList.add('active');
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
	const item = radicalData[currentFcIndex];
	isFlipped = false;
	document.getElementById('fcContent').innerText = item.radical;
	document.getElementById('fcSub').innerText = `${item.pinyin} - Clique para ver o significado`;
}

function flipFlashcard() {
	const item = radicalData[currentFcIndex];
	if (!isFlipped) {
		document.getElementById('fcContent').innerText = item.significado;
		document.getElementById('fcSub').innerText = `${item.radical} (${item.pinyin})`;
		isFlipped = true;
	} else {
		renderFlashcard();
	}
}

function nextFlashcard() {
	currentFcIndex = (currentFcIndex + 1) % radicalData.length;
	renderFlashcard();
}

function prevFlashcard() {
	currentFcIndex = (currentFcIndex - 1 + radicalData.length) % radicalData.length;
	renderFlashcard();
}

// Lógica do Quiz
function loadQuizQuestion() {
	const questionBox = document.getElementById('quizQuestionBox');
	const optionsBox = document.getElementById('quizOptionsBox');
	optionsBox.innerHTML = '';

	const correctItem = radicalData[Math.floor(Math.random() * radicalData.length)];
	questionBox.innerHTML = `Qual é o significado do radical: <span style="color: var(--accent); font-size: 1.5rem;">${correctItem.radical}</span> (${correctItem.pinyin})?`;

	let options = [correctItem.significado];
	while (options.length < 4) {
		const randomItem = radicalData[Math.floor(Math.random() * radicalData.length)];
		if (!options.includes(randomItem.significado)) {
			options.push(randomItem.significado);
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

			if (opt === correctItem.significado) {
				btn.classList.add('correct');
			} else {
				btn.classList.add('incorrect');
				allOpts.forEach(o => {
					if (o.innerText === correctItem.significado) o.classList.add('correct');
				});
			}
		};
		optionsBox.appendChild(btn);
	});
} 
