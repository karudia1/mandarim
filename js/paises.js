   // Base de Dados Completa dos 100 Países por Continente
      const vocabulary = [
        // ÁSIA (27)
        {
          hanzi: "中国",
          pinyin: "Zhōngguó",
          pt: "China",
          cat: "asia",
          meaning: "中 (meio) + 国 (país)",
          breakdown: '"Reino do Meio"'
        },
        {
          hanzi: "日本",
          pinyin: "Rìběn",
          pt: "Japão",
          cat: "asia",
          meaning: "日 (sol) + 本 (origem)",
          breakdown: '"Terra do Sol Nascente"'
        },
        {
          hanzi: "韩国",
          pinyin: "Hánguó",
          pt: "Coreia do Sul",
          cat: "asia",
          meaning: "韩 (dinastia Han) + 国 (país)",
          breakdown: '"País Han"'
        },
        {
          hanzi: "朝鲜",
          pinyin: "Cháoxiǎn",
          pt: "Coreia do Norte",
          cat: "asia",
          meaning: "朝 (manhã) + 鲜 (fresco)",
          breakdown: 'De "Joseon"'
        },
        {
          hanzi: "越南",
          pinyin: "Yuènán",
          pt: "Vietnã",
          cat: "asia",
          meaning: "越 (Viet) + 南 (sul)",
          breakdown: '"Viet do Sul"'
        },
        {
          hanzi: "泰国",
          pinyin: "Tàiguó",
          pt: "Tailândia",
          cat: "asia",
          meaning: "泰 (pacífico) + 国 (país)",
          breakdown: '"País Pacífico"'
        },
        {
          hanzi: "马来西亚",
          pinyin: "Mǎláixīyà",
          pt: "Malásia",
          cat: "asia",
          meaning: "马 (cavalo) + 来 (vir) + 西 (oeste) + 亚 (Ásia)",
          breakdown: 'Fonético para "Malaysia"'
        },
        {
          hanzi: "新加坡",
          pinyin: "Xīnjiāpō",
          pt: "Singapura",
          cat: "asia",
          meaning: "新 (novo) + 加 (adicionar) + 坡 (encosta)",
          breakdown: '"New Addition Slope"'
        },
        {
          hanzi: "印度",
          pinyin: "Yìndù",
          pt: "Índia",
          cat: "asia",
          meaning: "印 (selo) + 度 (grau)",
          breakdown: 'Fonético para "India"'
        },
        {
          hanzi: "印度尼西亚",
          pinyin: "Yìndùníxīyà",
          pt: "Indonésia",
          cat: "asia",
          meaning: "印 (selo) + 尼 (freira) + 西 (oeste) + 亚 (Ásia)",
          breakdown: 'Fonético para "Indonesia"'
        },
        {
          hanzi: "菲律宾",
          pinyin: "Fēilǜbīn",
          pt: "Filipinas",
          cat: "asia",
          meaning: "菲 (luxuriante) + 律 (lei) + 宾 (convidado)",
          breakdown: 'Fonético para "Philippines"'
        },
        {
          hanzi: "巴基斯坦",
          pinyin: "Bājīsītǎn",
          pt: "Paquistão",
          cat: "asia",
          meaning: "巴 (esperança) + 基 (base) + 斯 (isto) + 坦 (plano)",
          breakdown: 'Fonético para "Pakistan"'
        },
        {
          hanzi: "孟加拉国",
          pinyin: "Mèngjiālāguó",
          pt: "Bangladesh",
          cat: "asia",
          meaning: "孟 (primeiro) + 加 (adicionar) + 拉 (puxar) + 国 (país)",
          breakdown: 'Fonético para "Bangladesh"'
        },
        {
          hanzi: "伊朗",
          pinyin: "Yīlǎng",
          pt: "Irã",
          cat: "asia",
          meaning: "伊 (ele/ela) + 朗 (brilhante)",
          breakdown: 'Fonético para "Iran"'
        },
        {
          hanzi: "伊拉克",
          pinyin: "Yīlākè",
          pt: "Iraque",
          cat: "asia",
          meaning: "伊 (ele/ela) + 拉 (puxar) + 克 (superar)",
          breakdown: 'Fonético para "Iraq"'
        },
        {
          hanzi: "以色列",
          pinyin: "Yǐsèliè",
          pt: "Israel",
          cat: "asia",
          meaning: "以 (com) + 色 (cor) + 列 (lista)",
          breakdown: 'Fonético para "Israel"'
        },
        {
          hanzi: "沙特阿拉伯",
          pinyin: "Shātè Ālābó",
          pt: "Arábia Saudita",
          cat: "asia",
          meaning: "沙 (areia) + 特 (especial) + 阿 (prefixo) + 拉 (puxar) + 伯 (tio)",
          breakdown: 'Fonético para "Saudi Arabia"'
        },
        {
          hanzi: "土耳其",
          pinyin: "Tǔ'ěrqí",
          pt: "Turquia",
          cat: "asia",
          meaning: "土 (terra) + 耳 (orelha) + 其 (seu/sua)",
          breakdown: 'Fonético para "Turkey"'
        },
        {
          hanzi: "阿富汗",
          pinyin: "Āfùhàn",
          pt: "Afeganistão",
          cat: "asia",
          meaning: "阿 (prefixo) + 富 (rico) + 汗 (suor)",
          breakdown: 'Fonético para "Afghanistan"'
        },
        {
          hanzi: "尼泊尔",
          pinyin: "Níbó'ěr",
          pt: "Nepal",
          cat: "asia",
          meaning: "尼 (freira) + 泊 (lago) + 尔 (você)",
          breakdown: 'Fonético para "Nepal"'
        },
        {
          hanzi: "斯里兰卡",
          pinyin: "Sīlǐlánkǎ",
          pt: "Sri Lanka",
          cat: "asia",
          meaning: "斯 (isto) + 里 (dentro) + 兰 (orquídea) + 卡 (cartão)",
          breakdown: 'Fonético para "Sri Lanka"'
        },
        {
          hanzi: "缅甸",
          pinyin: "Miǎndiàn",
          pt: "Mianmar",
          cat: "asia",
          meaning: "缅 (distante) + 甸 (campo)",
          breakdown: 'Fonético para "Myanmar"'
        },
        {
          hanzi: "老挝",
          pinyin: "Lǎowō",
          pt: "Laos",
          cat: "asia",
          meaning: "老 (velho) + 挝 (bater)",
          breakdown: 'Fonético para "Laos"'
        },
        {
          hanzi: "柬埔寨",
          pinyin: "Jiǎnpǔzhài",
          pt: "Camboja",
          cat: "asia",
          meaning: "柬 (cartão) + 埔 (porto) + 寨 (aldeia)",
          breakdown: 'Fonético para "Cambodia"'
        },
        {
          hanzi: "蒙古",
          pinyin: "Měnggǔ",
          pt: "Mongólia",
          cat: "asia",
          meaning: "蒙 (cobrir) + 古 (antigo)",
          breakdown: '"Mongolia" (termo histórico)'
        },
        {
          hanzi: "文莱",
          pinyin: "Wénlái",
          pt: "Brunei",
          cat: "asia",
          meaning: "文 (cultura) + 莱 (verduras)",
          breakdown: 'Fonético para "Brunei"'
        },
        {
          hanzi: "东帝汶",
          pinyin: "Dōngdìwèn",
          pt: "Timor-Leste",
          cat: "asia",
          meaning: "东 (leste) + 帝 (imperador) + 汶 (rio)",
          breakdown: '"East Timor" (literal)'
        },
        // EUROPA (25)
        {
          hanzi: "法国",
          pinyin: "Fǎguó",
          pt: "França",
          cat: "europa",
          meaning: "法 (lei) + 国 (país)",
          breakdown: 'Fonético de "France"'
        },
        {
          hanzi: "德国",
          pinyin: "Déguó",
          pt: "Alemanha",
          cat: "europa",
          meaning: "德 (virtude) + 国 (país)",
          breakdown: 'Fonético de "Deutschland"'
        },
        {
          hanzi: "意大利",
          pinyin: "Yìdàlì",
          pt: "Itália",
          cat: "europa",
          meaning: "意 (significado) + 大 (grande) + 利 (benefício)",
          breakdown: 'Fonético para "Italy"'
        },
        {
          hanzi: "英国",
          pinyin: "Yīngguó",
          pt: "Reino Unido / Inglaterra",
          cat: "europa",
          meaning: "英 (bravo) + 国 (país)",
          breakdown: 'Fonético de "England"'
        },
        {
          hanzi: "俄罗斯",
          pinyin: "Éluósī",
          pt: "Rússia",
          cat: "europa",
          meaning: "俄 (repentino) + 罗 (rede) + 斯 (isto)",
          breakdown: 'Fonético para "Russia"'
        },
        {
          hanzi: "西班牙",
          pinyin: "Xībānyá",
          pt: "Espanha",
          cat: "europa",
          meaning: "西 (oeste) + 班 (classe) + 牙 (dente)",
          breakdown: 'Fonético para "Spain"'
        },
        {
          hanzi: "葡萄牙",
          pinyin: "Pútáoyá",
          pt: "Portugal",
          cat: "europa",
          meaning: "葡 (uva) + 萄 (uva) + 牙 (dente)",
          breakdown: 'Fonético para "Portugal"'
        },
        {
          hanzi: "荷兰",
          pinyin: "Hélán",
          pt: "Holanda / Países Baixos",
          cat: "europa",
          meaning: "荷 (lótus) + 兰 (orquídea)",
          breakdown: 'Fonético para "Netherlands"'
        },
        {
          hanzi: "瑞典",
          pinyin: "Ruìdiǎn",
          pt: "Suécia",
          cat: "europa",
          meaning: "瑞 (auspicioso) + 典 (clássico)",
          breakdown: 'Fonético para "Sweden"'
        },
        {
          hanzi: "挪威",
          pinyin: "Nuówēi",
          pt: "Noruega",
          cat: "europa",
          meaning: "挪 (mover) + 威 (poder)",
          breakdown: 'Fonético para "Norway"'
        },
        {
          hanzi: "芬兰",
          pinyin: "Fēnlán",
          pt: "Finlândia",
          cat: "europa",
          meaning: "芬 (fragrância) + 兰 (orquídea)",
          breakdown: 'Fonético para "Finland"'
        },
        {
          hanzi: "丹麦",
          pinyin: "Dānmài",
          pt: "Dinamarca",
          cat: "europa",
          meaning: "丹 (vermelho) + 麦 (trigo)",
          breakdown: 'Fonético para "Denmark"'
        },
        {
          hanzi: "瑞士",
          pinyin: "Ruìshì",
          pt: "Suíça",
          cat: "europa",
          meaning: "瑞 (auspicioso) + 士 (erudito)",
          breakdown: 'Fonético para "Switzerland"'
        },
        {
          hanzi: "奥地利",
          pinyin: "Àodìlì",
          pt: "Áustria",
          cat: "europa",
          meaning: "奥 (profundo) + 地 (terra) + 利 (benefício)",
          breakdown: 'Fonético para "Austria"'
        },
        {
          hanzi: "希腊",
          pinyin: "Xīlà",
          pt: "Grécia",
          cat: "europa",
          meaning: "希 (esperança) + 腊 (dezembro)",
          breakdown: 'Fonético para "Greece"'
        },
        {
          hanzi: "比利时",
          pinyin: "Bǐlìshí",
          pt: "Bélgica",
          cat: "europa",
          meaning: "比 (comparar) + 利 (benefício) + 时 (tempo)",
          breakdown: 'Fonético para "Belgium"'
        },
        {
          hanzi: "波兰",
          pinyin: "Bōlán",
          pt: "Polônia",
          cat: "europa",
          meaning: "波 (onda) + 兰 (orquídea)",
          breakdown: 'Fonético para "Poland"'
        },
        {
          hanzi: "匈牙利",
          pinyin: "Xiōngyálì",
          pt: "Hungria",
          cat: "europa",
          meaning: "匈 (Húngaro) + 牙 (dente) + 利 (benefício)",
          breakdown: 'Fonético para "Hungary"'
        },
        {
          hanzi: "捷克",
          pinyin: "Jiékè",
          pt: "Chéquia / Rep. Tcheca",
          cat: "europa",
          meaning: "捷 (vitória) + 克 (superar)",
          breakdown: 'Fonético para "Czechia"'
        },
        {
          hanzi: "斯洛伐克",
          pinyin: "Sīluòfákè",
          pt: "Eslováquia",
          cat: "europa",
          meaning: "斯 (isto) + 洛 (rio) + 伐 (cortar) + 克 (superar)",
          breakdown: 'Fonético para "Slovakia"'
        },
        {
          hanzi: "克罗地亚",
          pinyin: "Kèluódìyà",
          pt: "Croácia",
          cat: "europa",
          meaning: "克 (superar) + 罗 (rede) + 地 (terra) + 亚 (Ásia)",
          breakdown: 'Fonético para "Croatia"'
        },
        {
          hanzi: "罗马尼亚",
          pinyin: "Luómǎníyà",
          pt: "Romênia",
          cat: "europa",
          meaning: "罗 (rede) + 马 (cavalo) + 尼 (freira) + 亚 (Ásia)",
          breakdown: 'Fonético para "Romania"'
        },
        {
          hanzi: "保加利亚",
          pinyin: "Bǎojiālìyà",
          pt: "Bulgária",
          cat: "europa",
          meaning: "保 (proteger) + 加 (adicionar) + 利 (benefício) + 亚 (Ásia)",
          breakdown: 'Fonético para "Bulgaria"'
        },
        {
          hanzi: "塞尔维亚",
          pinyin: "Sài'ěrwéiyà",
          pt: "Sérvia",
          cat: "europa",
          meaning: "塞 (bloquear) + 尔 (você) + 维 (manter) + 亚 (Ásia)",
          breakdown: 'Fonético para "Serbia"'
        },
        {
          hanzi: "乌克兰",
          pinyin: "Wūkèlán",
          pt: "Ucrânia",
          cat: "europa",
          meaning: "乌 (corvo) + 克 (superar) + 兰 (orquídea)",
          breakdown: 'Fonético para "Ukraine"'
        },
        // ÁFRICA (20)
        {
          hanzi: "埃及",
          pinyin: "Āijí",
          pt: "Egito",
          cat: "africa",
          meaning: "埃 (poeira) + 及 (alcançar)",
          breakdown: 'Fonético para "Egypt"'
        },
        {
          hanzi: "南非",
          pinyin: "Nánfēi",
          pt: "África do Sul",
          cat: "africa",
          meaning: "南 (sul) + 非 (África)",
          breakdown: '"South Africa" (literal)'
        },
        {
          hanzi: "肯尼亚",
          pinyin: "Kěnníyà",
          pt: "Quênia",
          cat: "africa",
          meaning: "肯 (concordar) + 尼 (freira) + 亚 (Ásia)",
          breakdown: 'Fonético para "Kenya"'
        },
        {
          hanzi: "尼日利亚",
          pinyin: "Nírìlìyà",
          pt: "Nigéria",
          cat: "africa",
          meaning: "尼 (freira) + 日 (sol) + 利 (benefício) + 亚 (Ásia)",
          breakdown: 'Fonético para "Nigeria"'
        },
        {
          hanzi: "摩洛哥",
          pinyin: "Móluògē",
          pt: "Marrocos",
          cat: "africa",
          meaning: "摩 (esfregar) + 洛 (rio) + 哥 (irmão)",
          breakdown: 'Fonético para "Morocco"'
        },
        {
          hanzi: "阿尔及利亚",
          pinyin: "Ā'ěrjílìyà",
          pt: "Argélia",
          cat: "africa",
          meaning: "阿 (prefixo) + 尔 (você) + 及 (alcançar) + 利 (benefício) + 亚 (Ásia)",
          breakdown: 'Fonético para "Algeria"'
        },
        {
          hanzi: "埃塞俄比亚",
          pinyin: "Āisài'ébǐyà",
          pt: "Etiópia",
          cat: "africa",
          meaning: "埃 (poeira) + 塞 (bloquear) + 俄 (Rússia) + 比 (comparar) + 亚 (Ásia)",
          breakdown: 'Fonético para "Ethiopia"'
        },
        {
          hanzi: "加纳",
          pinyin: "Jiānà",
          pt: "Gana",
          cat: "africa",
          meaning: "加 (adicionar) + 纳 (aceitar)",
          breakdown: 'Fonético para "Ghana"'
        },
        {
          hanzi: "坦桑尼亚",
          pinyin: "Tǎnsāngníyà",
          pt: "Tanzânia",
          cat: "africa",
          meaning: "坦 (plano) + 桑 (amora) + 尼 (freira) + 亚 (Ásia)",
          breakdown: 'Fonético para "Tanzania"'
        },
        {
          hanzi: "安哥拉",
          pinyin: "Āngēlā",
          pt: "Angola",
          cat: "africa",
          meaning: "安 (paz) + 哥 (irmão) + 拉 (puxar)",
          breakdown: 'Fonético para "Angola"'
        },
        {
          hanzi: "苏丹",
          pinyin: "Sūdān",
          pt: "Sudão",
          cat: "africa",
          meaning: "苏 (reviver) + 丹 (vermelho)",
          breakdown: 'Fonético para "Sudan"'
        },
        {
          hanzi: "索马里",
          pinyin: "Suǒmǎlǐ",
          pt: "Somália",
          cat: "africa",
          meaning: "索 (corda) + 马 (cavalo) + 里 (dentro)",
          breakdown: 'Fonético para "Somalia"'
        },
        {
          hanzi: "刚果（金）",
          pinyin: "Gāngguǒ (Jīn)",
          pt: "Rep. Dem. do Congo",
          cat: "africa",
          meaning: "刚 (forte) + 果 (fruta) + 金 (ouro)",
          breakdown: "República Democrática do Congo"
        },
        {
          hanzi: "刚果（布）",
          pinyin: "Gāngguǒ (Bù)",
          pt: "República do Congo",
          cat: "africa",
          meaning: "刚 (forte) + 果 (fruta) + 布 (tecido)",
          breakdown: "República do Congo"
        },
        {
          hanzi: "喀麦隆",
          pinyin: "Kāmàilóng",
          pt: "Camarões",
          cat: "africa",
          meaning: "喀 (som) + 麦 (trigo) + 隆 (próspero)",
          breakdown: 'Fonético para "Cameroon"'
        },
        {
          hanzi: "科特迪瓦",
          pinyin: "Kētèdíwǎ",
          pt: "Costa do Marfim",
          cat: "africa",
          meaning: "科 (ciência) + 特 (especial) + 迪 (guiar) + 瓦 (telha)",
          breakdown: 'Fonético para "Côte d\'Ivoire"'
        },
        {
          hanzi: "塞内加尔",
          pinyin: "Sàinèijiā'ěr",
          pt: "Senegal",
          cat: "africa",
          meaning: "塞 (bloquear) + 内 (dentro) + 加 (adicionar) + 尔 (você)",
          breakdown: 'Fonético para "Senegal"'
        },
        {
          hanzi: "津巴布韦",
          pinyin: "Jīnbābùwéi",
          pt: "Zimbábue",
          cat: "africa",
          meaning: "津 (balsa) + 巴 (esperança) + 布 (tecido) + 韦 (couro)",
          breakdown: 'Fonético para "Zimbabwe"'
        },
        {
          hanzi: "赞比亚",
          pinyin: "Zànbǐyà",
          pt: "Zâmbia",
          cat: "africa",
          meaning: "赞 (louvor) + 比 (comparar) + 亚 (Ásia)",
          breakdown: 'Fonético para "Zambia"'
        },
        {
          hanzi: "马达加斯加",
          pinyin: "Mǎdájiāsījiā",
          pt: "Madagascar",
          cat: "africa",
          meaning: "马 (cavalo) + 达 (chegar) + 加 (adicionar) + 斯 (isto) + 加 (adicionar)",
          breakdown: 'Fonético para "Madagascar"'
        },
        // AMÉRICA DO NORTE (10)
        {
          hanzi: "美国",
          pinyin: "Měiguó",
          pt: "Estados Unidos",
          cat: "americanorte",
          meaning: "美 (bonito) + 国 (país)",
          breakdown: 'Fonético de "America"'
        },
        {
          hanzi: "加拿大",
          pinyin: "Jiānádà",
          pt: "Canadá",
          cat: "americanorte",
          meaning: "加 (adicionar) + 拿 (pegar) + 大 (grande)",
          breakdown: 'Fonético para "Canada"'
        },
        {
          hanzi: "墨西哥",
          pinyin: "Mòxīgē",
          pt: "México",
          cat: "americanorte",
          meaning: "墨 (tinta) + 西 (oeste) + 哥 (irmão)",
          breakdown: 'Fonético para "Mexico"'
        },
        {
          hanzi: "古巴",
          pinyin: "Gǔbā",
          pt: "Cuba",
          cat: "americanorte",
          meaning: "古 (antigo) + 巴 (esperança)",
          breakdown: 'Fonético para "Cuba"'
        },
        {
          hanzi: "牙买加",
          pinyin: "Yámǎijiā",
          pt: "Jamaica",
          cat: "americanorte",
          meaning: "牙 (dente) + 买 (comprar) + 加 (adicionar)",
          breakdown: 'Fonético para "Jamaica"'
        },
        {
          hanzi: "巴哈马",
          pinyin: "Bāhāmǎ",
          pt: "Bahamas",
          cat: "americanorte",
          meaning: "巴 (esperança) + 哈 (rir) + 马 (cavalo)",
          breakdown: 'Fonético para "Bahamas"'
        },
        {
          hanzi: "海地",
          pinyin: "Hǎidì",
          pt: "Haiti",
          cat: "americanorte",
          meaning: "海 (mar) + 地 (terra)",
          breakdown: 'Fonético para "Haiti"'
        },
        {
          hanzi: "多米尼加",
          pinyin: "Duōmǐníjiā",
          pt: "República Dominicana",
          cat: "americanorte",
          meaning: "多 (muitos) + 米 (arroz) + 尼 (freira) + 加 (adicionar)",
          breakdown: "República Dominicana"
        },
        {
          hanzi: "哥斯达黎加",
          pinyin: "Gēsīdálíjiā",
          pt: "Costa Rica",
          cat: "americanorte",
          meaning: "哥 (irmão) + 斯 (isto) + 达 (chegar) + 黎 (preto) + 加 (adicionar)",
          breakdown: 'Fonético para "Costa Rica"'
        },
        {
          hanzi: "巴拿马",
          pinyin: "Bānámǎ",
          pt: "Panamá",
          cat: "americanorte",
          meaning: "巴 (esperança) + 拿 (pegar) + 马 (cavalo)",
          breakdown: 'Fonético para "Panama"'
        },
        // AMÉRICA DO SUL (10)
        {
          hanzi: "巴西",
          pinyin: "Bāxī",
          pt: "Brasil",
          cat: "americasul",
          meaning: "巴 (esperança) + 西 (oeste)",
          breakdown: 'Fonético para "Brasil"'
        },
        {
          hanzi: "阿根廷",
          pinyin: "Āgēntíng",
          pt: "Argentina",
          cat: "americasul",
          meaning: "阿 (prefixo) + 根 (raiz) + 廷 (corte)",
          breakdown: 'Fonético para "Argentina"'
        },
        {
          hanzi: "智利",
          pinyin: "Zhìlì",
          pt: "Chile",
          cat: "americasul",
          meaning: "智 (sabedoria) + 利 (benefício)",
          breakdown: 'Fonético para "Chile"'
        },
        {
          hanzi: "哥伦比亚",
          pinyin: "Gēlúnbǐyà",
          pt: "Colômbia",
          cat: "americasul",
          meaning: "哥 (irmão) + 伦 (ética) + 比 (comparar) + 亚 (Ásia)",
          breakdown: 'Fonético para "Colombia"'
        },
        {
          hanzi: "秘鲁",
          pinyin: "Bìlǔ",
          pt: "Peru",
          cat: "americasul",
          meaning: "秘 (segredo) + 鲁 (bruto)",
          breakdown: 'Fonético para "Peru"'
        },
        {
          hanzi: "委内瑞拉",
          pinyin: "Wěinèiruìlā",
          pt: "Venezuela",
          cat: "americasul",
          meaning: "委 (comitê) + 内 (dentro) + 瑞 (auspicioso) + 拉 (puxar)",
          breakdown: 'Fonético para "Venezuela"'
        },
        {
          hanzi: "厄瓜多尔",
          pinyin: "Èguāduō'ěr",
          pt: "Equador",
          cat: "americasul",
          meaning: "厄 (adversidade) + 瓜 (melão) + 多 (muitos) + 尔 (você)",
          breakdown: 'Fonético para "Ecuador"'
        },
        {
          hanzi: "玻利维亚",
          pinyin: "Bōlìwéiyà",
          pt: "Bolívia",
          cat: "americasul",
          meaning: "玻 (vidro) + 利 (benefício) + 维 (manter) + 亚 (Ásia)",
          breakdown: 'Fonético para "Bolivia"'
        },
        {
          hanzi: "巴拉圭",
          pinyin: "Bālāguī",
          pt: "Paraguai",
          cat: "americasul",
          meaning: "巴 (esperança) + 拉 (puxar) + 圭 (tabuleta de jade)",
          breakdown: 'Fonético para "Paraguay"'
        },
        {
          hanzi: "乌拉圭",
          pinyin: "Wūlāguī",
          pt: "Uruguai",
          cat: "americasul",
          meaning: "乌 (corvo) + 拉 (puxar) + 圭 (tabuleta de jade)",
          breakdown: 'Fonético para "Uruguay"'
        },
        // OCEANIA (5)
        {
          hanzi: "澳大利亚",
          pinyin: "Àodàlìyà",
          pt: "Austrália",
          cat: "oceania",
          meaning: "澳 (baía) + 大 (grande) + 利 (benefício) + 亚 (Ásia)",
          breakdown: 'Fonético para "Australia"'
        },
        {
          hanzi: "新西兰",
          pinyin: "Xīnxīlán",
          pt: "Nova Zelândia",
          cat: "oceania",
          meaning: "新 (novo) + 西 (oeste) + 兰 (orquídea)",
          breakdown: 'Fonético para "New Zealand"'
        },
        {
          hanzi: "斐济",
          pinyin: "Fěijì",
          pt: "Fiji",
          cat: "oceania",
          meaning: "斐 (elegante) + 济 (ajuda)",
          breakdown: 'Fonético para "Fiji"'
        },
        {
          hanzi: "巴布亚新几内亚",
          pinyin: "Bābùyà Xīnjǐnèiyà",
          pt: "Papua Nova Guiné",
          cat: "oceania",
          meaning: "巴 (esperança) + 布 + 亚 + 新 + 几 + 内 + 亚",
          breakdown: "Papua Nova Guiné"
        },
        {
          hanzi: "萨摩亚",
          pinyin: "Sàmóyà",
          pt: "Samoa",
          cat: "oceania",
          meaning: "萨 (termo budista) + 摩 (esfregar) + 亚 (Ásia)",
          breakdown: 'Fonético para "Samoa"'
        }
      ];
      // Mapeamento das categorias para exibição elegante nas badges
      const categoryNames = {
        asia: "Ásia",
        europa: "Europa",
        africa: "África",
        americanorte: "América do Norte",
        americasul: "América do Sul",
        oceania: "Oceania"
      };
      let currentSpeed = 1;
      let activeCategory = 'todas';
      let showOnlyStarred = false;
      let starredItems = new Set();
      // Renderização Inicial Dinâmica da Grade
      function renderVocabularyCards() {
        const grid = document.getElementById('cardsGrid');
        grid.innerHTML = '';
        vocabulary.forEach((item, index) => {
          const card = document.createElement('div');
          card.className = 'card';
          card.setAttribute('data-category', item.cat);
          card.setAttribute('data-index', index);
          card.innerHTML = `
                    <div>
                        <div class="card-header">
                            <span class="category-badge">${categoryNames[item.cat]}</span>
                            <i class="${starredItems.has(index) ? 'fas active' : 'far'} fa-star star-icon" onclick="toggleStar(event, ${index})"></i>
                        </div>
                        <div class="card-body">
                            <div class="hanzi-row">
                                <span class="hanzi">${item.hanzi}</span>
                                <button class="audio-btn" onclick="speakText('${item.hanzi}')"><i class="fas fa-volume-up"></i></button>
                            </div>
                            <div class="pinyin">${item.pinyin}</div>
                            <div class="translation">${item.pt}</div>
                            <div class="etymology">
                                <span class="meaning">${item.meaning}</span>
                                <span class="breakdown">${item.breakdown}</span>
                            </div>
                        </div>
                    </div>
                `;
          grid.appendChild(card);
        });
      }
      // Gestão de Vistas (Abas do Cabeçalho)
      function switchView(viewName) {
        document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
        document.querySelectorAll('.header-btn').forEach(btn => btn.classList.remove('active'));
        if (viewName === 'vocab') {
          document.getElementById('viewVocab').classList.add('active');
          document.getElementById('btnVocab').classList.add('active');
        } else if (viewName === 'flashcards') {
          document.getElementById('viewFlashcards').classList.add('active');
          document.getElementById('btnFlashcard').classList.add('active');
          updateCardContent();
        } else if (viewName === 'quiz') {
          document.getElementById('viewQuiz').classList.add('active');
          document.getElementById('btnQuiz').classList.add('active');
          initQuiz();
        }
      }
      // Função de Áudio TTS via Web Speech API
      function speakText(text) {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'zh-CN';
          utterance.rate = currentSpeed;
          window.speechSynthesis.speak(utterance);
        } else {
          alert('O seu navegador não suporta reprodução de áudio.');
        }
      }
      // Toggle Favoritos
      function toggleStar(event, index) {
        event.stopPropagation();
        if (starredItems.has(index)) {
          starredItems.delete(index);
        } else {
          starredItems.add(index);
        }
        updateStarCount();
        renderVocabularyCards();
        filterCards();
      }

      function updateStarCount() {
        document.getElementById('starCount').innerText = starredItems.size;
      }
      // Filtro em Tempo Real
      function filterCards() {
        const term = document.getElementById('searchInput').value.toLowerCase();
        const cards = document.querySelectorAll('#cardsGrid .card');
        cards.forEach(card => {
          const index = parseInt(card.getAttribute('data-index'));
          const item = vocabulary[index];
          const matchesSearch = item.hanzi.toLowerCase().includes(term) ||
            item.pinyin.toLowerCase().includes(term) ||
            item.pt.toLowerCase().includes(term) ||
            item.meaning.toLowerCase().includes(term) ||
            item.breakdown.toLowerCase().includes(term);
          const matchesCategory = activeCategory === 'todas' || item.cat === activeCategory;
          const matchesStar = !showOnlyStarred || starredItems.has(index);
          if (matchesSearch && matchesCategory && matchesStar) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      }
      document.getElementById('searchInput').addEventListener('input', filterCards);
      document.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          activeCategory = pill.getAttribute('data-category');
          filterCards();
        });
      });
      const btnStarFilter = document.getElementById('btnStarFilter');
      btnStarFilter.addEventListener('click', () => {
        showOnlyStarred = !showOnlyStarred;
        btnStarFilter.style.backgroundColor = showOnlyStarred ? '#fff3cd' : '#fff';
        btnStarFilter.style.borderColor = showOnlyStarred ? '#ffc107' : 'var(--border-color)';
        filterCards();
      });
      document.querySelectorAll('.speed-options span').forEach(span => {
        span.addEventListener('click', (e) => {
          document.querySelectorAll('.speed-options span').forEach(s => s.classList.remove('active'));
          span.classList.add('active');
          currentSpeed = parseFloat(span.getAttribute('data-speed'));
        });
      });
      // --- Lógica de Flashcards ---
      let currentFCIndex = 0;

      function updateCardContent() {
        const card = vocabulary[currentFCIndex];
        document.getElementById('frontHanzi').innerText = card.hanzi;
        document.getElementById('backPinyin').innerText = card.pinyin;
        document.getElementById('backTranslation').innerText = card.pt;
        document.getElementById('backEtymology').innerText = `${card.meaning} - ${card.breakdown}`;
        document.getElementById('cardCounter').innerText = `Cartão ${currentFCIndex + 1} de ${vocabulary.length}`;
        document.getElementById('flashcardElement').classList.remove('flipped');
      }

      function flipCard() {
        document.getElementById('flashcardElement').classList.toggle('flipped');
      }

      function nextCard() {
        currentFCIndex = (currentFCIndex + 1) % vocabulary.length;
        updateCardContent();
      }

      function prevCard() {
        currentFCIndex = (currentFCIndex - 1 + vocabulary.length) % vocabulary.length;
        updateCardContent();
      }
      // --- Lógica de Quiz & Treino ---
      let currentQuizIndex = 0;
      let quizScore = 0;
      let currentQuizQuestions = [];
      const totalQuizQuestions = 10;

      function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
      }

      function initQuiz() {
        currentQuizQuestions = shuffle([...vocabulary]).slice(0, totalQuizQuestions);
        currentQuizIndex = 0;
        quizScore = 0;
        document.getElementById('currentScore').innerText = quizScore;
        document.getElementById('quizCardBox').style.display = 'block';
        document.getElementById('resultsBox').style.display = 'none';
        loadQuizQuestion();
      }

      function loadQuizQuestion() {
        const q = currentQuizQuestions[currentQuizIndex];
        document.getElementById('questionCounter').innerText = `Pergunta ${currentQuizIndex + 1} de ${totalQuizQuestions}`;
        document.getElementById('targetHanzi').innerText = q.hanzi;
        setTimeout(() => speakText(q.hanzi), 300);
        let wrongOptions = vocabulary.filter(item => item.pt !== q.pt);
        wrongOptions = shuffle(wrongOptions).slice(0, 3);
        let options = shuffle([q, ...wrongOptions]);
        const grid = document.getElementById('optionsGrid');
        grid.innerHTML = '';
        options.forEach(opt => {
          const btn = document.createElement('button');
          btn.className = 'option-btn';
          btn.innerText = opt.pt;
          btn.onclick = () => selectQuizAnswer(btn, opt.pt === q.pt);
          grid.appendChild(btn);
        });
        document.getElementById('nextBtn').style.display = 'none';
      }

      function selectQuizAnswer(selectedBtn, isCorrect) {
        const buttons = document.querySelectorAll('.options-grid .option-btn');
        buttons.forEach(btn => btn.disabled = true);
        const q = currentQuizQuestions[currentQuizIndex];
        if (isCorrect) {
          selectedBtn.classList.add('correct');
          quizScore += 10;
          document.getElementById('currentScore').innerText = quizScore;
        } else {
          selectedBtn.classList.add('wrong');
          buttons.forEach(btn => {
            if (btn.innerText === q.pt) {
              btn.classList.add('correct');
            }
          });
        }
        document.getElementById('nextBtn').style.display = 'inline-block';
      }

      function nextQuizQuestion() {
        currentQuizIndex++;
        if (currentQuizIndex < totalQuizQuestions) {
          loadQuizQuestion();
        } else {
          showQuizResults();
        }
      }

      function showQuizResults() {
        document.getElementById('quizCardBox').style.display = 'none';
        document.getElementById('resultsBox').style.display = 'block';
        const correctCount = quizScore / 10;
        document.getElementById('finalScoreText').innerText = `Acertou ${correctCount} de ${totalQuizQuestions} perguntas (${quizScore} pontos).`;
      }
      // Inicialização
      renderVocabularyCards();
      updateCardContent();
 