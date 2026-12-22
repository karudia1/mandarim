
 
// Data Set of 50 Mandarim Expressions with 3 levels matching prompt examples
const expressionsData = [
	{
		id: 1,
		category: "1. Saudações e Educação",
		english: "I think",
		portuguese: "Eu acho / Considero",
		beginner: { pinyin: "wǒ jué de", hanzi: "我觉得" },
		intermediate: { pinyin: "wǒ rèn wéi", hanzi: "我认为" },
		advanced: { pinyin: "zài wǒ kàn lái", hanzi: "在我看来" }
	},
	{
		id: 2,
		category: "1. Saudações e Educação",
		english: "Very good",
		portuguese: "Muito bom / Excelente",
		beginner: { pinyin: "hěn hǎo", hanzi: "很好" },
		intermediate: { pinyin: "zhēn bù cuò", hanzi: "真不错" },
		advanced: { pinyin: "niú", hanzi: "牛!" }
	},
	{
		id: 3,
		category: "1. Saudações e Educação",
		english: "Sorry",
		portuguese: "Desculpe / Perdão",
		beginner: { pinyin: "duì bu qǐ", hanzi: "对不起" },
		intermediate: { pinyin: "bù hǎo yì si", hanzi: "不好意思" },
		advanced: { pinyin: "bào qiàn", hanzi: "抱歉" }
	},
	{
		id: 4,
		category: "1. Saudações e Educação",
		english: "Hello",
		portuguese: "Olá",
		beginner: { pinyin: "nǐ hǎo", hanzi: "你好" },
		intermediate: { pinyin: "nín hǎo", hanzi: "您好" },
		advanced: { pinyin: "xìng huì", hanzi: "幸会" }
	},
	{
		id: 5,
		category: "1. Saudações e Educação",
		english: "Thank you",
		portuguese: "Obrigado(a)",
		beginner: { pinyin: "xiè xie", hanzi: "谢谢" },
		intermediate: { pinyin: "gǎn xiè", hanzi: "感谢" },
		advanced: { pinyin: "fēi cháng gǎn jī", hanzi: "非常感激" }
	},
	{
		id: 6,
		category: "2. Apresentação Pessoal",
		english: "Yes / Correct",
		portuguese: "Sim / Correto",
		beginner: { pinyin: "shì de", hanzi: "是的" },
		intermediate: { pinyin: "méi cuò", hanzi: "没错" },
		advanced: { pinyin: "dí què rú cǐ", hanzi: "的确如此" }
	},
	{
		id: 7,
		category: "2. Apresentação Pessoal",
		english: "No / Not really",
		portuguese: "Não / De jeito nenhum",
		beginner: { pinyin: "bù shì", hanzi: "不是" },
		intermediate: { pinyin: "bù duì", hanzi: "不对" },
		advanced: { pinyin: "bǐng fēi rú cǐ", hanzi: "并非如此" }
	},
	{
		id: 8,
		category: "2. Apresentação Pessoal",
		english: "Goodbye",
		portuguese: "Adeus / Até logo",
		beginner: { pinyin: "zài jiàn", hanzi: "再见" },
		intermediate: { pinyin: "míng tiān jiàn", hanzi: "明天见" },
		advanced: { pinyin: "huí tóu jiàn", hanzi: "回头见" }
	},
	{
		id: 9,
		category: "2. Apresentação Pessoal",
		english: "I am happy",
		portuguese: "Estou feliz",
		beginner: { pinyin: "wǒ hěn kāi xīn", hanzi: "我很开心" },
		intermediate: { pinyin: "wǒ hěn gāo xìng", hanzi: "很高兴" },
		advanced: { pinyin: "xǐ chū wàng wài", hanzi: "喜出望外" }
	},
	{
		id: 10,
		category: "3. Restaurante e Comida",
		english: "Where is the bathroom?",
		portuguese: "Onde fica o banheiro?",
		beginner: { pinyin: "xǐ shǒu jiān zài nǎ", hanzi: "洗手间在哪?" },
		intermediate: { pinyin: "cè suǒ zài nǎ lǐ", hanzi: "厕所在哪里?" },
		advanced: { pinyin: "wèishēngjiān zěnme zǒu", hanzi: "请问卫生间怎么走?" }
	},
	{
		id: 11,
		category: "3. Restaurante e Comida",
		english: "I don't understand",
		portuguese: "Não entendi",
		beginner: { pinyin: "wǒ bù dǒng", hanzi: "我不懂" },
		intermediate: { pinyin: "wǒ méi tīng dǒng", hanzi: "我没听懂" },
		advanced: { pinyin: "wǒ yī tóu wù shuǐ", hanzi: "我一头雾水" }
	},
	{
		id: 12,
		category: "3. Restaurante e Comida",
		english: "Good luck",
		portuguese: "Boa sorte / Força",
		beginner: { pinyin: "zhù hǎo yùn", hanzi: "祝好运" },
		intermediate: { pinyin: "jiā yóu", hanzi: "加油!" },
		advanced: { pinyin: "yī lù shùn fēng", hanzi: "一路顺风" }
	},
	{
		id: 13,
		category: "4. Compras e Preços",
		english: "How much is it?",
		portuguese: "Quanto custa?",
		beginner: { pinyin: "duō shao qián", hanzi: "多少钱?" },
		intermediate: { pinyin: "zhè ge zěn me mài", hanzi: "这个怎么卖?" },
		advanced: { pinyin: "néng pián yi diǎnr ma", hanzi: "能便宜点儿吗?" }
	},
	{
		id: 14,
		category: "4. Compras e Preços",
		english: "Help me",
		portuguese: "Ajude-me / Socorro",
		beginner: { pinyin: "bāng wǒ", hanzi: "帮我" },
		intermediate: { pinyin: "bāng ge máng", hanzi: "帮忙" },
		advanced: { pinyin: "jiù mìng a!", hanzi: "救命啊!" }
	},
	{
		id: 15,
		category: "4. Compras e Preços",
		english: "Wait a moment",
		portuguese: "Espere um momento",
		beginner: { pinyin: "děng yī xià", hanzi: "等一下" },
		intermediate: { pinyin: "shǎo děng", hanzi: "稍等" },
		advanced: { pinyin: "mǎ shàng hǎo", hanzi: "马上好" }
	},
	{
		id: 16,
		category: "5. Direções e Transporte",
		english: "Beautiful",
		portuguese: "Lindo / Bonito",
		beginner: { pinyin: "hěn měi", hanzi: "很美" },
		intermediate: { pinyin: "piào liang", hanzi: "漂亮" },
		advanced: { pinyin: "shǎng xīn yuè mù", hanzi: "赏心悦目" }
	},
	{
		id: 17,
		category: "5. Direções e Transporte",
		english: "Really?",
		portuguese: "Sério? / Verdade?",
		beginner: { pinyin: "zhēn de ma", hanzi: "真的吗?" },
		intermediate: { pinyin: "shì ma", hanzi: "是吗?" },
		advanced: { pinyin: "bù huì ba!", hanzi: "不会吧!" }
	},
	{
		id: 18,
		category: "5. Direções e Transporte",
		english: "I am tired",
		portuguese: "Estou cansado(a)",
		beginner: { pinyin: "wǒ hěn lèi", hanzi: "我很累" },
		intermediate: { pinyin: "wǒ kùn le", hanzi: "我困了" },
		advanced: { pinyin: "jīng pí lì jì", hanzi: "精疲力尽" }
	},
	{
		id: 19,
		category: "3. Restaurante e Comida",
		english: "I am hungry",
		portuguese: "Estou com fome",
		beginner: { pinyin: "wǒ è le", hanzi: "我饿了" },
		intermediate: { pinyin: "dù gū lū lū", hanzi: "肚子咕咕叫" },
		advanced: { pinyin: "qián xiōng tiē hòu bèi", hanzi: "前胸贴后背" }
	},
	{
		id: 20,
		category: "2. Apresentação Pessoal",
		english: "No problem",
		portuguese: "Sem problemas",
		beginner: { pinyin: "méi wèn tí", hanzi: "没问题" },
		intermediate: { pinyin: "méi guān xi", hanzi: "没关系" },
		advanced: { pinyin: "bāo zài wǒ shēn shang", hanzi: "包在我身上" }
	},
	{
		id: 21,
		category: "1. Saudações e Educação",
		english: "I don't know",
		portuguese: "Eu não sei",
		beginner: { pinyin: "bù zhī dào", hanzi: "不知道" },
		intermediate: { pinyin: "bù tāi qīng chu", hanzi: "不太清楚" },
		advanced: { pinyin: "wǒ yě shuō bù zhǔn", hanzi: "我也说不准" }
	},
	{
		id: 22,
		category: "2. Apresentação Pessoal",
		english: "I agree",
		portuguese: "Eu concordo",
		beginner: { pinyin: "wǒ tóng yì", hanzi: "我同意" },
		intermediate: { pinyin: "wǒ zàn chéng", hanzi: "我赞成" },
		advanced: { pinyin: "yīng xióng suǒ jiàn lüè tóng", hanzi: "英雄所见略同" }
	},
	{
		id: 23,
		category: "2. Apresentação Pessoal",
		english: "Makes sense",
		portuguese: "Faz sentido",
		beginner: { pinyin: "yǒu dào lǐ", hanzi: "有道理" },
		intermediate: { pinyin: "hěn hé lǐ", hanzi: "很合理" },
		advanced: { pinyin: "yán zhī yǒu lǐ", hanzi: "言之有理" }
	},
	{
		id: 24,
		category: "5. Direções e Transporte",
		english: "Be careful",
		portuguese: "Tenha cuidado",
		beginner: { pinyin: "xiǎo xīn", hanzi: "小心" },
		intermediate: { pinyin: "zhù yì ān quán", hanzi: "注意安全" },
		advanced: { pinyin: "dāng xīn", hanzi: "当心" }
	},
	{
		id: 25,
		category: "1. Saudações e Educação",
		english: "You're welcome",
		portuguese: "De nada",
		beginner: { pinyin: "bù kè qi", hanzi: "不客气" },
		intermediate: { pinyin: "bú yòng xiè", hanzi: "不用谢" },
		advanced: { pinyin: "xiǎo shì yī zhuāng", hanzi: "小事一桩" }
	},
	{
		id: 26,
		category: "2. Apresentação Pessoal",
		english: "Oh my god!",
		portuguese: "Meu Deus!",
		beginner: { pinyin: "tài hǎo le", hanzi: "太好了" },
		intermediate: { pinyin: "wǒ de tiān a", hanzi: "我的天啊" },
		advanced: { pinyin: "wǒ qù", hanzi: "我去!" }
	},
	{
		id: 27,
		category: "2. Apresentação Pessoal",
		english: "Don't worry",
		portuguese: "Não se preocupe",
		beginner: { pinyin: "bù yòng dān xīn", hanzi: "不用担心" },
		intermediate: { pinyin: "bié zháo jí", hanzi: "别着急" },
		advanced: { pinyin: "fàng kuān xīn", hanzi: "放宽心" }
	},
	{
		id: 28,
		category: "3. Restaurante e Comida",
		english: "I like it",
		portuguese: "Eu gosto",
		beginner: { pinyin: "wǒ xǐ huan", hanzi: "我喜欢" },
		intermediate: { pinyin: "gǎn xìng qù", hanzi: "感兴趣" },
		advanced: { pinyin: "shēn dé wǒ xīn", hanzi: "深得我心" }
	},
	{
		id: 29,
		category: "3. Restaurante e Comida",
		english: "I don't like it",
		portuguese: "Não gosto",
		beginner: { pinyin: "wǒ bù xǐ huan", hanzi: "不喜欢" },
		intermediate: { pinyin: "méi xìng qù", hanzi: "没兴趣" },
		advanced: { pinyin: "bù gǎn mào", hanzi: "不感冒" }
	},
	{
		id: 30,
		category: "1. Saudações e Educação",
		english: "How are you?",
		portuguese: "Como você está?",
		beginner: { pinyin: "nǐ hǎo ma", hanzi: "你好吗?" },
		intermediate: { pinyin: "zěn me yàng", hanzi: "怎么样?" },
		advanced: { pinyin: "jìn lái kě hǎo", hanzi: "近来可好?" }
	},
	{
		id: 31,
		category: "5. Direções e Transporte",
		english: "Hurry up",
		portuguese: "Rápido / Apresse-se",
		beginner: { pinyin: "kuài diǎn", hanzi: "快点" },
		intermediate: { pinyin: "zhuā jǐn shí jiān", hanzi: "抓紧时间" },
		advanced: { pinyin: "má li diǎnr", hanzi: "麻利点儿" }
	},
	{
		id: 32,
		category: "2. Apresentação Pessoal",
		english: "I am sad",
		portuguese: "Estou triste",
		beginner: { pinyin: "hěn nán guò", hanzi: "很难过" },
		intermediate: { pinyin: "xīn qíng bù hǎo", hanzi: "心情不好" },
		advanced: { pinyin: "xīn suì le", hanzi: "心碎了" }
	},
	{
		id: 33,
		category: "3. Restaurante e Comida",
		english: "Delicious",
		portuguese: "Delicioso",
		beginner: { pinyin: "hěn hǎo chī", hanzi: "很好吃" },
		intermediate: { pinyin: "wèi dao zhēn bàng", hanzi: "味道真棒" },
		advanced: { pinyin: "jué le", hanzi: "绝了!" }
	},
	{
		id: 34,
		category: "2. Apresentação Pessoal",
		english: "Are you sure?",
		portuguese: "Tem certeza?",
		beginner: { pinyin: "nǐ què dìng ma", hanzi: "你确定吗?" },
		intermediate: { pinyin: "shì zhēn de ma", hanzi: "是真的吗?" },
		advanced: { pinyin: "nǐ ná de zhǔn ma", hanzi: "你拿得准吗?" }
	},
	{
		id: 35,
		category: "1. Saudações e Educação",
		english: "I understand",
		portuguese: "Compreendi",
		beginner: { pinyin: "wǒ dǒng le", hanzi: "我懂了" },
		intermediate: { pinyin: "wǒ míng bai le", hanzi: "我明白了" },
		advanced: { pinyin: "wǒ xīn lǐ yǒu shù", hanzi: "我心里有数" }
	},
	{
		id: 36,
		category: "1. Saudações e Educação",
		english: "Have fun!",
		portuguese: "Divirta-se!",
		beginner: { pinyin: "wán de kāi xīn", hanzi: "玩得开心!" },
		intermediate: { pinyin: "zhù nǐ yú kuài", hanzi: "祝你愉快!" },
		advanced: { pinyin: "jìn qíng hāi ba", hanzi: "尽情嗨吧!" }
	},
	{
		id: 37,
		category: "1. Saudações e Educação",
		english: "Say it again",
		portuguese: "Repita por favor",
		beginner: { pinyin: "zài shuō yī cì", hanzi: "再说一次" },
		intermediate: { pinyin: "qǐng chóng fù yī xià", hanzi: "请重复一下" },
		advanced: { pinyin: "méi tīng qīng, nǐ shuō?", hanzi: "没听清，您说？" }
	},
	{
		id: 38,
		category: "2. Apresentação Pessoal",
		english: "Good job!",
		portuguese: "Bom trabalho!",
		beginner: { pinyin: "zuò de hǎo", hanzi: "做得好!" },
		intermediate: { pinyin: "gàn de piào liang", hanzi: "干得漂亮!" },
		advanced: { pinyin: "tài gěi lì le", hanzi: "太给力了!" }
	},
	{
		id: 39,
		category: "2. Apresentação Pessoal",
		english: "Never mind",
		portuguese: "Deixa para lá",
		beginner: { pinyin: "suàn le", hanzi: "算了" },
		intermediate: { pinyin: "méi shén me", hanzi: "没什么" },
		advanced: { pinyin: "jiù dāng méi fā shēng guò", hanzi: "就当没发生过" }
	},
	{
		id: 40,
		category: "2. Apresentação Pessoal",
		english: "I am busy",
		portuguese: "Estou ocupado(a)",
		beginner: { pinyin: "wǒ hěn máng", hanzi: "我很忙" },
		intermediate: { pinyin: "wǒ yǒu shì qing", hanzi: "我有事情" },
		advanced: { pinyin: "máng de fēn shēn fá shù", hanzi: "忙得分身乏术" }
	},
	{
		id: 41,
		category: "5. Direções e Transporte",
		english: "Look!",
		portuguese: "Olhe lá!",
		beginner: { pinyin: "nǐ kàn", hanzi: "你看!" },
		intermediate: { pinyin: "zhù yì kàn", hanzi: "注意看" },
		advanced: { pinyin: "qiáo yī qiáo", hanzi: "瞧一瞧!" }
	},
	{
		id: 42,
		category: "2. Apresentação Pessoal",
		english: "I don't care",
		portuguese: "Não me importo",
		beginner: { pinyin: "bù zài hū", hanzi: "不在乎" },
		intermediate: { pinyin: "wú suǒ wèi", hanzi: "无所谓" },
		advanced: { pinyin: "ài zà zà dì", hanzi: "爱咋咋地" }
	},
	{
		id: 43,
		category: "1. Saudações e Educação",
		english: "Happy Birthday",
		portuguese: "Feliz Aniversário",
		beginner: { pinyin: "shēng rì kuài lè", hanzi: "生日快乐!" },
		intermediate: { pinyin: "zhù nǐ shēng rì kuài lè", hanzi: "祝你生日快乐" },
		advanced: { pinyin: "fú rú dōng hǎi", hanzi: "福如东海" }
	},
	{
		id: 44,
		category: "2. Apresentação Pessoal",
		english: "Interesting",
		portuguese: "Interessante",
		beginner: { pinyin: "hěn yǒu qù", hanzi: "很有趣" },
		intermediate: { pinyin: "hěn yǒu yì si", hanzi: "很有意思" },
		advanced: { pinyin: "yǐn rén rù shèng", hanzi: "引人入胜" }
	},
	{
		id: 45,
		category: "2. Apresentação Pessoal",
		english: "Smart / Clever",
		portuguese: "Inteligente",
		beginner: { pinyin: "hěn cōng ming", hanzi: "很聪明" },
		intermediate: { pinyin: "hěn yǒu zhì huì", hanzi: "很有智慧" },
		advanced: { pinyin: "jué dǐng cōng ming", hanzi: "绝顶聪明" }
	},
	{
		id: 46,
		category: "5. Direções e Transporte",
		english: "I am sick",
		portuguese: "Estou doente",
		beginner: { pinyin: "wǒ shēng bìng le", hanzi: "我生病了" },
		intermediate: { pinyin: "wǒ bù shū fu", hanzi: "我不舒服" },
		advanced: { pinyin: "hún shēn nán shòu", hanzi: "浑身难受" }
	},
	{
		id: 47,
		category: "5. Direções e Transporte",
		english: "Later",
		portuguese: "Mais tarde",
		beginner: { pinyin: "yī huìr", hanzi: "一会儿" },
		intermediate: { pinyin: "yǐ hòu", hanzi: "以后" },
		advanced: { pinyin: "gǎi tiān", hanzi: "改天" }
	},
	{
		id: 48,
		category: "2. Apresentação Pessoal",
		english: "Calm down",
		portuguese: "Acalme-se",
		beginner: { pinyin: "lěng jìng", hanzi: "冷静" },
		intermediate: { pinyin: "bǎo chí lěng jìng", hanzi: "保持冷静" },
		advanced: { pinyin: "xiāo xiāo qì", hanzi: "消消气!" }
	},
	{
		id: 49,
		category: "1. Saudações e Educação",
		english: "Listen!",
		portuguese: "Escute!",
		beginner: { pinyin: "nǐ tīng", hanzi: "你听" },
		intermediate: { pinyin: "qǐng tīng", hanzi: "请听" },
		advanced: { pinyin: "xǐ ěr gōng tīng", hanzi: "洗耳恭听" }
	},
	{
		id: 50,
		category: "2. Apresentação Pessoal",
		english: "Forget it",
		portuguese: "Esqueça isso",
		beginner: { pinyin: "wàng le ba", hanzi: "忘了吧" },
		intermediate: { pinyin: "bié tí le", hanzi: "别提了" },
		advanced: { pinyin: "pāo zhū nǎo hòu", hanzi: "抛诸脑后" }
	}
];

