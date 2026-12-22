let showPinyin = true;
let showTrans = true;
let userScore = 0;
let answeredQuestions = new Set();
let currentPlaybackRate = 1.0;

function setSpeed(speed) {
    currentPlaybackRate = speed;
    const buttons = document.querySelectorAll('.speed-btn');
    buttons.forEach(btn => {
        btn.className = 'speed-btn px-2 py-1 rounded-md transition-all text-red-100 hover:text-white';
    });

    const activeBtn = document.getElementById(`speed-btn-${speed}`);
    if (activeBtn) {
        activeBtn.className = 'speed-btn px-2 py-1 rounded-md transition-all bg-white text-red-700 shadow-sm font-bold';
    }
}

function speakText(text, rate = null) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setTimeout(() => {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'zh-CN';
            utterance.rate = rate !== null ? rate : currentPlaybackRate;
            window.speechSynthesis.speak(utterance);
        }, 50);
    } else {
        alert('A sua plataforma/navegador não suporta a API de áudio em tempo real.');
    }
}

function togglePinyin() {
    showPinyin = !showPinyin;
    document.body.classList.toggle('hide-pinyin', !showPinyin);
    document.getElementById('pinyin-status').textContent = showPinyin ? 'ON' : 'OFF';
    document.getElementById('toggle-pinyin-btn').className = showPinyin
        ? 'px-2.5 py-1 rounded-lg bg-white text-red-700 text-xs font-semibold shadow-sm transition-all flex items-center gap-1'
        : 'px-2.5 py-1 rounded-lg bg-slate-400 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1';
}

function toggleTrans() {
    showTrans = !showTrans;
    document.body.classList.toggle('hide-trans', !showTrans);
    document.getElementById('trans-status').textContent = showTrans ? 'ON' : 'OFF';
    document.getElementById('toggle-trans-btn').className = showTrans
        ? 'px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1'
        : 'px-2.5 py-1 rounded-lg bg-slate-400 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1';
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-brand-600', 'bg-amber-500', 'text-white', 'shadow-sm');
        btn.classList.add('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border', 'border-slate-200');
    });

    document.getElementById(`sec-${tabId}`).classList.add('active');
    const activeBtn = document.getElementById(`tab-${tabId}`);
    activeBtn.classList.remove('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border', 'border-slate-200');

    if (tabId === 'exam') {
        activeBtn.classList.add('bg-amber-500', 'text-white', 'shadow-sm');
    } else {
        activeBtn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
    }
}

/* BANCO DE DADOS COMPLETO E UNIFICADO */
const listeningPart1 = [
    { id: 'l1_1', audio: '看书', pinyin: 'kàn shū', trans: 'Lendo um livro', icon: '📖 (Lendo Livro)', correct: true, exp: '看书 (kàn shū) significa ler livro.' },
    { id: 'l1_2', audio: '吃苹果', pinyin: 'chī píngguǒ', trans: 'Comendo uma maçã', icon: '🥛 (Copo de Leite)', correct: false, exp: '吃苹果 (chī píngguǒ) é comer maçã, mas o ícone mostra leite.' },
    { id: 'l1_3', audio: '打电话', pinyin: 'dǎ diànhuà', trans: 'Fazer ligação telefônica', icon: '📞 (Telefonando)', correct: true, exp: '打电话 (dǎ diànhuà) é fazer uma ligação.' },
    { id: 'l1_4', audio: '睡觉', pinyin: 'shuì jiào', trans: 'Dormindo na cama', icon: '🏃 (Correndo)', correct: false, exp: '睡觉 (shuì jiào) significa dormir.' },
    { id: 'l1_5', audio: '开车', pinyin: 'kāi chē', trans: 'Dirigindo um carro', icon: '🚗 (Dirigindo Carro)', correct: true, exp: '开车 (kāi chē) é dirigir carro.' },
    { id: 'l1_6', audio: '喝茶', pinyin: 'hē chá', trans: 'Bebendo chá', icon: '🍵 (Xícara de Chá)', correct: true, exp: '喝茶 (hē chá) significa beber chá.' },
    { id: 'l1_7', audio: '听音乐', pinyin: 'tīng yīnyuè', trans: 'Ouvindo música', icon: '🎧 (Fones de Ouvido)', correct: true, exp: '听音乐 (tīng yīnyuè) é ouvir música.' },
    { id: 'l1_8', audio: '买东西', pinyin: 'mǎi dōngxi', trans: 'Fazer compras', icon: '⚽ (Bola de Futebol)', correct: false, exp: '买东西 (mǎi dōngxi) significa comprar coisas.' },
    { id: 'l1_9', audio: '写字', pinyin: 'xiě zì', trans: 'Escrevendo caracteres', icon: '✍️ (Escrevendo)', correct: true, exp: '写字 (xiě zì) é escrever caracteres.' },
    { id: 'l1_10', audio: '下雨', pinyin: 'xià yǔ', trans: 'Está chovendo', icon: '☀️ (Sol brilhando)', correct: false, exp: '下雨 (xià yǔ) significa chover.' },
    { id: 'l1_11', audio: '做饭', pinyin: 'zuò fàn', trans: 'Cozinhando refeição', icon: '🍳 (Cozinhando)', correct: true, exp: '做饭 (zuò fàn) é cozinhar.' },
    { id: 'l1_12', audio: '跳舞', pinyin: 'tiào wǔ', trans: 'Dançando', icon: '🏊 (Nadando)', correct: false, exp: '跳舞 (tiào wǔ) significa dançar.' },
    { id: 'l1_13', audio: '游水', pinyin: 'yóu shuǐ', trans: 'Nadando', icon: '🏊 (Nadando)', correct: true, exp: '游水/游泳 significa nadar.' },
    { id: 'l1_14', audio: '看电视', pinyin: 'kàn diànshì', trans: 'Assistindo televisão', icon: '📺 (Televisão)', correct: true, exp: '看电视 (kàn diànshì) é assistir TV.' },
    { id: 'l1_15', audio: '去学校', pinyin: 'qù xuéxiào', trans: 'Indo para escola', icon: '🏫 (Escola)', correct: true, exp: '去学校 (qù xuéxiào) é ir à escola.' },
    { id: 'l1_16', audio: '坐飞机', pinyin: 'zuò fēijī', trans: 'Andando de avião', icon: '🚲 (Bicicleta)', correct: false, exp: '坐飞机 (zuò fēijī) é ir de avião.' },
    { id: 'l1_17', audio: '喝水', pinyin: 'hē shuǐ', trans: 'Bebendo água', icon: '🥤 (Copo com Canudo)', correct: true, exp: '喝水 (hē shuǐ) significa beber água.' },
    { id: 'l1_18', audio: '工作', pinyin: 'gōngzuò', trans: 'Trabalhando', icon: '💻 (Computador/Trabalho)', correct: true, exp: '工作 (gōngzuò) é trabalhar.' },
    { id: 'l1_19', audio: '小狗', pinyin: 'xiǎo gǒu', trans: 'Cachorrinho', icon: '🐱 (Gato)', correct: false, exp: '小狗 (xiǎo gǒu) é cachorro.' },
    { id: 'l1_20', audio: '水果', pinyin: 'shuǐguǒ', trans: 'Frutas', icon: '🍎🍌 (Frutas)', correct: true, exp: '水果 (shuǐguǒ) significa frutas.' },
    { id: 'l1_21', audio: '看电影', pinyin: 'kàn diànyǐng', trans: 'Assistindo a um filme', icon: '🎬 (Cinema/Filme)', correct: true, exp: '看电影 (kàn diànyǐng) significa assistir a um filme.' },
    { id: 'l1_22', audio: '买衣服', pinyin: 'mǎi yīfu', trans: 'Comprando roupas', icon: '👟 (Tênis)', correct: false, exp: '买衣服 (mǎi yīfu) é comprar roupas, não sapatos.' },
    { id: 'l1_23', audio: '跑步', pinyin: 'pǎo bù', trans: 'Correndo', icon: '🏃 (Correndo)', correct: true, exp: '跑步 (pǎo bù) significa correr.' },
    { id: 'l1_24', audio: '喝咖啡', pinyin: 'hē kāfēi', trans: 'Bebendo café', icon: '☕ (Café)', correct: true, exp: '喝咖啡 (hē kāfēi) é beber café.' },
    { id: 'l1_25', audio: '坐火车', pinyin: 'zuò huǒchē', trans: 'Andando de trem', icon: '🚂 (Trem)', correct: true, exp: '坐火车 (zuò huǒchē) significa ir de trem.' },
    { id: 'l1_26', audio: '吃米饭', pinyin: 'chī mǐfàn', trans: 'Comendo arroz', icon: '🍔 (Hambúrguer)', correct: false, exp: '吃米饭 (chī mǐfàn) é comer arroz, mas o ícone mostra hambúrguer.' },
    { id: 'l1_27', audio: '看报', pinyin: 'kàn bào', trans: 'Lendo jornal', icon: '📰 (Jornal)', correct: true, exp: '看报 (kàn bào) significa ler jornal.' },
	{ id: 'l1_28', audio: '吃苹果', pinyin: 'chī píngguǒ', trans: 'Comendo maçã', icon: '🍎 (Maçã)', correct: true, exp: '吃苹果 (chī píngguǒ) significa comer maçã.' },
    { id: 'l1_29', audio: '睡觉', pinyin: 'shuì jiào', trans: 'Dormindo', icon: '😴 (Dormindo)', correct: true, exp: '睡觉 (shuì jiào) é dormir.' },
    { id: 'l1_30', audio: '喝茶', pinyin: 'hē chá', trans: 'Bebendo chá', icon: '🚗 (Carro)', correct: false, exp: '喝茶 (hē chá) é beber chá, mas o ícone mostra um carro.' },
    { id: 'l1_31', audio: '听音乐', pinyin: 'tīng yīnyuè', trans: 'Ouvindo música', icon: '🎵 (Nota Musical)', correct: true, exp: '听音乐 (tīng yīnyuè) significa ouvir música.' },
    { id: 'l1_32', audio: '写字', pinyin: 'xiě zì', trans: 'Escrevendo caracteres', icon: '☕ (Café)', correct: false, exp: '写字 (xiě zì) é escrever caracteres, não café.' }
	
];

