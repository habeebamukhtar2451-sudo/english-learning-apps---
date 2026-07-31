/* ==========================================================================
   ENGLISH LEARNING - MAIN LOGIC ENGINE (STEPS 1 TO 5)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // State Variables
  let currentDayIndex = 0;
  let userXP = parseInt(localStorage.getItem('el_xp')) || 0;
  let userStreak = parseInt(localStorage.getItem('el_streak')) || 0;
  let userName = localStorage.getItem('el_username') || 'Learner Account';

  let selectedWordChips = [];
  
  // Step 4 Spelling State
  let currentSpellingIndex = 0;
  let spellingScore = 0;
  let spellingAnswered = false;

  // Step 5 Quiz State
  let currentQuizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  // Initialize
  initApp();

  function initApp() {
    updateProfileAndStats();
    renderDaysList();
    loadDayContent(currentDayIndex);
    renderDashboardGrammarRules();
    setupTabNavigation();
    setupAccordionEvents();
    setupProfileEdit();
    setupDictionaryCom();
  }

  /* ==========================================================================
     1. STATS & PROFILE
     ========================================================================== */
  function updateProfileAndStats() {
    document.getElementById('user-xp').textContent = userXP;
    document.getElementById('user-streak').textContent = userStreak;
    document.getElementById('profile-xp').textContent = userXP;
    document.getElementById('profile-streak').textContent = `${userStreak} Days`;
    document.getElementById('display-user-name').textContent = userName;
  }

  function setupProfileEdit() {
    document.getElementById('btn-edit-profile').addEventListener('click', () => {
      const newName = prompt('Enter your display name:', userName);
      if (newName && newName.trim() !== '') {
        userName = newName.trim();
        localStorage.setItem('el_username', userName);
        updateProfileAndStats();
      }
    });
  }

  /* ==========================================================================
     2. NAVIGATION & TAB SWITCHING
     ========================================================================== */
  function setupTabNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));

        btn.classList.add('active');
        const targetTab = btn.getAttribute('data-tab');
        document.getElementById(targetTab).classList.add('active');
      });
    });

    document.querySelectorAll('.step-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const stepNum = parseInt(btn.getAttribute('data-step'));
        switchStep(stepNum);
      });
    });
  }

  function renderDaysList() {
    const daysContainer = document.getElementById('days-list');
    daysContainer.innerHTML = '';

    LESSONS_DATA.forEach((lesson, index) => {
      const btn = document.createElement('button');
      btn.className = `day-item-btn ${index === currentDayIndex ? 'active' : ''}`;
      btn.innerHTML = `
        <span><i class="fa-solid fa-calendar-day"></i> Day ${lesson.day}</span>
        ${index === currentDayIndex ? '<i class="fa-solid fa-spinner fa-spin"></i>' : '<i class="fa-solid fa-check-circle"></i>'}
      `;
      btn.addEventListener('click', () => {
        currentDayIndex = index;
        renderDaysList();
        loadDayContent(currentDayIndex);
      });
      daysContainer.appendChild(btn);
    });
  }

  /* ==========================================================================
     3. DAY CONTENT LOAD & STEP NAVIGATION
     ========================================================================== */
  function loadDayContent(dayIndex) {
    const data = LESSONS_DATA[dayIndex];
    document.getElementById('lesson-title').textContent = data.title;

    // Step 1: Lecture Accordion
    const accordionBox = document.getElementById('interactive-lecture-accordion');
    accordionBox.innerHTML = '';
    data.accordionModules.forEach((mod, i) => {
      const item = document.createElement('div');
      item.className = `accordion-item ${i === 0 ? 'open' : ''}`;
      item.innerHTML = `
        <div class="accordion-header">
          <span>${mod.title}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </div>
        <div class="accordion-body">${mod.content}</div>
      `;
      accordionBox.appendChild(item);
    });

    // Step 2: Word Order
    selectedWordChips = [];
    renderWordChips(data.wordOrder.scrambledWords);
    renderDropZone();

    // Step 3: Voice Target
    document.getElementById('target-speaking-text').textContent = `"${data.voiceTarget}"`;
    document.getElementById('speech-transcript').textContent = '...';

    // Step 4: Spelling Challenge
    currentSpellingIndex = 0;
    spellingScore = 0;
    loadSpellingQuestion();

    // Step 5: Quiz
    currentQuizIndex = 0;
    quizScore = 0;
    loadQuizQuestion();

    switchStep(1);
  }

  function setupAccordionEvents() {
    document.getElementById('interactive-lecture-accordion').addEventListener('click', (e) => {
      const header = e.target.closest('.accordion-header');
      if (header) {
        header.parentElement.classList.toggle('open');
      }
    });

    document.getElementById('btn-next-to-step2').addEventListener('click', () => switchStep(2));
    document.getElementById('btn-next-to-step3').addEventListener('click', () => switchStep(3));
    document.getElementById('btn-next-to-step4').addEventListener('click', () => switchStep(4));

    document.getElementById('btn-listen-lecture').addEventListener('click', () => {
      const utterance = new SpeechSynthesisUtterance(LESSONS_DATA[currentDayIndex].voiceTarget);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    });
  }

  function switchStep(stepNum) {
    document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.step-tab-btn').forEach(el => el.classList.remove('active'));

    document.getElementById(`step-${stepNum}`).classList.add('active');
    document.querySelector(`.step-tab-btn[data-step="${stepNum}"]`).classList.add('active');

    const progressPercent = (stepNum / 5) * 100;
    document.getElementById('lesson-progress-bar').style.width = `${progressPercent}%`;
    document.getElementById('progress-text').textContent = `Step ${stepNum} of 5`;
  }

  /* ==========================================================================
     4. STEP 2: WORD ORDER
     ========================================================================== */
  function renderWordChips(words) {
    const container = document.getElementById('word-chips-container');
    container.innerHTML = '';
    words.forEach(word => {
      const chip = document.createElement('div');
      chip.className = 'word-chip';
      chip.textContent = word;
      chip.addEventListener('click', () => {
        selectedWordChips.push(word);
        chip.style.display = 'none';
        renderDropZone();
      });
      container.appendChild(chip);
    });
  }

  function renderDropZone() {
    const dropZone = document.getElementById('sentence-drop-zone');
    dropZone.innerHTML = '';
    if (selectedWordChips.length === 0) {
      dropZone.innerHTML = '<span style="color: var(--text-muted);">Tap words below to build sentence...</span>';
      return;
    }

    selectedWordChips.forEach((word, index) => {
      const chip = document.createElement('div');
      chip.className = 'word-chip';
      chip.textContent = word;
      chip.addEventListener('click', () => {
        selectedWordChips.splice(index, 1);
        document.querySelectorAll('#word-chips-container .word-chip').forEach(c => {
          if (c.textContent === word && c.style.display === 'none') {
            c.style.display = 'inline-block';
          }
        });
        renderDropZone();
      });
      dropZone.appendChild(chip);
    });
  }

  document.getElementById('btn-check-sentence').addEventListener('click', () => {
    const userAns = selectedWordChips.join(' ').toLowerCase().trim();
    const targetAns = LESSONS_DATA[currentDayIndex].wordOrder.targetSentence.toLowerCase().trim();
    const feedback = document.getElementById('step2-feedback');

    if (userAns === targetAns) {
      feedback.className = 'feedback-msg correct';
      feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Great job! Perfect Sentence.';
      document.getElementById('btn-next-to-step3').classList.remove('hidden');
    } else {
      feedback.className = 'feedback-msg wrong';
      feedback.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Incorrect order! Try again.';
    }
  });

  document.getElementById('btn-reset-words').addEventListener('click', () => {
    selectedWordChips = [];
    renderDropZone();
    renderWordChips(LESSONS_DATA[currentDayIndex].wordOrder.scrambledWords);
  });

  /* ==========================================================================
     5. STEP 3: VOICE SPEECH
     ========================================================================== */
  const btnStartMic = document.getElementById('btn-start-mic');
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    btnStartMic.addEventListener('click', () => {
      btnStartMic.classList.add('listening');
      recognition.start();
    });

    recognition.onresult = (e) => {
      btnStartMic.classList.remove('listening');
      const said = e.results[0][0].transcript.toLowerCase().replace(/[.,]/g, "").trim();
      document.getElementById('speech-transcript').textContent = `"${said}"`;
      const target = LESSONS_DATA[currentDayIndex].voiceTarget.toLowerCase().replace(/[.,]/g, "").trim();

      if (said === target) {
        document.getElementById('step3-feedback').className = 'feedback-msg correct';
        document.getElementById('step3-feedback').textContent = 'Excellent Pronunciation!';
        document.getElementById('btn-next-to-step4').disabled = false;
      } else {
        document.getElementById('step3-feedback').className = 'feedback-msg wrong';
        document.getElementById('step3-feedback').textContent = 'Mismatched! Try speaking again.';
      }
    };
  }

  /* ==========================================================================
     6. STEP 4: SPELLING CHALLENGE (5 QUESTIONS WITH FEEDBACK)
     ========================================================================== */
  function loadSpellingQuestion() {
    spellingAnswered = false;
    const questions = LESSONS_DATA[currentDayIndex].spellingQuestions;
    const q = questions[currentSpellingIndex];

    document.getElementById('spelling-question-counter').textContent = `Word ${currentSpellingIndex + 1} of ${questions.length}`;
    document.getElementById('btn-spelling-next').classList.add('hidden');
    document.getElementById('step4-spelling-feedback').textContent = '';

    const container = document.getElementById('spelling-question-container');
    container.innerHTML = `
      <h3>${q.promptWord}</h3>
      <div class="quiz-options-list margin-top-12">
        ${q.options.map((opt, i) => `
          <div class="quiz-option-card" data-opt-idx="${i}">
            <span>${opt}</span>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('.quiz-option-card').forEach(card => {
      card.addEventListener('click', () => handleSpellingSelect(card, q));
    });
  }

  function handleSpellingSelect(selectedCard, qData) {
    if (spellingAnswered) return;
    spellingAnswered = true;

    const chosenIdx = parseInt(selectedCard.getAttribute('data-opt-idx'));
    const allCards = document.querySelectorAll('#spelling-question-container .quiz-option-card');

    allCards.forEach(c => c.classList.add('disabled'));

    if (chosenIdx === qData.correct) {
      spellingScore++;
      selectedCard.classList.add('correct');
      document.getElementById('step4-spelling-feedback').className = 'feedback-msg inline-feedback correct';
      document.getElementById('step4-spelling-feedback').textContent = 'Correct Spelling!';
    } else {
      selectedCard.classList.add('wrong');
      allCards[qData.correct].classList.add('correct');
      document.getElementById('step4-spelling-feedback').className = 'feedback-msg inline-feedback wrong';
      document.getElementById('step4-spelling-feedback').textContent = 'Incorrect Spelling!';
    }

    document.getElementById('btn-spelling-next').classList.remove('hidden');
  }

  document.getElementById('btn-spelling-next').addEventListener('click', () => {
    const questions = LESSONS_DATA[currentDayIndex].spellingQuestions;
    if (currentSpellingIndex < questions.length - 1) {
      currentSpellingIndex++;
      loadSpellingQuestion();
    } else {
      switchStep(5);
    }
  });

  /* ==========================================================================
     7. STEP 5: GAMIFIED QUIZ & CELEBRATION POP-UP
     ========================================================================== */
  function loadQuizQuestion() {
    quizAnswered = false;
    const questions = LESSONS_DATA[currentDayIndex].quiz;
    const q = questions[currentQuizIndex];

    document.getElementById('quiz-question-counter').textContent = `Question ${currentQuizIndex + 1} of ${questions.length}`;
    document.getElementById('btn-quiz-next').classList.add('hidden');
    document.getElementById('step5-feedback').textContent = '';

    const container = document.getElementById('quiz-question-container');
    container.innerHTML = `
      <h3>${q.question}</h3>
      <div class="quiz-options-list margin-top-12">
        ${q.options.map((opt, i) => `
          <div class="quiz-option-card" data-opt-idx="${i}">
            <span>${opt}</span>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('.quiz-option-card').forEach(card => {
      card.addEventListener('click', () => handleQuizSelect(card, q));
    });
  }

  function handleQuizSelect(selectedCard, qData) {
    if (quizAnswered) return;
    quizAnswered = true;

    const chosenIdx = parseInt(selectedCard.getAttribute('data-opt-idx'));
    const allCards = document.querySelectorAll('#quiz-question-container .quiz-option-card');

    allCards.forEach(c => c.classList.add('disabled'));

    if (chosenIdx === qData.correct) {
      quizScore++;
      selectedCard.classList.add('correct');
      document.getElementById('step5-feedback').className = 'feedback-msg inline-feedback correct';
      document.getElementById('step5-feedback').textContent = 'Correct Answer!';
    } else {
      selectedCard.classList.add('wrong');
      allCards[qData.correct].classList.add('correct');
      document.getElementById('step5-feedback').className = 'feedback-msg inline-feedback wrong';
      document.getElementById('step5-feedback').textContent = 'Wrong Answer!';
    }

    document.getElementById('btn-quiz-next').classList.remove('hidden');
  }

  document.getElementById('btn-quiz-next').addEventListener('click', () => {
    const questions = LESSONS_DATA[currentDayIndex].quiz;
    if (currentQuizIndex < questions.length - 1) {
      currentQuizIndex++;
      loadQuizQuestion();
    } else {
      showQuizResultModal();
    }
  });

  /* ==========================================================================
     8. CELEBRATION POP-UP & ENGLISH PROMPT LOGIC
     ========================================================================== */
  function showQuizResultModal() {
    const modal = document.getElementById('quiz-result-modal');
    const totalQ = LESSONS_DATA[currentDayIndex].quiz.length;
    const wrong = totalQ - quizScore;

    document.getElementById('popup-correct-count').textContent = quizScore;
    document.getElementById('popup-wrong-count').textContent = wrong;

    if (quizScore === totalQ) {
      document.getElementById('popup-title').textContent = '🎉 Lesson Completed!';
      document.getElementById('popup-message-text').textContent = 'Congratulations! You mastered today\'s task perfectly!';
      document.getElementById('btn-retry-quiz').classList.add('hidden');
      
      // Trigger Confetti Party
      if (typeof confetti === 'function') {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }

      userXP += 50;
      userStreak += 1;
      localStorage.setItem('el_xp', userXP);
      localStorage.setItem('el_streak', userStreak);
      updateProfileAndStats();

    } else {
      document.getElementById('popup-title').textContent = 'Keep Practicing!';
      document.getElementById('popup-message-text').textContent = 'You missed some questions. Give it another try!';
      document.getElementById('btn-retry-quiz').classList.remove('hidden');
    }

    modal.classList.remove('hidden');
  }

  document.getElementById('btn-retry-quiz').addEventListener('click', () => {
    document.getElementById('quiz-result-modal').classList.add('hidden');
    currentQuizIndex = 0;
    quizScore = 0;
    loadQuizQuestion();
  });

  document.getElementById('btn-decline-conceptual').addEventListener('click', () => {
    document.getElementById('quiz-result-modal').classList.add('hidden');
  });

  document.getElementById('btn-accept-conceptual').addEventListener('click', () => {
    document.getElementById('quiz-result-modal').classList.add('hidden');
    loadConceptualTest();
  });

  /* ==========================================================================
     9. CONCEPTUAL TEST ENGINE (5 MARKS)
     ========================================================================== */
  function loadConceptualTest() {
    const modal = document.getElementById('conceptual-test-modal');
    const container = document.getElementById('conceptual-q-container');
    const testData = LESSONS_DATA[currentDayIndex].conceptualTest;

    container.innerHTML = testData.map((item, idx) => `
      <div style="margin-bottom: 14px;">
        <p><strong>Q${idx + 1}: ${item.q}</strong></p>
        <div class="quiz-options-list margin-top-8">
          ${item.options.map((opt, optIdx) => `
            <label style="display: block; margin-bottom: 4px; cursor: pointer;">
              <input type="radio" name="conc_q_${idx}" value="${optIdx}"> ${opt}
            </label>
          `).join('')}
        </div>
      </div>
    `).join('');

    modal.classList.remove('hidden');
  }

  document.getElementById('btn-submit-conceptual').addEventListener('click', () => {
    const testData = LESSONS_DATA[currentDayIndex].conceptualTest;
    let score = 0;

    testData.forEach((item, idx) => {
      const selected = document.querySelector(`input[name="conc_q_${idx}"]:checked`);
      if (selected && parseInt(selected.value) === item.correct) {
        score++;
      }
    });

    alert(`Conceptual Challenge Completed!\nYour Score: ${score} / 5 Marks`);
    document.getElementById('conceptual-test-modal').classList.add('hidden');
  });

  /* ==========================================================================
     10. DASHBOARD GRAMMAR RULES & DICTIONARY.COM INTEGRATION
     ========================================================================== */
  function renderDashboardGrammarRules() {
    const container = document.getElementById('grammar-rules-accordion');
    container.innerHTML = '';

    DASHBOARD_GRAMMAR_MODULES.forEach((mod, i) => {
      const item = document.createElement('div');
      item.className = `accordion-item ${i === 0 ? 'open' : ''}`;
      item.innerHTML = `
        <div class="accordion-header">
          <span>${mod.title}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </div>
        <div class="accordion-body">${mod.content}</div>
      `;
      container.appendChild(item);
    });

    container.addEventListener('click', (e) => {
      const header = e.target.closest('.accordion-header');
      if (header) {
        header.parentElement.classList.toggle('open');
      }
    });
  }

  function setupDictionaryCom() {
    document.getElementById('btn-open-dictionary-com').addEventListener('click', () => {
      const word = document.getElementById('external-dict-input').value.trim();
      if (word) {
        document.getElementById('dict-frame').src = `https://www.dictionary.com/browse/${word}`;
      }
    });
  }
});