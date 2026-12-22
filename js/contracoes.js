tailwind.config = {
	theme: {
		extend: {
			colors: {
				brand: {
					50: '#fef2f2',
					100: '#ffe1e1',
					500: '#ef4444',
					600: '#d32f2f',
					700: '#b91c1c',
					800: '#991b1b',
				}
			},
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
				chinese: ['"Noto Sans SC"', 'sans-serif']
			}
		}
	}
} 

// Banco de Dados Completo - 100 Contrações Fonéticas do Mandarim
const contractionsData = [
	{ id: 1, hanzi: "啥", pinyin: "shá", trans: "O quê?", orig: "什么 (shénme)", exp: "Contração rápida e extremamente popular de 什么 na fala do dia a dia.", example: "你说啥？(Nǐ shuō shá? - O que você disse?)", tags: ["top20"] },
	{ id: 2, hanzi: "甭", pinyin: "béng", trans: "Não precisa / Nem adianta", orig: "不用 (bú yòng)", exp: "Fusão direta dos ideogramas 不 (bù) + 用 (yòng) em um único caractere.", example: "甭客气！(Béng kèqi! - Não precisa de cerimônia!)", tags: ["top20", "fusion"] },
	{ id: 3, hanzi: "咋", pinyin: "zǎ", trans: "Como?", orig: "怎么 (zěnme)", exp: "Contração fonética rápida de 怎么, amplamente usada em conversas informais.", example: "咋办？(Zǎ bàn? - Como faz agora?)", tags: ["top20"] },
	{ id: 4, hanzi: "俩", pinyin: "liǎ", trans: "Os dois / Ambos", orig: "两个 (liǎng gè)", exp: "Contração fonética direta do numeral 两 com o quantificador 个.", example: "我们俩去。(Wǒmen liǎ qù. - Nós dois vamos.)", tags: ["top20", "fusion"] },
	{ id: 5, hanzi: "仨", pinyin: "sā", trans: "Os três", orig: "三个 (sān gè)", exp: "Contração fonética de 三 mais o classificador 个 em uma única sílaba.", example: "他们仨是一起的。(Tāmen sā shì yìqǐ de. - Eles três estão juntos.)", tags: ["top20", "fusion"] },
	{ id: 6, hanzi: "干嘛", pinyin: "gànmá", trans: "O que está fazendo? / Por quê?", orig: "干什么 (gàn shénme)", exp: "Aglutinação rápida de 干 e 什么 em gànmá.", example: "你想干嘛？(Nǐ xiǎng gànmá? - O que você quer fazer?)", tags: ["top20"] },
	{ id: 7, hanzi: "咋样", pinyin: "zǎyàng", trans: "E aí? / Como vai? / Que tal?", orig: "怎么样 (zěmeyàng)", exp: "Contração coloquial reduzindo zěme para zǎ.", example: "这建议咋样？(Zhè jiànyì zǎyàng? - Que tal essa sugestão?)", tags: ["top20"] },
	{ id: 8, hanzi: "嫑", pinyin: "biáo", trans: "Não quero / Não faça", orig: "不要 (bú yào)", exp: "Fusão gráfica e fonética de 不 (bù) e 要 (yào) comum em falares regionais/gírias.", example: "嫑生气了。(Biáo shēngqì le. - Não fica bravo.)", tags: ["top20", "fusion"] },
	{ id: 9, hanzi: "这儿", pinyin: "zhèr", trans: "Aqui", orig: "这里 (zhèlǐ) / 这里面", exp: "Sufixo Erhua (儿) comprimindo a referência de lugar no norte da China.", example: "来这儿坐。(Lái zhèr zuò. - Venha sentar aqui.)", tags: ["top20", "erhua"] },
	{ id: 10, hanzi: "那儿", pinyin: "nàr", trans: "Lá / Ali", orig: "那里 (nàlǐ)", exp: "Redução com Erhua para designar localização distante.", example: "书在放那儿。(Shū fàng zài nàr. - O livro está lá.)", tags: ["top20", "erhua"] },
	{ id: 11, hanzi: "哪儿 / 哪", pinyin: "nǎr / nǎ", trans: "Onde / Qual", orig: "哪里 (nǎlǐ)", exp: "Forma interrogativa de lugar com contração Erhua ou encurtamento para 哪.", example: "你去哪儿？(Nǐ qù nǎr? - Onde você vai?)", tags: ["top20", "erhua"] },
	{ id: 12, hanzi: "这么", pinyin: "zhème (zhěm)", trans: "Assim / Tão", orig: "这么 (zhème)", exp: "Na fala rápida é muitas vezes pronunciado zhěm com o 'e' bem reduzido.", example: "怎么这么贵！(Zěnme zhème guì! - Por que tão caro!)", tags: ["top20"] },
	{ id: 13, hanzi: "那么", pinyin: "nème / nàme", trans: "Então / Tão", orig: "那么 (nàme)", exp: "Comumente pronunciado nème na linguagem oral informal.", example: "那么，就这样吧。(Nème, jiù zhèyàng ba. - Então, fica assim.)", tags: ["top20"] },
	{ id: 14, hanzi: "俩人", pinyin: "liǎ rén", trans: "O casal / As duas pessoas", orig: "两个人 (liǎng gè rén)", exp: "Supressão total do classificador 个 usando o composto 俩 diretamente com 人.", example: "他们俩人结婚了。(Tāmen liǎ rén jiéhūn le. - Os dois se casaram.)", tags: ["top20"] },
	{ id: 15, hanzi: "哪会", pinyin: "nǎhuì", trans: "Quando / Em que momento / Capaz!", orig: "哪会儿 (nǎ huìr) / 怎么会", exp: "Redução para expressar negação indignada ou dúvida de tempo.", example: "我哪会知道？(Wǒ nǎhuì zhīdào? - Como é que eu iria saber?)", tags: ["top20"] },
	{ id: 16, hanzi: "多会儿", pinyin: "duōhuǐr", trans: "Quando? / A que horas?", orig: "什么时候 (shénme shíhou)", exp: "Expressão típica de Pequim/Norte para perguntar momentos no tempo.", example: "你多会儿到？(Nǐ duōhuǐr dào? - Quando você chega?)", tags: ["top20", "erhua"] },
	{ id: 17, hanzi: "整", pinyin: "zhěng", trans: "Fazer / Organizar / Dar um jeito", orig: "搞 (gǎo) / 做 (zuò) / 弄 (nòng)", exp: "Verbo coringa do dialeto do Nordeste da China (Dongbei) adaptado no mandarim geral.", example: "整点吃的。(Zhěng diǎn chī de. - Prepara/faz algo para comer.)", tags: ["top20"] },
	{ id: 18, hanzi: "串儿", pinyin: "chuànr", trans: "Espetinho / Mistura", orig: "串 (chuàn)", exp: "Adição do Erhua ao prato famoso de espetinhos urbanos da China.", example: "晚上去吃羊肉串儿。(Wǎnshang qù chī yángròu chuànr. - Vamos comer espetinho de cordeiro à noite.)", tags: ["top20", "erhua"] },
	{ id: 19, hanzi: "冒泡", pinyin: "màopào", trans: "Dar as caras / Enviar mensagem num chat inativo", orig: "冒泡 (màopào)", exp: "Metáfora de 'soltar bolhas' ao emergir em grupos de conversa.", example: "好久没见，出来冒个泡！(Hǎojiǔ méi jiàn, chūlái mào gè pào! - Há quanto tempo, venha dar um oi!)", tags: ["top20"] },
	{ id: 20, hanzi: "潜水", pinyin: "qiánshuǐ", trans: "Ficar só olhando / Ficar invisível no chat", orig: "潜水 (qiánshuǐ)", exp: "Literalmente 'mergulhar', significa ler as mensagens sem responder.", example: "别潜水了，快说话！(Bié qiánshuǐ le, kuài shuōhuà! - Para de só olhar, fala logo!)", tags: ["top20"] },
	{ id: 21, hanzi: "酱", pinyin: "jiàng", trans: "Assim (Assim sendo)", orig: "这样 (zhèyàng)", exp: "Fusão fonética extremamente comum em chats e fala jovem (zhè + yàng = jiàng).", example: "原来是酱紫啊！(Yuánlái shì jiàngzǐ a! - Ah, então é assim!)", tags: ["top21-50", "fusion"] },
	{ id: 22, hanzi: "酿", pinyin: "niàng", trans: "Daquele jeito / Naquele caso", orig: "那样 (nàyàng)", exp: "Fusão rápida de nà + yàng criando o som de niàng.", example: "也不能酿吧。(Yě bù néng niàng ba. - Não pode ser daquele jeito também.)", tags: ["top21-50", "fusion"] },
	{ id: 23, hanzi: "卜知道", pinyin: "bùdào", trans: "Não sei", orig: "不知道 (bù zhīdào)", exp: "Redução do som central 'zhī', aglutinando bù + dào na fala super rápida.", example: "我卜知道他去哪。(Wǒ bùdào tā qù nǎ. - Eu não sei pra onde ele foi.)", tags: ["top21-50"] },
	{ id: 24, hanzi: "妆", pinyin: "zhuāng", trans: "Governo Central", orig: "中央 (zhōngyāng)", exp: "Fusão dos sons zhōng + yāng pronunciados de forma ultrarrápida.", example: "妆电视台 (Zhuāng diànshìtái -> 中央电视台 - CCTV Central)", tags: ["top21-50", "fusion"] },
	{ id: 25, hanzi: "歇歇", pinyin: "xièxie", trans: "Obrigado (fala corrida)", orig: "谢谢 (xièxie)", exp: "Sufer um abrandamento de tom tornando-se uma repetição suave sem fricção.", example: "歇歇你啊！(Xièxie nǐ a! - Valeu mesmo!)", tags: ["top21-50"] },
	{ id: 26, hanzi: "甚时候", pinyin: "shénshí", trans: "Quando?", orig: "什么时候 (shénme shíhou)", exp: "Omissão da sílaba 'me' intermediária para agilizar a pergunta.", example: "你甚时候回家？(Nǐ shénshí huíjiā? - Quando você volta pra casa?)", tags: ["top21-50"] },
	{ id: 27, hanzi: "嘦", pinyin: "jiào", trans: "Contanto que / Só precisa", orig: "只要 (zhǐ yào)", exp: "Fusão dos ideogramas 只 (zhǐ) e 要 (yào) em uma única palavra/som.", example: "嘦你努力就行。(Jiào nǐ nǔlì jiù xíng. - Só precisa você se esforçar.)", tags: ["top21-50", "fusion"] },
	{ id: 28, hanzi: "甭管", pinyin: "béngguǎn", trans: "Não importa / Não se preocupe", orig: "不用管 (bú yòng guǎn)", exp: "Uso do 'béng' com o verbo管 (gerenciar/ligar para).", example: "你甭管这事。(Nǐ béngguǎn zhè shì. - Não se preocupe com isso.)", tags: ["top21-50"] },
	{ id: 29, hanzi: "玩儿", pinyin: "wánr", trans: "Brincar / Divertir-se / Sair", orig: "玩 (wán)", exp: "Uso clássico de Erhua transformando wán no dissílabo fluído wánr.", example: "周末出去玩儿吧！(Zhōumò chūqù wánr ba! - Vamos sair pra se divertir no fim de semana!)", tags: ["top21-50", "erhua"] },
	{ id: 30, hanzi: "倍儿", pinyin: "bèir", trans: "Extremamente / Muito", orig: "倍 (bèi)", exp: "Gíria do norte da China com Erhua para intensificar adjetivos.", example: "今天倍儿棒！(Jīntiān bèir bàng! - Hoje tá bom demais!)", tags: ["top21-50", "erhua"] },
	{ id: 31, hanzi: "表", pinyin: "biǎo", trans: "Não... (Não faça)", orig: "不要 (bú yào)", exp: "Contração muito comum na internet e em conversas casuais (b + iào = biǎo).", example: "表这样！(Biǎo zhèyàng! - Não faz assim!)", tags: ["top21-50", "fusion"] },
	{ id: 32, hanzi: "宣", pinyin: "xuān", trans: "Gostar (Gostar de alguém)", orig: "喜欢 (xǐhuan)", exp: "Contração jovem Taiwanesa/Mandaria rápido onde xǐhuan vira xuān.", example: "我很宣你！(Wǒ hěn xuān nǐ! - Eu gosto muito de você!)", tags: ["top21-50"] },
	{ id: 33, hanzi: "算啦", pinyin: "suànla", trans: "Deixa pra lá / Esquece", orig: "算了 (suàn le) + 啊", exp: "Fusão da partícula le com a interjeição a forming la.", example: "算啦，不去了。(Suànla, bù qù le. - Deixa pra lá, não vou mais.)", tags: ["top21-50"] },
	{ id: 34, hanzi: "好啦", pinyin: "hǎola", trans: "Tudo bem / Pronto", orig: "好了 (hǎo le) + 啊", exp: "Combinação do le final de estado com a partícula enfática a.", example: "好啦好啦，我知道了。(Hǎola hǎola, wǒ zhīdào le. - Tá bom, tá bom, já entendi.)", tags: ["top21-50"] },
	{ id: 35, hanzi: "没事儿", pinyin: "méishìr", trans: "Sem problemas / De nada", orig: "没事 (méishì)", exp: "Adição de Erhua que torna a fala muito mais natural no cotidiano.", example: "没事儿，别担心。(Méishìr, bié dānxīn. - Sem problemas, não se preocupe.)", tags: ["top21-50", "erhua"] },
	{ id: 36, hanzi: "今儿", pinyin: "jīnr", trans: "Hoje", orig: "今天 (jīntiān)", exp: "Contração de 今天 com Erhua reduzindo o tiān em r.", example: "今儿天气不错。(Jīnr tiānqì búcuò. - O tempo está ótimo hoje.)", tags: ["top21-50", "erhua"] },
	{ id: 37, hanzi: "明儿", pinyin: "míngr", trans: "Amanhã", orig: "明天 (míngtiān)", exp: "Aglutinação de 明天 para míngr na fala oral rápida.", example: "明儿见！(Míngr jiàn! - Até amanhã!)", tags: ["top21-50", "erhua"] },
	{ id: 38, hanzi: "昨儿", pinyin: "zuór", trans: "Ontem", orig: "昨天 (zuótiān)", exp: "Equivalente em Erhua para o dia anterior.", example: "我昨儿买的。(Wǒ zuór mǎi de. - Eu comprei ontem.)", tags: ["top21-50", "erhua"] },
	{ id: 39, hanzi: "聊聊", pinyin: "liáoliao", trans: "Bater um papo", orig: "聊天 (liáotiān)", exp: "Reduplicação do verbo 聊 eliminando o substantivo 天 na fala fluida.", example: "我们找时间聊聊。(Wǒmen zhǎo shíjiān liáoliao. - Vamos arrumar um tempo pra conversar.)", tags: ["top21-50"] },
	{ id: 40, hanzi: "甭提了", pinyin: "béng tí le", trans: "Nem me fale / Nem comente", orig: "不用提了 (bú yòng tí le)", exp: "Expressão idiomática usada para desabafar sobre momentos difíceis.", example: "唉，甭提了！(Ài, béng tí le! - Ah, nem me fale!)", tags: ["top21-50"] },
	{ id: 41, hanzi: "一点儿", pinyin: "yìdiǎnr", trans: "Um pouco", orig: "一点 (yìdiǎn)", exp: "Classificador reduzido com som retroflexo do R no final.", example: "吃一点儿吧。(Chī yìdiǎnr ba. - Coma um pouquinho.)", tags: ["top21-50", "erhua"] },
	{ id: 42, hanzi: "一会儿", pinyin: "yíhuìr", trans: "Um momento / Daqui a pouco", orig: "一会儿 (yíhuìr)", exp: "Expressão temporal em que huì aglutina o som do r.", example: "等一会儿。(Děng yíhuìr. - Espere um momentinho.)", tags: ["top21-50", "erhua"] },
	{ id: 43, hanzi: "几块", pinyin: "jǐ kuài", trans: "Alguns trocados / Pouco dinheiro", orig: "几块钱 (jǐ kuài qián)", exp: "Omissão da palavra钱 (dinheiro) por redundância contextual.", example: "就差几块。(Jiù chà jǐ kuài. - Só faltam alguns trocados.)", tags: ["top21-50"] },
	{ id: 44, hanzi: "甭等", pinyin: "béng děng", trans: "Não espere", orig: "不用等 (bú yòng děng)", exp: "Aplicação do béng para ordenação rápida de desnecessidade.", example: "你甭等我了。(Nǐ béng děng wǒ le. - Não precisa me esperar.)", tags: ["top21-50"] },
	{ id: 45, hanzi: "多大点事", pinyin: "duō dà diǎn shì", trans: "Grande coisa / Nada demais", orig: "多大点儿事情", exp: "Contração de frase completa usada para tranquilizar alguém.", example: "多大点事，别急。(Duō dà diǎn shì, bié jí. - Nada demais, não se afobe.)", tags: ["top21-50"] },
	{ id: 46, hanzi: "哪能", pinyin: "nǎnéng", trans: "Como seria possível?", orig: "怎么可能 (zěnme kěnéng)", exp: "Aglutinação de negação em pergunta retórica.", example: "我哪能忘了你？(Wǒ nǎnéng wàng le nǐ? - Como eu esqueceria você?)", tags: ["top21-50"] },
	{ id: 47, hanzi: "这会儿", pinyin: "zhèhuǐr", trans: "Neste instante / Agora", orig: "这个时候 (zhège shíhou)", exp: "Redução com Erhua de 'este momento' para agilidade verbal.", example: "他这会儿不在。(Tā zhèhuǐr bú zài. - Ele não está agora.)", tags: ["top21-50", "erhua"] },
	{ id: 48, hanzi: "那会儿", pinyin: "nàhuǐr", trans: "Naquela época / Naquele instante", orig: "那个时候 (nàge shíhou)", exp: "Refere-se ao passado recente ou remoto de forma simplificada.", example: "我那会儿还年轻。(Wǒ nàhuǐr hái niánqīng. - Naquela época eu era jovem.)", tags: ["top21-50", "erhua"] },
	{ id: 49, hanzi: "成天", pinyin: "chéngtiān", trans: "O dia todo / O tempo todo", orig: "一整天 (yì zhěng tiān)", exp: "Encurtamento da expressão de duração continuada.", example: "他成天玩游戏。(Tā chéngtiān wán yóuxì. - Ele joga videogame o dia todo.)", tags: ["top21-50"] },
	{ id: 50, hanzi: "巴拉巴拉", pinyin: "bālābālā", trans: "Blá blá blá", orig: "噼里啪啦 / 说个不停", exp: "Onomatopéia reduzida para discurso longo e irrelevante.", example: "他说了巴拉巴拉一大堆。(Tā shuō le bālābālā yí dà duī. - Ele falou blá blá blá um monte.)", tags: ["top21-50"] },
	{ id: 51, hanzi: "俩哥", pinyin: "liǎ gē", trans: "Dois irmãos mais velhos", orig: "两个哥哥 (liǎng gè gēge)", exp: "Contração dupla do numeral liǎng gè e do substantivo reduplicado.", example: "我有俩哥。(Wǒ yǒu liǎ gē. - Tenho dois irmãos mais velhos.)", tags: ["top51-100"] },
	{ id: 52, hanzi: "俩月", pinyin: "liǎ yuè", trans: "Dois meses", orig: "两个月 (liǎng gè yuè)", exp: "Remoção do classificador 个 intercalado.", example: "去了俩月。(Qù le liǎ yuè. - Foi por dois meses.)", tags: ["top51-100"] },
	{ id: 53, hanzi: "仨人", pinyin: "sā rén", trans: "Três pessoas", orig: "三个人的简称", exp: "Simplificação de contagem de grupo pequeno.", example: "我们仨人一起。(Wǒmen sā rén yìqǐ. - Nós três juntos.)", tags: ["top51-100"] },
	{ id: 54, hanzi: "啥样", pinyin: "sháyàng", trans: "Que tipo? / De que jeito?", orig: "什么样子 (shénme yàngzi)", exp: "Aglutinação de shá + yàng.", example: "长啥样？(Zhǎng sháyàng? - Qual é a aparência?)", tags: ["top51-100"] },
	{ id: 55, hanzi: "啥事", pinyin: "sháshì", trans: "O que houve? / Qual o assunto?", orig: "什么事情 (shénme shìqíng)", exp: "Versão ultra-enxuta de 'que assunto/problema'.", example: "找我啥事？(Zhǎo wǒ sháshì? - Me procurou por qual assunto?)", tags: ["top51-100"] },
	{ id: 56, hanzi: "咋了", pinyin: "zǎle", trans: "O que aconteceu? / O que foi?", orig: "怎么了 (zěnme le)", exp: "Gíria do cotidiano para verificar o bem-estar de alguém.", example: "你怎么咋了？(Nǐ zǎle? - O que deu em você / o que houve?)", tags: ["top51-100"] },
	{ id: 57, hanzi: "咋办", pinyin: "zǎbàn", trans: "O que fazer agora?", orig: "怎么办 (zěnme bàn)", exp: "Muito usada em momentos de dúvida rápida.", example: "现在咋办？(Xiànzài zǎbàn? - E agora, o que a gente faz?)", tags: ["top51-100"] },
	{ id: 58, hanzi: "这旁", pinyin: "zhèpáng", trans: "Este lado", orig: "这边 (zhèbiān) / 这旁", exp: "Dialeto regional para indicar proximidade lateral.", example: "往这旁走。(Wǎng zhèpáng zǒu. - Vá por este lado.)", tags: ["top51-100"] },
	{ id: 59, hanzi: "哪旁", pinyin: "nǎpáng", trans: "Qual lado?", orig: "哪边 (nǎbiān)", exp: "Forma contraída de direção interrogativa.", example: "在关哪旁？(Zài nǎpáng? - Em qual lado fica?)", tags: ["top51-100"] },
	{ id: 60, hanzi: "头里", pinyin: "tóuli", trans: "À frente / Antes", orig: "前面 (qiánmiàn) / 头部", exp: "Gíria nortista para posição anterior.", example: "在头里走。(Zài tóuli zǒu. - Vá na frente.)", tags: ["top51-100"] },
	{ id: 61, hanzi: "后头", pinyin: "hòutou", trans: "Atrás / Na parte traseira", orig: "后面 (hòumiàn)", exp: "Substituição do sufixo 面 por 头 na fala rápida.", example: "跟在后头。(Gēn zài hòutou. - Siga atrás.)", tags: ["top51-100"] },
	{ id: 62, hanzi: "里头", pinyin: "lǐtou", trans: "Dentro", orig: "里面 (lǐmiàn)", exp: "Forma coloquial para interior.", example: "放里头吧。(Fàng lǐtou ba. - Coloque lá dentro.)", tags: ["top51-100"] },
	{ id: 63, hanzi: "外头", pinyin: "wàitou", trans: "Fora / Lado externo", orig: "外面 (wàimiàn)", exp: "Oposição ao lǐtou no vocabulário informal.", example: "外头冷。(Wàitou lěng. - Está frio lá fora.)", tags: ["top51-100"] },
	{ id: 64, hanzi: "年儿个", pinyin: "niánrgè", trans: "Ano passado", orig: "去年 (qùnián)", exp: "Expressão do dialeto de Pequim com Erhua.", example: "年儿个去过。(Niánrgè qù guo. - Fui ano passado.)", tags: ["top51-100", "erhua"] },
	{ id: 65, hanzi: "早晨儿", pinyin: "zǎochenr", trans: "Pela manhã bem cedo", orig: "早上 (zǎoshang)", exp: "Sufixo de suave articulação matutina.", example: "大早晨儿的。(Dà zǎochenr de. - Logo cedo de manhã.)", tags: ["top51-100", "erhua"] },
	{ id: 66, hanzi: "今儿个", pinyin: "jīnrgè", trans: "Hoje mesmo", orig: "今天 (jīntiān)", exp: "Acréscimo de 个 no final de jīnr para dar ênfase.", example: "今儿个真高兴！(Jīnrgè zhēn gāoxìng! - Hoje eu tô feliz demais!)", tags: ["top51-100", "erhua"] },
	{ id: 67, hanzi: "明儿个", pinyin: "míngrgè", trans: "Amanhã sem falta", orig: "明天 (míngtiān)", exp: "Ênfase ao dia seguinte.", example: "明儿个再说。(Míngrgè zài shuō. - Amanhã a gente conversa.)", tags: ["top51-100", "erhua"] },
	{ id: 68, hanzi: "没事儿人", pinyin: "méishìr rén", trans: "Alguém despreocupado / Que finge que nada aconteceu", orig: "像没事一样的人", exp: "Expressão idiomática encurtada.", example: "他跟没事儿人似的。(Tā gēn méishìr rén shìde. - Ele finge que nem é com ele.)", tags: ["top51-100", "erhua"] },
	{ id: 69, hanzi: "破事儿", pinyin: "pòshìr", trans: "Problema chato / Fofoca insignificante", orig: "破事情", exp: "Encurtamento pejorativo de problemas triviais.", example: "别管这破事儿。(Bié guǎn zhè pòshìr. - Não liga pra esse rolo chato.)", tags: ["top51-100", "erhua"] },
	{ id: 70, hanzi: "哥们儿", pinyin: "gēmenr", trans: "Mano / Parça / Brother", orig: "哥们 (gēmen)", exp: "Expressão de amizade com som Erhua característico.", example: "嗨，哥们儿！(Hāi, gēmenr! - Fala, mano!)", tags: ["top51-100", "erhua"] },
	{ id: 71, hanzi: "爷们儿", pinyin: "yémenr", trans: "Homem de verdade / Homens da família", orig: "爷们 (yémen)", exp: "Gíria para masculinidade ou grupo masculino.", example: "像个爷们儿！(Xiàng gè yémenr! - Se comporte como homem!)", tags: ["top51-100", "erhua"] },
	{ id: 72, hanzi: "爷们", pinyin: "yémen", trans: "Macho / Cara corajoso", orig: "爷们 (yémen)", exp: "Uso sem o sufixo R enfático.", example: "纯爷们！(Chún yémen! - Cabra macho de verdade!)", tags: ["top51-100"] },
	{ id: 73, hanzi: "发小儿", pinyin: "fàxiǎor", trans: "Amigo de infância", orig: "从小一起长大的朋友", exp: "Termo carinhoso do norte para amigos antigos.", example: "他是我发小儿。(Tā shì wǒ fàxiǎor. - Ele é meu amigo de infância.)", tags: ["top51-100", "erhua"] },
	{ id: 74, hanzi: "没影儿", pinyin: "méiyǐngr", trans: "Sem sinal / Sumiu completamente", orig: "没有影子", exp: "Sensação de que algo desapareceu sem deixar vestígios.", example: "这事还没影儿呢。(Zhè shì hái méiyǐngr ne. - Essa história nem tem confirmação ainda.)", tags: ["top51-100", "erhua"] },
	{ id: 75, hanzi: "没戏", pinyin: "méixì", trans: "Sem chance / Deu ruim", orig: "没有戏 (méi yǒu xì)", exp: "Metáfora do teatro: 'não há peça para assistir' = sem esperança.", example: "这次肯定没戏。(Zhè cì kěndìng méixì. - Dessa vez com certeza não vai dar.)", tags: ["top51-100"] },
	{ id: 76, hanzi: "有戏", pinyin: "yǒuxì", trans: "Tem chance! / Vai dar certo", orig: "有希望", exp: "Oposto de méixì.", example: "我看这事有戏！(Wǒ kàn zhè shì yǒuxì! - Acho que isso tem futuro!)", tags: ["top51-100"] },
	{ id: 77, hanzi: "搞定", pinyin: "gǎodìng", trans: "Resolvido / Tá na mão", orig: "搞定 / 解决", exp: "Redução de ação concluída com sucesso.", example: "一切搞定！(Yíqiè gǎodìng! - Tudo resolvido!)", tags: ["top51-100"] },
	{ id: 78, hanzi: "搭理", pinyin: "dālǐ", trans: "Dar atenção / Responder", orig: "理睬 (lǐcǎi)", exp: "Usado quase sempre na forma negativa (不搭理).", example: "他根本不搭理我。(Tā gēnběn bù dālǐ wǒ. - Ele nem liga pra mim.)", tags: ["top51-100"] },
	{ id: 79, hanzi: "唠嗑", pinyin: "làokē", trans: "Jogar conversa fora", orig: "聊天 (liáotiān)", exp: "Expressão do norte para bater papo despreocupado.", example: "坐下唠嗑。(Zuò xià làokē. - Senta aí pra gente bater um papo.)", tags: ["top51-100"] },
	{ id: 80, hanzi: "溜达", pinyin: "liūda", trans: "Dar uma voltinha / Passear", orig: "散步 (sànbù)", exp: "Caminhar sem destino fixo para relaxar.", example: "出去溜达溜达。(Chūqù liūda liūda. - Sair para dar uma voltinha.)", tags: ["top51-100"] },
	{ id: 81, hanzi: "折腾", pinyin: "zhēteng", trans: "Fazer malabarismos / Ficar se desdobrando", orig: "反复折腾", exp: "Desperdiçar energia em idas e vindas.", example: "别折腾了。(Bié zhēteng le. - Para de inventar moda/se desdobrar à toa.)", tags: ["top51-100"] },
	{ id: 82, hanzi: "抠门儿", pinyin: "kōuménr", trans: "Mão de vaca / Pão-duro", orig: "吝啬 (lìnsè)", exp: "Expressão figurativa de quem tenta raspar até o portal da porta pra economizar.", example: "太抠门儿了！(Tài kōuménr le! - É mão de vaca demais!)", tags: ["top51-100", "erhua"] },
	{ id: 83, hanzi: "蹭饭", pinyin: "cèngfàn", trans: "Filar a boia / Comer de graça", orig: "白吃白喝", exp: "Aproveitar refeição alheia sem pagar.", example: "今晚去你家蹭饭。(Jīnwǎn qù nǐ jiā cèngfàn. - Hoje vou filar a bóia na sua casa.)", tags: ["top51-100"] },
	{ id: 84, hanzi: "吃瓜", pinyin: "chīguā", trans: "Acompanhar a treta / Ser espectador de fofoca", orig: "吃瓜群众", exp: "Expressão da internet para assistir à confusão comendo melancia.", example: "我只是个吃瓜的。(Wǒ zhǐshì gè chīguā de. - Só tô aqui assistindo à treta.)", tags: ["top51-100"] },
	{ id: 85, hanzi: "打酱油", pinyin: "dǎ jiàngyóu", trans: "Tô só de passagem / Não tenho nada a ver com isso", orig: "路过", exp: "Gíria clássica para neutralidade total em conversas.", example: "我只是打酱油的。(Wǒ zhǐshì dǎ jiàngyóu de. - Não tenho nada a ver com isso.)", tags: ["top51-100"] },
	{ id: 86, hanzi: "靠谱", pinyin: "kàopǔ", trans: "Confiável / De responsabilidade", orig: "可靠 (kěkào)", exp: "Origem musical (seguir a partitura = seguir a norma).", example: "这人很靠谱。(Zhè rén hěn kàopǔ. - Essa pessoa é muito confiável.)", tags: ["top51-100"] },
	{ id: 87, hanzi: "离谱", pinyin: "lípǔ", trans: "Sem noção / Absurdo", orig: "不靠谱", exp: "Fora da curva, inacreditável.", example: "太离谱了！(Tài lípǔ le! - Que absurdo / Sem noção!)", tags: ["top51-100"] },
	{ id: 88, hanzi: "作死", pinyin: "zuōsǐ", trans: "Procurar encrenca / Pedir pra se dar mal", orig: "自找死路", exp: "Gíria para atitudes imprudentes.", example: "别作死啊！(Bié zuōsǐ a! - Não procura encrenca!)", tags: ["top51-100"] },
	{ id: 89, hanzi: "抓瞎", pinyin: "zhuāxiā", trans: "Ficar perdido / Ficar sem saber o que fazer", orig: "毫无办法", exp: "Metáfora de tentar agarrar coisas no escuro.", example: "没他我们就抓瞎。(Méi tā wǒmen jiù zhuāxiā. - Sem ele a gente fica perdido.)", tags: ["top51-100"] },
	{ id: 90, hanzi: "点赞", pinyin: "diǎnzàn", trans: "Dar um like / Curtir", orig: "给赞 (gěi zàn)", exp: "Encurtamento das redes sociais incorporado ao dia a dia.", example: "给你点赞！(Gěi nǐ diǎnzàn! - Curti / Meus parabéns!)", tags: ["top51-100"] },
	{ id: 91, hanzi: "拉黑", pinyin: "lāhēi", trans: "Bloquear (nas redes)", orig: "拉入黑名单", exp: "Contração de 'colocar na lista negra'.", example: "我已经把他拉黑了。(Wǒ yǐjīng bǎ tā lāhēi le. - Já bloqueei ele.)", tags: ["top51-100"] },
	{ id: 92, hanzi: "刷屏", pinyin: "shuāpíng", trans: "Flodar o feed / Mandar dezenas de mensagens", orig: "刷新屏幕", exp: "Ação de tomar a tela com mensagens repetidas.", example: "别刷屏了！(Bié shuāpíng le! - Para de flodar a tela!)", tags: ["top51-100"] },
	{ id: 93, hanzi: "秒回", pinyin: "miǎohuí", trans: "Responder na hora / Resposta instantânea", orig: "秒速回复", exp: "Responder mensagens no mesmo segundo.", example: "谢谢你秒回。(Xièxie nǐ miǎohuí. - Obrigado por responder tão rápido.)", tags: ["top51-100"] },
	{ id: 94, hanzi: "学霸", pinyin: "xuébà", trans: "Nerd mestre / Aluno nota 10", orig: "学习霸主", exp: "Aquele que domina as notas na escola/faculdade.", example: "他是个大学霸。(Tā shì gè dà xuébà. - Ele é um super nerd.)", tags: ["top51-100"] },
	{ id: 95, hanzi: "学渣", pinyin: "xuézhā", trans: "Aluno ruim / Mau estudante", orig: "学习渣滓", exp: "Auto-depreciação bem-humorada sobre desempenho escolar.", example: "我是个学渣。(Wǒ shì gè xuézhā. - Eu sou um péssimo aluno.)", tags: ["top51-100"] },
	{ id: 96, hanzi: "吃货", pinyin: "chīhuò", trans: "Comilão / Amante de comida (Foodie)", orig: "喜欢吃的人", exp: "Gíria carinhosa para quem ama gastronomia.", example: "我们都是吃货。(Wǒmen dōu shì chīhuò. - Somos todos loucos por comida.)", tags: ["top51-100"] },
	{ id: 97, hanzi: "宅男", pinyin: "zháinán", trans: "Homem caseiro / Otaku", orig: "御宅族", exp: "Pessoa do sexo masculino que prefere não sair de casa.", example: "他是标准的宅男。(Tā shì biāozhǔn de zháinán. - Ele é o típico homem caseiro.)", tags: ["top51-100"] },
	{ id: 98, hanzi: "剁手", pinyin: "duòshǒu", trans: "Gastar até falir / Comprar impulsivamente", orig: "剁手党", exp: "Piada de que vai 'cortar a mão' pra parar de fazer compras online.", example: "双十一又要剁手了。(Shuāng shíyī yòu yào duòshǒu le. - No 11/11 vou falir de novo de comprar.)", tags: ["top51-100"] },
	{ id: 99, hanzi: "吐槽", pinyin: "tǔcáo", trans: "Fazer uma crítica bem-humorada / Desabafar ironicamente", orig: "突槽 (Tsukkomi)", exp: "Apontar defeitos ou dar uma alfinetada de forma engraçada.", example: "我想吐槽一下。(Wǒ xiǎng tǔcáo yíxià. - Quero fazer um desabafo engraçado.)", tags: ["top51-100"] },
	{ id: 100, hanzi: "补刀", pinyin: "bǔdāo", trans: "Dar o golpe de misericórdia / Fazer um comentário mortal", orig: "补一刀", exp: "Vindo dos videogames (last hit) para fofocas/conversas morais.", example: "你别再补刀了。(Nǐ bié zài bǔdāo le. - Para de jogar sal na ferida.)", tags: ["top51-100"] }
];

