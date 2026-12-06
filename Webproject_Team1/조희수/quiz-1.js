// 1번 퀴즈 정답: getMonth()는 0부터 시작하므로 1을 더해 사람이 이해하는 1~12월로 변환합니다.
    // Math.ceil로 월을 3으로 나눈 구간을 올림하여 분기 번호를 계산합니다.
    const currentMonth = new Date().getMonth() + 1;
    const CORRECT_Q1 = String(Math.ceil(currentMonth / 3));

/* 1번 퀴즈 선택 이벤트
       querySelectorAll은 선택지의 버튼 목록을 배열과 같은 NodeList로 가져옵니다.
       forEach로 모든 버튼을 순회하고, 화살표 함수로 각 클릭 처리를 간결하게 작성합니다. */
    document.querySelectorAll('#q1Options .option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        // 같은 그룹의 기존 selected 클래스를 모두 제거해 하나의 선택만 남깁니다.
        document.querySelectorAll('#q1Options .option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        // dataset은 HTML의 data-value 속성을 btn.dataset.value로 읽는 표준 문법입니다.
        state.q1Answer = btn.dataset.value;
        // textContent는 선택지에 보이는 실제 텍스트를 결과 화면에 활용하기 위해 저장합니다.
        state.q1Label = btn.textContent;

        const confirmBtn = document.getElementById('confirmBtn1');
        confirmBtn.disabled = false;
        confirmBtn.classList.add('ready');
      });
    });

// 1번 제출 함수: 답이 없으면 return으로 함수 실행을 즉시 끝내고 가드 역할을 합니다.
    function submitQuiz1() {
      if (!state.q1Answer) return;
      goToStep(2);
    }
