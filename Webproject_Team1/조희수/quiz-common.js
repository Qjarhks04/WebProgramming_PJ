    const state = {
      currentStep: 1,
      q1Answer: null,
      q1Label: '',
      q2Answer: null,
      q2Label: '',
      q3Cells: {
        1: null,
        2: null,
        3: null,
        4: null,
        5: null
      }
    };

    function goToStep(step) {
      state.currentStep = step;

      document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
      const backButton = document.getElementById('backBtn');
      backButton.disabled = step === 4;
      backButton.setAttribute('aria-label', step === 1 ? '이전 챕터' : '이전 문제');

      document.getElementById('prog1').classList.toggle('active', step >= 1);
      document.getElementById('prog2').classList.toggle('active', step >= 2);
      document.getElementById('prog3').classList.toggle('active', step >= 3);

      if (step === 1) {
        document.getElementById('headerTitle').textContent = 'Quiz Screen';
        document.getElementById('screen1').classList.add('active');
      } else if (step === 2) {
        document.getElementById('headerTitle').textContent = 'Quiz Screen';
        document.getElementById('screen2').classList.add('active');
      } else if (step === 3) {
        document.getElementById('headerTitle').textContent = 'Quiz Screen';
        document.getElementById('screen3').classList.add('active');
      } else if (step === 4) {
        document.getElementById('headerTitle').textContent = 'Result';
        document.getElementById('screenResult').classList.add('active');
      }
    }

    function goBack() {
      if (state.currentStep === 1) {
        location.href = '../조영제/index.html';
        return;
      }

      if (state.currentStep > 1 && state.currentStep <= 3) {
        goToStep(state.currentStep - 1);
      }
    }

    function resetQuiz() {
      state.currentStep = 1;
      state.q1Answer = null;
      state.q1Label = '';
      state.q2Answer = null;
      state.q2Label = '';
      state.q3Cells = { 1: null, 2: null, 3: null, 4: null, 5: null };

      document.querySelectorAll('.option-btn, .ox-choice-btn').forEach((b) => b.classList.remove('selected'));
      [1, 2, 3, 4, 5].forEach((num) => {
        document.getElementById(`cell${num}`).textContent = '';
      });

      ['confirmBtn1', 'confirmBtn2', 'confirmBtn3'].forEach((id) => {
        const btn = document.getElementById(id);
        btn.disabled = true;
        btn.classList.remove('ready');
      });

      goToStep(1);
    }

document.getElementById('back-to-main').addEventListener('click', function () {
    location.href = '../main.html';
});