// Estado da Aplicação
let currentSpeed = 1;
let currentCategory = 'all';
let favorites = JSON.parse(localStorage.getItem('mandarin_favs') || '[]');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
	updateFavCount();
	renderCards();
});

// Alternância de Abas
function switchTab(tabName) {
	document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
	document.querySelectorAll('.header-btn').forEach(btn => {
		btn.className = "header-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-black/15 hover:bg-black/25 text-white flex items-center gap-2";
	});

	if (tabName === 'contracoes') {
		document.getElementById('viewContracoes').classList.add('active');
		document.getElementById('tabBtnContracoes').className = "header-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-white text-brand-600 shadow-sm flex items-center gap-2";
	} else if (tabName === 'flashcards') {
		document.getElementById('viewFlashcards').classList.add('active');
		document.getElementById('tabBtnFlashcards').className = "header-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-white text-brand-600 shadow-sm flex items-center gap-2";
		initFlashcards();
	} else if (tabName === 'quiz') {
		document.getElementById('viewQuiz').classList.add('active');
		document.getElementById('tabBtnQuiz').className = "header-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-white text-brand-600 shadow-sm flex items-center gap-2";
		initQuiz();
	}
}

// Configurar Velocidade do Áudio
function setSpeed(speed) {
	currentSpeed = speed;
	document.querySelectorAll('#speedSelector .speed-btn').forEach(btn => {
		const bSpeed = parseFloat(btn.dataset.speed);
		if (bSpeed === speed) {
			btn.className = "speed-btn px-2 py-0.5 rounded text-xs font-bold transition bg-slate-100 text-slate-900";
		} else {
			btn.className = "speed-btn px-2 py-0.5 rounded text-xs transition hover:bg-slate-100";
		}
	});
}

