    const CORRECT_Q2 = '3';

    document.querySelectorAll('#q2Options .option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#q2Options .option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.q2Answer = btn.dataset.value;
        state.q2Label = btn.textContent;

        const confirmBtn = document.getElementById('confirmBtn2');
        confirmBtn.disabled = false;
        confirmBtn.classList.add('ready');
      });
    });

    function submitQuiz2() {
      if (!state.q2Answer) return;
      goToStep(3);
    }
