    const currentMonth = new Date().getMonth() + 1;
    const CORRECT_Q1 = String(Math.ceil(currentMonth / 3));

    document.querySelectorAll('#q1Options .option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#q1Options .option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.q1Answer = btn.dataset.value;
        state.q1Label = btn.textContent;

        const confirmBtn = document.getElementById('confirmBtn1');
        confirmBtn.disabled = false;
        confirmBtn.classList.add('ready');
      });
    });

    function submitQuiz1() {
      if (!state.q1Answer) return;
      goToStep(2);
    }