const listeningPart2 = [
    { id: 'l2_1', audio: '你想喝什么？我想喝茶。', pinyin: 'Nǐ xiǎng hē shénme? Wǒ xiǎng hē chá.', trans: 'O que você quer beber? Eu quero beber chá.', opts: [{ id: 'A', text: 'Chá (茶)', c: true }, { id: 'B', text: 'Café (咖啡)', c: false }, { id: 'C', text: 'Água (水)', c: false }], exp: 'A resposta menciona 茶 (chá).' },
    { id: 'l2_2', audio: '现在几点？现在三点。', pinyin: 'Xiànzài jǐ diǎn? Xiànzài sān diǎn.', trans: 'Que horas são agora? São 3 horas.', opts: [{ id: 'A', text: '2:00', c: false }, { id: 'B', text: '3:00', c: true }, { id: 'C', text: '5:00', c: false }], exp: '三点 (sān diǎn) indica 3 horas.' },
    { id: 'l2_3', audio: '你在哪儿？我在医院。', pinyin: 'Nǐ zài nǎr? Wǒ zài yīyuàn.', trans: 'Onde você está? Estou no hospital.', opts: [{ id: 'A', text: 'Na escola', c: false }, { id: 'B', text: 'No hospital', c: true }, { id: 'C', text: 'Na loja', c: false }], exp: '医院 (yīyuàn) significa hospital.' },
    { id: 'l2_4', audio: '这个多少钱？八十块。', pinyin: 'Zhège duōshao qián? Bāshí kuài.', trans: 'Quanto custa este? 80 Yuans.', opts: [{ id: 'A', text: '80 RMB', c: true }, { id: 'B', text: '18 RMB', c: false }, { id: 'C', text: '8 RMB', c: false }], exp: '八十 (bāshí) é o número 80.' },
    { id: 'l2_5', audio: '他什么时候来？明天。', pinyin: 'Tā shénme shíhou lái? Míngtiān.', trans: 'Quando ele vem? Amanhã.', opts: [{ id: 'A', text: 'Hoje', c: false }, { id: 'B', text: 'Ontem', c: false }, { id: 'C', text: 'Amanhã', c: true }], exp: '明天 (míngtiān) significa amanhã.' },
    { id: 'l2_6', audio: '你认识他吗？他是我的老师。', pinyin: 'Nǐ rènshi tā ma? Tā shì wǒ de lǎoshī.', trans: 'Você o conhece? Ele é meu professor.', opts: [{ id: 'A', text: 'Professor', c: true }, { id: 'B', text: 'Médico', c: false }, { id: 'C', text: 'Aluno', c: false }], exp: '老师 (lǎoshī) significa professor.' },
    { id: 'l2_7', audio: '天气怎么样？太热了。', pinyin: 'Tiānqì zěnmeyàng? Tài rè le.', trans: 'Como está o tempo? Muito quente.', opts: [{ id: 'A', text: 'Frio (冷)', c: false }, { id: 'B', text: 'Quente (热)', c: true }, { id: 'C', text: 'Chovendo', c: false }], exp: '热 (rè) significa quente.' },
    { id: 'l2_8', audio: '你喜欢猫吗？我不喜欢，我喜欢狗。', pinyin: 'Nǐ xǐhuan māo ma? Wǒ bù xǐhuan, wǒ xǐhuan gǒu.', trans: 'Você gosta de gatos? Não, gosto de cães.', opts: [{ id: 'A', text: 'Gatos', c: false }, { id: 'B', text: 'Cães', c: true }, { id: 'C', text: 'Pássaros', c: false }], exp: 'O falante afirma 喜欢狗 (gosto de cão).' },
    { id: 'l2_9', audio: '你家有几个人？三个人。', pinyin: 'Nǐ jiā yǒu jǐ gè rén? Sān gè rén.', trans: 'Quantas pessoas na sua família? 3 pessoas.', opts: [{ id: 'A', text: '3 pessoas', c: true }, { id: 'B', text: '4 pessoas', c: false }, { id: 'C', text: '5 pessoas', c: false }], exp: '三 (sān) é 3.' },
    { id: 'l2_10', audio: '你在做什么？我在看电视。', pinyin: 'Nǐ zài zuò shénme? Wǒ zài kàn diànshì.', trans: 'O que você está fazendo? Assistindo TV.', opts: [{ id: 'A', text: 'Lendo livro', c: false }, { id: 'B', text: 'Assistindo TV', c: true }, { id: 'C', text: 'Cozinhando', c: false }], exp: '看电视 (kàn diànshì) é ver TV.' },
    { id: 'l2_11', audio: '苹果怎么卖？三块钱一个。', pinyin: 'Píngguǒ zěnme mài? Sān kuài qián yí gè.', trans: 'Quanto custa a maçã? 3 yuans cada.', opts: [{ id: 'A', text: '3 Yuans', c: true }, { id: 'B', text: '13 Yuans', c: false }, { id: 'C', text: '30 Yuans', c: false }], exp: '三块 (sān kuài) significa 3 yuans.' },
    { id: 'l2_12', audio: '请问，张先生在吗？他在睡觉。', pinyin: 'Qǐngwèn, Zhāng xiānsheng zài ma? Tā zài shuìjiào.', trans: 'Licença, o Sr. Zhang está? Ele está dormindo.', opts: [{ id: 'A', text: 'Trabalhando', c: false }, { id: 'B', text: 'Dormindo', c: true }, { id: 'C', text: 'Comendo', c: false }], exp: '睡觉 (shuìjiào) é dormir.' },
    { id: 'l2_13', audio: '你会说汉语吗？我会说一点儿。', pinyin: 'Nǐ huì shuō Hànyǔ ma? Wǒ huì shuō yìdiǎnr.', trans: 'Sabe falar chinês? Sei falar um pouco.', opts: [{ id: 'A', text: 'Sabe um pouco', c: true }, { id: 'B', text: 'Não sabe nada', c: false }, { id: 'C', text: 'Fluente', c: false }], exp: '一点儿 (yìdiǎnr) significa um pouco.' },
    { id: 'l2_14', audio: '你的杯子在哪儿？在桌子上。', pinyin: 'Nǐ de bēizi zài nǎr? Zài zhuōzi shàng.', trans: 'Onde está seu copo? Em cima da mesa.', opts: [{ id: 'A', text: 'Embaixo da cadeira', c: false }, { id: 'B', text: 'Em cima da mesa', c: true }, { id: 'C', text: 'Na bolsa', c: false }], exp: '桌子上 (zhuōzi shàng) é em cima da mesa.' },
    { id: 'l2_15', audio: '你怎么去北京？坐飞机。', pinyin: 'Nǐ zěnme qù Běijīng? Zuò fēijī.', trans: 'Como você vai para Pequim? De avião.', opts: [{ id: 'A', text: 'De avião', c: true }, { id: 'B', text: 'De trem', c: false }, { id: 'C', text: 'De carro', c: false }], exp: '飞机 (fēijī) significa avião.' },
    { id: 'l2_16', audio: '今天星期几？今天星期五。', pinyin: 'Jīntiān xīngqījǐ? Jīntiān xīngqīwǔ.', trans: 'Que dia da semana é hoje? Hoje é sexta-feira.', opts: [{ id: 'A', text: 'Quarta-feira', c: false }, { id: 'B', text: 'Sexta-feira', c: true }, { id: 'C', text: 'Sábado', c: false }], exp: '星期五 (xīngqīwǔ) é sexta-feira.' },
    { id: 'l2_17', audio: '你认识那个漂亮女孩吗？她是我女儿。', pinyin: 'Nǐ rènshi nàge piàoliang nǚhái ma? Tā shì wǒ nǚ\'ér.', trans: 'Conhece aquela garota bonita? É minha filha.', opts: [{ id: 'A', text: 'Filha dela', c: true }, { id: 'B', text: 'Mãe dela', c: false }, { id: 'C', text: 'Professora', c: false }], exp: '女儿 (nǚ\'ér) é filha.' },
    { id: 'l2_18', audio: '多吃点米饭吧。好的，谢谢。', pinyin: 'Duō chī diǎn mǐfàn ba. Hǎo de, xièxie.', trans: 'Coma mais arroz. Certo, obrigado.', opts: [{ id: 'A', text: 'Comer arroz', c: true }, { id: 'B', text: 'Beber chá', c: false }, { id: 'C', text: 'Comer frutas', c: false }], exp: '米饭 (mǐfàn) significa arroz cozido.' },
    { id: 'l2_19', audio: '医生说你要多喝水。好的。', pinyin: 'Yīshēng shuō nǐ yào duō hē shuǐ. Hǎo de.', trans: 'O médico disse para beber mais água. Certo.', opts: [{ id: 'A', text: 'Professor', c: false }, { id: 'B', text: 'Médico', c: true }, { id: 'C', text: 'Amigo', c: false }], exp: '医生 (yīshēng) é médico.' },
    { id: 'l2_20', audio: '对不起，我不会做饭。没关系。', pinyin: 'Duìbuqǐ, wǒ bú huì zuò fàn. Méi guānxi.', trans: 'Desculpe, não sei cozinhar. Sem problemas.', opts: [{ id: 'A', text: 'Está com raiva', c: false }, { id: 'B', text: 'Não tem problema', c: true }, { id: 'C', text: 'Pediu dinheiro', c: false }], exp: '没关系 (méi guānxi) significa sem problemas.' },
    { id: 'l2_21', audio: '我有三个苹果。', pinyin: 'Wǒ yǒu sān gè píngguǒ.', trans: 'Eu tenho três maçãs.', opts: [{ id: 'A', text: '3 Maçãs 🍎🍎🍎', c: true }, { id: 'B', text: '5 Maçãs 🍎🍎🍎🍎🍎', c: false }, { id: 'C', text: '2 Maçãs 🍎🍎', c: false }], exp: 'A palavra crucial é 三 (sān = três).' },
    { id: 'l2_22', audio: '谢谢你！不客气。', pinyin: 'Xièxie nǐ! Bú kèqi.', trans: 'Obrigado(a)! De nada.', opts: [{ id: 'A', text: 'Dizendo tchau', c: false }, { id: 'B', text: 'Agradecendo e "de nada"', c: true }, { id: 'C', text: 'Pedindo desculpas', c: false }], exp: '谢谢 é obrigado e 不客气 é de nada.' },
    { id: 'l2_23', audio: '现在几点？现在八点。', pinyin: 'Xiànzài jǐ diǎn? Xiànzài bā diǎn.', trans: 'Que horas são agora? Agora são 8 horas.', opts: [{ id: 'A', text: '10:00 (十点)', c: false }, { id: 'B', text: '08:00 (八点)', c: true }, { id: 'C', text: '12:00 (十二点)', c: false }], exp: '八点 (bā diǎn) significa 8 horas.' },
    { id: 'l2_24', audio: '他在喝水。', pinyin: 'Tā zài hē shuǐ.', trans: 'Ele está bebendo água.', opts: [{ id: 'A', text: 'Comendo arroz', c: false }, { id: 'B', text: 'Bebendo água 🥤', c: true }, { id: 'C', text: 'Dormindo', c: false }], exp: '喝 (hē) é beber e 水 (shuǐ) é água.' },
    { id: 'l2_25', audio: '我妈妈在医院。', pinyin: 'Wǒ māma zài yīyuàn.', trans: 'Minha mãe está no hospital.', opts: [{ id: 'A', text: 'Na escola', c: false }, { id: 'B', text: 'No hospital 🏥', c: true }, { id: 'C', text: 'Na loja', c: false }], exp: '医院 (yīyuàn) significa hospital.' },
    { id: 'l2_26', audio: '你在哪儿工作？我在学校工作。', pinyin: 'Nǐ zài nǎr gōngzuò? Wǒ zài xuéxiào gōngzuò.', trans: 'Onde você trabalha? Eu trabalho na escola.', opts: [{ id: 'A', text: 'No hospital', c: false }, { id: 'B', text: 'Na escola', c: true }, { id: 'C', text: 'No restaurante', c: false }], exp: '学校 (xuéxiào) significa escola.' },
    { id: 'l2_27', audio: '你什么时候去中国？八月。', pinyin: 'Nǐ shénme shíhou qù Zhōngguó? Bā yuè.', trans: 'Quando você vai para a China? Em agosto.', opts: [{ id: 'A', text: 'Mês 8 (Agosto)', c: true }, { id: 'B', text: 'Mês 2 (Fevereiro)', c: false }, { id: 'C', text: 'Mês 10 (Outubro)', c: false }], exp: '八月 (bā yuè) é o oitavo mês (agosto).' },
    { id: 'l2_28', audio: '你去哪儿？我去商店买水果。', pinyin: 'Nǐ qù nǎr? Wǒ qù shāngdiàn mǎi shuǐguǒ.', trans: 'Aonde você vai? Vou à loja comprar frutas.', opts: [{ id: 'A', text: 'Comprar frutas', c: true }, { id: 'B', text: 'Ir ao hospital', c: false }, { id: 'C', text: 'Dormir em casa', c: false }], exp: '买水果 (mǎi shuǐguǒ) significa comprar frutas.' },
    { id: 'l2_29', audio: '昨天冷吗？昨天不冷，很热。', pinyin: 'Zuótiān lěng ma? Zuótiān bù lěng, hěn rè.', trans: 'Estava frio ontem? Não estava frio, estava quente.', opts: [{ id: 'A', text: 'Frio', c: false }, { id: 'B', text: 'Quente', c: true }, { id: 'C', text: 'Chuvoso', c: false }], exp: '很热 (hěn rè) indica que estava quente.' },
    { id: 'l2_30', audio: '他有几个学生？他有五个学生。', pinyin: 'Tā yǒu jǐ gè xuésheng? Tā yǒu wǔ gè xuésheng.', trans: 'Quantos alunos ele tem? Ele tem cinco alunos.', opts: [{ id: 'A', text: '3 alunos', c: false }, { id: 'B', text: '5 alunos', c: true }, { id: 'C', text: '10 alunos', c: false }], exp: '五个 (wǔ gè) significa cinco.' }
];

