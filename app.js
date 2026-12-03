// ==========================================================================
// LOGICA DE LA APLICACION CON DOS CUESTIONARIOS SEPARADOS:
// 1. Cuestionario parcial final (60 preguntas nuevas)
// 2. Laboratorio (no estudiar) (55 preguntas anteriores)
// Seleccion aleatoria de 30 preguntas con rotacion inteligente anti-repeticion.
// Evaluacion inmediata con colores de alto contraste:
// Rojo para seleccion incorrecta, Verde para la correcta.
// Explicacion tecnica oficial en cada pregunta.
// Calculo de nota final y desglose detallado.
// Cero emojis y cero stickers.
// ==========================================================================

(function () {
  'use strict';

  const TOTAL_QUESTIONS_PER_QUIZ = 30;

  // Definicion de ambos bancos completamente separados
  const QUIZ_CONFIGS = {
    final: {
      key: 'final',
      title: 'Cuestionario parcial final',
      storageKey: 'arqui_parcial_final_seen_ids_v1',
      isLab: false,
      getData: function () {
        return typeof FINAL_QUESTIONS_DATA !== 'undefined' ? FINAL_QUESTIONS_DATA : [];
      }
    },
    lab: {
      key: 'lab',
      title: 'Laboratorio (no estudiar)',
      storageKey: 'mantenimiento_quiz_seen_ids_v1',
      isLab: true,
      getData: function () {
        return typeof QUESTIONS_DATA !== 'undefined' ? QUESTIONS_DATA : [];
      }
    }
  };

  // Obtener IDs vistos almacenados en el navegador para un cuestionario especifico
  function loadSeenIds(storageKey) {
    try {
      const data = localStorage.getItem(storageKey);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return new Set(parsed);
        }
      }
    } catch (e) {
      // Ignorar fallo de almacenamiento si esta desactivado
    }
    return new Set();
  }

  // Guardar IDs vistos en el almacenamiento del navegador
  function saveSeenIds(storageKey, seenSet) {
    try {
      const arr = Array.from(seenSet);
      localStorage.setItem(storageKey, JSON.stringify(arr));
    } catch (e) {
      // Ignorar fallo de almacenamiento
    }
  }

  // Estado de la aplicacion
  const state = {
    activeQuizKey: 'final',
    seenByQuiz: {
      final: loadSeenIds(QUIZ_CONFIGS.final.storageKey),
      lab: loadSeenIds(QUIZ_CONFIGS.lab.storageKey)
    },
    selectedQuestions: [],
    currentIndex: 0,
    score: 0,
    answersLog: [],
    currentAnswered: false,
    activeFilter: 'all'
  };

  // Elementos DOM
  const elements = {
    screenIntro: document.getElementById('screenIntro'),
    screenQuiz: document.getElementById('screenQuiz'),
    screenResults: document.getElementById('screenResults'),

    headerBrandTitle: document.getElementById('headerBrandTitle'),
    btnHeaderMenu: document.getElementById('btnHeaderMenu'),
    btnHeaderRestart: document.getElementById('btnHeaderRestart'),
    headerQuestionCounter: document.getElementById('headerQuestionCounter'),
    headerScoreCounter: document.getElementById('headerScoreCounter'),
    progressBar: document.getElementById('progressBar'),

    finalCoveragePreview: document.getElementById('finalCoveragePreview'),
    labCoveragePreview: document.getElementById('labCoveragePreview'),
    btnStartFinalQuiz: document.getElementById('btnStartFinalQuiz'),
    btnStartLabQuiz: document.getElementById('btnStartLabQuiz'),

    activeQuizBanner: document.getElementById('activeQuizBanner'),
    questionModule: document.getElementById('questionModule'),
    questionIdBadge: document.getElementById('questionIdBadge'),
    questionCounter: document.getElementById('questionCounter'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    explanationBox: document.getElementById('explanationBox'),
    explanationText: document.getElementById('explanationText'),
    btnNextQuestion: document.getElementById('btnNextQuestion'),

    resultsQuizTitle: document.getElementById('resultsQuizTitle'),
    btnRestartQuiz: document.getElementById('btnRestartQuiz'),
    btnResetBank: document.getElementById('btnResetBank'),
    btnBackToMenu: document.getElementById('btnBackToMenu'),

    finalScoreNumber: document.getElementById('finalScoreNumber'),
    finalScorePercent: document.getElementById('finalScorePercent'),
    finalScoreScaleTen: document.getElementById('finalScoreScaleTen'),
    statCorrectCount: document.getElementById('statCorrectCount'),
    statIncorrectCount: document.getElementById('statIncorrectCount'),

    bankCoverageTitle: document.getElementById('bankCoverageTitle'),
    bankCoverageText: document.getElementById('bankCoverageText'),
    bankCoverageBar: document.getElementById('bankCoverageBar'),

    filterButtons: document.querySelectorAll('.filter-btn'),
    filterIncorrectBtn: document.getElementById('filterIncorrectBtn'),
    filterCorrectBtn: document.getElementById('filterCorrectBtn'),
    reviewListContainer: document.getElementById('reviewListContainer')
  };

  function getActiveConfig() {
    return QUIZ_CONFIGS[state.activeQuizKey];
  }

  function getActiveSeenSet() {
    return state.seenByQuiz[state.activeQuizKey];
  }

  // Algoritmo Fisher-Yates para mezcla aleatoria
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  // Limpiar texto de pregunta removiendo numeracion prefijada
  function cleanQuestionString(str) {
    if (!str) return '';
    return str.replace(/^\d+[\.\)]\s*/, '').trim();
  }

  // Actualizar vista previa de avance en la pantalla inicial
  function updateIntroPreviews() {
    const finalTotal = QUIZ_CONFIGS.final.getData().length;
    const finalSeen = state.seenByQuiz.final.size;
    elements.finalCoveragePreview.textContent = 'Progreso en este banco: ' + finalSeen + ' de ' + finalTotal + ' preguntas vistas.';

    const labTotal = QUIZ_CONFIGS.lab.getData().length;
    const labSeen = state.seenByQuiz.lab.size;
    elements.labCoveragePreview.textContent = 'Progreso en este banco: ' + labSeen + ' de ' + labTotal + ' preguntas vistas.';
  }

  // Cambiar pantalla activa
  function showScreen(screen) {
    elements.screenIntro.classList.remove('active');
    elements.screenQuiz.classList.remove('active');
    elements.screenResults.classList.remove('active');
    screen.classList.add('active');

    if (screen === elements.screenIntro) {
      elements.headerBrandTitle.textContent = 'Cuestionarios de Estudio';
      elements.btnHeaderMenu.style.display = 'none';
      elements.btnHeaderRestart.style.display = 'none';
      elements.headerScoreCounter.style.display = 'none';
      elements.headerQuestionCounter.textContent = '2 Bancos';
      elements.progressBar.style.width = '0%';
      updateIntroPreviews();
    } else if (screen === elements.screenQuiz) {
      elements.btnHeaderMenu.style.display = 'inline-block';
      elements.btnHeaderRestart.style.display = 'inline-block';
    } else {
      elements.btnHeaderMenu.style.display = 'inline-block';
      elements.btnHeaderRestart.style.display = 'none';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Seleccionar 30 preguntas con rotacion inteligente garantizada para el banco activo
  function pickThirtyQuestions(bankData, storageKey, seenSet) {
    let unseen = bankData.filter((q) => !seenSet.has(q.id));

    // Si ya se cubrio el 100% del banco en rondas previas, iniciar un ciclo nuevo
    if (unseen.length === 0) {
      seenSet.clear();
      unseen = [...bankData];
    }

    let chosenPool = [];

    if (unseen.length >= TOTAL_QUESTIONS_PER_QUIZ) {
      const shuffledUnseen = shuffleArray(unseen);
      chosenPool = shuffledUnseen.slice(0, TOTAL_QUESTIONS_PER_QUIZ);
      chosenPool.forEach((q) => seenSet.add(q.id));
    } else {
      chosenPool = [...unseen];
      const needed = TOTAL_QUESTIONS_PER_QUIZ - chosenPool.length;
      const seenCandidates = bankData.filter((q) => !unseen.some((u) => u.id === q.id));
      const shuffledSeen = shuffleArray(seenCandidates);
      chosenPool = chosenPool.concat(shuffledSeen.slice(0, needed));
      chosenPool.forEach((q) => seenSet.add(q.id));
    }

    saveSeenIds(storageKey, seenSet);
    return shuffleArray(chosenPool);
  }

  // Inicializar nuevo intento para el cuestionario elegido
  function initQuiz(quizKey) {
    if (quizKey && QUIZ_CONFIGS[quizKey]) {
      state.activeQuizKey = quizKey;
    }

    const config = getActiveConfig();
    const bankData = config.getData();

    if (!Array.isArray(bankData) || bankData.length === 0) {
      alert('Error: No se pudo cargar el banco de preguntas.');
      return;
    }

    const seenSet = getActiveSeenSet();
    const chosen = pickThirtyQuestions(bankData, config.storageKey, seenSet);

    state.selectedQuestions = chosen.map((q) => {
      const allOptions = [
        { text: q.respuestaCorrecta, isCorrect: true },
        ...q.distractores.map((d) => ({ text: d, isCorrect: false }))
      ];
      return {
        id: q.id,
        modulo: q.modulo,
        preguntaOriginal: q.pregunta,
        preguntaLimpia: cleanQuestionString(q.pregunta),
        respuestaCorrecta: q.respuestaCorrecta,
        explicacion: q.explicacion,
        shuffledOptions: shuffleArray(allOptions)
      };
    });

    state.currentIndex = 0;
    state.score = 0;
    state.answersLog = [];
    state.currentAnswered = false;
    state.activeFilter = 'all';

    elements.headerBrandTitle.textContent = config.title;
    elements.activeQuizBanner.textContent = config.title;
    elements.activeQuizBanner.classList.toggle('is-lab', config.isLab);

    elements.headerScoreCounter.style.display = 'inline-block';
    elements.headerScoreCounter.textContent = '0 Aciertos';

    showScreen(elements.screenQuiz);
    renderCurrentQuestion();
  }

  // Renderizar la pregunta actual
  function renderCurrentQuestion() {
    state.currentAnswered = false;
    const current = state.selectedQuestions[state.currentIndex];
    const total = state.selectedQuestions.length;
    const questionNumber = state.currentIndex + 1;

    elements.headerQuestionCounter.textContent = 'Pregunta ' + questionNumber + ' de ' + total;
    elements.questionCounter.textContent = 'Pregunta ' + questionNumber + ' de ' + total;
    elements.questionModule.textContent = current.modulo;
    elements.questionIdBadge.textContent = 'Banco Oficial #' + current.id;

    const progressPercent = (state.currentIndex / total) * 100;
    elements.progressBar.style.width = progressPercent + '%';

    elements.questionText.textContent = current.preguntaLimpia;

    elements.explanationBox.classList.remove('active');
    elements.explanationText.textContent = '';
    elements.btnNextQuestion.style.display = 'none';

    elements.optionsContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    current.shuffledOptions.forEach((option, index) => {
      const letter = letters[index] || String(index + 1);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');

      btn.innerHTML = `
        <span class="option-letter">${letter}</span>
        <div class="option-text-wrapper">
          <span class="option-text">${escapeHtml(option.text)}</span>
          <span class="option-badge"></span>
        </div>
      `;

      btn.addEventListener('click', function () {
        handleOptionSelect(index);
      });

      elements.optionsContainer.appendChild(btn);
    });
  }

  // Manejar seleccion de opcion por parte del usuario
  function handleOptionSelect(selectedIndex) {
    if (state.currentAnswered) return;
    state.currentAnswered = true;

    const current = state.selectedQuestions[state.currentIndex];
    const selectedOption = current.shuffledOptions[selectedIndex];
    const isCorrect = selectedOption.isCorrect;

    if (isCorrect) {
      state.score++;
    }

    elements.headerScoreCounter.textContent = state.score + ' Acierto' + (state.score === 1 ? '' : 's');

    state.answersLog.push({
      questionNumber: state.currentIndex + 1,
      bankId: current.id,
      modulo: current.modulo,
      pregunta: current.preguntaLimpia,
      selectedAnswer: selectedOption.text,
      correctAnswer: current.respuestaCorrecta,
      isCorrect: isCorrect,
      explicacion: current.explicacion
    });

    const optionButtons = elements.optionsContainer.querySelectorAll('.option-btn');

    optionButtons.forEach((btn, index) => {
      btn.disabled = true;
      const opt = current.shuffledOptions[index];
      const badge = btn.querySelector('.option-badge');

      if (opt.isCorrect) {
        btn.classList.add('state-correct');
        badge.textContent = 'Respuesta Correcta';
        btn.setAttribute('aria-checked', 'true');
      } else if (index === selectedIndex && !isCorrect) {
        btn.classList.add('state-incorrect');
        badge.textContent = 'Tu Seleccion (Incorrecta)';
        btn.setAttribute('aria-checked', 'true');
      } else {
        btn.classList.add('state-dimmed');
      }
    });

    elements.explanationText.textContent = current.explicacion;
    elements.explanationBox.classList.add('active');

    if (state.currentIndex + 1 < state.selectedQuestions.length) {
      elements.btnNextQuestion.textContent = 'Siguiente Pregunta';
    } else {
      elements.btnNextQuestion.textContent = 'Ver Calificacion Final';
    }
    elements.btnNextQuestion.style.display = 'block';

    setTimeout(() => {
      elements.explanationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 120);
  }

  // Avanzar a la siguiente pregunta o mostrar resultados
  function handleNextQuestion() {
    if (state.currentIndex + 1 < state.selectedQuestions.length) {
      state.currentIndex++;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showResults();
    }
  }

  // Mostrar pantalla de resultados y nota
  function showResults() {
    const config = getActiveConfig();
    const bankData = config.getData();
    const seenSet = getActiveSeenSet();

    const total = state.selectedQuestions.length;
    const correct = state.score;
    const incorrect = total - correct;
    const percentage = Math.round((correct / total) * 100);
    const scaleTen = ((correct / total) * 10).toFixed(1);

    elements.progressBar.style.width = '100%';
    elements.headerQuestionCounter.textContent = 'Evaluacion Finalizada';
    elements.resultsQuizTitle.textContent = 'Resultado: ' + config.title;

    elements.finalScoreNumber.textContent = correct;
    elements.finalScorePercent.textContent = percentage + '% de efectividad';
    elements.finalScoreScaleTen.textContent = 'Nota: ' + scaleTen + ' / 10 (' + correct + ' de ' + total + ')';

    elements.statCorrectCount.textContent = correct;
    elements.statIncorrectCount.textContent = incorrect;

    const totalBank = bankData.length;
    const seenCount = seenSet.size;
    const coveragePercent = Math.min(100, Math.round((seenCount / totalBank) * 100));

    elements.bankCoverageTitle.textContent = 'Cobertura de ' + config.title + ' (' + totalBank + ' Preguntas)';
    elements.bankCoverageText.textContent = 'Has practicado ' + seenCount + ' de las ' + totalBank + ' preguntas de este banco (' + coveragePercent + '%).';
    elements.bankCoverageBar.style.width = coveragePercent + '%';

    elements.filterIncorrectBtn.textContent = 'Solo Incorrectas (' + incorrect + ')';
    elements.filterCorrectBtn.textContent = 'Solo Correctas (' + correct + ')';

    elements.filterButtons.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
    });

    renderReviewList('all');
    showScreen(elements.screenResults);
  }

  // Renderizar la lista de revision detallada de respuestas
  function renderReviewList(filter) {
    state.activeFilter = filter;
    elements.reviewListContainer.innerHTML = '';

    const filtered = state.answersLog.filter((item) => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'incorrect') return !item.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      const emptyMsg = document.createElement('div');
      emptyMsg.style.padding = '20px';
      emptyMsg.style.textAlign = 'center';
      emptyMsg.style.color = '#64748b';
      emptyMsg.textContent = 'No hay preguntas en esta categoria.';
      elements.reviewListContainer.appendChild(emptyMsg);
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'review-item ' + (item.isCorrect ? 'item-correct' : 'item-incorrect');

      const statusBadge = item.isCorrect
        ? '<span class="review-badge correct">Acierto</span>'
        : '<span class="review-badge incorrect">Fallo</span>';

      let userAnsHtml = '';
      if (!item.isCorrect) {
        userAnsHtml = `
          <div class="review-answer-block review-user-ans was-incorrect">
            <strong>Tu respuesta:</strong> ${escapeHtml(item.selectedAnswer)}
          </div>
        `;
      }

      card.innerHTML = `
        <div class="review-item-header">
          <span class="review-item-num">Pregunta ${item.questionNumber} - [Banco #${item.bankId}] - ${escapeHtml(item.modulo)}</span>
          ${statusBadge}
        </div>
        <div class="review-question">${escapeHtml(item.pregunta)}</div>
        ${userAnsHtml}
        <div class="review-answer-block review-correct-ans">
          <strong>Respuesta correcta:</strong> ${escapeHtml(item.correctAnswer)}
        </div>
        <div class="review-explanation">
          <strong>Explicacion:</strong> ${escapeHtml(item.explicacion)}
        </div>
      `;

      elements.reviewListContainer.appendChild(card);
    });
  }

  // Reiniciar ciclo completo del banco activo
  function resetActiveBankCycle() {
    const config = getActiveConfig();
    const seenSet = getActiveSeenSet();
    seenSet.clear();
    saveSeenIds(config.storageKey, seenSet);
    initQuiz(state.activeQuizKey);
  }

  // Manejar click en boton reiniciar superior
  function handleHeaderRestart() {
    if (state.currentIndex > 0) {
      const confirmRestart = confirm('¿Deseas reiniciar este cuestionario? Se seleccionara un nuevo conjunto de 30 preguntas priorizando las que aun no has visto.');
      if (!confirmRestart) return;
    }
    initQuiz(state.activeQuizKey);
  }

  // Volver al menu de seleccion de cuestionarios
  function handleBackToMenu() {
    if (elements.screenQuiz.classList.contains('active') && state.currentIndex > 0) {
      const confirmLeave = confirm('¿Deseas salir del cuestionario actual y volver a la seleccion de cuestionarios?');
      if (!confirmLeave) return;
    }
    showScreen(elements.screenIntro);
  }

  // Utilidad para sanitizar texto HTML
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Event Listeners
  elements.btnStartFinalQuiz.addEventListener('click', function () {
    initQuiz('final');
  });
  elements.btnStartLabQuiz.addEventListener('click', function () {
    initQuiz('lab');
  });
  elements.btnRestartQuiz.addEventListener('click', function () {
    initQuiz(state.activeQuizKey);
  });
  elements.btnResetBank.addEventListener('click', resetActiveBankCycle);
  elements.btnHeaderRestart.addEventListener('click', handleHeaderRestart);
  elements.btnHeaderMenu.addEventListener('click', handleBackToMenu);
  elements.btnBackToMenu.addEventListener('click', handleBackToMenu);
  elements.btnNextQuestion.addEventListener('click', handleNextQuestion);

  elements.filterButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      elements.filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderReviewList(filter);
    });
  });

  // Inicializar contadores de vista previa en portada
  updateIntroPreviews();

})();
