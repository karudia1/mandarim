const items = [
  {rank:1,  display:'人 / 亻', animate:'人', pinyin:'rén', meaning:'pessoa', examples:'他、你、们'},
  {rank:2,  display:'口',      animate:'口', pinyin:'kǒu', meaning:'boca; abertura', examples:'吃、叫、吗'},
  {rank:3,  display:'土',      animate:'土', pinyin:'tǔ', meaning:'terra; solo', examples:'地、场、块'},
  {rank:4,  display:'女',      animate:'女', pinyin:'nǚ', meaning:'mulher; feminino', examples:'好、妈、她'},
  {rank:5,  display:'心 / 忄', animate:'心', pinyin:'xīn', meaning:'coração; sentimentos', examples:'想、情、忙'},
  {rank:6,  display:'手 / 扌', animate:'手', pinyin:'shǒu', meaning:'mão', examples:'打、把、提'},
  {rank:7,  display:'日',      animate:'日', pinyin:'rì', meaning:'sol; dia', examples:'明、时、早'},
  {rank:8,  display:'月',      animate:'月', pinyin:'yuè', meaning:'lua; carne (corpo)', examples:'服、期、脸'},
  {rank:9,  display:'木',      animate:'木', pinyin:'mù', meaning:'árvore; madeira', examples:'林、杯、机'},
  {rank:10, display:'氵（água）',animate:'河', pinyin:'shuǐ', meaning:'água (var. de 水)', examples:'河、海、洗'},
  {rank:11, display:'火 / 灬', animate:'火', pinyin:'huǒ', meaning:'fogo', examples:'热、点、灯'},
  {rank:12, display:'纟（seda）',animate:'线', pinyin:'mì / sī', meaning:'seda; fio (糸 → 纟)', examples:'红、线、级'},
  {rank:13, display:'艹（planta）',animate:'草', pinyin:'cǎo', meaning:'grama; planta', examples:'花、草、茶'},
  {rank:14, display:'讠（fala）', animate:'说', pinyin:'yán', meaning:'fala; linguagem', examples:'说、语、记'},
  {rank:15, display:'辶（caminhar）',animate:'这', pinyin:'chuò', meaning:'andar; movimento', examples:'过、进、这'},
  {rank:16, display:'钅（金）',   animate:'钱', pinyin:'jīn', meaning:'metal; ouro', examples:'钱、铁、钟'},
  {rank:17, display:'刂（faca）', animate:'到', pinyin:'dāo', meaning:'faca; lâmina', examples:'到、别、刚'},
  {rank:18, display:'宀（teto）',  animate:'家', pinyin:'mián', meaning:'telhado; casa', examples:'家、安、室'},
  {rank:19, display:'贝（concha）',animate:'财', pinyin:'bèi', meaning:'concha; dinheiro', examples:'财、购、贸'},
  {rank:20, display:'一',        animate:'一', pinyin:'yī', meaning:'um; traço horizontal', examples:'一、三、正'},
  {rank:21, display:'力',        animate:'力', pinyin:'lì', meaning:'força', examples:'助、男、功'},
  {rank:22, display:'又',        animate:'又', pinyin:'yòu', meaning:'de novo; mão direita', examples:'取、友、反'},
  {rank:23, display:'犭（cão）',  animate:'狗', pinyin:'quǎn', meaning:'cão; animal', examples:'狗、狠、独'},
  {rank:24, display:'禾（grão）', animate:'和', pinyin:'hé', meaning:'cereal; grão', examples:'和、科、秋'},
  {rank:25, display:'⺮（bambu）', animate:'等', pinyin:'zhú', meaning:'bambu', examples:'等、第、笑'},
  {rank:26, display:'虫',        animate:'虫', pinyin:'chóng', meaning:'inseto', examples:'虫、蛇、蛋'},
  {rank:27, display:'阝（à esq.）',animate:'防', pinyin:'fù', meaning:'aterro; monte (esq.)', examples:'防、际、阳'},
  {rank:28, display:'大',        animate:'大', pinyin:'dà', meaning:'grande', examples:'大、天、太'},
  {rank:29, display:'广',        animate:'店', pinyin:'guǎng', meaning:'abrigo; construção', examples:'店、应、庙'},
  {rank:30, display:'田',        animate:'田', pinyin:'tián', meaning:'campo', examples:'田、思、留'},
  {rank:31, display:'目',        animate:'目', pinyin:'mù', meaning:'olho', examples:'看、相、眼'},
  {rank:32, display:'石',        animate:'石', pinyin:'shí', meaning:'pedra', examples:'石、砂、破'},
  {rank:33, display:'衤（roupa）', animate:'被', pinyin:'yī', meaning:'roupa (var. de 衣)', examples:'被、裤、袜'},
  {rank:34, display:'足',        animate:'路', pinyin:'zú', meaning:'pé', examples:'路、跑、跳'},
  {rank:35, display:'马',        animate:'马', pinyin:'mǎ', meaning:'cavalo', examples:'马、妈、骂'},
  {rank:36, display:'页',        animate:'项', pinyin:'yè', meaning:'folha; cabeça', examples:'页、项、顶'},
  {rank:37, display:'巾',        animate:'布', pinyin:'jīn', meaning:'pano; toalha', examples:'布、市、师'},
  {rank:38, display:'米',        animate:'米', pinyin:'mǐ', meaning:'arroz', examples:'米、粗、粉'},
  {rank:39, display:'车',        animate:'车', pinyin:'chē', meaning:'veículo', examples:'车、军、较'},
  {rank:40, display:'八',        animate:'八', pinyin:'bā', meaning:'oito; dividir', examples:'共、分、具'},
  {rank:41, display:'尸',        animate:'局', pinyin:'shī', meaning:'cadáver; cobertura', examples:'局、尾、居'},
  {rank:42, display:'寸',        animate:'对', pinyin:'cùn', meaning:'polegada', examples:'对、付、射'},
  {rank:43, display:'山',        animate:'山', pinyin:'shān', meaning:'montanha', examples:'山、岩、岛'},
  {rank:44, display:'攵（tap）',  animate:'改', pinyin:'pū', meaning:'bater; golpear', examples:'收、改、政'},
  {rank:45, display:'彳',        animate:'很', pinyin:'chì', meaning:'passo curto', examples:'很、德、律'},
  {rank:46, display:'十',        animate:'十', pinyin:'shí', meaning:'dez', examples:'十、什、早'},
  {rank:47, display:'工',        animate:'工', pinyin:'gōng', meaning:'trabalho; obra', examples:'工、功、左'},
  {rank:48, display:'方',        animate:'方', pinyin:'fāng', meaning:'quadrado; direção', examples:'方、房、放'},
  {rank:49, display:'门',        animate:'门', pinyin:'mén', meaning:'porta', examples:'门、间、问'},
  {rank:50, display:'饣（comida）',animate:'饭', pinyin:'shí', meaning:'comida (var. de 食)', examples:'饭、馆、饮'}
];

// Build cards
const grid = document.getElementById('cards');
items.forEach((it, idx) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <div class="row">
      <div class="glyph">
        <div class="writer" id="writer-${idx}"></div>
      </div>
      <div class="meta">
        <div class="radical">${it.rank}. ${it.display} <span class="badge">${it.pinyin}</span></div>
        <div class="meaning">${it.meaning}</div>
        <div class="examples"><strong>Exemplos:</strong> ${it.examples}</div>
        <div class="note">Clique para repetir o traçado. Em alguns cartões, a animação usa um caráter representativo contendo o radical.</div>
      </div>
    </div>`;
  grid.appendChild(card);
});

// Initialize Hanzi Writer per card
items.forEach((it, idx) => {
  const targetId = `writer-${idx}`;
  const writer = HanziWriter.create(targetId, it.animate, {
    width: 140,
    height: 140,
    padding: 8,
    showOutline: true,
    strokeColor: '#111827',
    radicalColor: '#059669',
    strokeAnimationSpeed: 1.2,
    delayBetweenStrokes: 120,
    delayBetweenLoops: 800
  });
  // autoplay once
  writer.animateCharacter();
  // replay on click
  document.getElementById(targetId).addEventListener('click', () => writer.animateCharacter());
});