const readingPart1 = [
    { id: 'r1_1', hanzi: '水', pinyin: 'shuǐ', trans: 'Água', icon: '🥛 (Água/Copo)', correct: true, exp: '水 (shuǐ) é água.' },
    { id: 'r1_2', hanzi: '飞机', pinyin: 'fēijī', trans: 'Avião', icon: '🚗 (Carro)', correct: false, exp: '飞机 (fēijī) é avião, a imagem é um carro.' },
    { id: 'r1_3', hanzi: '苹果', pinyin: 'píngguǒ', trans: 'Maçã', icon: '🍎 (Maçã)', correct: true, exp: '苹果 (píngguǒ) é maçã.' },
    { id: 'r1_4', hanzi: '书', pinyin: 'shū', trans: 'Livro', icon: '📖 (Livro)', correct: true, exp: '书 (shū) é livro.' },
    { id: 'r1_5', hanzi: '猫', pinyin: 'māo', trans: 'Gato', icon: '🐶 (Cachorro)', correct: false, exp: '猫 (māo) é gato.' },
    { id: 'r1_6', hanzi: '米饭', pinyin: 'mǐfàn', trans: 'Arroz', icon: '🍚 (Tigela de Arroz)', correct: true, exp: '米饭 (mǐfàn) é arroz.' },
    { id: 'r1_7', hanzi: '电视', pinyin: 'diànshì', trans: 'Televisão', icon: '📱 (Celular)', correct: false, exp: '电视 (diànshì) é TV.' },
    { id: 'r1_8', hanzi: '医院', pinyin: 'yīyuàn', trans: 'Hospital', icon: '🏥 (Hospital)', correct: true, exp: '医院 (yīyuàn) é hospital.' },
    { id: 'r1_9', hanzi: '老师', pinyin: 'lǎoshī', trans: 'Professor', icon: '👩‍🏫 (Professora)', correct: true, exp: '老师 (lǎoshī) é professor.' },
    { id: 'r1_10', hanzi: '睡觉', pinyin: 'shuìjiào', trans: 'Dormir', icon: '🏃 (Correndo)', correct: false, exp: '睡觉 (shuìjiào) é dormir.' },
    { id: 'r1_11', hanzi: '打电话', pinyin: 'dǎ diànhuà', trans: 'Ligar', icon: '📞 (Telefone)', correct: true, exp: '打电话 é telefonar.' },
    { id: 'r1_12', hanzi: '下雨', pinyin: 'xià yǔ', trans: 'Chuva', icon: '🌧 (Nuvem com chuva)', correct: true, exp: '下雨 (xià yǔ) é chuva.' },
    { id: 'r1_13', hanzi: '椅子', pinyin: 'yǐzi', trans: 'Cadeira', icon: '🪑 (Cadeira)', correct: true, exp: '椅子 (yǐzi) é cadeira.' },
    { id: 'r1_14', hanzi: '衣服', pinyin: 'yīfu', trans: 'Roupas', icon: '👟 (Tênis)', correct: false, exp: '衣服 (yīfu) significa roupas.' },
    { id: 'r1_15', hanzi: '钱', pinyin: 'qián', trans: 'Dinheiro', icon: '💵 (Notas de Dinheiro)', correct: true, exp: '钱 (qián) é dinheiro.' },
    { id: 'r1_16', hanzi: '水果', pinyin: 'shuǐguǒ', trans: 'Fruta', icon: '🍉 (Melancia/Fruta)', correct: true, exp: '水果 é fruta.' },
    { id: 'r1_17', hanzi: '学校', pinyin: 'xuéxiào', trans: 'Escola', icon: '🏫 (Escola)', correct: true, exp: '学校 (xuéxiào) é escola.' },
    { id: 'r1_18', hanzi: '写字', pinyin: 'xiě zì', trans: 'Escrever', icon: '✍️ (Escrevendo)', correct: true, exp: '写字 é escrever.' },
    { id: 'r1_19', hanzi: '杯子', pinyin: 'bēizi', trans: 'Copo / Xícara', icon: '☕ (Xícara)', correct: true, exp: '杯子 (bēizi) é copo/xícara.' },
    { id: 'r1_20', hanzi: '出租车', pinyin: 'chūzūchē', trans: 'Táxi', icon: '🚕 (Táxi)', correct: true, exp: '出租车 (chūzūchē) é táxi.' },
    { id: 'r1_21', hanzi: '电脑', pinyin: 'diànnǎo', trans: 'Computador', icon: '💻 (Computador)', correct: true, exp: '电脑 (diànnǎo) é computador.' },
    { id: 'r1_22', hanzi: '小狗', pinyin: 'xiǎogǒu', trans: 'Cachorrinho', icon: '🐱 (Gato)', correct: false, exp: '小狗 (xiǎogǒu) é cão, o ícone representa gato.' },
    { id: 'r1_23', hanzi: '火车', pinyin: 'huǒchē', trans: 'Trem', icon: '🚂 (Trem)', correct: true, exp: '火车 (huǒchē) significa trem.' },
    { id: 'r1_24', hanzi: '咖啡', pinyin: 'kāfēi', trans: 'Café', icon: '🍵 (Chá)', correct: false, exp: '咖啡 (kāfēi) é café, o ícone mostra chá.' }
];

