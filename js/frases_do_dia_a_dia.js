 const categories = [
            { id: 'all', name: 'Todas', icon: 'fa-globe' },
            { id: 'greetings', name: '1. Saudações e Educação', icon: 'fa-hand-wave' },
            { id: 'self_intro', name: '2. Apresentação Pessoal', icon: 'fa-user-check' },
            { id: 'restaurant', name: '3. Restaurante e Comida', icon: 'fa-utensils' },
            { id: 'shopping', name: '4. Compras e Preços', icon: 'fa-bag-shopping' },
            { id: 'directions', name: '5. Direções e Transporte', icon: 'fa-compass' },
            { id: 'emergency', name: '6. Emergência e Saúde', icon: 'fa-kit-medical' },
            { id: 'smalltalk', name: '7. Conversa do Dia a Dia', icon: 'fa-comments' },
            { id: 'clarifications', name: '8. Dúvidas e Expressões', icon: 'fa-circle-question' }
        ];

        const phrasesData = [
            // 1. Saudações e Educação (Greetings & Politeness)
            {
                id: 1,
                category: 'greetings',
                hanzi: '你好!',
                pinyin: 'nǐ hǎo',
                translation: 'Olá!',
                literal: '你 (você) + 好 (bom)',
                dica: 'A saudação mais comum e básica em mandarim.'
            },           
            {
                id: 2,
                category: 'greetings',
                hanzi: '早上好!',
                pinyin: 'zǎo shang hǎo',
                translation: 'Bom dia!',
                literal: '早上 (manhã) + 好 (bom)',
                dica: 'Você também pode dizer apenas 早 (zǎo) entre amigos!'
            },
            {
                id: 3,
                category: 'greetings',
                hanzi: '下午好!',
                pinyin: 'xià wǔ hǎo',
                translation: 'Boa tarde!',
                literal: '下午 (tarde) + 好 (bom)',
                dica: 'Usado para saudações durante a tarde.'
            },
            {
                id: 4,
                category: 'greetings',
                hanzi: '晚上好!',
                pinyin: 'wǎn shang hǎo',
                translation: 'Boa noite! (ao chegar/cumprimentar)',
                literal: '晚上 (noite) + 好 (bom)',
                dica: 'Usado ao chegar a um local no período da noite.'
            },
            {
                id: 5,
                category: 'greetings',
                hanzi: '晚安!',
                pinyin: 'wǎn ān',
                translation: 'Boa noite! (ao se despedir / ir dormir)',
                literal: '晚 (noite) + 安 (paz/tranquilidade)',
                dica: 'Equivalente a desejos de "durma bem".'
            },
            {
                id: 6,
                category: 'greetings',
                hanzi: '再见!',
                pinyin: 'zài jiàn',
                translation: 'Tchau! / Até logo!',
                literal: '再 (de novo) + 见 (ver)',
                dica: 'Significa literalmente "ver de novo".'
            },
            {
                id: 7,
                category: 'greetings',
                hanzi: '明天见!',
                pinyin: 'míng tiān jiàn',
                translation: 'Até amanhã!',
                literal: '明天 (amanhã) + 见 (ver)',
                dica: 'Usado ao se despedir de alguém que verá no dia seguinte.'
            },
            {
                id: 8,
                category: 'greetings',
                hanzi: '你好吗？',
                pinyin: 'nǐ hǎo ma?',
                translation: 'Como você está?',
                literal: '你好 (olá) + 吗 (partícula interrogativa)',
                dica: 'A partícula 吗 no final transforma uma afirmação em pergunta.'
            },
            {
                id: 9,
                category: 'greetings',
                hanzi: '我很好，谢谢!',
                pinyin: 'wǒ hěn hǎo, xiè xie',
                translation: 'Eu estou muito bem, obrigado(a)!',
                literal: '我 (eu) + 很 (muito) + 好 (bem) + 谢谢 (obrigado)',
                dica: 'Muito comum como resposta a 你好吗.'
            },
            {
                id: 10,
                category: 'greetings',
                hanzi: '谢谢!',
                pinyin: 'xiè xie',
                translation: 'Obrigado(a)!',
                literal: 'Repetição do caractere 谢 (agradecer)',
                dica: 'Pode ser enfatizado como 多谢 (duō xiè) - muito obrigado.'
            },
            {
                id: 11,
                category: 'greetings',
                hanzi: '不客气!',
                pinyin: 'bú kè qi',
                translation: 'De nada! / Por nada!',
                literal: '不 (não) + 客气 (cerimonioso/formal)',
                dica: 'Tradução literal: "Não seja cerimonioso".'
            },
            {
                id: 12,
                category: 'greetings',
                hanzi: '对不起!',
                pinyin: 'duì bu qǐ',
                translation: 'Desculpe! / Perdão!',
                literal: 'Expressão fixa para desculpas sérias',
                dica: 'Use para pedir desculpas sinceras.'
            },
            {
                id: 13,
                category: 'greetings',
                hanzi: '没关系!',
                pinyin: 'méi guān xi',
                translation: 'Sem problemas! / Não foi nada!',
                literal: '没 (não ter) + 关系 (relação/importância)',
                dica: 'Resposta padrão quando alguém lhe pede desculpas.'
            },
            {
                id: 14,
                category: 'greetings',
                hanzi: '不好意思!',
                pinyin: 'bù hǎo yì si',
                translation: 'Com licença! / Desculpe! (leve)',
                literal: '不好 (não bom) + 意思 (significado/intenção)',
                dica: 'Perfeito para chamar atenção, esbarrar em alguém ou pedir passagem.'
            },
            // NOVAS INCLUSÕES EM SAUDAÇÕES
            {
                id: 15,
                category: 'greetings',
                hanzi: '多谢',
                pinyin: 'duō xiè',
                translation: 'Muito obrigado(a)',
                literal: '多 (muito) + 谢 (agradecer)',
                dica: 'Expressão direta de agradecimento informal e muito comum.'
            },
            {
                id: 16,
                category: 'greetings',
                hanzi: '没事儿',
                pinyin: 'méi shì r',
                translation: 'Não há de quê / Tudo bem / De nada',
                literal: '没 (não ter) + 事 (assunto/problema)',
                dica: 'Muito usado no dia a dia como "de nada" ou "sem problemas".'
            },
            {
                id: 17,
                category: 'greetings',
                hanzi: '应该的',
                pinyin: 'yīng gāi de',
                translation: 'É o meu dever / Por nada',
                literal: '应该 (dever/obrigação) + 的 (partícula)',
                dica: 'Forma cortês de responder quando alguém lhe agradece por um favor.'
            },
            {
                id: 18,
                category: 'greetings',
                hanzi: '欢迎',
                pinyin: 'huān yíng',
                translation: 'Bem-vindo(a)',
                literal: '欢 (alegre) + 迎 (receber)',
                dica: 'Usado para saudar a chegada de alguém a uma casa, loja ou país.'
            },

            // 2. Apresentação Pessoal (Self-Introduction)
			{
				id: 19,
                category: 'self_intro',
                hanzi: '你叫什么名字？',
                pinyin: 'nǐ jiào shén me míng zi?',
                translation: 'Qual é o seu nome?',
                literal: '你 (você) + 叫 (chama) + 什么 (qual/o que) + 名字 (nome)',
                dica: 'Pergunta padrão para saber o nome de alguém.'
            },
            {
                id: 20,
                category: 'self_intro',
                hanzi: '我叫...',
                pinyin: 'wǒ jiào...',
                translation: 'Meu nome é...',
                literal: '我 (eu) + 叫 (chamar-se)',
                dica: 'Exemplo: 我叫 Ana (Meu nome é Ana).'
            },
            {
                id: 21,
                category: 'self_intro',
                hanzi: '你是哪国人？',
                pinyin: 'nǐ shì nǎ guó rén?',
                translation: 'De que país você é?',
                literal: '你 (você) + 是 (ser) + 哪 (qual) + 国 (país) + 人 (pessoa)',
                dica: 'Pergunta para saber a nacionalidade de alguém.'
            },
            {
                id: 22,
                category: 'self_intro',
                hanzi: '我是巴西人!',
                pinyin: 'wǒ shì bā xī rén',
                translation: 'Eu sou brasileiro(a)!',
                literal: '我 (eu) + 是 (ser) + 巴西 (Brasil) + 人 (pessoa)',
                dica: 'Adicione 人 (rén) após o nome de qualquer país para indicar nacionalidade.'
            },
           
            {
                id: 23,
                category: 'self_intro',
                hanzi: '很高兴认识你!',
                pinyin: 'hěn gāo xìng rèn shi nǐ',
                translation: 'Prazer em conhecê-lo(a)!',
                literal: '很 (muito) + 高兴 (feliz) + 认识 (conhecer) + 你 (você)',
                dica: 'Usado no primeiro encontro com uma pessoa.'
            },
            {
                id: 24,
                category: 'self_intro',
                hanzi: '我是学生!',
                pinyin: 'wǒ shì xué shēng',
                translation: 'Eu sou estudante!',
                literal: '我 (eu) + 是 (ser) + 学生 (estudante)',
                dica: 'Substitua 学生 pela sua profissão.'
            },
            {
                id: 25,
                category: 'self_intro',
                hanzi: '我是老师!',
                pinyin: 'wǒ shì lǎo shī',
                translation: 'Eu sou professor(a)!',
                literal: '我 (eu) + 是 (ser) + 老师 (professor)',
                dica: '老师 é um título muito respeitado na China.'
            },
			{
                id: 26,
                category: 'self_intro',
                hanzi: '你多大？',
                pinyin: 'nǐ duō dà?',
                translation: 'Quantos anos você tem?',
                literal: '你 (você) + 多 (quanto) + 大 (grande/velho)',
                dica: 'Forma informal e comum de perguntar a idade.'
            },
            {
                id: 27,
                category: 'self_intro',
                hanzi: '我三十岁.',
                pinyin: 'wǒ sān shí suì',
                translation: 'Eu tenho 30 anos.',
                literal: '我 (eu) + 三十 (30) + 岁 (anos de idade)',
                dica: 'Substitua 三十 pelo seu número de idade.'
            },
        
            // NOVA INCLUSÃO EM FAMÍLIA/APRESENTAÇÃO
            {
                id: 28,
                category: 'self_intro',
                hanzi: '爹',
                pinyin: 'diē',
                translation: 'Pai (termo tradicional)',
                literal: 'Caractere único para pai/papai',
                dica: 'Forma tradicional e afetuosa/regional de referir-se ao pai.'
            },

            // 3. Restaurante e Comida (Dining & Ordering Food)
			{
                id: 29,
                category: 'restaurant',
                hanzi: '服务员！',
                pinyin: 'fú wù yuán!',
                translation: 'Garçom! / Atendente!',
                literal: '服务 (serviço) + 员 (membro/funcionário)',
                dica: 'Usado para chamar a atenção da equipe do restaurante na China.'
            },
			{
                id: 30,
                category: 'restaurant',
                hanzi: '菜单，谢谢!',
                pinyin: 'cài dān, xiè xie',
                translation: 'O cardápio, por favor!',
                literal: '菜单 (cardápio) + 谢谢 (obrigado)',
                dica: 'Peça ao sentar na mesa.'
            },
            {
                id: 31,
                category: 'restaurant',
                hanzi: '我要这个!',
                pinyin: 'wǒ yào zhè ge',
                translation: 'Eu quero este aqui!',
                literal: '我 (eu) + 要 (querer) + 这个 (este)',
                dica: 'Ótimo para apontar itens no cardápio.'
            },             
            {
                id: 32,
                category: 'restaurant',
                hanzi: '请给我水!',
                pinyin: 'qǐng gěi wǒ shuǐ',
                translation: 'Por favor, me dê água',
                literal: '请 (por favor) + 给 (dar) + 我 (eu) + 水 (água)',
                dica: 'Na China a água servida costuma ser morna ou quente por padrão.'
            },
            {
                id: 33,
                category: 'restaurant',
                hanzi: '不要辣.',
                pinyin: 'bú yào là',
                translation: 'Não quero apimentado.',
                literal: '不 (não) + 要 (querer) + 辣 (picante/pimenta)',
                dica: 'Essencial se você não tolera pimenta.'
            },
            {
                id: 34,
                category: 'restaurant',
                hanzi: '少辣!',
                pinyin: 'shǎo là',
                translation: 'Pouco apimentado!',
                literal: '少 (pouco) + 辣 (picante)',
                dica: 'Para quem quer apenas um toque de pimenta.'
            },
            {
                id: 35,
                category: 'restaurant',
                hanzi: '好吃！',
                pinyin: 'hǎo chī!',
                translation: 'Está delicioso / gostoso!',
                literal: '好 (bom) + 吃 (comer)',
                dica: 'Usado para comida. Para bebidas gostosas, use 好喝 (hǎo hē).'
            },
            {
                id: 36,
                category: 'restaurant',
                hanzi: '买单!',
                pinyin: 'mǎi dān',
                translation: 'A conta, por favor!',
                literal: '买 (comprar) + 单 (lista/comprovante)',
                dica: 'Grite educadamente ao garçom para pedir a conta.'
            },
            {
                id: 37,
                category: 'restaurant',
                hanzi: '我吃素!',
                pinyin: 'wǒ chī sù',
                translation: 'Eu sou vegetariano(a)!',
                literal: '我 (eu) + 吃 (comer) + 素 (vegetais/comida vegetariana)',
                dica: 'Informe para evitar pratos com carne.'
            },
            {
                id: 38,
                category: 'restaurant',
                hanzi: '米饭.',
                pinyin: 'mǐ fàn',
                translation: 'Arroz cozido',
                literal: '米 (grão de arroz) + 饭 (comida/refeição)',
                dica: 'Acompanhamento básico em quase todas as refeições.'
            },
            {
                id: 39,
                category: 'restaurant',
                hanzi: '面条.',
                pinyin: 'miàn tiáo',
                translation: 'Macarrão / Noodles',
                literal: '面 (massa) + 条 (tira/fio)',
                dica: 'Prato principal clássico em todo o país.'
            },

            // 4. Compras e Preços (Shopping & Numbers/Prices)
            {
                id: 40,
                category: 'shopping',
                hanzi: '多少钱？',
                pinyin: 'duō shao qián?',
                translation: 'Quanto custa?',
                literal: '多少 (quanto) + 钱 (dinheiro)',
                dica: 'Frase mais importante para compras!'
            },
            {
                id: 41,
                category: 'shopping',
                hanzi: '太贵了！',
                pinyin: 'tài guì le!',
                translation: 'Muito caro!',
                literal: '太 (demais) + 贵 (caro) + 了 (partícula de ênfase)',
                dica: 'Use para começar a pechinchar em feirinhas.'
            },
            {
                id: 42,
                category: 'shopping',
                hanzi: '便宜一点?',
                pinyin: 'pián yi yī diǎn',
                translation: 'Faz um pouco mais barato?',
                literal: '便宜 (barato) + 一点 (um pouco)',
                dica: 'Pedido clássico de desconto em mercados locais.'
            },
			{
                id: 43,
                category: 'shopping',
                hanzi: '可以用信用卡吗？',
                pinyin: 'kě yǐ yòng xìn yòng kǎ ma?',
                translation: 'Aceita cartão de crédito?',
                literal: '可以用 (pode usar) + 信用卡 (cartão de crédito) + 吗 (?)',
                dica: 'Muitos estabelecimentos pequenos aceitam apenas pagamento digital local.'
            },
            {
                id: 44,
                category: 'shopping',
                hanzi: '可以用微信支付吗？',
                pinyin: 'kě yǐ yòng wēi xìn zhī fù ma?',
                translation: 'Posso pagar com WeChat Pay?',
                literal: '可以用 (pode usar) + 微信 (WeChat) + 支付 (pagar) + 吗 (?)',
                dica: 'O WeChat é o método de pagamento mais usado na China.'
            },
            {
                id: 45,
                category: 'shopping',
                hanzi: '支付宝.',
                pinyin: 'zhī fù bǎo',
                translation: 'Alipay.',
                literal: '支付 (pagamento) + 宝 (tesouro)',
                dica: 'O outro aplicativo principal de pagamento digital.'
            },           
            {
                id: 46,
                category: 'shopping',
                hanzi: '现金!',
                pinyin: 'xiàn jīn',
                translation: 'Dinheiro em espécie!',
                literal: '现 (atual/presente) + 金 (ouro/dinheiro)',
                dica: 'Dinheiro vivo em notas de Yuan (RMB).'
            },
			   
            {
                id: 47,
                category: 'shopping',
                hanzi: '请你给我......',
                pinyin: 'qǐng nǐ gěi wǒ...',
                translation: 'Por favor, me dê...',
                literal: '请 (por favor) + 你 (você) + 给 (dar) + 我 (eu/mim)',
                dica: 'Essencial em compras, restaurantes ou no dia a dia para solicitar algo de forma educada.'
            },

			{
                id: 48,
                category: 'shopping',
                hanzi: '我可以看看吗？',
                pinyin: 'wǒ kě yǐ kàn kan ma?',
                translation: 'Posso dar uma olhada?',
                literal: '我 (eu) + 可以 (poder) + 看看 (dar uma olhada) + 吗 (?)',
                dica: 'Útil ao entrar em uma loja.'
            },
            {
                id: 49,
                category: 'shopping',
                hanzi: '我买这个!',
                pinyin: 'wǒ mǎi zhè ge',
                translation: 'Eu vou levar!/comprar este!',
                literal: '我 (eu) + 买 (comprar) + 这个 (este)',
                dica: 'Use quando decidir comprar um item.'
            },
        
            // 5. Pedindo Direções e Transporte (Directions & Transport)
			 {
                id: 50,
                category: 'directions',
                hanzi: '请问...',
                pinyin: 'qǐng wèn...',
                translation: 'Com licença, posso perguntar...',
                literal: '请 (por favor) + 问 (perguntar)',
                dica: 'Começo ideal e muito educado antes de pedir direções.'
            },
            {
                id: 51,
                category: 'directions',
                hanzi: '洗手间在哪里？',
                pinyin: 'xǐ shǒu jiān zài nǎ lǐ?',
                translation: 'Onde fica o banheiro?',
                literal: '洗手间 (banheiro) + 在 (estar em) + 哪里 (onde)',
                dica: '洗手间 significa literalmente "sala de lavar as mãos".'
            },
           
            {
                id: 52,
                category: 'directions',
                hanzi: '地铁站在哪里？',
                pinyin: 'dì tiě zhàn zài nǎ lǐ?',
                translation: 'Onde fica a estação de metrô?',
                literal: '地铁站 (estação de metrô) + 在 (estar em) + 哪里 (onde)',
                dica: 'O metrô é o meio de transporte mais rápido em grandes cidades chinesas.'
            },
            {
                id: 53,
                category: 'directions',
                hanzi: '我想去这里.',
                pinyin: 'wǒ xiǎng qù zhè lǐ',
                translation: 'Eu quero ir para aqui.',
                literal: '我 (eu) + 想 (querer/desejar) + 去 (ir) + 这里 (aqui)',
                dica: 'Mostre o endereço no celular para o motorista de táxi.'
            },
			{
                id: 54,
                category: 'directions',
                hanzi: '请你告诉我......',
                pinyin: 'qǐng nǐ gàosu wǒ...',
                translation: 'Por favor, me diga... / Por favor, me informe...',
                literal: '请 (por favor) + 你 (você) + 告诉 (dizer/contar) + 我 (eu/mim)',
                dica: 'Ideal para solicitar orientações, informações ou esclarecimentos detalhados a alguém.'
            },
            {
                id: 55,
                category: 'directions',
                hanzi: '一直走!',
                pinyin: 'yī zhí zǒu',
                translation: 'Siga direto!',
                literal: '一直 (sempre/direto) + 走 (andar/caminhar)',
                dica: 'Instrução comum ao pedir direções.'
            },
            {
                id: 56,
                category: 'directions',
                hanzi: '左转!',
                pinyin: 'zuǒ zhuǎn',
                translation: 'Vire à esquerda!',
                literal: '左 (esquerda) + 转 (girar/virar)',
                dica: 'Direção à esquerda.'
            },
            {
                id: 57,
                category: 'directions',
                hanzi: '右转!',
                pinyin: 'yòu zhuǎn',
                translation: 'Vire à direita!',
                literal: '右 (direita) + 转 (girar/virar)',
                dica: 'Direção à direita.'
            },
          
            {
                id: 58,
                category: 'directions',
                hanzi: '到这里要多久？',
                pinyin: 'dào zhè lǐ yào duō jiǔ?',
                translation: 'Quanto tempo leva para chegar aqui?',
                literal: '到 (chegar) + 这里 (aqui) + 要 (precisar) + 多久 (quanto tempo)',
                dica: 'Útil ao pegar transportes ou caminhando.'
            },
           

            // 6. Emergências e Saúde (Emergencies & Help)
            {
                id: 59,
                category: 'emergency',
                hanzi: '救命！',
                pinyin: 'jiù mìng!',
                translation: 'Socorro!',
                literal: '救 (salvar) + 命 (vida)',
                dica: 'Grito de emergência absoluta.'
            },
			 {
                id: 60,
                category: 'emergency',
                hanzi: '帮帮我！',
                pinyin: 'bāng bang wǒ!',
                translation: 'Me ajude!',
                literal: '帮帮 (ajudar) + 我 (eu)',
                dica: 'Pedido direto de auxílio.'
            },
            
          
            {
                id: 61,
                category: 'emergency',
                hanzi: '我不舒服.',
                pinyin: 'wǒ bù shū fu',
                translation: 'Eu não estou me sentindo bem.',
                literal: '我 (eu) + 不 (não) + 舒服 (confortável/bem)',
                dica: 'Use se sentir tontura, dor ou mal-estar.'
            },
			{
                id: 62,
                category: 'emergency',
                hanzi: '我头痛.',
                pinyin: 'wǒ tóu tòng',
                translation: 'Estou com dor de cabeça.',
                literal: '我 (eu) + 头 (cabeça) + 痛 (dor)',
                dica: 'Útil em uma farmácia (药店 - yào diàn).'
            },
            {
                id: 63,
                category: 'emergency',
                hanzi: '我们需要医生.',
                pinyin: 'wǒ men xū yào yī shēng',
                translation: 'Nós precisamos de um médico.',
                literal: '我们 (nós) + 需要 (precisar) + 医生 (médico)',
                dica: 'Para pedir socorro médico.'
            }, 
			{
				id: 64,
                category: 'emergency',
                hanzi: '医院在哪里？',
                pinyin: 'yī yuàn zài nǎ lǐ?',
                translation: 'Onde fica o hospital?',
                literal: '医院 (hospital) + 在 (estar em) + 哪里 (onde)',
                dica: 'Localização do hospital mais próximo.'
            },
            {
                id: 65,
                category: 'emergency',
                hanzi: '护照找不到了.',
                pinyin: 'hù zhào zhǎo bù dào le',
                translation: 'Perdi meu passaporte.',
                literal: '护照 (passaporte) + 找不到 (não encontrar) + 了 (mudança de estado)',
                dica: 'Para relatar na polícia ou embaixada.'
            },

            // 7. Conversa do Dia a Dia (Everyday Small Talk)
            {
                id: 66,
                category: 'smalltalk',
                hanzi: '今天天气很好!',
                pinyin: 'jīn tiān tiān qì hěn hǎo',
                translation: 'O tempo está muito bom hoje!',
                literal: '今天 (hoje) + 天气 (tempo/clima) + 很 (muito) + 好 (bom)',
                dica: 'Excelente frase para puxar conversa informal.'
            },
            {
                id: 67,
                category: 'smalltalk',
                hanzi: '太好了！',
                pinyin: 'tài hǎo le!',
                translation: 'Que ótimo! / Excelente!',
                literal: '太 (demais) + 好 (bom) + 了 (ênfase)',
                dica: 'Expressão entusiasmada de aprovação.'
            },
            {
                id: 68,
                category: 'smalltalk',
                hanzi: '真的吗？',
                pinyin: 'zhēn de ma?',
                translation: 'Sério? / É verdade?',
                literal: '真的 (verdadeiro) + 吗 (?)',
                dica: 'Usado para demonstrar surpresa em uma conversa.'
            },
            {
                id: 69,
                category: 'smalltalk',
                hanzi: '没问题!',
                pinyin: 'méi wèn tí',
                translation: 'Sem problemas! / Com certeza!',
                literal: '没 (não ter) + 问题 (pergunta/problema)',
                dica: 'Resposta muito positiva para combinar algo.'
            },
            {
                id: 70,
                category: 'smalltalk',
                hanzi: '加油！',
                pinyin: 'jiā yóu!',
                translation: 'Força! / Vamos! / Ânimo!',
                literal: '加 (adicionar) + 油 (óleo/combustível)',
                dica: 'Expressão cultural extremamente famosa de incentivo.'
            },
            {
                id: 71,
                category: 'smalltalk',
                hanzi: '稍等一下.',
                pinyin: 'shāo děng yī xià',
                translation: 'Aguarde um momento.',
                literal: '稍 (um pouco) + 等 (esperar) + 一下 (uma vez/um pouco)',
                dica: 'Pedir para alguém esperar rapidinho.'
            },
            {
                id: 72,
                category: 'smalltalk',
                hanzi: '你忙吗？',
                pinyin: 'nǐ máng ma?',
                translation: 'Você está ocupado(a)?',
                literal: '你 (você) + 忙 (ocupado) + 吗 (?)',
                dica: 'Pergunte antes de interromper alguém.'
            },
            {
                id: 73,
                category: 'smalltalk',
                hanzi: '不忙.',
                pinyin: 'bù máng',
                translation: 'Não estou ocupado(a).',
                literal: '不 (não) + 忙 (ocupado)',
                dica: 'Resposta indicando que está livre.'
            },

            // 8. Expressões Úteis e Dúvidas (Useful Phrases & Clarifications)
            {
                id: 74,
                category: 'clarifications',
                hanzi: '你会说英语吗？',
                pinyin: 'nǐ huì shuō yīng yǔ ma?',
                translation: 'Você fala inglês?',
                literal: '你 (você) + 会 (saber/poder) + 说 (falar) + 英语 (inglês) + 吗 (?)',
                dica: 'Frase de resgate fundamental para viagens.'
            },
            {
                id: 75,
                category: 'clarifications',
                hanzi: '我不懂.',
                pinyin: 'wǒ bù dǒng',
                translation: 'Eu não entendi.',
                literal: '我 (eu) + 不 (não) + 懂 (entender)',
                dica: 'Declare quando não compreender o que foi dito.'
            },
            {
                id: 76,
                category: 'clarifications',
                hanzi: '我听不懂.',
                pinyin: 'wǒ tīng bù dǒng',
                translation: 'Não entendi. (auditivamente)',
                literal: '我 (eu) + 听 (ouvir) + 不懂 (não entender)',
                dica: 'Específico para quando o que falaram soa rápido ou confuso.'
            },
            {
                id: 77,
                category: 'clarifications',
                hanzi: '请说慢一点!',
                pinyin: 'qǐng shuō màn yī diǎn',
                translation: 'Fale mais devagar, por favor!',
                literal: '请 (por favor) + 说 (falar) + 慢 (devagar) + 一点 (um pouco)',
                dica: 'Muito útil para pedir que nativos diminuam o ritmo da fala.'
            },
            {
                id: 78,
                category: 'clarifications',
                hanzi: '请再说一遍?',
                pinyin: 'qǐng zài shuō yī biàn',
                translation: 'Pode repetir, por favor?',
                literal: '请 (por favor) + 再 (de novo) + 说 (falar) + 一遍 (uma vez)',
                dica: 'Pedir gentilmente para repetir a frase.'
            },
            {
                id: 79,
                category: 'clarifications',
                hanzi: '这个用中文怎么说？',
                pinyin: 'zhè ge yòng zhōng wén zěn me shuō?',
                translation: 'Como se diz isto em chinês?',
                literal: '这个 (este) + 用 (usar) + 中文 (chinês) + 怎么 (como) + 说 (falar)',
                dica: 'Frase perfeita para aprender palavras novas com nativos!'
            },
            {
                id: 80,
                category: 'clarifications',
                hanzi: '请写下来!',
                pinyin: 'qǐng xiě xià lái',
                translation: 'Escreva aqui, por favor!',
                literal: '请 (por favor) + 写 (escrever) + 下来 (para baixo/no papel)',
                dica: 'Útil para pedir que anotem o pinyin ou os caracteres.'
            },
            {
                id: 81,
                category: 'clarifications',
                hanzi: '我正在学中文.',
                pinyin: 'wǒ zhèng zài xué zhōng wén',
                translation: 'Eu estou aprendendo chinês',
                literal: '我 (eu) + 正在 (em processo de) + 学 (estudar) + 中文 (chinês)',
                dica: 'Nativos adoram ouvir isto e costumam ser muito incentivadores!'
            },
            {
                id: 82,
                category: 'clarifications',
                hanzi: '...是什么意思?',
                pinyin: 'shì shénme yìsi?',
                translation: 'O que isso significa? / O que quer dizer?',
                literal: '是 (ser) + 什么 (que/qual) + 意思 (significado/intenção)',
                dica: 'Indispensável para tirar dúvidas sobre o significado de qualquer palavra.'
            },
            {
                id: 83,
                category: 'clarifications',
                hanzi: '这是什么?',
                pinyin: 'zhè shì shénme?',
                translation: 'O que é isto?',
                literal: '这 (isto/este) + 是 (ser) + 什么 (que/qual)',
                dica: 'Perfeito para apontar para um objeto e perguntar o nome dele em mandarim.'
            },
            // NOVA INCLUSÃO EM EXPRESSÕES/CORTESIA
            {
                id: 84,
                category: 'clarifications',
                hanzi: '哪里哪里',
                pinyin: 'nǎ li nǎ li',
                translation: 'Que isso / Imagina (Modéstia)',
                literal: '哪里 (onde) + 哪里 (onde)',
                dica: 'Resposta clássica chinesa para recusar educadamente um elogio com modéstia.'
            }
        ];

        let currentCategory = 'all';
        let searchQuery = '';
        let favorites = JSON.parse(localStorage.getItem('mandarin_favs') || '[]');
        let showOnlyFavorites = false;
        let speechRate = 1.0;

        // Flashcards state
        let flashcardIndex = 0;
        let activeFlashcards = [];
        let isCardFlipped = false;

        // Quiz state
        let quizScore = 0;
        let currentQuizQuestion = null;

        function speakMandarin(text) {
            if (!('speechSynthesis' in window)) {
                alert("Seu navegador não suporta sintetização de voz (Web Speech API). Tente usar no Google Chrome ou Edge.");
                return;
            }

            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'zh-CN';
            utterance.rate = speechRate;

            const voices = window.speechSynthesis.getVoices();
            const zhVoice = voices.find(v => v.lang === 'zh-CN' || v.lang === 'cmn-Hans-CN') || 
                            voices.find(v => v.lang.startsWith('zh'));
            
            if (zhVoice) {
                utterance.voice = zhVoice;
            }

            window.speechSynthesis.speak(utterance);
        }

        function setSpeechRate(rate) {
            speechRate = rate;
            const rates = [0.5, 0.75, 1.0, 1.25];
            
            rates.forEach(r => {
                const btnId = 'rate-' + String(r).replace('.', '');
                const btn = document.getElementById(btnId);
                if (btn) {
                    if (r === rate) {
                        btn.className = 'rate-btn px-2.5 py-1 text-xs font-semibold rounded-lg bg-white text-slate-800 shadow-sm transition flex items-center gap-1';
                    } else {
                        btn.className = 'rate-btn px-2.5 py-1 text-xs font-medium rounded-lg text-slate-600 hover:text-slate-800 transition flex items-center gap-1';
                    }
                }
            });
        }

        function renderCategories() {
            const container = document.getElementById('categoriesContainer');
            container.innerHTML = categories.map(cat => {
                const isActive = currentCategory === cat.id;
                return `
                    <button onclick="selectCategory('${cat.id}')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                        isActive 
                        ? 'bg-red-600 text-white shadow-md shadow-red-200' 
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }">
                        <i class="fa-solid ${cat.icon}"></i> ${cat.name}
                    </button>
                `;
            }).join('');
        }

        function selectCategory(catId) {
            currentCategory = catId;
            renderCategories();
            renderPhrases();
            resetFlashcards();
        }

        function toggleFavorite(id, event) {
            if (event) event.stopPropagation();
            if (favorites.includes(id)) {
                favorites = favorites.filter(favId => favId !== id);
            } else {
                favorites.push(id);
            }
            localStorage.setItem('mandarin_favs', JSON.stringify(favorites));
            updateFavCount();
            renderPhrases();
        }

        function updateFavCount() {
            document.getElementById('favCount').textContent = favorites.length;
        }

        function toggleFavoritesFilter() {
            showOnlyFavorites = !showOnlyFavorites;
            const btn = document.getElementById('favoritesToggleBtn');
            const icon = document.getElementById('favToggleIcon');
            const text = document.getElementById('favToggleText');

            if (showOnlyFavorites) {
                btn.classList.remove('bg-slate-50', 'text-slate-700');
                btn.classList.add('bg-amber-500', 'text-white', 'border-amber-600');
                icon.classList.remove('text-amber-400');
                icon.classList.add('text-white');
                text.textContent = 'Marcados';
            } else {
                btn.classList.remove('bg-amber-500', 'text-white', 'border-amber-600');
                btn.classList.add('bg-slate-50', 'text-slate-700');
                icon.classList.remove('text-white');
                icon.classList.add('text-amber-400');
                text.textContent = 'Todos';
            }
            renderPhrases();
        }

        function handleSearch() {
            searchQuery = document.getElementById('searchInput').value.toLowerCase().trim();
            renderPhrases();
        }

        function getFilteredPhrases() {
            return phrasesData.filter(item => {
                const matchesCat = currentCategory === 'all' || item.category === currentCategory;
                const matchesSearch = searchQuery === '' || 
                    item.hanzi.toLowerCase().includes(searchQuery) ||
                    item.pinyin.toLowerCase().includes(searchQuery) ||
                    item.translation.toLowerCase().includes(searchQuery);
                const matchesFav = !showOnlyFavorites || favorites.includes(item.id);

                return matchesCat && matchesSearch && matchesFav;
            });
        }

        function renderPhrases() {
            const grid = document.getElementById('phrasesGrid');
            const emptyState = document.getElementById('emptyState');
            const filtered = getFilteredPhrases();

            document.getElementById('totalPhrasesCount').textContent = phrasesData.length;

            if (filtered.length === 0) {
                grid.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            grid.innerHTML = filtered.map(item => {
                const isFav = favorites.includes(item.id);
                const catObj = categories.find(c => c.id === item.category);
                return `
                    <div class="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
                        <div>
                            <!-- Header with category pill & fav button -->
                            <div class="flex justify-between items-center mb-3">
                                <span class="text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                                    <i class="fa-solid ${catObj?.icon || 'fa-tag'} mr-1"></i> ${catObj?.name.split('.')[1] || catObj?.name}
                                </span>
                                <button onclick="toggleFavorite(${item.id}, event)" class="text-lg transition hover:scale-110 p-1" title="Favoritar">
                                    <i class="fa-${isFav ? 'solid' : 'regular'} fa-star ${isFav ? 'text-amber-400' : 'text-slate-300 hover:text-amber-400'}"></i>
                                </button>
                            </div>

                            <!-- Main Hanzi & Audio Button -->
                            <div class="flex items-start justify-between gap-2 mb-2">
                                <div class="font-hanzi text-3xl font-bold text-slate-900 group-hover:text-red-600 transition-colors tracking-wide">
                                    ${item.hanzi}
                                </div>
                                <button onclick="speakMandarin('${item.hanzi}')" title="Ouvir pronúncia" 
                                        class="w-10 h-10 rounded-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition flex-shrink-0 flex items-center justify-center shadow-xs">
                                    <i class="fa-solid fa-volume-high"></i>
                                </button>
                            </div>

                            <!-- Pinyin -->
                            <div class="text-sm font-bold text-red-600 mb-2 tracking-wide">
                                ${item.pinyin}
                            </div>

                            <!-- Translation -->
                            <div class="text-base font-extrabold text-slate-800 mb-3">
                                ${item.translation}
                            </div>
                        </div>

                        <!-- Breakdown / Literal Translation & Tip -->
                        <div class="mt-2 pt-3 border-t border-slate-100 space-y-2">
                            <div class="bg-slate-50/90 rounded-xl p-2.5 text-xs text-slate-600 font-medium">
                                <span class="font-bold text-slate-500 block mb-0.5"><i class="fa-solid fa-layer-group text-[10px] mr-1"></i>Decomposição:</span>
                                ${item.literal}
                            </div>
                            ${item.dica ? `
                                <div class="text-[11px] text-slate-500 font-medium italic px-1 flex items-start gap-1.5">
                                    <i class="fa-solid fa-lightbulb text-amber-500 mt-0.5"></i>
                                    <span>${item.dica}</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function resetFlashcards() {
            activeFlashcards = getFilteredPhrases();
            if (activeFlashcards.length === 0) {
                activeFlashcards = phrasesData;
            }
            flashcardIndex = 0;
            isCardFlipped = false;
            updateFlashcardUI();
        }

        function updateFlashcardUI() {
            if (activeFlashcards.length === 0) return;
            const card = activeFlashcards[flashcardIndex];

            const inner = document.getElementById('flashcardInner');
            if (isCardFlipped) {
                inner.classList.remove('rotate-y-180');
                isCardFlipped = false;
            }

            const catObj = categories.find(c => c.id === card.category);
            document.getElementById('flashcardCategory').textContent = catObj ? catObj.name : 'Geral';
            document.getElementById('flashcardCounter').textContent = `Card ${flashcardIndex + 1} de ${activeFlashcards.length}`;
            document.getElementById('cardFrontHanzi').textContent = card.hanzi;
            document.getElementById('cardFrontPinyin').textContent = card.pinyin;
            document.getElementById('cardBackTranslation').textContent = card.translation;
            document.getElementById('cardBackLiteral').textContent = card.literal;
            document.getElementById('cardBackDica').textContent = card.dica ? `Dica: ${card.dica}` : '';
        }

        function flipCard() {
            const inner = document.getElementById('flashcardInner');
            isCardFlipped = !isCardFlipped;
            if (isCardFlipped) {
                inner.classList.add('rotate-y-180');
            } else {
                inner.classList.remove('rotate-y-180');
            }
        }

        function nextFlashcard() {
            if (activeFlashcards.length === 0) return;
            flashcardIndex = (flashcardIndex + 1) % activeFlashcards.length;
            updateFlashcardUI();
        }

        function prevFlashcard() {
            if (activeFlashcards.length === 0) return;
            flashcardIndex = (flashcardIndex - 1 + activeFlashcards.length) % activeFlashcards.length;
            updateFlashcardUI();
        }

        function shuffleFlashcards() {
            for (let i = activeFlashcards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [activeFlashcards[i], activeFlashcards[j]] = [activeFlashcards[j], activeFlashcards[i]];
            }
            flashcardIndex = 0;
            updateFlashcardUI();
        }

        function playCurrentCardAudio() {
            if (activeFlashcards.length > 0) {
                speakMandarin(activeFlashcards[flashcardIndex].hanzi);
            }
        }

        function setupNextQuizQuestion() {
            const sourcePhrases = phrasesData;
            const correctPhrase = sourcePhrases[Math.floor(Math.random() * sourcePhrases.length)];
            currentQuizQuestion = correctPhrase;

            // Pick 3 distractor phrases
            const otherPhrases = sourcePhrases.filter(p => p.id !== correctPhrase.id);
            const shuffledOthers = [...otherPhrases].sort(() => 0.5 - Math.random()).slice(0, 3);
            const options = [...shuffledOthers, correctPhrase].sort(() => 0.5 - Math.random());

            document.getElementById('quizHanzi').textContent = correctPhrase.hanzi;
            document.getElementById('quizPinyin').textContent = correctPhrase.pinyin;

            const feedback = document.getElementById('quizFeedback');
            feedback.classList.add('hidden');

            const optionsContainer = document.getElementById('quizOptions');
            optionsContainer.innerHTML = options.map((opt) => `
                <button onclick="checkQuizAnswer(${opt.id === correctPhrase.id}, this)" 
                        class="quiz-opt-btn w-full p-4 rounded-xl border border-slate-200 text-left font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition flex items-center justify-between">
                    <span>${opt.translation}</span>
                    <i class="fa-regular fa-circle text-slate-300"></i>
                </button>
            `).join('');

            setTimeout(() => {
                speakMandarin(correctPhrase.hanzi);
            }, 300);
        }

        function checkQuizAnswer(isCorrect, btnElement) {
            const allBtns = document.querySelectorAll('.quiz-opt-btn');
            allBtns.forEach(btn => btn.disabled = true);

            const feedback = document.getElementById('quizFeedback');
            feedback.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-800', 'bg-red-100', 'text-red-800');

            if (isCorrect) {
                quizScore += 10;
                document.getElementById('quizScore').textContent = `${quizScore} pts`;
                btnElement.classList.add('bg-emerald-500', 'text-white', 'border-emerald-600');
                btnElement.querySelector('i').className = 'fa-solid fa-circle-check text-white';
                feedback.classList.add('bg-emerald-100', 'text-emerald-800');
                feedback.innerHTML = '<i class="fa-solid fa-circle-check mr-1.5"></i> Excelente! Resposta Correta (+10 pts)';
            } else {
                btnElement.classList.add('bg-red-500', 'text-white', 'border-red-600');
                btnElement.querySelector('i').className = 'fa-solid fa-circle-xmark text-white';
                feedback.classList.add('bg-red-100', 'text-red-800');
                feedback.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1.5"></i> Incorreto. A tradução correta é: <strong>${currentQuizQuestion.translation}</strong>`;
            }
        }

        function playQuizAudio() {
            if (currentQuizQuestion) {
                speakMandarin(currentQuizQuestion.hanzi);
            }
        }

        function nextQuizQuestion() {
            setupNextQuizQuestion();
        }

        function switchTab(tabName) {
            document.getElementById('view-dictionary').classList.add('hidden');
            document.getElementById('view-flashcards').classList.add('hidden');
            document.getElementById('view-quiz').classList.add('hidden');

            document.querySelectorAll('.header-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            document.getElementById(`view-${tabName}`).classList.remove('hidden');
            document.getElementById(`tab-${tabName}`).classList.add('active');

            if (tabName === 'flashcards') {
                resetFlashcards();
            } else if (tabName === 'quiz') {
                setupNextQuizQuestion();
            }
        }

        window.onload = function() {
            renderCategories();
            renderPhrases();
            updateFavCount();

            if ('speechSynthesis' in window) {
                window.speechSynthesis.onvoiceschanged = function() {
                    window.speechSynthesis.getVoices();
                };
            }
        };