// State Management
let favorites = JSON.parse(localStorage.getItem('mandarin_favs') || '[]');
let selectedCategory = 'Todas';
let filterOnlyFavs = false;
let speechSpeed = 1.0;

let currentFlashcardIndex = 0;
let flashcardList = [...expressionsData];
let currentFlashcard = flashcardList[0];
let isFlipped = false;

let quizCurrentQuestion = null;
let quizScore = 0;

// On Load Initialization
document.addEventListener('DOMContentLoaded', () => {
	initLucide();
	renderCategoryPills();
	applyFilters();
	updateFavCount();
});

function initLucide() {
	if (window.lucide) {
		lucide.createIcons();
	}
}

// Category Icon Mapping
const categoryIcons = {
	'Todas': 'globe',
	'1. Saudações e Educação': 'smile',
	'2. Apresentação Pessoal': 'user-check',
	'3. Restaurante e Comida': 'utensils',
	'4. Compras e Preços': 'shopping-bag',
	'5. Direções e Transporte': 'compass'
};

// Render Category Pills exactly like the design
function renderCategoryPills() {
	const categories = [
		'Todas',
		'1. Saudações e Educação',
		'2. Apresentação Pessoal',
		'3. Restaurante e Comida',
		'4. Compras e Preços',
		'5. Direções e Transporte'
	];

	const container = document.getElementById('category-pills');
	
	container.innerHTML = categories.map(cat => {
		const iconName = categoryIcons[cat] || 'tag';
		const isSelected = selectedCategory === cat;

		return `
		<button onclick="selectCategory('${cat}')" 
				class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap shrink-0 ${
					isSelected 
					? 'bg-[#C62828] text-white shadow-sm' 
					: 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
				}">
			<i data-lucide="${iconName}" class="w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-600'}"></i>
			<span>${cat}</span>
		</button>
		`;
	}).join('');

	initLucide();
}