// Tocar Pronúncia usando Web Speech API
function speak(text) {
	if (!('speechSynthesis' in window)) {
		alert("Seu navegador não suporta a síntese de voz.");
		return;
	}

	window.speechSynthesis.cancel();
	const cleanText = text.split('/')[0].trim();
	const utterance = new SpeechSynthesisUtterance(cleanText);
	utterance.lang = 'zh-CN';
	utterance.rate = currentSpeed;

	const voices = window.speechSynthesis.getVoices();
	const zhVoice = voices.find(v => v.lang.includes('zh') || v.lang.includes('CN'));
	if (zhVoice) {
		utterance.voice = zhVoice;
	}

	window.speechSynthesis.speak(utterance);
}

// --- FLASHCARDS LOGIC ---
let currentFCIndex = 0;
let isFlipped = false;

function initFlashcards() {
	currentFCIndex = 0;
	isFlipped = false;
	renderFlashcard();
}

function renderFlashcard() {
	const item = contractionsData[currentFCIndex];
	document.getElementById('fcHanzi').innerText = item.hanzi;
	document.getElementById('fcPinyinBack').innerText = `${item.pinyin}`;
	document.getElementById('fcTrans').innerText = item.trans;
	document.getElementById('fcOrig').innerText = item.orig;
	document.getElementById('fcExp').innerText = item.exp;
	document.getElementById('fcProgress').innerText = `${currentFCIndex + 1} / ${contractionsData.length}`;

	isFlipped = false;
	document.getElementById('flashcard-inner').style.transform = 'rotateY(0deg)';
}

