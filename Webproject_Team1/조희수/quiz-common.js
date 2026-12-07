/* 사용자 답안 저장 상태
       const는 이 객체의 식별자를 재할당할 수 없게 선언합니다.
       객체 안의 속성은 계속 변경할 수 있으므로 currentStep과 각 답안의 값을 상태로 관리합니다. */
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

/* 화면 전환 공통 함수
       querySelectorAll로 모든 화면을 순회하며 active 클래스를 제거한 뒤 원하는 화면만 다시 활성화합니다.
       else if는 여러 단계 조건 중 하나의 화면과 제목만 선택해서 실행하기 위한 분기 문법입니다. */
    function goToStep(step) {
      state.currentStep = step;

      document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
      // 정범관수정: 첫 문제는 이전 챕터, 중간 문제는 이전 문제로 안내
      const backButton = document.getElementById('backBtn');
      backButton.disabled = step === 4;
      backButton.setAttribute('aria-label', step === 1 ? '이전 챕터' : '이전 문제');

      /* 논리 연산자 ||와 toggle을 함께 사용해 결과 화면과 첫 화면의 뒤로가기 상태를 제어합니다.
         진행 단계가 현재 단계 이상이면 해당 progress-step의 active 클래스를 켭니다. */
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

    /* 뒤로가기 함수
       논리 연산자 &&와 >, <= 비교로 2번 또는 3번 화면에 있을 때만 이전 단계로 이동하도록 제한합니다. */
    function goBack() {
      // 정범관수정: 첫 문제의 화살표로 조영제 첫 문제 열기
      if (state.currentStep === 1) {
        location.href = '../조영제/index.html';
        return;
      }

      if (state.currentStep > 1 && state.currentStep <= 3) {
        goToStep(state.currentStep - 1);
      }
    }

/* 퀴즈 초기화
       저장된 답안을 모두 기본값으로 되돌리고, 화면의 선택 클래스와 입력 칸도 빈 상태로 정리합니다.
       forEach 반복과 배열 상수를 사용해 여러 선택 요소와 확인 버튼을 한꺼번에 초기화합니다. */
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

// 정범관수정: 메인 화면으로 이동
document.getElementById('back-to-main').addEventListener('click', function () {
    location.href = '../main.html';
});
