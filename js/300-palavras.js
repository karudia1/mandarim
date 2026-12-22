let allVocabularyData = [];

document.addEventListener("DOMContentLoaded", function(){
    // Coleta todos os flashcards da página para estruturar os dados de estudo e quiz
    document.querySelectorAll(".flashcard").forEach(card=>{
        const id = card.querySelector('.word-id').innerText;
        const hanzi = card.querySelector('.hanzi').innerText;
        const pinyin = card.querySelector('.pinyin').innerText;
        const translation = card.querySelector('.translation').innerText;
        allVocabularyData.push({ id, hanzi, pinyin, translation });

        card.addEventListener("click", ()=>{
            card.classList.toggle("flipped");
        });
    });

    updateCounter();
});

function switchMode(mode) {
    const cardsView = document.getElementById('cards-view');
    const quizView = document.getElementById('quiz-view');
    const btnCards = document.getElementById('btnCards');
    const btnQuiz = document.getElementById('btnQuiz');

    if(mode === 'cards') {
        cardsView.classList.remove('hidden');
        quizView.classList.add('hidden');
        btnCards.classList.add('active');
        btnQuiz.classList.remove('active');
    } else {
        cardsView.classList.add('hidden');
        quizView.classList.remove('hidden');
        btnQuiz.classList.add('active');
        btnCards.classList.remove('active');
        initQuiz();
    }
}

// Lógica do Quiz Interativo
let currentQuizItem = null;
let quizScoreCount = 0;

function initQuiz() {
    quizScoreCount = 0;
    document.getElementById('quiz-score').innerText = "Pontuação: 0 acertos";
    nextQuizQuestion();
}

function nextQuizQuestion() {
    if(allVocabularyData.length === 0) return;
    
    // Sorteia uma palavra aleatória
    const randomIndex = Math.floor(Math.random() * allVocabularyData.length);
    currentQuizItem = allVocabularyData[randomIndex];
    
    document.getElementById('quizHanzi').innerText = currentQuizItem.hanzi;

    // Sorteia 3 opções erradas
    let options = [currentQuizItem.translation];
    while(options.length < 4) {
        const wrongIndex = Math.floor(Math.random() * allVocabularyData.length);
        const wrongTranslation = allVocabularyData[wrongIndex].translation;
        if(!options.includes(wrongTranslation)) {
            options.push(wrongTranslation);
        }
    }

    // Embaralha as opções
    options.sort(() => Math.random() - 0.5);

    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkQuizAnswer(opt, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkQuizAnswer(selectedOption, btnElement) {
    const allBtns = document.querySelectorAll('.quiz-option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none'); // Bloqueia novos cliques

    if(selectedOption === currentQuizItem.translation) {
        btnElement.style.background = '#00a86b';
        btnElement.style.color = 'white';
        btnElement.style.borderColor = '#00a86b';
        quizScoreCount++;
        document.getElementById('quiz-score').innerText = `Pontuação: ${quizScoreCount} acertos 🎉`;
        setTimeout(nextQuizQuestion, 1200);
    } else {
        btnElement.style.background = '#d62828';
        btnElement.style.color = 'white';
        btnElement.style.borderColor = '#d62828';
        // Revela a correta
        allBtns.forEach(b => {
            if(b.innerText === currentQuizItem.translation) {
                b.style.background = '#00a86b';
                b.style.color = 'white';
            }
        });
        setTimeout(nextQuizQuestion, 1800);
    }
}

function flipAll(){
    document.querySelectorAll(".flashcard").forEach(card=>{
        card.classList.add("flipped");
    });
}

function resetCards(){
    document.querySelectorAll(".flashcard").forEach(card=>{
        card.classList.remove("flipped");
    });
}

function shuffleCards(){
    document.querySelectorAll(".grid").forEach(grid=>{
        const cards = Array.from(grid.querySelectorAll(".flashcard"));
        cards.sort(() => Math.random() - 0.5);
        cards.forEach(card => grid.appendChild(card));
    });
}

const searchBox = document.getElementById("searchBox");
searchBox.addEventListener("keyup", applyFilters);

function applyFilters(){
    const search = searchBox.value.toLowerCase(); 
    document.querySelectorAll("section").forEach(section=>{
        let visible = 0; 
        section.querySelectorAll(".flashcard").forEach(card=>{
            const text = card.innerText.toLowerCase();
            const matchText = text.includes(search);
            if(matchText){
                card.classList.remove("hidden");
                visible++;
            }else{
                card.classList.add("hidden");
            }
        });
        section.style.display = visible === 0 ? "none" : "block";
    });
    updateCounter();
}

function updateCounter(){
    const total = document.querySelectorAll(".flashcard:not(.hidden)").length;
    document.getElementById("cardCounter").innerText = total + " flashcards encontrados";
}

function showBlock(id){
    document.querySelectorAll("#bloco1,#bloco2,#bloco3").forEach(block=>{
        block.style.display = "none";
    });
    document.getElementById(id).style.display = "block";
}

function showAllBlocks(){
    document.querySelectorAll("#bloco1,#bloco2,#bloco3").forEach(block=>{
        block.style.display = "block";
    });
}

function restoreOrder(){
    document.querySelectorAll('.grid').forEach(grid=>{
        const cards = Array.from(grid.querySelectorAll('.flashcard'));
        cards.sort((a,b)=>{
            const idA = parseInt(a.querySelector('.word-id').innerText);
            const idB = parseInt(b.querySelector('.word-id').innerText);
            return idA - idB;
        });
        cards.forEach(card => grid.appendChild(card));
    });
}