function flipFlashcard() {
	isFlipped = !isFlipped;
	const cardInner = document.getElementById('flashcard-inner');
	if (isFlipped) {
		cardInner.style.transform = 'rotateY(180deg)';
	} else {
		cardInner.style.transform = 'rotateY(0deg)';
	}
}

function nextFlashcard() {
	currentFCIndex = (currentFCIndex + 1) % contractionsData.length;
	renderFlashcard();
}

function prevFlashcard() {
	currentFCIndex = (currentFCIndex - 1 + contractionsData.length) % contractionsData.length;
	renderFlashcard();
}

function speakCurrentFlashcard() {
	const item = contractionsData[currentFCIndex];
	speak(item.hanzi);
}

// --- QUIZ & TREINO LOGIC ---
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;

function initQuiz() {
	quizQuestions = [...contractionsData].sort(() => 0.5 - Math.random()).slice(0, 10);
	currentQuizIndex = 0;
	quizScore = 0;
	renderQuizQuestion();
}

function renderQuizQuestion() {
	if (currentQuizIndex >= quizQuestions.length) {
		document.getElementById('quizCardBox').innerHTML = `
			<div class="text-center py-8 space-y-4">
				<i class="fa-solid fa-trophy text-amber-400 text-5xl"></i>
				<h2 class="text-xl font-bold text-slate-800">Quiz Concluído!</h2>
				<p class="text-slate-600">Sua pontuação final foi: <strong class="text-brand-600">${quizScore} / ${quizQuestions.length}</strong></p>
				<button class="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-2xl text-sm font-semibold shadow-sm transition inline-flex items-center gap-2 mx-auto" onclick="initQuiz()"><i class="fa-solid fa-rotate-right"></i> Jogar Novamente</button>
			</div>
		`;
		return;
	}

	const q = quizQuestions[currentQuizIndex];
	document.getElementById('quizCounter').innerText = `Questão ${currentQuizIndex + 1} de ${quizQuestions.length}`;
	document.getElementById('quizScore').innerText = quizScore;
	document.getElementById('quizQuestionHanzi').innerText = q.hanzi;
	document.getElementById('quizQuestionPinyin').innerText = q.pinyin;
	document.getElementById('quizNextBtn').classList.add('hidden');

	let options = [q.trans];
	while (options.length < 4) {
		let randomItem = contractionsData[Math.floor(Math.random() * contractionsData.length)];
		if (!options.includes(randomItem.trans)) {
			options.push(randomItem.trans);
		}
	}
	options.sort(() => 0.5 - Math.random());

	const optionsList = document.getElementById('quizOptionsList');
	optionsList.innerHTML = '';
	options.forEach(opt => {
		const btn = document.createElement('button');
		btn.className = "w-full text-left p-4 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-sm transition";
		btn.innerText = opt;
		btn.onclick = () => selectQuizOption(btn, opt, q.trans);
		optionsList.appendChild(btn);
	});
}