function selectCategory(cat) {
	selectedCategory = cat;
	renderCategoryPills();
	applyFilters();
}

// Speech Audio Synthesis
function setAudioSpeed(speed, btn) {
	speechSpeed = speed;
	document.querySelectorAll('.speed-btn').forEach(b => {
		b.className = "speed-btn px-2 py-1 rounded-lg hover:text-slate-800 transition";
	});
	btn.className = "speed-btn px-2.5 py-1 rounded-lg bg-white text-slate-900 font-bold shadow-xs";
}

function speakText(text) {
	if (window.MandarimApp && typeof window.MandarimApp.speak === 'function') {
		window.MandarimApp.speak(text);
		return;
	}
	if ('speechSynthesis' in window) {
		window.speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = 'zh-CN';
		utterance.rate = speechSpeed;
		window.speechSynthesis.speak(utterance);
	} else {
		alert('O seu navegador não possui suporte para leitura em voz.');
	}
}

// Filter & Render Cards List
function applyFilters() {
	const query = document.getElementById('search-input').value.toLowerCase().trim();
	const clearBtn = document.getElementById('clear-search');
	
	if (query) {
		clearBtn.classList.remove('hidden');
	} else {
		clearBtn.classList.add('hidden');
	}

	const filtered = expressionsData.filter(item => {
		const matchesCat = selectedCategory === 'Todas' || item.category === selectedCategory;
		const matchesFav = !filterOnlyFavs || favorites.includes(item.id);
		
		const matchesSearch = !query || (
			item.english.toLowerCase().includes(query) ||
			item.portuguese.toLowerCase().includes(query) ||
			item.beginner.pinyin.toLowerCase().includes(query) ||
			item.beginner.hanzi.includes(query) ||
			item.intermediate.pinyin.toLowerCase().includes(query) ||
			item.intermediate.hanzi.includes(query) ||
			item.advanced.pinyin.toLowerCase().includes(query) ||
			item.advanced.hanzi.includes(query)
		);

		return matchesCat && matchesFav && matchesSearch;
	});

	renderCards(filtered);
	document.getElementById('visible-count').innerText = filtered.length;

	const emptyState = document.getElementById('empty-state');
	if (filtered.length === 0) {
		emptyState.classList.remove('hidden');
	} else {
		emptyState.classList.add('hidden');
	}
}

