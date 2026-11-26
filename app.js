// ==========================================================================
// LOGICA DE LA APLICACION DEL CUESTIONARIO
// Seleccion aleatoria de 30 preguntas con rotacion inteligente anti-repeticion.
// Prioriza automaticamente las preguntas no vistas del banco de 55.
// Evaluacion inmediata con colores de alto contraste:
// Rojo para seleccion incorrecta, Verde para la correcta.
// Explicacion tecnica oficial en cada pregunta.
// Calculo de nota final y desglose detallado.
// Cero emojis y cero stickers.
// ==========================================================================

(function () {
  'use strict';

  const TOTAL_QUESTIONS_PER_QUIZ = 30;
  const STORAGE_KEY_SEEN = 'mantenimiento_quiz_seen_ids_v1';

  // Obtener IDs vistos almacenados en el navegador
  function loadSeenIds() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SEEN);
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
  function saveSeenIds(seenSet) {
    try {
      const arr = Array.from(seenSet);
      localStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify(arr));
    } catch (e) {
      // Ignorar fallo de almacenamiento
    }
  }

  // Estado de la aplicacion
  const state = {
    seenQuestionIds: loadSeenIds(),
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

    btnHeaderRestart: document.getElementById('btnHeaderRestart'),
    headerQuestionCounter: document.getElementById('headerQuestionCounter'),
    headerScoreCounter: document.getElementById('headerScoreCounter'),
    progressBar: document.getElementById('progressBar'),

    questionModule: document.getElementById('questionModule'),
    questionIdBadge: document.getElementById('questionIdBadge'),
    questionCounter: document.getElementById('questionCounter'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    explanationBox: document.getElementById('explanationBox'),
    explanationText: document.getElementById('explanationText'),
    btnNextQuestion: document.getElementById('btnNextQuestion'),

    btnStartQuiz: document.getElementById('btnStartQuiz'),
    btnRestartQuiz: document.getElementById('btnRestartQuiz'),
    btnResetBank: document.getElementById('btnResetBank'),

    finalScoreNumber: document.getElementById('finalScoreNumber'),
    finalScorePercent: document.getElementById('finalScorePercent'),
    finalScoreScaleTen: document.getElementById('finalScoreScaleTen'),
    statCorrectCount: document.getElementById('statCorrectCount'),
    statIncorrectCount: document.getElementById('statIncorrectCount'),

    bankCoverageText: document.getElementById('bankCoverageText'),
    bankCoverageBar: document.getElementById('bankCoverageBar'),

    filterButtons: document.querySelectorAll('.filter-btn'),
    filterIncorrectBtn: document.getElementById('filterIncorrectBtn'),
    filterCorrectBtn: document.getElementById('filterCorrectBtn'),
    reviewListContainer: document.getElementById('reviewListContainer')
  };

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

  // Limpiar texto de pregunta removiendo numeracion prefijada (ej: "1. ¿Qué es..." -> "¿Qué es...")
  function cleanQuestionString(str) {
    if (!str) return '';
    return str.replace(/^\d+[\.\)]\s*/, '').trim();
  }

  // Cambiar pantalla activa
  function showScreen(screen) {
    elements.screenIntro.classList.remove('active');
    elements.screenQuiz.classList.remove('active');
    elements.screenResults.classList.remove('active');
    screen.classList.add('active');

    if (screen === elements.screenQuiz) {
      elements.btnHeaderRestart.style.display = 'inline-block';
    } else {
      elements.btnHeaderRestart.style.display = 'none';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Seleccionar 30 preguntas con rotacion inteligente garantizada
  function pickThirtyQuestions() {
    const totalBank = QUESTIONS_DATA.length; // 55 preguntas
    const seenSet = state.seenQuestionIds;

    // 1. Filtrar preguntas que aun no se han visto en esta sesion/ciclo
    const unseen = QUESTIONS_DATA.filter((q) => !seenSet.has(q.id));

    let chosenPool = [];

    if (unseen.length >= TOTAL_QUESTIONS_PER_QUIZ) {
      // Caso 1: Hay 30 o mas preguntas nunca vistas
      const shuffledUnseen = shuffleArray(unseen);
      chosenPool = shuffledUnseen.slice(0, TOTAL_QUESTIONS_PER_QUIZ);
      chosenPool.forEach((q) => seenSet.add(q.id));
    } else {
      // Caso 2: Hay menos de 30 no vistas (ej: quedan las 25 del segundo intento)
      // Tomamos OBLIGATORIAMENTE todas las no vistas
      chosenPool = [...unseen];
      chosenPool.forEach((q) => seenSet.add(q.id));

      // Completamos las faltantes (ej: 5 preguntas) con preguntas ya vistas, barajadas
      const needed = TOTAL_QUESTIONS_PER_QUIZ - chosenPool.length;
      const seenCandidates = QUESTIONS_DATA.filter((q) => !unseen.some((u) => u.id === q.id));
      const shuffledSeen = shuffleArray(seenCandidates);
      const fillers = shuffledSeen.slice(0, needed);

      chosenPool = chosenPool.concat(fillers);

      // Si ya cubrimos las 55 preguntas, reiniciamos el ciclo para futuras rondas
      state.seenQuestionIds.clear();
      chosenPool.forEach((q) => state.seenQuestionIds.add(q.id));
    }

    // Guardar estado actualizado en localStorage
    saveSeenIds(state.seenQuestionIds);

    // Barajar finalmente las 30 preguntas para que los nuevos no salgan siempre en bloque al inicio
    return shuffleArray(chosenPool);
  }

  // Inicializar nuevo intento de cuestionario
  function initQuiz() {
    if (!Array.isArray(QUESTIONS_DATA) || QUESTIONS_DATA.length === 0) {
      alert('Error: No se pudo cargar el banco de preguntas.');
      return;
    }

    const chosen = pickThirtyQuestions();

    // Preparar opciones mezcladas para cada pregunta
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

    // Actualizar encabezados y progreso
    elements.headerQuestionCounter.textContent = 'Pregunta ' + questionNumber + ' de ' + total;
    elements.questionCounter.textContent = 'Pregunta ' + questionNumber + ' de ' + total;
    elements.questionModule.textContent = current.modulo;
    elements.questionIdBadge.textContent = 'Banco Oficial #' + current.id;

    const progressPercent = ((state.currentIndex) / total) * 100;
    elements.progressBar.style.width = progressPercent + '%';

    // Texto limpio de la pregunta sin prefijo redundante
    elements.questionText.textContent = current.preguntaLimpia;

    // Ocultar explicacion y boton siguiente
    elements.explanationBox.classList.remove('active');
    elements.explanationText.textContent = '';
    elements.btnNextQuestion.style.display = 'none';

    // Generar botones de opciones (A, B, C, D)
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
        handleOptionSelect(index, btn);
      });

      elements.optionsContainer.appendChild(btn);
    });
  }

  // Manejar seleccion de opcion por parte del usuario
  function handleOptionSelect(selectedIndex, selectedBtn) {
    if (state.currentAnswered) return;
    state.currentAnswered = true;

    const current = state.selectedQuestions[state.currentIndex];
    const selectedOption = current.shuffledOptions[selectedIndex];
    const isCorrect = selectedOption.isCorrect;

    if (isCorrect) {
      state.score++;
    }

    // Actualizar contador del encabezado
    elements.headerScoreCounter.textContent = state.score + ' Acierto' + (state.score === 1 ? '' : 's');

    // Registrar respuesta para el informe final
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

    // Deshabilitar todos los botones y aplicar estilos de alto contraste
    const optionButtons = elements.optionsContainer.querySelectorAll('.option-btn');

    optionButtons.forEach((btn, index) => {
      btn.disabled = true;
      const opt = current.shuffledOptions[index];
      const badge = btn.querySelector('.option-badge');

      if (opt.isCorrect) {
        // La respuesta correcta siempre se marca en VERDE
        btn.classList.add('state-correct');
        badge.textContent = 'Respuesta Correcta';
        btn.setAttribute('aria-checked', 'true');
      } else if (index === selectedIndex && !isCorrect) {
        // La seleccionada incorrecta se marca en ROJO
        btn.classList.add('state-incorrect');
        badge.textContent = 'Tu Seleccion (Incorrecta)';
        btn.setAttribute('aria-checked', 'true');
      } else {
        // Las demas incorrectas no elegidas se atenúan
        btn.classList.add('state-dimmed');
      }
    });

    // Mostrar explicacion tecnica abajo
    elements.explanationText.textContent = current.explicacion;
    elements.explanationBox.classList.add('active');

    // Configurar boton siguiente
    if (state.currentIndex + 1 < state.selectedQuestions.length) {
      elements.btnNextQuestion.textContent = 'Siguiente Pregunta';
    } else {
      elements.btnNextQuestion.textContent = 'Ver Calificacion Final';
    }
    elements.btnNextQuestion.style.display = 'block';

    // Desplazar suavemente hacia la explicacion en pantallas moviles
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
    const total = state.selectedQuestions.length;
    const correct = state.score;
    const incorrect = total - correct;
    const percentage = Math.round((correct / total) * 100);
    const scaleTen = ((correct / total) * 10).toFixed(1);

    elements.progressBar.style.width = '100%';
    elements.headerQuestionCounter.textContent = 'Evaluacion Finalizada';
    elements.btnHeaderRestart.style.display = 'none';

    elements.finalScoreNumber.textContent = correct;
    elements.finalScorePercent.textContent = percentage + '% de efectividad';
    elements.finalScoreScaleTen.textContent = 'Nota: ' + scaleTen + ' / 10 (' + correct + ' de ' + total + ')';

    elements.statCorrectCount.textContent = correct;
    elements.statIncorrectCount.textContent = incorrect;

    // Actualizar indicador de cobertura del banco de 55
    const totalBank = QUESTIONS_DATA.length;
    const seenCount = state.seenQuestionIds.size;
    const coveragePercent = Math.min(100, Math.round((seenCount / totalBank) * 100));

    elements.bankCoverageText.textContent = 'Has practicado ' + seenCount + ' de las ' + totalBank + ' preguntas del banco oficial (' + coveragePercent + '%).';
    elements.bankCoverageBar.style.width = coveragePercent + '%';

    elements.filterIncorrectBtn.textContent = 'Solo Incorrectas (' + incorrect + ')';
    elements.filterCorrectBtn.textContent = 'Solo Correctas (' + correct + ')';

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

  // Reiniciar ciclo completo del banco
  function resetEntireBankCycle() {
    state.seenQuestionIds.clear();
    saveSeenIds(state.seenQuestionIds);
    initQuiz();
  }

  // Manejar click en boton reiniciar superior
  function handleHeaderRestart() {
    if (state.currentIndex > 0) {
      const confirmRestart = confirm('¿Deseas reiniciar el cuestionario? Se barajará un nuevo conjunto de 30 preguntas priorizando las que aún no has visto.');
      if (!confirmRestart) return;
    }
    initQuiz();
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
  elements.btnStartQuiz.addEventListener('click', initQuiz);
  elements.btnRestartQuiz.addEventListener('click', initQuiz);
  elements.btnResetBank.addEventListener('click', resetEntireBankCycle);
  elements.btnHeaderRestart.addEventListener('click', handleHeaderRestart);
  elements.btnNextQuestion.addEventListener('click', handleNextQuestion);

  elements.filterButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      elements.filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderReviewList(filter);
    });
  });

})();