function selectQuizOption(selectedBtn, selectedVal, correctVal) {
	const allBtns = document.querySelectorAll('#quizOptionsList button');
	allBtns.forEach(b => b.disabled = true);

	if (selectedVal === correctVal) {
		selectedBtn.className = "w-full text-left p-4 rounded-2xl border border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold text-sm transition";
		quizScore++;
	} else {
		selectedBtn.className = "w-full text-left p-4 rounded-2xl border border-red-300 bg-red-50 text-red-800 font-semibold text-sm transition";
		allBtns.forEach(b => {
			if (b.innerText === correctVal) {
				b.className = "w-full text-left p-4 rounded-2xl border border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold text-sm transition";
			}
		});
	}

	document.getElementById('quizScore').innerText = quizScore;
	document.getElementById('quizNextBtn').classList.remove('hidden');
}

function nextQuizQuestion() {
	currentQuizIndex++;
	renderQuizQuestion();
}

// Alternar Favorito
function toggleFav(id, event) {
	event.stopPropagation();
	const index = favorites.indexOf(id);
	if (index > -1) {
		favorites.splice(index, 1);
	} else {
		favorites.push(id);
	}
	localStorage.setItem('mandarin_favs', JSON.stringify(favorites));
	updateFavCount();
	renderCards();
}