function renderCards(data) {
	const grid = document.getElementById('expressions-grid');
	
	grid.innerHTML = data.map(item => {
		const isFav = favorites.includes(item.id);

		return `
		<div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition flex flex-col justify-between">
			<div>
				<!-- Header info -->
				<div class="flex items-center justify-between gap-2 mb-2">
					<span class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 text-slate-600">
						${item.category}
					</span>
					<button onclick="toggleFav(${item.id})" class="p-1 rounded-lg text-slate-300 hover:text-amber-400 transition">
						<i data-lucide="star" class="w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}"></i>
					</button>
				</div>

				<!-- Meaning Heading -->
				<div class="mb-3">
					<h3 class="text-xl font-black text-slate-900 leading-tight">${item.english}</h3>
					<p class="text-xs font-semibold text-slate-500">${item.portuguese}</p>
				</div>

				<!-- 3 Level Stack -->
				<div class="space-y-2">
					
					<!-- BEGINNER (Sky Blue) -->
					<div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200/70 flex items-center justify-between">
						<div>
							<div class="flex items-center gap-1.5 mb-0.5">
								<span class="text-[9px] font-black uppercase text-sky-600">Beginner</span>
								<span class="text-xs font-mono text-slate-600 font-semibold">${item.beginner.pinyin}</span>
							</div>
							<div class="text-lg font-bold text-slate-900">${item.beginner.hanzi}</div>
						</div>
						<button onclick="speakText('${item.beginner.hanzi}')" class="p-1.5 bg-sky-500 text-white rounded-lg shadow-xs hover:bg-sky-600 transition shrink-0">
							<i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
						</button>
					</div>

					<!-- INTERMEDIATE (Yellow/Amber) -->
					<div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-between">
						<div>
							<div class="flex items-center gap-1.5 mb-0.5">
								<span class="text-[9px] font-black uppercase text-amber-600">Intermediate</span>
								<span class="text-xs font-mono text-slate-600 font-semibold">${item.intermediate.pinyin}</span>
							</div>
							<div class="text-lg font-bold text-slate-900">${item.intermediate.hanzi}</div>
						</div>
						<button onclick="speakText('${item.intermediate.hanzi}')" class="p-1.5 bg-amber-500 text-white rounded-lg shadow-xs hover:bg-amber-600 transition shrink-0">
							<i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
						</button>
					</div>

					<!-- ADVANCED (Red) -->
					<div class="p-2.5 rounded-xl bg-red-50 border border-red-200/70 flex items-center justify-between">
						<div>
							<div class="flex items-center gap-1.5 mb-0.5">
								<span class="text-[9px] font-black uppercase text-red-600">Advanced</span>
								<span class="text-xs font-mono text-slate-600 font-semibold">${item.advanced.pinyin}</span>
							</div>
							<div class="text-lg font-bold text-slate-900">${item.advanced.hanzi}</div>
						</div>
						<button onclick="speakText('${item.advanced.hanzi}')" class="p-1.5 bg-[#C62828] text-white rounded-lg shadow-xs hover:bg-red-700 transition shrink-0">
							<i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
						</button>
					</div>

				</div>
			</div>
		</div>
		`;
	}).join('');

	initLucide();
}

