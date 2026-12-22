 // Síntese de voz em mandarim (Web Speech API) com controle de velocidade e reprodução em sequência
    const ttsNotice = document.getElementById("ttsNotice");
    const speedButtons = document.querySelectorAll(".speed-btn");
    const speedValueLabel = document.getElementById("speedValueLabel");
    const playAllDialogueBtn = document.getElementById("playAllDialogueBtn");
    const stopAllDialogueBtn = document.getElementById("stopAllDialogueBtn");
    const dialogueStatus = document.getElementById("dialogueStatus");
    const dialogueTurns = Array.from(document.querySelectorAll("#dialogueSection .turn"));

    let currentSpeechRate = 0.92;
    let activeSpeakBtn = null;
    let isPlayingDialogue = false;
    let dialoguePlayToken = 0;

    function clearTurnHighlights() {
      dialogueTurns.forEach((turn) => turn.classList.remove("active-turn"));
    }

    function clearSpeakingState() {
      if (activeSpeakBtn) {
        activeSpeakBtn.classList.remove("speaking");
        activeSpeakBtn = null;
      }
      clearTurnHighlights();
    }

    function stopDialogueSequence(statusMessage = "Pronto para reproduzir em sequência") {
      dialoguePlayToken++;
      isPlayingDialogue = false;
      stopAllDialogueBtn.classList.add("hidden");
      playAllDialogueBtn.textContent = "▶ Ouvir diálogo completo";
      dialogueStatus.textContent = statusMessage;
      clearTurnHighlights();
    }

    function stopAllSpeech(statusMessage = "Pronto para reproduzir em sequência") {
      stopDialogueSequence(statusMessage);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      clearSpeakingState();
    }

    speedButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        speedButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentSpeechRate = Number(btn.dataset.rate);
        speedValueLabel.textContent = btn.dataset.label;
      });
    });

    function findChineseVoice() {
      if (!("speechSynthesis" in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      return (
        voices.find((v) => v.lang.toLowerCase().startsWith("zh-cn")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("zh")) ||
        null
      );
    }

    function speakSingleUtterance(text, rate, onDone) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      utterance.rate = rate;

      const zhVoice = findChineseVoice();
      if (zhVoice) {
        utterance.voice = zhVoice;
      } else {
        ttsNotice.textContent = "Dica: se não ouvir áudio em chinês, instale ou habilite um pacote de voz em mandarim (zh-CN) no sistema ou navegador.";
        ttsNotice.classList.remove("hidden");
      }

      let finished = false;
      const finishOnce = () => {
        if (finished) return;
        finished = true;
        if (onDone) onDone();
      };

      utterance.onend = finishOnce;
      utterance.onerror = finishOnce;

      window.speechSynthesis.speak(utterance);
      return utterance;
    }

    function speakMandarin(text, btn) {
      if (!("speechSynthesis" in window)) {
        ttsNotice.textContent = "Seu navegador não suporta síntese de voz (Web Speech API).";
        ttsNotice.classList.remove("hidden");
        return;
      }

      stopAllSpeech();
      activeSpeakBtn = btn;
      btn.classList.add("speaking");

      speakSingleUtterance(text, currentSpeechRate, () => {
        clearSpeakingState();
      });
    }

    function playDialogueInSequence(index = 0) {
      if (!("speechSynthesis" in window)) {
        ttsNotice.textContent = "Seu navegador não suporta síntese de voz (Web Speech API).";
        ttsNotice.classList.remove("hidden");
        return;
      }

      if (index === 0) {
        window.speechSynthesis.cancel();
        clearSpeakingState();
        dialoguePlayToken++;
        isPlayingDialogue = true;
        playAllDialogueBtn.textContent = "↻ Reiniciar diálogo";
        stopAllDialogueBtn.classList.remove("hidden");
      }

      const token = dialoguePlayToken;

      if (index >= dialogueTurns.length) {
        stopDialogueSequence("Diálogo concluído");
        return;
      }

      const turn = dialogueTurns[index];
      const speakBtn = turn.querySelector(".speak-btn");
      const text = speakBtn ? speakBtn.dataset.speak : "";
      const speaker = turn.querySelector(".speaker-label")?.textContent?.trim() || "";

      clearTurnHighlights();
      turn.classList.add("active-turn");
      if (speakBtn) {
        activeSpeakBtn = speakBtn;
        speakBtn.classList.add("speaking");
      }
      dialogueStatus.textContent = `Reproduzindo fala ${index + 1} de ${dialogueTurns.length} (${speaker}) em ${currentSpeechRate}x...`;

      speakSingleUtterance(text, currentSpeechRate, () => {
        if (!isPlayingDialogue || token !== dialoguePlayToken) return;
        if (activeSpeakBtn) {
          activeSpeakBtn.classList.remove("speaking");
          activeSpeakBtn = null;
        }
        setTimeout(() => {
          if (!isPlayingDialogue || token !== dialoguePlayToken) return;
          playDialogueInSequence(index + 1);
        }, 280);
      });
    }

    playAllDialogueBtn.addEventListener("click", () => {
      playDialogueInSequence(0);
    });

    stopAllDialogueBtn.addEventListener("click", () => {
      stopAllSpeech("Reprodução interrompida");
    });

    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        findChineseVoice();
      };
    }

    document.querySelectorAll(".speak-btn[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        speakMandarin(btn.dataset.speak, btn);
      });
    });

    // Alternância de abas pelo cabeçalho
    const tabMap = {
      comunicacao: { sectionId: "expressionsSection", btnId: "tabBtnComunicacao" },
      flashcards: { sectionId: "dialogueSection", btnId: "tabBtnFlashcards" },
      quiz: { sectionId: "quizSection", btnId: "tabBtnQuiz" }
    };
    const visibilityBar = document.getElementById("visibilityBar");
    const speedBar = document.getElementById("speedBar");
    const sections = {
      expressionsSection: document.getElementById("expressionsSection"),
      dialogueSection: document.getElementById("dialogueSection"),
      quizSection: document.getElementById("quizSection")
    };

    function switchTab(tabKey) {
      const config = tabMap[tabKey] || tabMap.comunicacao;
      stopAllSpeech();

      Object.values(tabMap).forEach((item) => {
        const btn = document.getElementById(item.btnId);
        if (btn) btn.classList.remove("active");
      });

      const activeBtn = document.getElementById(config.btnId);
      if (activeBtn) activeBtn.classList.add("active");

      Object.entries(sections).forEach(([id, el]) => {
        el.classList.toggle("hidden", id !== config.sectionId);
      });

      const isQuiz = tabKey === "quiz";
      visibilityBar.classList.toggle("hidden", isQuiz);
      speedBar.classList.toggle("hidden", isQuiz);
    }

    // Alternância de visibilidade de Pinyin e Tradução
    const togglePinyinBtn = document.getElementById("togglePinyinBtn");
    const toggleTranslationBtn = document.getElementById("toggleTranslationBtn");

    togglePinyinBtn.addEventListener("click", () => {
      const hidden = document.body.classList.toggle("hide-pinyin");
      togglePinyinBtn.classList.toggle("off", hidden);
      togglePinyinBtn.textContent = hidden ? "Mostrar Pinyin" : "Ocultar Pinyin";
    });

    toggleTranslationBtn.addEventListener("click", () => {
      const hidden = document.body.classList.toggle("hide-translation");
      toggleTranslationBtn.classList.toggle("off", hidden);
      toggleTranslationBtn.textContent = hidden ? "Mostrar Tradução" : "Ocultar Tradução";
    });

    // Filtro e busca na aba Expressões
    const searchInput = document.getElementById("searchInput");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".card");

    let activeCategory = "all";

    function applyFilters() {
      const query = searchInput.value.trim().toLowerCase();

      cards.forEach((card) => {
        const category = card.dataset.category;
        const text = card.textContent.toLowerCase();
        const matchesCategory = activeCategory === "all" || category === activeCategory;
        const matchesQuery = !query || text.includes(query);

        card.classList.toggle("hidden", !(matchesCategory && matchesQuery));
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        applyFilters();
      });
    });

    searchInput.addEventListener("input", applyFilters);

    // Banco com 30 perguntas
    const quizBank = [
      {
        question: "Por que nativos costumam evitar 'Nǐ hǎo ma?' (你好吗？) solto no dia a dia?",
        promptZh: "你好吗？",
        options: [
          "Porque é uma gíria usada apenas entre crianças.",
          "Porque pode soar formal, de livro didático ou preocupado/melancólico.",
          "Porque significa 'aonde você vai?' e soa invasivo.",
          "Porque só pode ser dito depois das 18h."
        ],
        correct: 1,
        explanation: "Nativos preferem 'Nǐ zěnmeyàng?' ou 'Zuìjìn zěnmeyàng?' no cotidiano; 'Nǐ hǎo ma?' soa engessado ou como se você estivesse preocupado com a saúde de alguém."
      },
      {
        question: "Um conhecido pergunta 'Nǐ chīle ma?' ao cruzar com você. Qual resposta é mais natural?",
        promptZh: "你吃了吗？",
        options: [
          "Chīle, nǐ ne? (吃了，你呢？)",
          "Duìbuqǐ! (对不起！)",
          "Màn zǒu! (慢走！)",
          "Bù kèqi! (不客气！)"
        ],
        correct: 0,
        explanation: "'Nǐ chīle ma?' funciona como um cumprimento acolhedor. Responder 'Chīle, nǐ ne?' (Já comi, e você?) ou 'Hái méi ne' (Ainda não) é o padrão natural."
      },
      {
        question: "Qual expressão é a melhor escolha para esbarrar levemente em alguém ou chamar um garçom?",
        promptZh: "Situação: gafe leve ou pedir licença",
        options: [
          "Bàoqiàn! (抱歉！)",
          "Xīnkǔ le! (辛苦了！)",
          "Bù hǎoyìsi! (不好意思！)",
          "Hǎo jiǔ bù jiàn! (好久不见！)"
        ],
        correct: 2,
        explanation: "'Bù hǎoyìsi!' é o curinga leve para pedir licença, interromper ou se desculpar por pequenas gafes. 'Duìbuqǐ' e 'Bàoqiàn' ficam para erros mais sérios."
      },
      {
        question: "Alguém diz 'Máfan nǐ le!' (麻烦你了！) ao pedir um favor. Como responder naturalmente?",
        promptZh: "麻烦你了！",
        options: [
          "Bù máfan, yīnggāi de! (不麻烦，应该的！)",
          "Máng sǐ le! (忙死了！)",
          "Lǎo yàngzi! (老样子！)",
          "Míngtiān jiàn! (明天见！)"
        ],
        correct: 0,
        explanation: "'Bù máfan, yīnggāi de!' significa 'Incômodo nenhum, imagina / faz parte!' e é a resposta clássica para 'Máfan nǐ le!'."
      },
      {
        question: "O que significa 'Màn zǒu!' (慢走！) ao se despedir de alguém que está saindo?",
        promptZh: "慢走！",
        options: [
          "Estou muito ocupado!",
          "Vá com calma! (despedida acolhedora)",
          "Quanto tempo não nos vemos!",
          "Não se preocupe com isso!"
        ],
        correct: 1,
        explanation: "Literalmente 'ande devagar', 'Màn zǒu!' é uma forma acolhedora de desejar boa volta para visitas, amigos ou colegas que estão indo embora."
      },
      {
        question: "Qual expressão significa 'A gente se fala depois!' para encontros no mesmo dia?",
        promptZh: "Despedida casual no mesmo dia",
        options: [
          "Huítóu jiàn! (回头见！)",
          "Zǎoshang hǎo! (早上好！)",
          "Zuìjìn máng ma? (最近忙吗？)",
          "Duōxiè! (多谢！)"
        ],
        correct: 0,
        explanation: "'Huítóu jiàn!' (ou 'Děnghuìr jiàn!') é super coloquial e natural quando vocês vão se rever mais tarde no mesmo dia."
      },
      {
        question: "Para reconhecer o esforço de um entregador ou colega de trabalho, qual expressão usar?",
        promptZh: "Reconhecimento pelo trabalho/esforço",
        options: [
          "Xīnkǔ le! (辛苦了！)",
          "Nǐ qù nǎlǐ? (你去哪里？)",
          "Hāi! (嗨！)",
          "Bàibài! (拜拜！)"
        ],
        correct: 0,
        explanation: "'Xīnkǔ le!' reconhece o cansaço e a dedicação da outra pessoa, sendo muito comum no trabalho e com prestadores de serviço."
      },
      {
        question: "Como responder de forma natural a 'Zuìjìn zěnmeyàng?' (最近怎么样？) dizendo que está tudo bem, mas corrido?",
        promptZh: "最近怎么样？",
        options: [
          "Zuìjìn tǐng hǎo de, jiùshì yǒudiǎn máng. (最近挺好的，就是有点忙。)",
          "Wǒ chūqù yīxià. (我出去一下。)",
          "Bùyòng xiè! (不用谢！)",
          "Lùshàng xiǎoxīn! (路上小心！)"
        ],
        correct: 0,
        explanation: "'Zuìjìn tǐng hǎo de, jiùshì yǒudiǎn máng' significa 'Tudo ótimo ultimamente, só um pouco corrido' — resposta autêntica e muito frequente."
      },
      {
        question: "Qual resposta a 'Nǐ hǎo ma?' (你好吗？) soa mais leve e natural do que o clássico 'Wǒ hěn hǎo'?",
        promptZh: "你好吗？ → Resposta leve",
        options: [
          "Hái hǎo, nǐ ne? (还好，你呢？)",
          "Bù xīnkǔ! (不辛苦！)",
          "Lùshàng xiǎoxīn! (路上小心！)",
          "Xiàwǔ hǎo! (下午好！)"
        ],
        correct: 0,
        explanation: "'Hái hǎo, nǐ ne?' (Tudo bem / vou indo, e você?) evita o tom engessado de livro didático de 'Wǒ hěn hǎo'."
      },
      {
        question: "O que significa a resposta 'Lǎo yàngzi!' (老样子！) quando perguntam como você tem passado?",
        promptZh: "老样子！",
        options: [
          "Na mesma de sempre!",
          "Estou indo almoçar agora!",
          "Desculpe o incômodo!",
          "Até a próxima semana!"
        ],
        correct: 0,
        explanation: "'Lǎo yàngzi!' equivale a 'Na mesma de sempre!' e é muito usada entre amigos ao responder 'Zuìjìn zěnmeyàng?'."
      },
      {
        question: "Se você ainda NÃO comeu quando alguém pergunta 'Nǐ chīle ma?', qual é a resposta natural?",
        promptZh: "你吃了吗？ → Ainda não",
        options: [
          "Hái méi ne, zhèng yào qù chī. (还没呢，正要去吃。)",
          "Chīle, nǐ ne? (吃了，你呢？)",
          "Bù kèqi! (不客气！)",
          "Méi guānxi! (没关系！)"
        ],
        correct: 0,
        explanation: "'Hái méi ne, zhèng yào qù chī' significa 'Ainda não, estou indo comer agora'."
      },
      {
        question: "Como dizer 'Bom dia' de forma bem curta e natural entre amigos pela manhã?",
        promptZh: "Bom dia (curto entre amigos)",
        options: [
          "Zǎo! (早！)",
          "Wǎnshang hǎo! (晚上好！)",
          "Wǎn'ān! (晚安！)",
          "Zàijiàn! (再见！)"
        ],
        correct: 0,
        explanation: "Embora 'Zǎoshang hǎo' seja o cumprimento completo, entre amigos e colegas pela manhã basta dizer 'Zǎo!' (早！)."
      },
      {
        question: "Quais expressões correspondem a 'Boa tarde' e 'Boa noite' ao abrir uma conversa?",
        promptZh: "Cumprimentos de período do dia",
        options: [
          "Xiàwǔ hǎo / Wǎnshang hǎo (下午好 / 晚上好)",
          "Míngtiān jiàn / Xià cì jiàn (明天见 / 下次见)",
          "Bù kèqi / Méishìr (不客气 / 没事儿)",
          "Duìbuqǐ / Bàoqiàn (对不起 / 抱歉)"
        ],
        correct: 0,
        explanation: "'Xiàwǔ hǎo' significa 'Boa tarde' e 'Wǎnshang hǎo' significa 'Boa noite' ao cumprimentar alguém."
      },
      {
        question: "Ao cruzar com um conhecido no corredor, ele pergunta 'Nǐ qù nǎlǐ?' (你去哪里？). O que isso representa?",
        promptZh: "你去哪里？",
        options: [
          "Um cumprimento corriqueiro de passagem ('Aonde você vai?').",
          "Um interrogatório formal exigindo endereço exato.",
          "Um pedido de desculpas por atraso.",
          "Uma forma de dizer 'bom trabalho'."
        ],
        correct: 0,
        explanation: "Na cultura chinesa, 'Nǐ qù nǎlǐ?' funciona quase como um 'oi, tudo bem?' ao cruzar com conhecidos, sem ser invasivo."
      },
      {
        question: "Qual resposta vaga e educada você pode dar para 'Nǐ qù nǎlǐ?' sem entrar em detalhes?",
        promptZh: "你去哪里？ → Resposta vaga e educada",
        options: [
          "Wǒ chūqù yīxià. (我出去一下。)",
          "Máng sǐ le! (忙死了！)",
          "Hǎo jiǔ bù jiàn! (好久不见！)",
          "Bàoqiàn! (抱歉！)"
        ],
        correct: 0,
        explanation: "'Wǒ chūqù yīxià' significa 'Vou ali dar uma saída rápida' — educada e perfeita quando você não precisa detalhar o destino."
      },
      {
        question: "Como responder informalmente a 'Zuìjìn máng ma?' (最近忙吗？) para dizer que está na correria total?",
        promptZh: "最近忙吗？ → Correria total",
        options: [
          "Máng sǐ le! (忙死了！)",
          "Bù kèqi! (不客气！)",
          "Zǎoshang hǎo! (早上好！)",
          "Huítóu jiàn! (回头见！)"
        ],
        correct: 0,
        explanation: "'Máng sǐ le!' (literalmente 'ocupado de morrer') é a forma informal e expressiva de dizer 'ocupado(a) demais / correria total!'."
      },
      {
        question: "Qual expressão usar ao reencontrar um amigo que você não vê há muito tempo?",
        promptZh: "Reencontro após muito tempo",
        options: [
          "Hǎo jiǔ bù jiàn! (好久不见！)",
          "Děnghuìr jiàn! (等会儿见！)",
          "Bù hǎoyìsi! (不好意思！)",
          "Nǐ chīle ma? (你吃了吗？)"
        ],
        correct: 0,
        explanation: "'Hǎo jiǔ bù jiàn!' significa 'Quanto tempo! / Há quanto tempo não nos vemos!'."
      },
      {
        question: "Por que 'Zàijiàn!' (再见！) nem sempre é a primeira escolha entre amigos próximos no dia a dia?",
        promptZh: "再见！",
        options: [
          "Porque pode soar um pouco formal ou definitivo demais comparado a 'até mais' ou 'até amanhã'.",
          "Porque é ofensivo dizer isso para amigos.",
          "Porque só pode ser usado por telefone.",
          "Porque significa 'com licença'."
        ],
        correct: 0,
        explanation: "Entre amigos, expressões mais leves como 'Bàibài!' (拜拜！), 'Huítóu jiàn!' ou 'Míngtiān jiàn!' soam mais naturais do que 'Zàijiàn!'."
      },
      {
        question: "Qual despedida casual emprestada do inglês é muito comum entre jovens e amigos na China?",
        promptZh: "Despedida super casual",
        options: [
          "Bàibài! (拜拜！)",
          "Bàoqiàn! (抱歉！)",
          "Duōxiè! (多谢！)",
          "Xīnkǔ le! (辛苦了！)"
        ],
        correct: 0,
        explanation: "'Bàibài!' (拜拜！, de 'bye-bye') é amplamente usada em conversas informais e mensagens."
      },
      {
        question: "Qual a diferença prática entre 'Huítóu jiàn!' e 'Děnghuìr jiàn!'?",
        promptZh: "回头见！ / 等会儿见！",
        options: [
          "Ambas servem para o mesmo dia, mas 'Děnghuìr jiàn!' indica reencontro daqui a pouquinho.",
          "'Huítóu jiàn!' só se usa ao sair de férias por meses.",
          "'Děnghuìr jiàn!' significa 'me desculpe pelo atraso'.",
          "Nenhuma das duas é usada na fala cotidiana."
        ],
        correct: 0,
        explanation: "'Děnghuìr jiàn!' significa 'até daqui a pouco', enquanto 'Huítóu jiàn!' é um 'a gente se fala depois' bem coloquial."
      },
      {
        question: "Como dizer 'Até amanhã!' e 'Até a próxima!' em mandarim?",
        promptZh: "Até amanhã / Até a próxima",
        options: [
          "Míngtiān jiàn! / Xià cì jiàn! (明天见！ / 下次见！)",
          "Zǎoshang hǎo! / Xiàwǔ hǎo! (早上好！ / 下午好！)",
          "Chīle ma? / Máng ma? (吃了吗？ / 忙吗？)",
          "Xièxie! / Bù kèqi! (谢谢！ / 不客气！)"
        ],
        correct: 0,
        explanation: "'Míngtiān jiàn!' (明天见！) é 'Até amanhã!' e 'Xià cì jiàn!' (下次见！) é 'Até a próxima!'."
      },
      {
        question: "Além de 'Màn zǒu!', qual expressão desejará 'Cuidado no caminho!' a quem está indo embora?",
        promptZh: "Cuidado no caminho!",
        options: [
          "Lùshàng xiǎoxīn! (路上小心！)",
          "Zuìjìn zěnmeyàng? (最近怎么样？)",
          "Bù máfan! (不麻烦！)",
          "Hái kěyǐ! (还可以！)"
        ],
        correct: 0,
        explanation: "'Lùshàng xiǎoxīn!' significa 'Cuidado no caminho!' e demonstra atenção quando alguém pega transporte ou dirige de volta."
      },
      {
        question: "Alguém diz 'Xièxie!' (谢谢！). Qual resposta significa 'Imagina, não precisa agradecer!' de modo bem leve?",
        promptZh: "谢谢！ → Resposta leve",
        options: [
          "Méishìr! / Bùyòng xiè! (没事儿！ / 不用谢！)",
          "Duìbuqǐ! (对不起！)",
          "Míngtiān jiàn! (明天见！)",
          "Nǐ qù nǎlǐ? (你去哪里？)"
        ],
        correct: 0,
        explanation: "Além do clássico 'Bù kèqi!' (不客气！), usar 'Méishìr!' ou 'Bùyòng xiè!' deixa a resposta ainda mais leve no dia a dia."
      },
      {
        question: "Qual expressão significa 'Muito obrigado(a)!' como variação um pouco mais enfática de 'Xièxie!'?",
        promptZh: "Variação enfática de obrigado(a)",
        options: [
          "Duōxiè! (多谢！)",
          "Bàoqiàn! (抱歉！)",
          "Zàijiàn! (再见！)",
          "Hái hǎo! (还好！)"
        ],
        correct: 0,
        explanation: "'Duōxiè!' (多谢！) significa 'Muito obrigado(a)!'."
      },
      {
        question: "Como responder naturalmente quando um colega diz 'Xīnkǔ le!' (辛苦了！) após um dia puxado?",
        promptZh: "辛苦了！ → Resposta natural",
        options: [
          "Bù xīnkǔ, méishìr! (不辛苦，没事儿！)",
          "Hǎo jiǔ bù jiàn! (好久不见！)",
          "Nǐ chīle ma? (你吃了吗？)",
          "Zǎoshang hǎo! (早上好！)"
        ],
        correct: 0,
        explanation: "'Bù xīnkǔ, méishìr!' (Não foi nada / sem cansaço, tranquilo!) é a resposta natural para 'Xīnkǔ le!'."
      },
      {
        question: "Quando você deve preferir 'Duìbuqǐ!' (对不起！) ou 'Bàoqiàn!' (抱歉！) em vez de 'Bù hǎoyìsi!'?",
        promptZh: "对不起！ / 抱歉！",
        options: [
          "Em erros mais sérios, quando causou prejuízo ou precisa assumir responsabilidade.",
          "Apenas para pedir o cardápio em um restaurante.",
          "Somente ao encontrar um amigo na rua.",
          "Para desejar boa noite antes de dormir."
        ],
        correct: 0,
        explanation: "'Duìbuqǐ!' e 'Bàoqiàn!' carregam mais peso e são usados para pedidos de desculpas mais sérios."
      },
      {
        question: "Qual resposta para 'Duìbuqǐ!' significa 'Tudo bem, não se preocupe com isso'?",
        promptZh: "对不起！ → Tranquilizando a pessoa",
        options: [
          "Méi guānxi, bié fàng zài xīnshàng. (没关系，别放在心上。)",
          "Tǐng hǎo de! (挺好的！)",
          "Qù shàngbān! (去上班！)",
          "Hāluō! (哈喽！)"
        ],
        correct: 0,
        explanation: "'Méi guānxi, bié fàng zài xīnshàng' acalma a pessoa dizendo 'Não tem problema, não leve isso para o coração / não se preocupe'."
      },
      {
        question: "No mini diálogo entre Lín e Chén, o que Chén diz logo após esbarrar em Lín na rua?",
        promptZh: "哎呀，不好意思！",
        options: [
          "Āiyā, bù hǎoyìsi! (Ai, desculpa / com licença!)",
          "Míngtiān jiàn! (Até amanhã!)",
          "Wǒ chīle! (Eu já comi!)",
          "Bù kèqi! (De nada!)"
        ],
        correct: 0,
        explanation: "Chén usa 'Āiyā, bù hǎoyìsi!' (哎呀，不好意思！) por ter esbarrado sem querer, e Lín responde 'Méishìr, méishìr!'."
      },
      {
        question: "No mini diálogo, como Lín encerra a conversa para não atrasar Chén?",
        promptZh: "那我不耽误你了，回头见！",
        options: [
          "Dizendo que não vai mais atrasá-lo e usando 'Huítóu jiàn!' (a gente se fala depois!).",
          "Perguntando 'Nǐ hǎo ma?' pela terceira vez.",
          "Pedindo desculpas formais com 'Bàoqiàn!'.",
          "Dizendo 'Zǎoshang hǎo!'."
        ],
        correct: 0,
        explanation: "Lín diz 'Nà wǒ bù dānwù nǐ le, huítóu jiàn!' (Então não vou mais te atrasar, a gente se fala depois!)."
      },
      {
        question: "Qual destas opções significa 'Nada mal, e você?' ao responder 'Nǐ zěnmeyàng?'?",
        promptZh: "你怎么样？ → Nada mal, e você?",
        options: [
          "Bùcuò, nǐ ne? (不错，你呢？)",
          "Màn zǒu! (慢走！)",
          "Máfan nǐ le! (麻烦你了！)",
          "Xià cì jiàn! (下次见！)"
        ],
        correct: 0,
        explanation: "'Bùcuò, nǐ ne?' (不错，你呢？) significa 'Nada mal, e você?' — muito comum e natural."
      }
    ];

    const quizContainer = document.getElementById("quizContainer");
    const modeButtons = document.querySelectorAll(".mode-btn");
    let questionLimit = 30;
    let currentQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;

    function shuffle(array) {
      const copy = [...array];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        questionLimit = Number(btn.dataset.limit);
        startQuiz();
      });
    });

    function startQuiz() {
      currentQuestions = shuffle(quizBank).slice(0, questionLimit);
      currentIndex = 0;
      score = 0;
      answered = false;
      renderQuestion();
    }

    function renderQuestion() {
      const q = currentQuestions[currentIndex];
      const total = currentQuestions.length;
      const progressPct = (currentIndex / total) * 100;

      quizContainer.innerHTML = `
        <div class="quiz-header">
          <span>Pergunta ${currentIndex + 1} de ${total}</span>
          <span>Acertos: ${score}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${progressPct}%"></div>
        </div>
        <div class="quiz-question">${q.question}</div>
        <div class="quiz-prompt-zh">${q.promptZh}</div>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, idx) =>
                `<button type="button" class="quiz-option" data-index="${idx}">${opt}</button>`
            )
            .join("")}
        </div>
        <div id="quizFeedback" class="quiz-feedback hidden"></div>
        <div class="quiz-actions">
          <button id="restartMidBtn" type="button" class="secondary-btn">Reiniciar</button>
          <button id="nextQuestionBtn" type="button" class="primary-btn hidden">
            ${currentIndex === total - 1 ? "Ver resultado" : "Próxima pergunta"}
          </button>
        </div>
      `;

      const optionBtns = quizContainer.querySelectorAll(".quiz-option");
      const feedbackEl = document.getElementById("quizFeedback");
      const nextBtn = document.getElementById("nextQuestionBtn");
      const restartMidBtn = document.getElementById("restartMidBtn");

      restartMidBtn.addEventListener("click", startQuiz);

      optionBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;

          const chosen = Number(btn.dataset.index);
          const isCorrect = chosen === q.correct;
          if (isCorrect) score++;

          optionBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === q.correct) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });

          feedbackEl.innerHTML = `<strong>${isCorrect ? "Correto!" : "Quase lá!"}</strong> ${q.explanation}`;
          feedbackEl.classList.remove("hidden");
          nextBtn.classList.remove("hidden");
        });
      });

      nextBtn.addEventListener("click", () => {
        currentIndex++;
        answered = false;
        if (currentIndex < total) {
          renderQuestion();
        } else {
          renderResult();
        }
      });
    }

    function renderResult() {
      const total = currentQuestions.length;
      const pct = Math.round((score / total) * 100);
      let message = "Bom começo! Vale revisar os cartões na primeira aba e tentar novamente.";
      if (pct === 100) message = "Perfeito! Você dominou todas as expressões e respostas naturais.";
      else if (pct >= 75) message = "Ótimo desempenho! Você já pega bem as nuances do mandarim cotidiano.";

      quizContainer.innerHTML = `
        <div class="progress-track">
          <div class="progress-fill" style="width: 100%"></div>
        </div>
        <div class="quiz-result">
          <div>Resultado final</div>
          <div class="quiz-score">${score} / ${total} (${pct}%)</div>
          <p class="note">${message}</p>
          <div class="result-actions">
            <button id="restartQuizBtn" type="button" class="primary-btn">Refazer Quiz</button>
          </div>
        </div>
      `;

      document.getElementById("restartQuizBtn").addEventListener("click", startQuiz);
    }

    startQuiz();