function updateFavCount() {
	document.getElementById('favCount').textContent = favorites.length;
}

// Trocar Categoria Ativa
function setCategory(cat) {
	currentCategory = cat;
	document.querySelectorAll('.cat-btn').forEach(btn => {
		if (btn.dataset.cat === cat) {
			btn.className = "cat-btn px-4 py-2 rounded-full border border-brand-500 bg-brand-600 text-white font-semibold whitespace-nowrap shadow-sm transition";
		} else {
			btn.className = "cat-btn px-4 py-2 rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 whitespace-nowrap transition";
		}
	});
	filterItems();
}

// Limpar Pesquisa
function clearSearch() {
	const input = document.getElementById('searchInput');
	input.value = '';
	document.getElementById('clearSearch').classList.add('hidden');
	filterItems();
}

function resetFilters() {
	clearSearch();
	setCategory('all');
}

// Filtrar e Renderizar os Cards
function filterItems() {
	const query = document.getElementById('searchInput').value.toLowerCase().trim();
	const clearBtn = document.getElementById('clearSearch');
	
	if (query.length > 0) {
		clearBtn.classList.remove('hidden');
	} else {
		clearBtn.classList.add('hidden');
	}

	const filtered = contractionsData.filter(item => {
		let matchCat = true;
		if (currentCategory === 'favs') {
			matchCat = favorites.includes(item.id);
		} else if (currentCategory === 'top20') {
			matchCat = item.id <= 20;
		} else if (currentCategory === 'top21-50') {
			matchCat = item.id >= 21 && item.id <= 50;
		} else if (currentCategory === 'top51-100') {
			matchCat = item.id >= 51 && item.id <= 100;
		} else if (currentCategory === 'fusion') {
			matchCat = item.tags.includes('fusion');
		} else if (currentCategory === 'erhua') {
			matchCat = item.tags.includes('erhua');
		}

		let matchQuery = true;
		if (query) {
			matchQuery = item.hanzi.toLowerCase().includes(query) ||
						 item.pinyin.toLowerCase().includes(query) ||
						 item.trans.toLowerCase().includes(query) ||
						 item.orig.toLowerCase().includes(query) ||
						 item.exp.toLowerCase().includes(query) ||
						 item.example.toLowerCase().includes(query);
		}

		return matchCat && matchQuery;
	});

	renderCards(filtered);
}