// Favorites functionality
function toggleFav(id) {
	if (favorites.includes(id)) {
		favorites = favorites.filter(favId => favId !== id);
	} else {
		favorites.push(id);
	}
	localStorage.setItem('mandarin_favs', JSON.stringify(favorites));
	updateFavCount();
	applyFilters();
}

function updateFavCount() {
	document.getElementById('fav-counter-badge').innerText = favorites.length;
}

function toggleFavoriteFilter() {
	filterOnlyFavs = !filterOnlyFavs;
	const btn = document.getElementById('btn-fav-filter');
	if (filterOnlyFavs) {
		btn.classList.add('bg-amber-50', 'border-amber-400');
	} else {
		btn.classList.remove('bg-amber-50', 'border-amber-400');
	}
	applyFilters();
}

function clearSearch() {
	document.getElementById('search-input').value = '';
	applyFilters();
}

function resetFilters() {
	document.getElementById('search-input').value = '';
	selectedCategory = 'Todas';
	filterOnlyFavs = false;
	document.getElementById('btn-fav-filter').classList.remove('bg-amber-50', 'border-amber-400');
	renderCategoryPills();
	applyFilters();
}

// TAB SWITCHING
function switchTab(tabName) {
	const cardsView = document.getElementById('view-cards');
	const flashView = document.getElementById('view-flashcards');
	const quizView = document.getElementById('view-quiz');

	const btnCards = document.getElementById('tab-btn-cards');
	const btnFlash = document.getElementById('tab-btn-flashcards');
	const btnQuiz = document.getElementById('tab-btn-quiz');

	[btnCards, btnFlash, btnQuiz].forEach(btn => {
		btn.className = "px-3.5 py-1.5 rounded-xl bg-red-800/40 hover:bg-red-800/70 text-white font-semibold text-xs sm:text-sm transition flex items-center gap-1.5";
	});

	cardsView.classList.add('hidden');
	flashView.classList.add('hidden');
	quizView.classList.add('hidden');

	if (tabName === 'cards') {
		cardsView.classList.remove('hidden');
		btnCards.className = "px-3.5 py-1.5 rounded-xl bg-white text-[#C62828] font-bold text-xs sm:text-sm shadow-sm transition flex items-center gap-1.5";
	} else if (tabName === 'flashcards') {
		flashView.classList.remove('hidden');
		btnFlash.className = "px-3.5 py-1.5 rounded-xl bg-white text-[#C62828] font-bold text-xs sm:text-sm shadow-sm transition flex items-center gap-1.5";
		renderFlashcard();
	} else if (tabName === 'quiz') {
		quizView.classList.remove('hidden');
		btnQuiz.className = "px-3.5 py-1.5 rounded-xl bg-white text-[#C62828] font-bold text-xs sm:text-sm shadow-sm transition flex items-center gap-1.5";
		generateQuizQuestion();
	}

	initLucide();
}

