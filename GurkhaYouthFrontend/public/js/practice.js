// Interactive Weekly Practice Questions Runner
document.addEventListener('DOMContentLoaded', () => {
  const runner = document.getElementById('practice-runner');
  if (!runner) return;

  const durationMinutes = parseInt(runner.dataset.duration || '30', 10);
  const answersUnlocked = runner.dataset.unlocked === 'true';
  const releaseIso = runner.dataset.releaseAt;

  // 1. Countdown Timer (Start / Pause / Reset)
  let totalSeconds = durationMinutes * 60;
  let remaining = totalSeconds;
  let intervalId = null;

  const display = document.getElementById('timer-display');
  const startBtn = document.getElementById('timer-start');
  const pauseBtn = document.getElementById('timer-pause');
  const resetBtn = document.getElementById('timer-reset');

  const renderTime = () => {
    if (!display) return;
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    display.classList.toggle('text-red-600', remaining <= 60);
  };
  renderTime();

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (intervalId) return;
      intervalId = setInterval(() => {
        if (remaining > 0) {
          remaining--;
          renderTime();
        } else {
          clearInterval(intervalId);
          intervalId = null;
          alert('Time is up! Review your answers below.');
        }
      }, 1000);
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      clearInterval(intervalId);
      intervalId = null;
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearInterval(intervalId);
      intervalId = null;
      remaining = totalSeconds;
      renderTime();
    });
  }

  // 2. Answer Unlock Countdown (when locked)
  const unlockCountdownEl = document.getElementById('unlock-countdown');
  if (!answersUnlocked && releaseIso && unlockCountdownEl) {
    const targetMs = new Date(releaseIso).getTime();
    const updateCountdown = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        unlockCountdownEl.textContent = 'Answers are now unlocked! Refresh this page to view.';
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      unlockCountdownEl.textContent = `${d}d ${h}h ${m}m ${s}s remaining`;
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // 3. Instant "Check Answer" per MCQ
  document.querySelectorAll('[data-check-mcq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-question-card]');
      const correct = card.dataset.correctOption;
      const selected = card.querySelector('input[type="radio"]:checked');
      const feedback = card.querySelector('[data-mcq-feedback]');
      if (!selected) {
        feedback.className = 'mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm';
        feedback.textContent = 'Please select an option first.';
        return;
      }
      const isRight = selected.value === correct;
      feedback.className = isRight
        ? 'mt-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm'
        : 'mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm';
      const exp = card.dataset.explanation ? ` — ${card.dataset.explanation}` : '';
      feedback.textContent = isRight
        ? `Correct! Answer: ${correct}${exp}`
        : `Incorrect. Correct answer: ${correct}${exp}`;
    });
  });

  // 4. Submit Entire Set (Score Summary)
  const submitSetBtn = document.getElementById('submit-practice-set');
  const scoreBox = document.getElementById('practice-score-summary');
  if (submitSetBtn && scoreBox) {
    submitSetBtn.addEventListener('click', () => {
      const mcqCards = document.querySelectorAll('[data-question-card][data-question-type="MCQ"]');
      let total = mcqCards.length;
      let correctCount = 0;
      let answeredCount = 0;

      mcqCards.forEach((card) => {
        const selected = card.querySelector('input[type="radio"]:checked');
        const feedback = card.querySelector('[data-mcq-feedback]');
        const correct = card.dataset.correctOption;
        if (selected) answeredCount++;

        if (answersUnlocked && correct) {
          const isRight = selected && selected.value === correct;
          if (isRight) correctCount++;
          if (feedback) {
            feedback.className = isRight
              ? 'mt-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm'
              : 'mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm';
            const exp = card.dataset.explanation ? ` — ${card.dataset.explanation}` : '';
            feedback.textContent = isRight
              ? `Correct! (${correct})${exp}`
              : `Correct Answer: ${correct}${exp}`;
          }
        }
      });

      scoreBox.classList.remove('hidden');
      if (answersUnlocked) {
        const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
        scoreBox.innerHTML = `<div class="font-bold text-lg text-olive-900">Your MCQ Score: ${correctCount} / ${total} (${pct}%)</div><p class="text-sm text-slate-600 mt-1">Review the explanations above and compare your written/interview answers with the model answers.</p>`;
      } else {
        scoreBox.innerHTML = `<div class="font-bold text-lg text-amber-900">Attempt Recorded Locally (${answeredCount} / ${total} MCQs answered)</div><p class="text-sm text-amber-800 mt-1">Official answers and explanations will automatically unlock on the scheduled release date.</p>`;
      }
      scoreBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // 5. Written / Interview Model Answer Accordion
  document.querySelectorAll('[data-toggle-model]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      panel.classList.toggle('hidden');
    });
  });
});