const readingPart2 = [
    { id: 'r2_1', hanzi: '你好！', pinyin: 'Nǐ hǎo!', trans: 'Olá!', opts: [{ id: 'A', text: 'Olá!', c: true }, { id: 'B', text: 'Adeus!', c: false }, { id: 'C', text: 'Obrigado!', c: false }], exp: '你好 é a saudação padrão.' },
    { id: 'r2_2', hanzi: '谢谢你。', pinyin: 'Xièxie nǐ.', trans: 'Obrigado(a).', opts: [{ id: 'A', text: 'De nada.', c: false }, { id: 'B', text: 'Obrigado(a).', c: true }, { id: 'C', text: 'Desculpe.', c: false }], exp: '谢谢 significa obrigado.' },
    { id: 'r2_3', hanzi: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', trans: 'Qual é o seu nome?', opts: [{ id: 'A', text: 'Qual o seu nome?', c: true }, { id: 'B', text: 'Quantos anos você tem?', c: false }, { id: 'C', text: 'Onde você mora?', c: false }], exp: '名字 significa nome.' },
    { id: 'r2_4', hanzi: '你是老师吗？', pinyin: 'Nǐ shì lǎoshī ma?', trans: 'Você é professor(a)?', opts: [{ id: 'A', text: 'Você é médico?', c: false }, { id: 'B', text: 'Você é professor(a)?', c: true }, { id: 'C', text: 'Você é estudante?', c: false }], exp: '老师 significa professor.' },
    { id: 'r2_5', hanzi: '再见！', pinyin: 'Zàijiàn!', trans: 'Tchau / Adeus!', opts: [{ id: 'A', text: 'Até logo / Tchau!', c: true }, { id: 'B', text: 'Por favor', c: false }, { id: 'C', text: 'Boa noite', c: false }], exp: '再见 é até logo/tchau.' },
    { id: 'r2_6', hanzi: '对不起。', pinyin: 'Duìbuqǐ.', trans: 'Desculpe.', opts: [{ id: 'A', text: 'Sem problemas.', c: false }, { id: 'B', text: 'Desculpe-me.', c: true }, { id: 'C', text: 'Muito bem.', c: false }], exp: '对不起 é pedido de desculpas.' },
    { id: 'r2_7', hanzi: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', trans: 'O tempo está muito bom hoje.', opts: [{ id: 'A', text: 'Hoje o tempo está ótimo.', c: true }, { id: 'B', text: 'Amanhã vai chover.', c: false }, { id: 'C', text: 'Está muito frio.', c: false }], exp: '天气很好 = tempo muito bom.' },
    { id: 'r2_8', hanzi: '我不是很高兴。', pinyin: 'Wǒ bú shì hěn gāoxìng.', trans: 'Não estou muito feliz.', opts: [{ id: 'A', text: 'Estou muito feliz.', c: false }, { id: 'B', text: 'Não estou muito feliz.', c: true }, { id: 'C', text: 'Estou ocupado.', c: false }], exp: '高兴 é feliz/contente.' },
    { id: 'r2_9', hanzi: '桌子上有一个苹果。', pinyin: 'Zhuōzi shàng yǒu yí gè píngguǒ.', trans: 'Há uma maçã em cima da mesa.', opts: [{ id: 'A', text: 'Há uma maçã na mesa.', c: true }, { id: 'B', text: 'O gato está na mesa.', c: false }, { id: 'C', text: 'Quero comprar maçãs.', c: false }], exp: '桌子上 = em cima da mesa.' },
    { id: 'r2_10', hanzi: '我不喜欢吃米饭。', pinyin: 'Wǒ bù xǐhuan chī mǐfàn.', trans: 'Não gosto de comer arroz.', opts: [{ id: 'A', text: 'Eu amo arroz.', c: false }, { id: 'B', text: 'Não gosto de comer arroz.', c: true }, { id: 'C', text: 'Não tenho arroz.', c: false }], exp: '不喜欢 = não gostar.' },
    { id: 'r2_11', hanzi: '你会开车吗？', pinyin: 'Nǐ huì kāi chē ma?', trans: 'Você sabe dirigir?', opts: [{ id: 'A', text: 'Você sabe dirigir?', c: true }, { id: 'B', text: 'Onde está seu carro?', c: false }, { id: 'C', text: 'Você tem carro?', c: false }], exp: '开车 = dirigir carro.' },
    { id: 'r2_12', hanzi: '她在中国工作。', pinyin: 'Tā zài Zhōngguó gōngzuò.', trans: 'Ela trabalha na China.', opts: [{ id: 'A', text: 'Ela viajou para China.', c: false }, { id: 'B', text: 'Ela trabalha na China.', c: true }, { id: 'C', text: 'Ela estuda chinês.', c: false }], exp: '工作 = trabalhar.' },
    { id: 'r2_13', hanzi: '你几岁了？', pinyin: 'Nǐ jǐ suì le?', trans: 'Quantos anos você tem?', opts: [{ id: 'A', text: 'Qual a sua idade?', c: true }, { id: 'B', text: 'Que dia é hoje?', c: false }, { id: 'C', text: 'Que horas são?', c: false }], exp: '岁 = anos de idade.' },
    { id: 'r2_14', hanzi: '这是谁的书？', pinyin: 'Zhè shì shéi de shū?', trans: 'De quem é este livro?', opts: [{ id: 'A', text: 'Onde está o livro?', c: false }, { id: 'B', text: 'De quem é este livro?', c: true }, { id: 'C', text: 'Você tem este livro?', c: false }], exp: '谁的 = de quem.' },
    { id: 'r2_15', hanzi: '请坐，请喝茶。', pinyin: 'Qǐng zuò, qǐng hē chá.', trans: 'Sente-se, por favor, e beba chá.', opts: [{ id: 'A', text: 'Por favor sente e tome chá.', c: true }, { id: 'B', text: 'Por favor pague a conta.', c: false }, { id: 'C', text: 'Vamos embora.', c: false }], exp: '请坐 = por favor sente-se.' },
    { id: 'r2_16', hanzi: '商店在学校后面。', pinyin: 'Shāngdiàn zài xuéxiào hòumiàn.', trans: 'A loja fica atrás da escola.', opts: [{ id: 'A', text: 'A loja é grande.', c: false }, { id: 'B', text: 'A loja fica atrás da escola.', c: true }, { id: 'C', text: 'A escola está fechada.', c: false }], exp: '后面 = atrás.' },
    { id: 'r2_17', hanzi: '我认识那个医生。', pinyin: 'Wǒ rènshi nàge yīshēng.', trans: 'Eu conheço aquele médico.', opts: [{ id: 'A', text: 'Eu conheço aquele médico.', c: true }, { id: 'B', text: 'Preciso ir ao médico.', c: false }, { id: 'C', text: 'O médico está aqui.', c: false }], exp: '认识 = conhecer.' },
    { id: 'r2_18', hanzi: '下雨了，别出去了。', pinyin: 'Xià yǔ le, bié chūqù le.', trans: 'Está chovendo, não saia.', opts: [{ id: 'A', text: 'Está sol, vamos sair.', c: false }, { id: 'B', text: 'Choveu, não saia.', c: true }, { id: 'C', text: 'O tempo está bom.', c: false }], exp: '下雨 = chover.' },
    { id: 'r2_19', hanzi: '衣服很漂亮。', pinyin: 'Yīfu hěn piàoliang.', trans: 'As roupas são muito bonitas.', opts: [{ id: 'A', text: 'As roupas são baratas.', c: false }, { id: 'B', text: 'As roupas são lindas.', c: true }, { id: 'C', text: 'As roupas são novas.', c: false }], exp: '漂亮 = bonito(a).' },
    { id: 'r2_20', hanzi: '太好了！', pinyin: 'Tài hǎo le!', trans: 'Maravilhoso! / Excelente!', opts: [{ id: 'A', text: 'Muito ruim!', c: false }, { id: 'B', text: 'Que ótimo! / Maravilha!', c: true }, { id: 'C', text: 'Mais ou menos.', c: false }], exp: '太好了 é uma expressão de alegria.' },
    { id: 'r2_21', hanzi: '你想买什么？', pinyin: 'Nǐ xiǎng mǎi shénme?', trans: 'O que você quer comprar?', opts: [{ id: 'A', text: 'O que você quer comprar?', c: true }, { id: 'B', text: 'Onde você quer ir?', c: false }, { id: 'C', text: 'Que horas você come?', c: false }], exp: '想 (querer) e 买 (comprar).' },
    { id: 'r2_22', hanzi: '这儿有人吗？', pinyin: 'Zhè\'er yǒu rén ma?', trans: 'Tem alguém sentado aqui?', opts: [{ id: 'A', text: 'Tem alguém aqui?', c: true }, { id: 'B', text: 'Quem é aquela pessoa?', c: false }, { id: 'C', text: 'Onde fica o banheiro?', c: false }], exp: '这儿 (aqui) e 有人 (ter alguém).' },
    { id: 'r2_23', hanzi: '我喜欢喝茶，不喜欢喝咖啡。', pinyin: 'Wǒ xǐhuan hē chá, bù xǐhuan hē kāfēi.', trans: 'Gosto de beber chá, não gosto de beber café.', opts: [{ id: 'A', text: 'Gosta de chá e não de café.', c: true }, { id: 'B', text: 'Gosta apenas de café.', c: false }, { id: 'C', text: 'Não bebe nada.', c: false }], exp: '喜欢喝茶 (gostar de beber chá) e 不喜欢喝咖啡 (não gostar de café).' },
    { id: 'r2_24', hanzi: '明天我去学校看老师。', pinyin: 'Míngtiān wǒ qù xuéxiào kàn lǎoshī.', trans: 'Amanhã vou à escola visitar o professor.', opts: [{ id: 'A', text: 'Vai à escola ver o professor.', c: true }, { id: 'B', text: 'Vai ao cinema ontem.', c: false }, { id: 'C', text: 'Fica em casa hoje.', c: false }], exp: '明天 (amanhã), 去学校 (ir à escola), 看老师 (ver o professor).' }
];

const readingPart3 = [
    { id: 'r3_1', text: '我不 ____ 吃羊肉。(Não quero comer carne de carneiro.)', pinyin: 'Wǒ bù ____ chī yángròu.', opts: [{ id: 'A', text: '想 (xiǎng - querer)', c: true }, { id: 'B', text: '在 (zài - estar)', c: false }, { id: 'C', text: '岁 (suì - idade)', c: false }], exp: '想 expressa desejo.' },
    { id: 'r3_2', text: '他是我的 ____ 。(Ele é meu amigão.)', pinyin: 'Tā shì wǒ de ____.', opts: [{ id: 'A', text: '朋友 (péngyou - amigo)', c: true }, { id: 'B', text: '天气 (tiānqì - tempo)', c: false }, { id: 'C', text: '水 (shuǐ - água)', c: false }], exp: '朋友 é amigo.' },
    { id: 'r3_3', text: '请问，现在 ____ 点？(Licença, que horas são?)', pinyin: 'Qǐngwèn, xiànzài ____ diǎn?', opts: [{ id: 'A', text: '几 (jǐ - quantos/que)', c: true }, { id: 'B', text: '什 (shén)', c: false }, { id: 'C', text: '谁 (shéi)', c: false }], exp: '几点 é usado para perguntar horas.' },
    { id: 'r3_4', text: '我妈妈在 ____ 工作。(Minha mãe trabalha no hospital.)', pinyin: 'Wǒ māma zài ____ gōngzuò.', opts: [{ id: 'A', text: '医院 (yīyuàn - hospital)', c: true }, { id: 'B', text: '苹果 (píngguǒ - maçã)', c: false }, { id: 'C', text: '字 (zì - caractere)', c: false }], exp: '医院 é um local de trabalho.' },
    { id: 'r3_5', text: '这个包 ____ 钱？(Quanto custa esta bolsa?)', pinyin: 'Zhège bāo ____ qián?', opts: [{ id: 'A', text: '多少 (duōshao - quanto)', c: true }, { id: 'B', text: '什么 (shénme)', c: false }, { id: 'C', text: '哪儿 (nǎr)', c: false }], exp: '多少钱 é para perguntar preço.' },
    { id: 'r3_6', text: '桌子上 ____ 一个杯子。(Há um copo na mesa.)', pinyin: 'Zhuōzi shàng ____ yí gè bēizi.', opts: [{ id: 'A', text: '有 (yǒu - haver/ter)', c: true }, { id: 'B', text: '是 (shì)', c: false }, { id: 'C', text: '去 (qù)', c: false }], exp: '有 indica existência.' },
    { id: 'r3_7', text: '你会 ____ 汉语吗？(Você sabe falar chinês?)', pinyin: 'Nǐ huì ____ Hànyǔ ma?', opts: [{ id: 'A', text: '说 (shuō - falar)', c: true }, { id: 'B', text: '听 (tīng)', c: false }, { id: 'C', text: '看 (kàn)', c: false }], exp: '说汉语 é falar chinês.' },
    { id: 'r3_8', text: '今天 ____ 很好，我们去公园吧。(O tempo está bom hoje.)', pinyin: 'Jīntiān ____ hěn hǎo...', opts: [{ id: 'A', text: '天气 (tiānqì - tempo)', c: true }, { id: 'B', text: '东西 (dōngxi)', c: false }, { id: 'C', text: '名字 (míngzi)', c: false }], exp: '天气 é clima/tempo.' },
    { id: 'r3_9', text: '我喜欢 ____ 电视。(Eu gosto de ver TV.)', pinyin: 'Wǒ xǐhuan ____ diànshì.', opts: [{ id: 'A', text: '看 (kàn - assistir)', c: true }, { id: 'B', text: '吃 (chī)', c: false }, { id: 'C', text: '喝 (hē)', c: false }], exp: '看电视 é assistir TV.' },
    { id: 'r3_10', text: '请 ____ 坐。(Por favor, sente-se.)', pinyin: 'Qǐng ____ zuò.', opts: [{ id: 'A', text: '进 (jìn - entrar)', c: true }, { id: 'B', text: '水 (shuǐ)', c: false }, { id: 'C', text: '上 (shàng)', c: false }], exp: '请进请坐 = entre e sente-se.' },
    { id: 'r3_11', text: '我喝了 ____ 水。(Eu bebi um pouco de água.)', pinyin: 'Wǒ hē le ____ shuǐ.', opts: [{ id: 'A', text: '一点儿 (yìdiǎnr - um pouco)', c: true }, { id: 'B', text: '不 (bù)', c: false }, { id: 'C', text: '很 (hěn)', c: false }], exp: '一点儿 indica pequena quantidade.' },
    { id: 'r3_12', text: '他是我的 ____ 老师。(Ele é meu professor de chinês.)', pinyin: 'Tā shì wǒ de ____ lǎoshī.', opts: [{ id: 'A', text: '汉语 (Hànyǔ - chinês)', c: true }, { id: 'B', text: '猫 (māo)', c: false }, { id: 'C', text: '菜 (cài)', c: false }], exp: '汉语 é o idioma chinês.' },
    { id: 'r3_13', text: '我 ____ 月去北京。(Vou para Pequim no próximo mês.)', pinyin: 'Wǒ ____ yuè qù Běijīng.', opts: [{ id: 'A', text: '下 (xià - próximo)', c: true }, { id: 'B', text: '小 (xiǎo)', c: false }, { id: 'C', text: '少 (shǎo)', c: false }], exp: '下个月 é próximo mês.' },
    { id: 'r3_14', text: '这个汉字怎么 ____ ？(Como se escreve este caractere?)', pinyin: 'Zhège Hànzì zěnme ____ ?', opts: [{ id: 'A', text: '写 (xiě - escrever)', c: true }, { id: 'B', text: '买 (mǎi)', c: false }, { id: 'C', text: '叫 (jiào)', c: false }], exp: '写汉字 é escrever caractere.' },
    { id: 'r3_15', text: '那个人是 ____ ？(Quem é aquela pessoa?)', pinyin: 'Nàge rén shì ____ ?', opts: [{ id: 'A', text: '谁 (shéi - quem)', c: true }, { id: 'B', text: '哪 (nǎ)', c: false }, { id: 'C', text: '几 (jǐ)', c: false }], exp: '谁 é o pronome quem.' },
    { id: 'r3_16', text: '我今天很 ____ 。(Estou muito ocupado hoje.)', pinyin: 'Wǒ jīntiān hěn ____ .', opts: [{ id: 'A', text: '忙 (máng - ocupado)', c: true }, { id: 'B', text: '大 (dà)', c: false }, { id: 'C', text: '冷 (lěng)', c: false }], exp: '忙 significa ocupado.' },
    { id: 'r3_17', text: '猫在桌子 ____ 。(O gato está embaixo da mesa.)', pinyin: 'Māo zài zhuōzi ____ .', opts: [{ id: 'A', text: '下面 (xiàmiàn - embaixo)', c: true }, { id: 'B', text: '前 (qián)', c: false }, { id: 'C', text: '里 (lǐ)', c: false }], exp: '下面 significa parte de baixo/embaixo.' },
    { id: 'r3_18', text: '我们要 ____ 飞机去。(Vamos de avião.)', pinyin: 'Wǒmen yào ____ fēijī qù.', opts: [{ id: 'A', text: '坐 (zuò - sentar/ir de)', c: true }, { id: 'B', text: '吃 (chī)', c: false }, { id: 'C', text: '做 (zuò)', c: false }], exp: '坐飞机 é tomar avião.' },
    { id: 'r3_19', text: '太 ____ 了！(Muito obrigado!)', pinyin: 'Tài ____ le!', opts: [{ id: 'A', text: '感谢 (gǎnxiè - grato)', c: true }, { id: 'B', text: '不 (bù)', c: false }, { id: 'C', text: '没 (méi)', c: false }], exp: '太感谢了 = muito grato.' },
    { id: 'r3_20', text: '天气太 ____ 了，我想喝水。(Está muito quente, quero água.)', pinyin: 'Tiānqì tài ____ le...', opts: [{ id: 'A', text: '热 (rè - quente)', c: true }, { id: 'B', text: '冷 (lěng)', c: false }, { id: 'C', text: '好 (hǎo)', c: false }], exp: '热 é quente.' },
    { id: 'r3_21', text: '这是我的 ____ 。(Esta é minha filha.)', pinyin: 'Zhè shì wǒ de ____.', opts: [{ id: 'A', text: '女儿 (nǚ\'ér - filha)', c: true }, { id: 'B', text: '儿子 (érzi - filho)', c: false }, { id: 'C', text: '水果 (shuǐguǒ - fruta)', c: false }], exp: '女儿 significa filha.' },
    { id: 'r3_22', text: '桌子下面有一只 ____ 。(Embaixo da mesa há um gato.)', pinyin: 'Zhuōzi xiàmiàn yǒu yì zhī ____.', opts: [{ id: 'A', text: '猫 (māo - gato)', c: true }, { id: 'B', text: '狗 (gǒu - cão)', c: false }, { id: 'C', text: '杯子 (bēizi - copo)', c: false }], exp: '猫 significa gato.' },
    { id: 'r3_23', text: '我每天早上 ____ 一杯咖啡。(Todas as manhãs bebo uma xícara de café.)', pinyin: 'Wǒ měitiān zǎoshang ____ yì bēi kāfēi.', opts: [{ id: 'A', text: '喝 (hē - beber)', c: true }, { id: 'B', text: '吃 (chī - comer)', c: false }, { id: 'C', text: '看 (kàn - olhar)', c: false }], exp: 'Para líquidos como 咖啡 (café), usa-se 喝 (beber).' },
    { id: 'r3_24', text: '她 ____ 认识那个中国学生。(Ela não conhece aquele estudante chinês.)', pinyin: 'Tā ____ rènshi nàge Zhōngguó xuésheng.', opts: [{ id: 'A', text: '不 (bù - não)', c: true }, { id: 'B', text: '几 (jǐ - quantos)', c: false }, { id: 'C', text: '谁 (shéi - quem)', c: false }], exp: '不 (bù) nega o verbo 认识 (conhecer).' }
];

const vocabularyList = [
    { hanzi: '你好', pinyin: 'nǐ hǎo', portuguese: 'Olá / Oi' },
    { hanzi: '谢谢', pinyin: 'xièxie', portuguese: 'Obrigado(a)' },
    { hanzi: '再见', pinyin: 'zàijiàn', portuguese: 'Tchau / Adeus' },
    { hanzi: '不客气', pinyin: 'bú kèqi', portuguese: 'De nada' },
    { hanzi: '对不起', pinyin: 'duìbuqǐ', portuguese: 'Desculpe' },
    { hanzi: '没关系', pinyin: 'méi guānxi', portuguese: 'Sem problemas' },
    { hanzi: '老师', pinyin: 'lǎoshī', portuguese: 'Professor(a)' },
    { hanzi: '学生', pinyin: 'xuésheng', portuguese: 'Estudante' },
    { hanzi: '中国', pinyin: 'Zhōngguó', portuguese: 'China' },
    { hanzi: '水', pinyin: 'shuǐ', portuguese: 'Água' },
    { hanzi: '茶', pinyin: 'chá', portuguese: 'Chá' },
    { hanzi: '米饭', pinyin: 'mǐfàn', portuguese: 'Arroz' },
    { hanzi: '苹果', pinyin: 'píngguǒ', portuguese: 'Maçã' },
    { hanzi: '猫', pinyin: 'māo', portuguese: 'Gato' },
    { hanzi: '狗', pinyin: 'gǒu', portuguese: 'Cão' },
    { hanzi: '家', pinyin: 'jiā', portuguese: 'Casa / Família' },
    { hanzi: '学校', pinyin: 'xuéxiào', portuguese: 'Escola' },
    { hanzi: '商店', pinyin: 'shāngdiàn', portuguese: 'Loja' },
    { hanzi: '医院', pinyin: 'yīyuàn', portuguese: 'Hospital' },
    { hanzi: '今天', pinyin: 'jīntiān', portuguese: 'Hoje' },
    { hanzi: '明天', pinyin: 'míngtiān', portuguese: 'Amanhã' },
    { hanzi: '昨天', pinyin: 'zuótiān', portuguese: 'Ontem' },
    { hanzi: '漂亮', pinyin: 'piàoliang', portuguese: 'Bonito(a)' },
    { hanzi: '高兴', pinyin: 'gāoxìng', portuguese: 'Feliz' },
    { hanzi: '医生', pinyin: 'yīshēng', portuguese: 'Médico' },
    { hanzi: '飞机', pinyin: 'fēijī', portuguese: 'Avião' },
    { hanzi: '出租车', pinyin: 'chūzūchē', portuguese: 'Táxi' },
    { hanzi: '钱', pinyin: 'qián', portuguese: 'Dinheiro' },
    { hanzi: '桌子', pinyin: 'zhuōzi', portuguese: 'Mesa' },
    { hanzi: '椅子', pinyin: 'yǐzi', portuguese: 'Cadeira' },
    { hanzi: '咖啡', pinyin: 'kāfēi', portuguese: 'Café' },
    { hanzi: '火车', pinyin: 'huǒchē', portuguese: 'Trem' },
    { hanzi: '跑步', pinyin: 'pǎo bù', portuguese: 'Correr' },
    { hanzi: '朋友', pinyin: 'péngyou', portuguese: 'Amigo(a)' },
    { hanzi: '天气', pinyin: 'tiānqì', portuguese: 'Clima / Tempo' }
];

function renderL1() {
    const container = document.getElementById('l1-container');
    container.innerHTML = listeningPart1.map((q, idx) => `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="card-${q.id}">
            <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                <span class="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">L1 - Q${idx + 1}</span>
                <button onclick="speakText('${q.audio}')" class="px-2.5 py-1 bg-brand-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-brand-700">
                    <i class="fa-solid fa-volume-high"></i> Ouvir Áudio
                </button>
            </div>
            <div class="flex items-center gap-4">
                <div class="text-3xl bg-slate-100 p-3 rounded-xl border border-slate-200 flex items-center justify-center min-w-[70px]">
                    ${q.icon}
                </div>
                <div>
                    <div class="chinese-char text-xl font-bold text-slate-800">${q.audio}</div>
                    <div class="pinyin-text">${q.pinyin}</div>
                    <div class="translation-text">${q.trans}</div>
                </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-2 pt-2">
                <button onclick="checkTF('${q.id}', true, ${q.correct})" id="opt-${q.id}-true" class="flex-1 py-2.5 px-3 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1">
                    <i class="fa-solid fa-check text-emerald-500"></i> Verdadeiro
                </button>
                <button onclick="checkTF('${q.id}', false, ${q.correct})" id="opt-${q.id}-false" class="flex-1 py-2.5 px-3 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1">
                    <i class="fa-solid fa-xmark text-rose-500"></i> Falso
                </button>
            </div>
            <div id="feedback-${q.id}" class="hidden p-3 rounded-xl text-xs space-y-1"></div>
        </div>
    `).join('');
}

function renderL2() {
    const container = document.getElementById('l2-container');
    container.innerHTML = listeningPart2.map((q, idx) => `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="card-${q.id}">
            <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                <span class="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">L2 - Q${idx + 1}</span>
                <button onclick="speakText('${q.audio}')" class="px-2.5 py-1 bg-brand-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-brand-700">
                    <i class="fa-solid fa-volume-high"></i> Tocar Áudio
                </button>
            </div>
            <div>
                <div class="chinese-char text-lg font-bold text-slate-800">${q.audio}</div>
                <div class="pinyin-text">${q.pinyin}</div>
                <div class="translation-text">${q.trans}</div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                ${q.opts.map(opt => `
                    <button onclick="checkMC('${q.id}', '${opt.id}', ${opt.c})" id="opt-${q.id}-${opt.id}" class="p-2.5 border border-slate-200 rounded-xl text-left text-xs font-medium hover:bg-slate-50 flex justify-between items-center gap-2">
                        <span class="break-words">${opt.text}</span>
                        <i class="fa-regular fa-circle text-slate-300 status-icon flex-shrink-0"></i>
                    </button>
                `).join('')}
            </div>
            <div id="feedback-${q.id}" class="hidden p-3 rounded-xl text-xs space-y-1"></div>
        </div>
    `).join('');
}

function renderR1() {
    const container = document.getElementById('r1-container');
    container.innerHTML = readingPart1.map((q, idx) => `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="card-${q.id}">
            <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">R1 - Q${idx + 1}</span>
                <button onclick="speakText('${q.hanzi}')" class="text-slate-400 hover:text-brand-600 p-1">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
            <div class="flex items-center gap-4">
                <div class="text-3xl bg-slate-100 p-3 rounded-xl border border-slate-200 flex items-center justify-center min-w-[70px]">
                    ${q.icon}
                </div>
                <div>
                    <div class="chinese-char text-xl font-bold text-slate-800">${q.hanzi}</div>
                    <div class="pinyin-text">${q.pinyin}</div>
                    <div class="translation-text">${q.trans}</div>
                </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-2 pt-2">
                <button onclick="checkTF('${q.id}', true, ${q.correct})" id="opt-${q.id}-true" class="flex-1 py-2.5 px-3 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1">
                    <i class="fa-solid fa-check text-emerald-500"></i> Verdadeiro
                </button>
                <button onclick="checkTF('${q.id}', false, ${q.correct})" id="opt-${q.id}-false" class="flex-1 py-2.5 px-3 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1">
                    <i class="fa-solid fa-xmark text-rose-500"></i> Falso
                </button>
            </div>
            <div id="feedback-${q.id}" class="hidden p-3 rounded-xl text-xs space-y-1"></div>
        </div>
    `).join('');
}

function renderR2() {
    const container = document.getElementById('r2-container');
    container.innerHTML = readingPart2.map((q, idx) => `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="card-${q.id}">
            <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">R2 - Q${idx + 1}</span>
                <button onclick="speakText('${q.hanzi}')" class="text-slate-400 hover:text-brand-600 p-1">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
            <div>
                <div class="chinese-char text-lg font-bold text-slate-800">${q.hanzi}</div>
                <div class="pinyin-text">${q.pinyin}</div>
                <div class="translation-text">${q.trans}</div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                ${q.opts.map(opt => `
                    <button onclick="checkMC('${q.id}', '${opt.id}', ${opt.c})" id="opt-${q.id}-${opt.id}" class="p-2.5 border border-slate-200 rounded-xl text-left text-xs font-medium hover:bg-slate-50 flex justify-between items-center gap-2">
                        <span class="break-words">${opt.text}</span>
                        <i class="fa-regular fa-circle text-slate-300 status-icon flex-shrink-0"></i>
                    </button>
                `).join('')}
            </div>
            <div id="feedback-${q.id}" class="hidden p-3 rounded-xl text-xs space-y-1"></div>
        </div>
    `).join('');
}

function renderR3() {
    const container = document.getElementById('r3-container');
    container.innerHTML = readingPart3.map((q, idx) => `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="card-${q.id}">
            <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">R3 - Q${idx + 1}</span>
                <button onclick="speakText('${q.text}')" class="text-slate-400 hover:text-brand-600 p-1">
                    <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
            <div>
                <div class="chinese-char text-base font-bold text-slate-800">${q.text}</div>
                <div class="pinyin-text text-xs">${q.pinyin}</div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                ${q.opts.map(opt => `
                    <button onclick="checkMC('${q.id}', '${opt.id}', ${opt.c})" id="opt-${q.id}-${opt.id}" class="p-2.5 border border-slate-200 rounded-xl text-left text-xs font-medium hover:bg-slate-50 flex justify-between items-center gap-2">
                        <span class="break-words">${opt.text}</span>
                        <i class="fa-regular fa-circle text-slate-300 status-icon flex-shrink-0"></i>
                    </button>
                `).join('')}
            </div>
            <div id="feedback-${q.id}" class="hidden p-3 rounded-xl text-xs space-y-1"></div>
        </div>
    `).join('');
}

function renderVocab(filterText = '') {
    const container = document.getElementById('vocab-grid');
    const search = filterText.toLowerCase();

    const filtered = vocabularyList.filter(item =>
        item.hanzi.includes(search) ||
        item.pinyin.toLowerCase().includes(search) ||
        item.portuguese.toLowerCase().includes(search)
    );

    container.innerHTML = filtered.map(item => `
        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
                <div class="chinese-char text-2xl font-bold text-slate-800">${item.hanzi}</div>
                <div class="pinyin-text text-xs">${item.pinyin}</div>
                <div class="translation-text text-xs mt-0.5">${item.portuguese}</div>
            </div>
            <button onclick="speakText('${item.hanzi}')" class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-brand-50 text-slate-600 hover:text-brand-600 flex items-center justify-center transition-all flex-shrink-0">
                <i class="fa-solid fa-volume-high text-xs"></i>
            </button>
        </div>
    `).join('');
}

function searchVocab() {
    renderVocab(document.getElementById('vocab-search').value);
}

function checkTF(qId, userChoice, correctChoice) {
    if (answeredQuestions.has(qId)) return;
    answeredQuestions.add(qId);

    const allQ = [...listeningPart1, ...readingPart1];
    const q = allQ.find(item => item.id === qId);
    const isCorrect = (userChoice === correctChoice);

    const btnTrue = document.getElementById(`opt-${qId}-true`);
    const btnFalse = document.getElementById(`opt-${qId}-false`);
    const feedbackBox = document.getElementById(`feedback-${qId}`);

    if (userChoice) {
        btnTrue.classList.add(isCorrect ? 'bg-emerald-50' : 'bg-rose-50', isCorrect ? 'border-emerald-500' : 'border-rose-500');
    } else {
        btnFalse.classList.add(isCorrect ? 'bg-emerald-50' : 'bg-rose-50', isCorrect ? 'border-emerald-500' : 'border-rose-500');
    }

    if (isCorrect) {
        userScore += 10;
        feedbackBox.className = 'p-3 rounded-xl text-xs space-y-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 block';
        feedbackBox.innerHTML = `<strong>Correto! (+10 pts)</strong> - ${q.exp}`;
    } else {
        feedbackBox.className = 'p-3 rounded-xl text-xs space-y-0.5 bg-rose-50 border border-rose-200 text-rose-800 block';
        feedbackBox.innerHTML = `<strong>Incorreto!</strong> - ${q.exp}`;
    }

    document.getElementById('global-score').textContent = userScore;
}

function checkMC(qId, optId, isCorrect) {
    if (answeredQuestions.has(qId)) return;
    answeredQuestions.add(qId);

    const allQ = [...listeningPart2, ...readingPart2, ...readingPart3];
    const q = allQ.find(item => item.id === qId);

    const selectedBtn = document.getElementById(`opt-${qId}-${optId}`);
    const feedbackBox = document.getElementById(`feedback-${qId}`);

    if (isCorrect) {
        userScore += 10;
        selectedBtn.classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-800');
        selectedBtn.querySelector('.status-icon').className = 'fa-solid fa-circle-check text-emerald-600 flex-shrink-0';
        feedbackBox.className = 'p-3 rounded-xl text-xs space-y-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 block';
        feedbackBox.innerHTML = `<strong>Correto! (+10 pts)</strong> - ${q.exp}`;
    } else {
        selectedBtn.classList.add('bg-rose-50', 'border-rose-500', 'text-rose-800');
        selectedBtn.querySelector('.status-icon').className = 'fa-solid fa-circle-xmark text-rose-600 flex-shrink-0';
        feedbackBox.className = 'p-3 rounded-xl text-xs space-y-0.5 bg-rose-50 border border-rose-200 text-rose-800 block';
        feedbackBox.innerHTML = `<strong>Incorreto!</strong> - ${q.exp}`;
    }

    document.getElementById('global-score').textContent = userScore;
}

let examQuestions = [];
let examCurrentIdx = 0;
let examUserAnswers = {};
let examTimerInterval = null;
let examSecondsLeft = 900;

function startExam() {
    document.getElementById('exam-start-card').classList.add('hidden');
    document.getElementById('exam-result-card').classList.add('hidden');
    document.getElementById('exam-active-card').classList.remove('hidden');

    const p1 = [...listeningPart1].sort(() => 0.5 - Math.random()).slice(0, 4);
    const p2 = [...listeningPart2].sort(() => 0.5 - Math.random()).slice(0, 4);
    const p3 = [...readingPart1].sort(() => 0.5 - Math.random()).slice(0, 4);
    const p4 = [...readingPart2].sort(() => 0.5 - Math.random()).slice(0, 4);
    const p5 = [...readingPart3].sort(() => 0.5 - Math.random()).slice(0, 4);

    examQuestions = [...p1, ...p2, ...p3, ...p4, ...p5].sort(() => 0.5 - Math.random());
    examCurrentIdx = 0;
    examUserAnswers = {};
    examSecondsLeft = 900;

    document.getElementById('exam-total-count').textContent = examQuestions.length;

    startExamTimer();
    renderExamQuestion();
}

function startExamTimer() {
    clearInterval(examTimerInterval);
    examTimerInterval = setInterval(() => {
        examSecondsLeft--;
        const mins = Math.floor(examSecondsLeft / 60);
        const secs = examSecondsLeft % 60;
        document.getElementById('exam-timer').textContent =
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        if (examSecondsLeft <= 0) {
            clearInterval(examTimerInterval);
            finishExam();
        }
    }, 1000);
}

function renderExamQuestion() {
    const q = examQuestions[examCurrentIdx];
    document.getElementById('exam-current-idx').textContent = examCurrentIdx + 1;

    const box = document.getElementById('exam-question-box');
    const selectedOpt = examUserAnswers[q.id];

    let html = `
        <div class="flex justify-between items-center border-b border-slate-100 pb-2">
            <span class="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Simulado - Q${examCurrentIdx + 1}</span>
            <button onclick="speakText('${q.audio || q.hanzi || q.text}')" class="px-2.5 py-1 bg-brand-600 text-white rounded-lg text-xs font-medium flex items-center gap-1">
                <i class="fa-solid fa-volume-high"></i> Tocar Áudio
            </button>
        </div>
    `;

    if (q.audio) {
        html += `
            <div>
                <div class="chinese-char text-xl font-bold text-slate-800">${q.audio}</div>
                <div class="pinyin-text">${q.pinyin || ''}</div>
            </div>
        `;
    } else {
        html += `
            <div>
                <div class="chinese-char text-xl font-bold text-slate-800">${q.hanzi || q.text}</div>
                <div class="pinyin-text">${q.pinyin || ''}</div>
            </div>
        `;
    }

    if (q.icon) {
        html += `<div class="text-4xl my-2 bg-slate-50 p-3 rounded-xl border w-fit">${q.icon}</div>`;
    }

    if (q.correct !== undefined) {
        html += `
            <div class="flex flex-col sm:flex-row gap-2 pt-2">
                <button onclick="selectExamOption('${q.id}', true)" class="flex-1 py-2.5 px-3 border rounded-xl font-semibold text-xs ${selectedOpt === true ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 hover:bg-slate-50'}">Verdadeiro</button>
                <button onclick="selectExamOption('${q.id}', false)" class="flex-1 py-2.5 px-3 border rounded-xl font-semibold text-xs ${selectedOpt === false ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 hover:bg-slate-50'}">Falso</button>
            </div>
        `;
    } else {
        html += `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                ${q.opts.map(opt => `
                    <button onclick="selectExamOption('${q.id}', '${opt.id}')" class="p-3 border rounded-xl text-left text-xs font-medium ${selectedOpt === opt.id ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 hover:bg-slate-50'}">
                        ${opt.text}
                    </button>
                `).join('')}
            </div>
        `;
    }

    box.innerHTML = html;
    document.getElementById('exam-prev-btn').disabled = (examCurrentIdx === 0);
    document.getElementById('exam-next-btn').textContent = (examCurrentIdx === examQuestions.length - 1) ? 'Finalizar' : 'Próxima';
}

function selectExamOption(qId, val) {
    examUserAnswers[qId] = val;
    renderExamQuestion();
}

function prevExamQuestion() {
    if (examCurrentIdx > 0) {
        examCurrentIdx--;
        renderExamQuestion();
    }
}

function nextExamQuestion() {
    if (examCurrentIdx < examQuestions.length - 1) {
        examCurrentIdx++;
        renderExamQuestion();
    } else {
        finishExam();
    }
}

function finishExam() {
    clearInterval(examTimerInterval);
    document.getElementById('exam-active-card').classList.add('hidden');
    document.getElementById('exam-result-card').classList.remove('hidden');

    let correctCount = 0;
    examQuestions.forEach(q => {
        const ans = examUserAnswers[q.id];
        if (q.correct !== undefined) {
            if (ans === q.correct) correctCount++;
        } else {
            const cOpt = q.opts.find(o => o.c);
            if (ans === cOpt.id) correctCount++;
        }
    });

    const percent = Math.round((correctCount / examQuestions.length) * 100);
    document.getElementById('exam-score-percent').textContent = `${percent}%`;
    document.getElementById('exam-score-count').textContent = `${correctCount} / ${examQuestions.length}`;

    const badge = document.getElementById('exam-result-badge');
    const title = document.getElementById('exam-result-title');
    const sub = document.getElementById('exam-result-sub');

    if (percent >= 60) {
        badge.className = 'w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl font-bold';
        badge.innerHTML = '<i class="fa-solid fa-trophy"></i>';
        title.textContent = 'Parabéns! Aprovado no Simulado!';
        sub.textContent = 'Sua pontuação atinge a meta requerida pelo exame oficial HSK 1.';
    } else {
        badge.className = 'w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto text-3xl font-bold';
        badge.innerHTML = '<i class="fa-solid fa-graduation-cap"></i>';
        title.textContent = 'Necessita de Mais Prática';
        sub.textContent = 'Revise os exercícios individuais das seções com menor taxa de acerto.';
    }
}

window.onload = function () {
    renderL1();
    renderL2();
    renderR1();
    renderR2();
    renderR3();
    renderVocab();
}; 