// FLASHCARDS LOGIC
function renderFlashcard() {
	currentFlashcard = flashcardList[currentFlashcardIndex];
	isFlipped = false;
	document.getElementById('flashcard-inner').classList.remove('rotate-y-180');

	document.getElementById('fc-category').innerText = currentFlashcard.category;
	document.getElementById('fc-counter').innerText = `${currentFlashcardIndex + 1} / ${flashcardList.length}`;
	document.getElementById('fc-english').innerText = currentFlashcard.english;
	document.getElementById('fc-portuguese').innerText = currentFlashcard.portuguese;

	document.getElementById('fc-back-title').innerText = `${currentFlashcard.english} / ${currentFlashcard.portuguese}`;

	// Beginner
	document.getElementById('fc-beg-pinyin').innerText = currentFlashcard.beginner.pinyin;
	document.getElementById('fc-beg-hanzi').innerText = currentFlashcard.beginner.hanzi;

	// Intermediate
	document.getElementById('fc-int-pinyin').innerText = currentFlashcard.intermediate.pinyin;
	document.getElementById('fc-int-hanzi').innerText = currentFlashcard.intermediate.hanzi;

	// Advanced
	document.getElementById('fc-adv-pinyin').innerText = currentFlashcard.advanced.pinyin;
	document.getElementById('fc-adv-hanzi').innerText = currentFlashcard.advanced.hanzi;
}