// Desenhar os Cards na Tela
function renderCards(items = contractionsData) {
	const grid = document.getElementById('cardsGrid');
	const emptyState = document.getElementById('emptyState');
	document.getElementById('totalCount').textContent = contractionsData.length;

	if (items.length === 0) {
		grid.innerHTML = '';
		emptyState.classList.remove('hidden');
		return;
	}

	emptyState.classList.add('hidden');

	grid.innerHTML = items.map(item => {
		const isFav = favorites.includes(item.id);
		
		return `
		<div class="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between card-hover relative overflow-hidden group">
			<!-- Topo do Card: Badge Ranking & Estrela -->
			<div class="flex items-center justify-between mb-3">
				<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${item.id <= 20 ? 'bg-red-50 text-brand-600 border border-red-100' : 'bg-slate-100 text-slate-600'}">
					#${item.id} ${item.id <= 20 ? '🔥 Top 20' : ''}
				</span>
				<button onclick="toggleFav(${item.id}, event)" class="p-1.5 text-slate-300 hover:text-amber-400 transition" title="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
					<i class="${isFav ? 'fa-solid text-amber-400' : 'fa-regular'} fa-star text-lg"></i>
				</button>
			</div>

			<!-- Ideograma Central + Áudio -->
			<div class="mb-4 text-center">
				<div class="inline-flex items-center justify-center gap-3 bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 w-full">
					<span class="font-chinese text-4xl sm:text-5xl font-bold text-slate-800 tracking-wide">${item.hanzi}</span>
					<button onclick="speak('${item.hanzi}')" class="w-10 h-10 bg-brand-600 hover:bg-brand-700 active:scale-95 text-white rounded-xl flex items-center justify-center shadow-md transition" title="Ouvir pronúncia">
						<i class="fa-solid fa-volume-high text-sm"></i>
					</button>
				</div>
				<div class="mt-2 text-sm font-semibold text-brand-600 tracking-wide">${item.pinyin}</div>
			</div>

			<!-- Tradução e Origem -->
			<div class="space-y-2 mb-4">
				<div class="text-base font-bold text-slate-800 leading-snug">
					${item.trans}
				</div>
				<div class="inline-block bg-amber-50 text-amber-800 text-xs px-2.5 py-1 rounded-md border border-amber-200/60 font-medium">
					<i class="fa-solid fa-arrow-right-arrow-left text-amber-600 mr-1"></i> Origem: <span class="font-chinese font-semibold">${item.orig}</span>
				</div>
			</div>

			<!-- Explicação & Exemplo -->
			<div class="pt-3 border-t border-slate-100 text-xs space-y-2 text-slate-600 flex-grow flex flex-col justify-end">
				<p class="leading-relaxed">
					<i class="fa-solid fa-circle-info text-slate-400 mr-1"></i> ${item.exp}
				</p>
				<div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-chinese text-slate-700 font-medium">
					${item.example}
				</div>
			</div>
		</div>
		`;
	}).join('');
}