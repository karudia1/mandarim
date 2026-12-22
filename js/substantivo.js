      // Base de Dados Completa com os itens atualizados (sem porco, cores novas e transportes novos)
      const vocabulary = [
        // Animais
        {
          hanzi: "猫",
          pinyin: "māo",
          pt: "Gato",
          cat: "animais"
        },
        {
          hanzi: "狗",
          pinyin: "gǒu",
          pt: "Cachorro",
          cat: "animais"
        },
        {
          hanzi: "鸟",
          pinyin: "niǎo",
          pt: "Pássaro",
          cat: "animais"
        },
        {
          hanzi: "松鼠",
          pinyin: "sōng shǔ",
          pt: "Esquilo",
          cat: "animais"
        },
        {
          hanzi: "蛇",
          pinyin: "shé",
          pt: "Cobra",
          cat: "animais"
        },
        {
          hanzi: "马",
          pinyin: "mǎ",
          pt: "Cavalo",
          cat: "animais"
        },
        {
          hanzi: "鱼",
          pinyin: "yú",
          pt: "Peixe",
          cat: "animais"
        },
        {
          hanzi: "牛",
          pinyin: "niú",
          pt: "Vaca",
          cat: "animais"
        },
        // Cores
        {
          hanzi: "红色",
          pinyin: "hóngsè",
          pt: "Vermelho",
          cat: "cores"
        },
        {
          hanzi: "蓝色",
          pinyin: "lánsè",
          pt: "Azul",
          cat: "cores"
        },
        {
          hanzi: "绿色",
          pinyin: "lǜsè",
          pt: "Verde",
          cat: "cores"
        },
        {
          hanzi: "黄色",
          pinyin: "huángsè",
          pt: "Amarelo",
          cat: "cores"
        },
        {
          hanzi: "黑色",
          pinyin: "hēisè",
          pt: "Preto",
          cat: "cores"
        },
        {
          hanzi: "白色",
          pinyin: "báisè",
          pt: "Branco",
          cat: "cores"
        },
        {
          hanzi: "灰色",
          pinyin: "huīsè",
          pt: "Cinza",
          cat: "cores"
        },
        {
          hanzi: "棕色",
          pinyin: "zōngsè",
          pt: "Marrom",
          cat: "cores"
        },
        {
          hanzi: "橙色",
          pinyin: "chéngsè",
          pt: "Laranja",
          cat: "cores"
        },
        {
          hanzi: "紫色",
          pinyin: "zǐsè",
          pt: "Roxo",
          cat: "cores"
        },
        // Eletrodomésticos
        {
          hanzi: "电视",
          pinyin: "diàn shì",
          pt: "Televisão",
          cat: "eletrodomesticos"
        },
        {
          hanzi: "冰箱",
          pinyin: "bīng xiāng",
          pt: "Geladeira",
          cat: "eletrodomesticos"
        },
        {
          hanzi: "空调",
          pinyin: "kōng tiáo",
          pt: "Ar condicionado",
          cat: "eletrodomesticos"
        },
        {
          hanzi: "洗衣机",
          pinyin: "xǐ yī jī",
          pt: "Máquina de lavar",
          cat: "eletrodomesticos"
        },
        {
          hanzi: "微波炉",
          pinyin: "wēi bō lú",
          pt: "Micro-ondas",
          cat: "eletrodomesticos"
        },
        // Escolar
        {
          hanzi: "书",
          pinyin: "shū",
          pt: "Livro",
          cat: "materiais"
        },
        {
          hanzi: "老师",
          pinyin: "lǎo shī",
          pt: "Professor(a)",
          cat: "materiais"
        },
        {
          hanzi: "学生",
          pinyin: "xué shēng",
          pt: "Aluno / Estudante",
          cat: "materiais"
        },
        {
          hanzi: "考试",
          pinyin: "kǎo shì",
          pt: "Exame / Prova",
          cat: "materiais"
        },
        {
          hanzi: "作业",
          pinyin: "zuò yè",
          pt: "Lição de casa",
          cat: "materiais"
        },
        // Corpo
        {
          hanzi: "身体",
          pinyin: "shēn tǐ",
          pt: "Corpo",
          cat: "corpo"
        },
        {
          hanzi: "头",
          pinyin: "tóu",
          pt: "Cabeça",
          cat: "corpo"
        },
        {
          hanzi: "眼睛",
          pinyin: "yǎn jīng",
          pt: "Olho",
          cat: "corpo"
        },
        {
          hanzi: "鼻子",
          pinyin: "bí zi",
          pt: "Nariz",
          cat: "corpo"
        },
        {
          hanzi: "手",
          pinyin: "shǒu",
          pt: "Mão",
          cat: "corpo"
        },
        {
          hanzi: "脚",
          pinyin: "jiǎo",
          pt: "Pé",
          cat: "corpo"
        },
        // Tecnologia
        {
          hanzi: "电脑",
          pinyin: "diàn nǎo",
          pt: "Computador",
          cat: "tecnologia"
        },
        {
          hanzi: "手机",
          pinyin: "shǒu jī",
          pt: "Celular",
          cat: "tecnologia"
        },
        {
          hanzi: "耳机",
          pinyin: "ěr jī",
          pt: "Fones de ouvido",
          cat: "tecnologia"
        },
        {
          hanzi: "照片",
          pinyin: "zhào piàn",
          pt: "Foto",
          cat: "tecnologia"
        },
        {
          hanzi: "密码",
          pinyin: "mì mǎ",
          pt: "Senha",
          cat: "tecnologia"
        },
        // Transporte
        {
          hanzi: "汽车",
          pinyin: "qì chē",
          pt: "Carro",
          cat: "transporte"
        },
        {
          hanzi: "飞机",
          pinyin: "fēi jī",
          pt: "Avião",
          cat: "transporte"
        },
        {
          hanzi: "火车",
          pinyin: "huǒ chē",
          pt: "Trem",
          cat: "transporte"
        },
        {
          hanzi: "高铁",
          pinyin: "gāo tiě",
          pt: "Trem-bala",
          cat: "transporte"
        },
        {
          hanzi: "地铁",
          pinyin: "dì tiě",
          pt: "Metrô",
          cat: "transporte"
        },
        {
          hanzi: "公交车",
          pinyin: "gōng jiāo chē",
          pt: "Ônibus",
          cat: "transporte"
        },
        {
          hanzi: "出租车",
          pinyin: "chū zū chē",
          pt: "Táxi",
          cat: "transporte"
        },
        {
          hanzi: "自行车",
          pinyin: "zì xíng chē",
          pt: "Bicicleta",
          cat: "transporte"
        },
        {
          hanzi: "摩托车",
          pinyin: "mó tuō chē",
          pt: "Motocicleta",
          cat: "transporte"
        },
        {
          hanzi: "船",
          pinyin: "chuán",
          pt: "Barco",
          cat: "transporte"
        },
        {
          hanzi: "机场",
          pinyin: "jī chǎng",
          pt: "Aeroporto",
          cat: "transporte"
        },
        {
          hanzi: "火车站",
          pinyin: "huǒ chē zhàn",
          pt: "Estação Ferroviária",
          cat: "transporte"
        },
        {
          hanzi: "公交车站",
          pinyin: "gōng jiāo chē zhàn",
          pt: "Ponto de ônibus",
          cat: "transporte"
        },
        {
          hanzi: "红绿灯",
          pinyin: "hóng lǜ dēng",
          pt: "Semáforo",
          cat: "transporte"
        },
        {
          hanzi: "十字路口",
          pinyin: "shí zì lù kǒu",
          pt: "Interseção",
          cat: "transporte"
        }
      ];
      let currentSpeed = 1;
      let activeCategory = 'todas';
      let showOnlyStarred = false;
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
      // Função de Áudio TTS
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
      // --- Filtros de Vocabulário ---
      function filterCards() {
        const term = document.getElementById('searchInput').value.toLowerCase();
        const cards = document.querySelectorAll('#cardsGrid .card');
        cards.forEach(card => {
          const text = card.innerText.toLowerCase();
          const cardCategory = card.getAttribute('data-category');
          const isStarred = card.querySelector('.star-icon').classList.contains('active');
          const matchesSearch = text.includes(term);
          const matchesCategory = activeCategory === 'todas' || cardCategory === activeCategory;
          const matchesStar = !showOnlyStarred || isStarred;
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

      function updateStarCount() {
        const starredCount = document.querySelectorAll('.star-icon.active').length;
        document.getElementById('starCount').innerText = starredCount;
      }
      document.querySelectorAll('.star-icon').forEach(star => {
        star.addEventListener('click', (e) => {
          e.stopPropagation();
          star.classList.toggle('active');
          star.classList.toggle('fas');
          star.classList.toggle('far');
          updateStarCount();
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
      // Inicializa o contador do flashcard ao carregar
      updateCardContent();