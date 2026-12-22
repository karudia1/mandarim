 
// ================= BASE DE DADOS DOS 100 FLASHCARDS =================
const tonsData = [
	// Bloco 1: Pares Mínimos (01 a 15)
	{ id: "01", blockTitle: "Bloco 1: Pares Mínimos (Questões 01 a 15)", tag: "Par Mínimo", pinyinPrompt: "ma", promptHtml: 'Qual é o tom para <strong>"Mãe"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "mā", hanzi: "妈", pronuncia: '🔊 Pronúncia: "mã" (voz alta e contínua)', meaning: "Mãe" },
	{ id: "02", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ma", promptHtml: 'Qual é o tom para <strong>"Cânhamo / Linho"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "má", hanzi: "麻", pronuncia: '🔊 Pronúncia: "má?" (como quem pergunta "Hã?")', meaning: "Cânhamo / Linho" },
	{ id: "03", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ma", promptHtml: 'Qual é o tom para <strong>"Cavalo"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "mǎ", hanzi: "马", pronuncia: '🔊 Pronúncia: "mǎ" (desce e sobe forte)', meaning: "Cavalo" },
	{ id: "04", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ma", promptHtml: 'Qual é o tom para <strong>"Xingar"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "mà", hanzi: "骂", pronuncia: '🔊 Pronúncia: "mà!" (como um comando seco)', meaning: "Xingar" },
	{ id: "05", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ma", promptHtml: 'Partícula interrogativa no fim da frase', badgeText: "Tom Neutro (5º)", badgeClass: "tom-neutro", bgClass: "tom-neutro-bg", pinyin: "ma", hanzi: "吗", pronuncia: '🔊 Pronúncia: "ma" (curto e sem força)', meaning: "Partícula de pergunta" },
	{ id: "06", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ba", promptHtml: 'Qual é o tom para <strong>"Oito (8)"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "bā", hanzi: "八", pronuncia: '🔊 Pronúncia: "bã" (contínuo e agudo)', meaning: "Oito (8)" },
	{ id: "07", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ba", promptHtml: 'Qual é o tom para <strong>"Arrancar / Puxar"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "bá", hanzi: "拔", pronuncia: '🔊 Pronúncia: "bá?" (tom de dúvida)', meaning: "Arrancar / Puxar" },
	{ id: "08", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ba", promptHtml: 'Qual é o tom para <strong>"Segurar"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "bǎ", hanzi: "把", pronuncia: '🔊 Pronúncia: "bǎ" (fundo e encorpado)', meaning: "Segurar / Partícula" },
	{ id: "09", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ba", promptHtml: 'Qual é o tom para <strong>"Pai"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "bà", hanzi: "爸", pronuncia: '🔊 Pronúncia: "bà!" (forte para baixo)', meaning: "Pai (bàba)" },
	{ id: "10", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "ba", promptHtml: 'Partícula de sugestão (ex: Vamos!)', badgeText: "Tom Neutro (5º)", badgeClass: "tom-neutro", bgClass: "tom-neutro-bg", pinyin: "ba", hanzi: "吧", pronuncia: '🔊 Pronúncia: "ba" (suave e rápido)', meaning: "Partícula de sugestão" },
	{ id: "11", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "mi", promptHtml: 'Qual é o tom para <strong>"Fã / Perdido"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "mí", hanzi: "迷", pronuncia: '🔊 Pronúncia: "mí?" (subindo)', meaning: "Fã / Perdido" },
	{ id: "12", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "mi", promptHtml: 'Qual é o tom para <strong>"Arroz"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "mǐ", hanzi: "米", pronuncia: '🔊 Pronúncia: "mǐ" (curva longa)', meaning: "Arroz" },
	{ id: "13", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "mi", promptHtml: 'Qual é o tom para <strong>"Mel / Secreto"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "mì", hanzi: "蜜", pronuncia: '🔊 Pronúncia: "mì!" (seco e curto)', meaning: "Mel / Secreto" },
	{ id: "14", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "fa", promptHtml: 'Qual é o tom para <strong>"Enviar / Emitir"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "fā", hanzi: "发", pronuncia: '🔊 Pronúncia: "fã" (reto e esticado)', meaning: "Enviar / Emitir" },
	{ id: "15", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "fa", promptHtml: 'Qual é o tom para <strong>"Lei / Método"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "fǎ", hanzi: "法", pronuncia: '🔊 Pronúncia: "fǎ" (fundo)', meaning: "Lei / Método" },

	// Bloco 2: Combinações de Tons (16 a 30)
	{ id: "16", blockTitle: "Bloco 2: Combinações de Tons (Questões 16 a 30)", tag: "Combinação", pinyinPrompt: "feiji", promptHtml: 'Tons para <strong>"Avião"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "fēijī", hanzi: "飞机", pronuncia: '🔊 Pronúncia: "fēi-jī" (ambos altos e retos)', meaning: "Avião" },
	{ id: "17", blockTitle: "", tag: "Combinação", pinyinPrompt: "bingxiang", promptHtml: 'Tons para <strong>"Geladeira"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "bīngxiāng", hanzi: "冰箱", pronuncia: '🔊 Pronúncia: "bīng-xiāng" (vozes planas)', meaning: "Geladeira" },
	{ id: "18", blockTitle: "", tag: "Combinação", pinyinPrompt: "danxin", promptHtml: 'Tons para <strong>"Preocupar-se"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "dānxīn", hanzi: "担心", pronuncia: '🔊 Pronúncia: "dān-xīn" (contínuos)', meaning: "Preocupar-se" },
	{ id: "19", blockTitle: "", tag: "Combinação", pinyinPrompt: "Zhongguo", promptHtml: 'Tons para <strong>"China"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-2">2º</span>', bgClass: "", pinyin: "Zhōngguó", hanzi: "中国", pronuncia: '🔊 Pronúncia: "Zhōng-guó" (reto + sobe)', meaning: "China" },
	{ id: "20", blockTitle: "", tag: "Combinação", pinyinPrompt: "shangren", promptHtml: 'Tons para <strong>"Comerciante"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-2">2º</span>', bgClass: "", pinyin: "shāngrén", hanzi: "商人", pronuncia: '🔊 Pronúncia: "shāng-rén" (reto + sobe)', meaning: "Comerciante" },
	{ id: "21", blockTitle: "", tag: "Combinação", pinyinPrompt: "jingli", promptHtml: 'Tons para <strong>"Gerente"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "jīnglǐ", hanzi: "经理", pronuncia: '🔊 Pronúncia: "jīng-lǐ" (reto + curva baixa)', meaning: "Gerente" },
	{ id: "22", blockTitle: "", tag: "Combinação", pinyinPrompt: "shangpin", promptHtml: 'Tons para <strong>"Produto / Mercadoria"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "shāngpǐn", hanzi: "商品", pronuncia: '🔊 Pronúncia: "shāng-pǐn" (reto + curva)', meaning: "Produto" },
	{ id: "23", blockTitle: "", tag: "Combinação", pinyinPrompt: "shudian", promptHtml: 'Tons para <strong>"Livraria"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "shūdiàn", hanzi: "书店", pronuncia: '🔊 Pronúncia: "shū-diàn" (reto + desce forte)', meaning: "Livraria" },
	{ id: "24", blockTitle: "", tag: "Combinação", pinyinPrompt: "tingjian", promptHtml: 'Tons para <strong>"Ouvir / Escutar"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "tīngjiàn", hanzi: "听见", pronuncia: '🔊 Pronúncia: "tīng-jiàn" (reto + desce)', meaning: "Ouvir" },
	{ id: "25", blockTitle: "", tag: "Combinação", pinyinPrompt: "yinhang", promptHtml: 'Tons para <strong>"Banco"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-2">2º</span>', bgClass: "", pinyin: "yínháng", hanzi: "银行", pronuncia: '🔊 Pronúncia: "yín-háng" (duplo ascendente)', meaning: "Banco" },
	{ id: "26", blockTitle: "", tag: "Combinação", pinyinPrompt: "xuexiao", promptHtml: 'Tons para <strong>"Escola"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "xuéxiào", hanzi: "学校", pronuncia: '🔊 Pronúncia: "xué-xiào" (sobe + desce)', meaning: "Escola" },
	{ id: "27", blockTitle: "", tag: "Combinação", pinyinPrompt: "shijian", promptHtml: 'Tons para <strong>"Prática"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "shíjiàn", hanzi: "实践", pronuncia: '🔊 Pronúncia: "shí-jiàn" (sobe + desce)', meaning: "Prática" },
	{ id: "28", blockTitle: "", tag: "Combinação", pinyinPrompt: "paobu", promptHtml: 'Tons para <strong>"Correr"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "pǎobù", hanzi: "跑步", pronuncia: '🔊 Pronúncia: "pǎo-bù" (curva + desce)', meaning: "Correr" },
	{ id: "29", blockTitle: "", tag: "Combinação", pinyinPrompt: "wufan", promptHtml: 'Tons para <strong>"Almoço"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "wǔfàn", hanzi: "午饭", pronuncia: '🔊 Pronúncia: "wǔ-fàn" (curva + desce)', meaning: "Almoço" },
	{ id: "30", blockTitle: "", tag: "Combinação", pinyinPrompt: "haokan", promptHtml: 'Tons para <strong>"Bonito"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "hǎokàn", hanzi: "好看", pronuncia: '🔊 Pronúncia: "hǎo-kàn" (curva + desce)', meaning: "Bonito" },

	// Bloco 3: Frases Cotidianas (31 a 40)
	{ id: "31", blockTitle: "Bloco 3: Frases Cotidianas (Questões 31 a 40)", tag: "Frase", pinyinPrompt: "Ni hao", promptHtml: 'Tons escritos e falados de <strong>"Olá"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "Nǐ hǎo", hanzi: "你好", pronuncia: '🔊 Fala-se: "Ní hǎo" (sandhi tonal)', meaning: "Olá" },
	{ id: "32", blockTitle: "", tag: "Frase", pinyinPrompt: "Xie xie", promptHtml: 'Tons de <strong>"Obrigado"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-neutro">Neutro</span>', bgClass: "", pinyin: "Xièxie", hanzi: "谢谢", pronuncia: '🔊 Pronúncia: "Xiè-xie" (forte + fraco)', meaning: "Obrigado" },
	{ id: "33", blockTitle: "", tag: "Frase", pinyinPrompt: "Zai jian", promptHtml: 'Tons de <strong>"Tchau / Adeus"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "Zàijiàn", hanzi: "再见", pronuncia: '🔊 Pronúncia: "Zài-jiàn" (dupla queda seca)', meaning: "Tchau / Adeus" },
	{ id: "34", blockTitle: "", tag: "Frase", pinyinPrompt: "Qing wen", promptHtml: 'Tons de <strong>"Com licença"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "Qǐng wèn", hanzi: "请问", pronuncia: '🔊 Pronúncia: "Qǐng-wèn"', meaning: "Com licença" },
	{ id: "35", blockTitle: "", tag: "Frase", pinyinPrompt: "Bu keqi", promptHtml: 'Tons de <strong>"De nada"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-4">4º</span> + <span class="badge tom-neutro">N</span>', bgClass: "", pinyin: "Bú kèqi", hanzi: "不客气", pronuncia: '🔊 Pronúncia: "Bú-kè-qi"', meaning: "De nada" },
	{ id: "36", blockTitle: "", tag: "Frase", pinyinPrompt: "Baxi ren", promptHtml: 'Tons de <strong>"Brasileiro"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span> + <span class="badge tom-2">2º</span>', bgClass: "", pinyin: "Bāxī rén", hanzi: "巴西人", pronuncia: '🔊 Pronúncia: "Bā-xī-rén"', meaning: "Brasileiro" },
	{ id: "37", blockTitle: "", tag: "Frase", pinyinPrompt: "Shenme", promptHtml: 'Tons de <strong>"O quê?"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-neutro">Neutro</span>', bgClass: "", pinyin: "shénme", hanzi: "什么", pronuncia: '🔊 Pronúncia: "shén-me"', meaning: "O quê?" },
	{ id: "38", blockTitle: "", tag: "Frase", pinyinPrompt: "Zhi dao", promptHtml: 'Tons de <strong>"Saber / Conhecer"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "zhīdào", hanzi: "知道", pronuncia: '🔊 Pronúncia: "zhī-dào"', meaning: "Saber" },
	{ id: "39", blockTitle: "", tag: "Frase", pinyinPrompt: "Tai gui le", promptHtml: 'Tons de <strong>"Muito caro!"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-4">4º</span> + <span class="badge tom-neutro">N</span>', bgClass: "", pinyin: "Tài guì le", hanzi: "太贵了", pronuncia: '🔊 Pronúncia: "Tài-guì-le"', meaning: "Muito caro!" },
	{ id: "40", blockTitle: "", tag: "Frase", pinyinPrompt: "Mingtian jian", promptHtml: 'Tons de <strong>"Até amanhã"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "Míngtiān jiàn", hanzi: "明天见", pronuncia: '🔊 Pronúncia: "Míng-tiān-jiàn"', meaning: "Até amanhã" },

	// Bloco 4: Autoavaliação (41 a 50)
	{ id: "41", blockTitle: "Bloco 4: Desafio de Autoavaliação (Questões 41 a 50)", tag: "Desafio", pinyinPrompt: "Shui", promptHtml: 'Qual é o tom para <strong>"Água"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "shuǐ", hanzi: "水", pronuncia: '🔊 Pronúncia: "shuǐ" (curvo)', meaning: "Água" },
	{ id: "42", blockTitle: "", tag: "Desafio", pinyinPrompt: "Cha", promptHtml: 'Qual é o tom para <strong>"Chá"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "chá", hanzi: "茶", pronuncia: '🔊 Pronúncia: "chá?" (subindo)', meaning: "Chá" },
	{ id: "43", blockTitle: "", tag: "Desafio", pinyinPrompt: "Cai", promptHtml: 'Qual é o tom para <strong>"Comida / Prato"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "cài", hanzi: "菜", pronuncia: '🔊 Pronúncia: "cài!" (forte para baixo)', meaning: "Comida / Prato" },
	{ id: "44", blockTitle: "", tag: "Desafio", pinyinPrompt: "Shuo", promptHtml: 'Qual é o tom para <strong>"Falar / Dizer"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "shuō", hanzi: "说", pronuncia: '🔊 Pronúncia: "shuō" (reto)', meaning: "Falar / Dizer" },
	{ id: "45", blockTitle: "", tag: "Desafio", pinyinPrompt: "Kan", promptHtml: 'Qual é o tom para <strong>"Olhar / Ler"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "kàn", hanzi: "看", pronuncia: '🔊 Pronúncia: "kàn!" (seco)', meaning: "Olhar / Ler" },
	{ id: "46", blockTitle: "", tag: "Desafio", pinyinPrompt: "Mai", promptHtml: 'Qual é o tom para <strong>"Comprar"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "mǎi", hanzi: "买", pronuncia: '🔊 Pronúncia: "mǎi"', meaning: "Comprar" },
	{ id: "47", blockTitle: "", tag: "Desafio", pinyinPrompt: "Mai", promptHtml: 'Qual é o tom para <strong>"Vender"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "mài", hanzi: "卖", pronuncia: '🔊 Pronúncia: "mài!"', meaning: "Vender" },
	{ id: "48", blockTitle: "", tag: "Desafio", pinyinPrompt: "Chi", promptHtml: 'Qual é o tom para <strong>"Comer"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "chī", hanzi: "吃", pronuncia: '🔊 Pronúncia: "chī"', meaning: "Comer" },
	{ id: "49", blockTitle: "", tag: "Desafio", pinyinPrompt: "He", promptHtml: 'Qual é o tom para <strong>"Beber"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "hē", hanzi: "喝", pronuncia: '🔊 Pronúncia: "hē"', meaning: "Beber" },
	{ id: "50", blockTitle: "", tag: "Desafio", pinyinPrompt: "Ai", promptHtml: 'Qual é o tom para <strong>"Amor / Amar"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "ài", hanzi: "爱", pronuncia: '🔊 Pronúncia: "ài!"', meaning: "Amor / Amar" },

	// Bloco 5: Prática Extra (51 a 72)
	{ id: "51", blockTitle: "Bloco 5: Prática Extra e Vocabulário Cotidiano (Questões 51 a 72)", tag: "Desafio", pinyinPrompt: "Dian", promptHtml: 'Qual é o tom para <strong>"Hora / Ponto"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "diǎn", hanzi: "点", pronuncia: '🔊 Pronúncia: "diǎn"', meaning: "Hora / Ponto" },
	{ id: "52", blockTitle: "", tag: "Desafio", pinyinPrompt: "Guo", promptHtml: 'Qual é o tom para <strong>"País / Nação"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "guó", hanzi: "国", pronuncia: '🔊 Pronúncia: "guó?"', meaning: "País / Nação" },
	{ id: "53", blockTitle: "", tag: "Desafio", pinyinPrompt: "Ting", promptHtml: 'Qual é o tom para <strong>"Ouvir / Escutar"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "tīng", hanzi: "听", pronuncia: '🔊 Pronúncia: "tīng"', meaning: "Ouvir / Escutar" },
	{ id: "54", blockTitle: "", tag: "Desafio", pinyinPrompt: "Xue", promptHtml: 'Qual é o tom para <strong>"Estudar / Aprender"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "xué", hanzi: "学", pronuncia: '🔊 Pronúncia: "xué?"', meaning: "Estudar / Aprender" },
	{ id: "55", blockTitle: "", tag: "Desafio", pinyinPrompt: "Xiang", promptHtml: 'Qual é o tom para <strong>"Querer / Pensar"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "xiǎng", hanzi: "想", pronuncia: '🔊 Pronúncia: "xiǎng"', meaning: "Querer / Pensar" },
	{ id: "56", blockTitle: "", tag: "Desafio", pinyinPrompt: "Qu", promptHtml: 'Qual é o tom para <strong>"Ir"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "qù", hanzi: "去", pronuncia: '🔊 Pronúncia: "qù!"', meaning: "Ir" },
	{ id: "57", blockTitle: "", tag: "Desafio", pinyinPrompt: "Lai", promptHtml: 'Qual é o tom para <strong>"Vir"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "lái", hanzi: "来", pronuncia: '🔊 Pronúncia: "lái?"', meaning: "Vir" },
	{ id: "58", blockTitle: "", tag: "Desafio", pinyinPrompt: "Zuo", promptHtml: 'Qual é o tom para <strong>"Fazer / Trabalhar"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "zuò", hanzi: "做", pronuncia: '🔊 Pronúncia: "zuò!"', meaning: "Fazer" },
	{ id: "59", blockTitle: "", tag: "Desafio", pinyinPrompt: "Zhu", promptHtml: 'Qual é o tom para <strong>"Morar / Viver"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "zhù", hanzi: "住", pronuncia: '🔊 Pronúncia: "zhù!"', meaning: "Morar / Viver" },
	{ id: "60", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "lu", promptHtml: 'Qual é o tom para <strong>"Estrada / Rua"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "lù", hanzi: "路", pronuncia: '🔊 Pronúncia: "lù!"', meaning: "Estrada / Rua" },
	{ id: "61", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "shu", promptHtml: 'Qual é o tom para <strong>"Livro"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "shū", hanzi: "书", pronuncia: '🔊 Pronúncia: "shū"', meaning: "Livro" },
	{ id: "62", blockTitle: "", tag: "Par Mínimo", pinyinPrompt: "shu", promptHtml: 'Qual é o tom para <strong>"Árvore"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "shù", hanzi: "树", pronuncia: '🔊 Pronúncia: "shù!"', meaning: "Árvore" },
	{ id: "63", blockTitle: "", tag: "Combinação", pinyinPrompt: "dongtian", promptHtml: 'Tons para <strong>"Inverno"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "dōngtiān", hanzi: "冬天", pronuncia: '🔊 Pronúncia: "dōng-tiān"', meaning: "Inverno" },
	{ id: "64", blockTitle: "", tag: "Combinação", pinyinPrompt: "laoshi", promptHtml: 'Tons para <strong>"Professor(a)"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "lǎoshī", hanzi: "老师", pronuncia: '🔊 Pronúncia: "lǎo-shī"', meaning: "Professor(a)" },
	{ id: "65", blockTitle: "", tag: "Combinação", pinyinPrompt: "pengyou", promptHtml: 'Tons para <strong>"Amigo(a)"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-neutro">Neutro</span>', bgClass: "", pinyin: "péngyou", hanzi: "朋友", pronuncia: '🔊 Pronúncia: "péng-you"', meaning: "Amigo(a)" },
	{ id: "66", blockTitle: "", tag: "Combinação", pinyinPrompt: "xihuan", promptHtml: 'Tons para <strong>"Gostar"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-neutro">Neutro</span>', bgClass: "", pinyin: "xǐhuan", hanzi: "喜欢", pronuncia: '🔊 Pronúncia: "xǐ-huan"', meaning: "Gostar" },
	{ id: "67", blockTitle: "", tag: "Combinação", pinyinPrompt: "gaoxing", promptHtml: 'Tons para <strong>"Feliz / Contente"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "gāoxìng", hanzi: "高兴", pronuncia: '🔊 Pronúncia: "gāo-xìng"', meaning: "Feliz / Contente" },
	{ id: "68", blockTitle: "", tag: "Combinação", pinyinPrompt: "piaoliang", promptHtml: 'Tons para <strong>"Bonito(a) / Lindo(a)"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-neutro">Neutro</span>', bgClass: "", pinyin: "piàoliang", hanzi: "漂亮", pronuncia: '🔊 Pronúncia: "piào-liang"', meaning: "Bonito(a)" },
	{ id: "69", blockTitle: "", tag: "Frase", pinyinPrompt: "Wo hen hao", promptHtml: 'Tons de <strong>"Eu estou muito bem"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-3">3º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "Wǒ hěn hǎo", hanzi: "我很好", pronuncia: '🔊 Fala-se: "Wǒ hén hǎo"', meaning: "Eu estou muito bem" },
	{ id: "70", blockTitle: "", tag: "Frase", pinyinPrompt: "Ting bu dong", promptHtml: 'Tons de <strong>"Não entendo ouvindo"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-neutro">N</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "Tīng bu dǒng", hanzi: "听不懂", pronuncia: '🔊 Pronúncia: "Tīng-bu-dǒng"', meaning: "Não entendo ouvindo" },
	{ id: "71", blockTitle: "", tag: "Frase", pinyinPrompt: "Zai nar", promptHtml: 'Tons de <strong>"Onde fica?"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "Zài nǎr", hanzi: "在哪儿", pronuncia: '🔊 Pronúncia: "Zài-nǎr"', meaning: "Onde fica?" },
	{ id: "72", blockTitle: "", tag: "Frase", pinyinPrompt: "Hanyu", promptHtml: 'Tons de <strong>"Língua Chinesa (Mandarim)"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "Hànyǔ", hanzi: "汉语", pronuncia: '🔊 Pronúncia: "Hàn-yǔ"', meaning: "Mandarim / Chinês" },

	// Bloco 6: Avançado e Vocabulário Adicional (73 a 100)
	{ id: "73", blockTitle: "Bloco 6: Vocabulário Avançado e Prática (Questões 73 a 100)", tag: "Avançado", pinyinPrompt: "jiao", promptHtml: 'Qual é o tom para <strong>"Pé / Perna"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "jiǎo", hanzi: "脚", pronuncia: '🔊 Pronúncia: "jiǎo"', meaning: "Pé / Perna" },
	{ id: "74", blockTitle: "", tag: "Avançado", pinyinPrompt: "shou", promptHtml: 'Qual é o tom para <strong>"Mão"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "shǒu", hanzi: "手", pronuncia: '🔊 Pronúncia: "shǒu"', meaning: "Mão" },
	{ id: "75", blockTitle: "", tag: "Avançado", pinyinPrompt: "tou", promptHtml: 'Qual é o tom para <strong>"Cabeça"</strong>?', badgeText: "2º Tom (Ascendente)", badgeClass: "tom-2", bgClass: "tom-2-bg", pinyin: "tóu", hanzi: "头", pronuncia: '🔊 Pronúncia: "tóu?"', meaning: "Cabeça" },
	{ id: "76", blockTitle: "", tag: "Avançado", pinyinPrompt: "diannao", promptHtml: 'Tons para <strong>"Computador"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "diànnǎo", hanzi: "电脑", pronuncia: '🔊 Pronúncia: "diàn-nǎo"', meaning: "Computador" },
	{ id: "77", blockTitle: "", tag: "Avançado", pinyinPrompt: "shouji", promptHtml: 'Tons para <strong>"Celular"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "shǒujī", hanzi: "手机", pronuncia: '🔊 Pronúncia: "shǒu-jī"', meaning: "Celular" },
	{ id: "78", blockTitle: "", tag: "Avançado", pinyinPrompt: "yisheng", promptHtml: 'Tons para <strong>"Médico(a)"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "yīshēng", hanzi: "医生", pronuncia: '🔊 Pronúncia: "yī-shēng"', meaning: "Médico(a)" },
	{ id: "79", blockTitle: "", tag: "Avançado", pinyinPrompt: "gongzuo", promptHtml: 'Tons para <strong>"Trabalho / Emprego"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "gōngzuò", hanzi: "工作", pronuncia: '🔊 Pronúncia: "gōng-zuò"', meaning: "Trabalho" },
	{ id: "80", blockTitle: "", tag: "Avançado", pinyinPrompt: "tianqi", promptHtml: 'Tons para <strong>"Clima / Tempo"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "tiānqì", hanzi: "天气", pronuncia: '🔊 Pronúncia: "tiān-qì"', meaning: "Clima / Tempo" },
	{ id: "81", blockTitle: "", tag: "Avançado", pinyinPrompt: "re", promptHtml: 'Qual é o tom para <strong>"Quente"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "rè", hanzi: "热", pronuncia: '🔊 Pronúncia: "rè!"', meaning: "Quente" },
	{ id: "82", blockTitle: "", tag: "Avançado", pinyinPrompt: "leng", promptHtml: 'Qual é o tom para <strong>"Frio"</strong>?', badgeText: "3º Tom (Curva em V)", badgeClass: "tom-3", bgClass: "tom-3-bg", pinyin: "lěng", hanzi: "冷", pronuncia: '🔊 Pronúncia: "lěng"', meaning: "Frio" },
	{ id: "83", blockTitle: "", tag: "Avançado", pinyinPrompt: "pijiu", promptHtml: 'Tons para <strong>"Cerveja"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "píjiǔ", hanzi: "啤酒", pronuncia: '🔊 Pronúncia: "pí-jiǔ"', meaning: "Cerveja" },
	{ id: "84", blockTitle: "", tag: "Avançado", pinyinPrompt: "shuiguo", promptHtml: 'Tons para <strong>"Fruta"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "shuǐguǒ", hanzi: "水果", pronuncia: '🔊 Pronúncia: "shuí-guǒ"', meaning: "Fruta" },
	{ id: "85", blockTitle: "", tag: "Avançado", pinyinPrompt: "mifan", promptHtml: 'Tons para <strong>"Arroz cozido"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "mǐfàn", hanzi: "米饭", pronuncia: '🔊 Pronúncia: "mǐ-fàn"', meaning: "Arroz cozido" },
	{ id: "86", blockTitle: "", tag: "Avançado", pinyinPrompt: "niunai", promptHtml: 'Tons para <strong>"Leite"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "niúnǎi", hanzi: "牛奶", pronuncia: '🔊 Pronúncia: "niú-nǎi"', meaning: "Leite" },
	{ id: "87", blockTitle: "", tag: "Avançado", pinyinPrompt: "kafei", promptHtml: 'Tons para <strong>"Café"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "kāfēi", hanzi: "咖啡", pronuncia: '🔊 Pronúncia: "kā-fēi"', meaning: "Café" },
	{ id: "88", blockTitle: "", tag: "Avançado", pinyinPrompt: "che", promptHtml: 'Qual é o tom para <strong>"Carro / Veículo"</strong>?', badgeText: "1º Tom (Plano)", badgeClass: "tom-1", bgClass: "tom-1-bg", pinyin: "chē", hanzi: "车", pronuncia: '🔊 Pronúncia: "chē"', meaning: "Carro" },
	{ id: "89", blockTitle: "", tag: "Avançado", pinyinPrompt: "huoche", promptHtml: 'Tons para <strong>"Trem"</strong>', badgeHtml: '<span class="badge tom-3">3º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "huǒchē", hanzi: "火车", pronuncia: '🔊 Pronúncia: "huǒ-chē"', meaning: "Trem" },
	{ id: "90", blockTitle: "", tag: "Avançado", pinyinPrompt: "jichang", promptHtml: 'Tons para <strong>"Aeroporto"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "jīchǎng", hanzi: "机场", pronuncia: '🔊 Pronúncia: "jī-chǎng"', meaning: "Aeroporto" },
	{ id: "91", blockTitle: "", tag: "Avançado", pinyinPrompt: "fanguan", promptHtml: 'Tons para <strong>"Restaurante"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-3">3º</span>', bgClass: "", pinyin: "fànguǎn", hanzi: "饭馆", pronuncia: '🔊 Pronúncia: "fàn-guǎn"', meaning: "Restaurante" },
	{ id: "92", blockTitle: "", tag: "Avançado", pinyinPrompt: "yiyuan", promptHtml: 'Tons para <strong>"Hospital"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "yīyuàn", hanzi: "医院", pronuncia: '🔊 Pronúncia: "yī-yuàn"', meaning: "Hospital" },
	{ id: "93", blockTitle: "", tag: "Avançado", pinyinPrompt: "chaoshi", promptHtml: 'Tons para <strong>"Supermercado"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-4">4º</span>', bgClass: "", pinyin: "chāoshì", hanzi: "超市", pronuncia: '🔊 Pronúncia: "chāo-shì"', meaning: "Supermercado" },
	{ id: "94", blockTitle: "", tag: "Avançado", pinyinPrompt: "fangjian", promptHtml: 'Tons para <strong>"Quarto / Sala"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "fángjiān", hanzi: "房间", pronuncia: '🔊 Pronúncia: "fáng-jiān"', meaning: "Quarto" },
	{ id: "95", blockTitle: "", tag: "Avançado", pinyinPrompt: "jintian", promptHtml: 'Tons para <strong>"Hoje"</strong>', badgeHtml: '<span class="badge tom-1">1º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "jīntiān", hanzi: "今天", pronuncia: '🔊 Pronúncia: "jīn-tiān"', meaning: "Hoje" },
	{ id: "96", blockTitle: "", tag: "Avançado", pinyinPrompt: "mingtian", promptHtml: 'Tons para <strong>"Amanhã"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "míngtiān", hanzi: "明天", pronuncia: '🔊 Pronúncia: "míng-tiān"', meaning: "Amanhã" },
	{ id: "97", blockTitle: "", tag: "Avançado", pinyinPrompt: "zuotian", promptHtml: 'Tons para <strong>"Ontem"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-1">1º</span>', bgClass: "", pinyin: "zuótiān", hanzi: "昨天", pronuncia: '🔊 Pronúncia: "zuó-tiān"', meaning: "Ontem" },
	{ id: "98", blockTitle: "", tag: "Avançado", pinyinPrompt: "qunian", promptHtml: 'Tons para <strong>"Ano passado"</strong>', badgeHtml: '<span class="badge tom-4">4º</span> + <span class="badge tom-2">2º</span>', bgClass: "", pinyin: "qùnián", hanzi: "去年", pronuncia: '🔊 Pronúncia: "qù-nián"', meaning: "Ano passado" },
	{ id: "99", blockTitle: "", tag: "Avançado", pinyinPrompt: "huitou", promptHtml: 'Tons para <strong>"Voltar / Mais tarde"</strong>', badgeHtml: '<span class="badge tom-2">2º</span> + <span class="badge tom-2">2º</span>', bgClass: "", pinyin: "huítóu", hanzi: "回头", pronuncia: '🔊 Pronúncia: "huí-tóu"', meaning: "Voltar / Mais tarde" },
	{ id: "100", blockTitle: "", tag: "Avançado", pinyinPrompt: "kuai", promptHtml: 'Qual é o tom para <strong>"Rápido / Feliz"</strong>?', badgeText: "4º Tom (Queda)", badgeClass: "tom-4", bgClass: "tom-4-bg", pinyin: "kuài", hanzi: "快", pronuncia: '🔊 Pronúncia: "kuài!"', meaning: "Rápido / Veloz" }
];

// Estado global da aplicação
let currentSpeed = 1.0;
let favorites = JSON.parse(localStorage.getItem('mandarin_favorites')) || [];
let showOnlyFavorites = false;

// ================= FUNÇÃO DE SÍNTESE DE VOZ (ÁUDIO) =================
function speakText(text) {
	if (!('speechSynthesis' in window)) {
		alert('Seu navegador não suporta reprodução de áudio.');
		return;
	}
	window.speechSynthesis.cancel();
	const utterance = new SpeechSynthesisUtterance(text);
	utterance.lang = 'zh-CN';
	utterance.rate = currentSpeed;
	
	const voices = window.speechSynthesis.getVoices();
	const zhVoice = voices.find(v => v.lang.includes('zh-CN') || v.lang.includes('zh'));
	if (zhVoice) utterance.voice = zhVoice;

	window.speechSynthesis.speak(utterance);
}

if ('speechSynthesis' in window) {
	window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ================= RENDERIZAR OS CARTÕES =================
function renderCards(filterText = '') {
	const mainContainer = document.getElementById('mainContainer');
	mainContainer.innerHTML = '';

	let currentSection = null;
	let currentGrid = null;
	let visibleCount = 0;

	const normalizedFilter = filterText.toLowerCase().trim();

	tonsData.forEach(item => {
		// Filtro de Busca
		const matchesSearch = 
			item.hanzi.toLowerCase().includes(normalizedFilter) ||
			item.pinyin.toLowerCase().includes(normalizedFilter) ||
			item.meaning.toLowerCase().includes(normalizedFilter) ||
			item.id.includes(normalizedFilter);

		// Filtro de Favoritos
		const isFav = favorites.includes(item.id);
		const matchesFavorite = !showOnlyFavorites || isFav;

		if (matchesSearch && matchesFavorite) {
			visibleCount++;

			// Cria nova seção/bloco se houver título definido
			if (item.blockTitle) {
				currentSection = document.createElement('section');
				const h2 = document.createElement('h2');
				h2.textContent = item.blockTitle;
				currentSection.appendChild(h2);

				currentGrid = document.createElement('div');
				currentGrid.className = 'flashcard-grid';
				currentSection.appendChild(currentGrid);

				mainContainer.appendChild(currentSection);
			} else if (!currentGrid && mainContainer.children.length === 0) {
				// Caso a busca filtre o primeiro item do bloco e precise criar o container inicial
				currentSection = document.createElement('section');
				currentGrid = document.createElement('div');
				currentGrid.className = 'flashcard-grid';
				currentSection.appendChild(currentGrid);
				mainContainer.appendChild(currentSection);
			}

			let badgeHtmlContent = item.badgeHtml ? item.badgeHtml : `<span class="badge ${item.badgeClass}">${item.badgeText}</span>`;

			const cardDiv = document.createElement('div');
			cardDiv.className = 'flashcard';
			cardDiv.setAttribute('tabindex', '0');

			cardDiv.innerHTML = `
				<button class="card-star-btn ${isFav ? 'favorited' : ''}" onclick="event.stopPropagation(); toggleFavorite('${item.id}');" title="Favoritar">
					<i class="fas fa-star"></i>
				</button>
				<div class="flashcard-inner">
					<div class="flashcard-front">
						<span class="tag">#${item.id} &bull; ${item.tag}</span>
						<h3>${item.pinyinPrompt}</h3>
						<p class="prompt">${item.promptHtml}</p>
					</div>
					<div class="flashcard-back ${item.bgClass}">
						${badgeHtmlContent}
						<div class="pinyin">${item.pinyin}</div>
						<div class="hanzi">${item.hanzi}</div>
						<button class="card-audio-btn" onclick="event.stopPropagation(); speakText('${item.hanzi}');" title="Ouvir áudio">
							<i class="fas fa-volume-up"></i>
						</button>
						<p class="pronuncia">${item.pronuncia}</p>
						<p class="meaning">${item.meaning}</p>
					</div>
				</div>
			`;

			if (currentGrid) {
				currentGrid.appendChild(cardDiv);
			}
		}
	});

	if (visibleCount === 0) {
		mainContainer.innerHTML = `<div style="text-align: center; padding: 40px; color: var(--text-sub);">Nenhum flashcard encontrado.</div>`;
	}

	updateStarCount();
}

// ================= GERENCIAR FAVORITOS =================
function toggleFavorite(id) {
	const index = favorites.indexOf(id);
	if (index > -1) {
		favorites.splice(index, 1);
	} else {
		favorites.push(id);
	}
	localStorage.setItem('mandarin_favorites', JSON.stringify(favorites));
	
	// Re-renderiza mantendo a busca atual
	const searchInput = document.getElementById('searchInput');
	renderCards(searchInput.value);
}

function updateStarCount() {
	document.getElementById('starCount').textContent = favorites.length;
}

// ================= CONFIGURAR EVENT LISTENERS DA BARRA =================
document.addEventListener('DOMContentLoaded', () => {
	renderCards();

	const searchInput = document.getElementById('searchInput');
	searchInput.addEventListener('input', (e) => {
		renderCards(e.target.value);
	});

	const speedOptions = document.querySelectorAll('#speedOptions span');
	speedOptions.forEach(span => {
		span.addEventListener('click', () => {
			speedOptions.forEach(s => s.classList.remove('active'));
			span.classList.add('active');
			currentSpeed = parseFloat(span.getAttribute('data-speed'));
		});
	});

	const btnStarFilter = document.getElementById('btnStarFilter');
	btnStarFilter.addEventListener('click', () => {
		showOnlyFavorites = !showOnlyFavorites;
		if (showOnlyFavorites) {
			btnStarFilter.classList.add('active-filter');
		} else {
			btnStarFilter.classList.remove('active-filter');
		}
		renderCards(searchInput.value);
	});
});