function flipFlashcard() {
	isFlipped = !isFlipped;
	const cardInner = document.getElementById('flashcard-inner');
	if (isFlipped) {
		cardInner.classList.add('rotate-y-180');
	} else {
		cardInner.classList.remove('rotate-y-180');
	}
}

function prevFlashcard() {
	currentFlashcardIndex = (currentFlashcardIndex - 1 + flashcardList.length) % flashcardList.length;
	renderFlashcard();
}

function nextFlashcard() {
	currentFlashcardIndex = (currentFlashcardIndex + 1) % flashcardList.length;
	renderFlashcard();
}

function shuffleFlashcards() {
	flashcardList.sort(() => Math.random() - 0.5);
	currentFlashcardIndex = 0;
	renderFlashcard();
}

// QUIZ LOGIC
const quizLevels = ['beginner', 'intermediate', 'advanced'];
const levelNames = {
	beginner: 'Iniciante (Beginner)',
	intermediate: 'Intermediário (Intermediate)',
	advanced: 'Avançado (Advanced)'
};

function generateQuizQuestion() {
	document.getElementById('quiz-feedback').classList.add('hidden');
	document.getElementById('btn-next-quiz').classList.add('hidden');

	const item = expressionsData[Math.floor(Math.random() * expressionsData.length)];
	const targetLevel = quizLevels[Math.floor(Math.random() * quizLevels.length)];
	
	quizCurrentQuestion = {
		item: item,
		level: targetLevel,
		correctHanzi: item[targetLevel].hanzi,
		correctPinyin: item[targetLevel].pinyin
	};

	const badge = document.getElementById('quiz-level-badge');
	badge.innerText = `Nível: ${targetLevel.toUpperCase()}`;
	if (targetLevel === 'beginner') badge.className = "px-2.5 py-1 text-[11px] font-bold uppercase rounded-md bg-sky-100 text-sky-700";
	if (targetLevel === 'intermediate') badge.className = "px-2.5 py-1 text-[11px] font-bold uppercase rounded-md bg-amber-100 text-amber-700";
	if (targetLevel === 'advanced') badge.className = "px-2.5 py-1 text-[11px] font-bold uppercase rounded-md bg-red-100 text-red-700";

	document.getElementById('quiz-question').innerText = `"${item.english}" (${item.portuguese})`;
	document.getElementById('quiz-target-level').innerText = `Forma solicitada: ${levelNames[targetLevel]}`;

	let options = [{
		hanzi: item[targetLevel].hanzi,
		pinyin: item[targetLevel].pinyin,
		isCorrect: true
	}];

	while (options.length < 4) {
		const randomItem = expressionsData[Math.floor(Math.random() * expressionsData.length)];
		const randomLevel = quizLevels[Math.floor(Math.random() * quizLevels.length)];
		const optHanzi = randomItem[randomLevel].hanzi;

		if (!options.some(o => o.hanzi === optHanzi)) {
			options.push({
				hanzi: optHanzi,
				pinyin: randomItem[randomLevel].pinyin,
				isCorrect: false
			});
		}
	}

	options.sort(() => Math.random() - 0.5);

	const optionsContainer = document.getElementById('quiz-options');
	optionsContainer.innerHTML = options.map(opt => `
		<button onclick="checkQuizAnswer(this, ${opt.isCorrect}, '${opt.hanzi}')" 
				class="quiz-opt-btn w-full p-4 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition flex items-center justify-between group">
			<div>
				<span class="text-xl font-bold text-slate-900 block">${opt.hanzi}</span>
				<span class="text-xs font-mono text-slate-500">${opt.pinyin}</span>
			</div>
			<i data-lucide="circle" class="w-5 h-5 text-slate-300 group-hover:text-slate-400"></i>
		</button>
	`).join('');

	initLucide();
}

function checkQuizAnswer(btnElement, isCorrect, chosenHanzi) {
	const buttons = document.querySelectorAll('.quiz-opt-btn');
	buttons.forEach(b => b.disabled = true);

	const feedback = document.getElementById('quiz-feedback');
	feedback.classList.remove('hidden');

	if (isCorrect) {
		quizScore += 10;
		document.getElementById('quiz-score').innerText = quizScore;
		btnElement.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-900');
		feedback.className = "p-4 rounded-2xl text-center text-sm font-bold bg-emerald-50 text-emerald-700 border border-emerald-200";
		feedback.innerText = "Parabéns! Resposta correta! (+10 pontos)";
		speakText(chosenHanzi);
	} else {
		btnElement.classList.add('bg-red-100', 'border-red-500');
		feedback.className = "p-4 rounded-2xl text-center text-sm font-bold bg-red-50 text-red-700 border border-red-200";
		feedback.innerText = `Resposta incorreta. A forma correta é: ${quizCurrentQuestion.correctHanzi} (${quizCurrentQuestion.correctPinyin})`;
	}

	document.getElementById('btn-next-quiz').classList.remove('hidden');
}