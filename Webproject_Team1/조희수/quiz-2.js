// 2번 퀴즈 정답은 data-value와 비교할 문자열이므로 따옴표로 감싼 '3'을 사용합니다.
    const CORRECT_Q2 = '3';

/* 2번 퀴즈 선택 이벤트
       1번과 같은 구조를 사용해 선택 상태와 확인 버튼을 업데이트합니다.
       이처럼 같은 패턴을 반복하면 두 문항의 동작을 일관되게 만들 수 있습니다. */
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

// 2번 제출 함수도 선택 여부를 확인한 뒤 다음 화면으로 이동합니다.
    function submitQuiz2() {
      if (!state.q2Answer) return;
      goToStep(3);
    }
