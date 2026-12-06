/* 3번 퀴즈 정답
       객체 문법 {키: 값}으로 칸 번호와 정답을 짝지어 관리합니다.
       CORRECT_Q3[num]처럼 대괄호 표기법을 사용하면 숫자 키의 값을 반복문에서 조회할 수 있습니다. */
    const CORRECT_Q3 = {
      1: 'O',
      2: 'O',
      3: 'X',
      4: 'O',
      5: 'X'
    };

/* 3번 퀴즈의 테이블 칸 토글
       function은 호출할 때 실행되는 재사용 가능한 함수 블록을 선언합니다.
       삼항 연산자 조건 ? 참값 : 거짓값을 사용해 현재 O면 X로, 아니면 O로 바꿉니다. */
    function toggleCell(cellNum) {
      const currentVal = state.q3Cells[cellNum];
      const nextVal = currentVal === 'O' ? 'X' : 'O';
      setStroopAnswer(cellNum, nextVal);
    }

    /* 3번 퀴즈의 O/X 입력 함수
       템플릿 리터럴은 backtick(`)과 ${값} 문법으로 요소 ID를 동적으로 만들 때 사용합니다.
       classList.toggle의 두 번째 인자는 조건이며, 값이 일치할 때만 selected 클래스를 켭니다. */
    function setStroopAnswer(cellNum, value) {
      state.q3Cells[cellNum] = value;
      document.getElementById(`cell${cellNum}`).textContent = value;
      document.getElementById(`q3_${cellNum}_O`).classList.toggle('selected', value === 'O');
      document.getElementById(`q3_${cellNum}_X`).classList.toggle('selected', value === 'X');

      /* every 메서드는 배열의 모든 요소가 조건을 만족할 때만 true를 반환합니다.
         1~5번이 모두 null이 아니면 모든 칸이 선택된 상태이므로 확인 버튼을 활성화합니다. */
      const allFilled = [1, 2, 3, 4, 5].every((num) => state.q3Cells[num] !== null);
      if (allFilled) {
        const confirmBtn = document.getElementById('confirmBtn3');
        confirmBtn.disabled = false;
        confirmBtn.classList.add('ready');
      }
    }

/* 최종 제출과 채점
       every로 각 문항의 전체 정답 여부를 판단하고, if 문으로 맞은 퀴즈 수를 누적합니다.
       map은 배열의 각 칸을 문자열로 변환하고 join은 변환된 문자열들을 쉼표로 하나의 문장으로 합칩니다. */
    function submitQuiz3() {
      const allFilled = [1, 2, 3, 4, 5].every((num) => state.q3Cells[num] !== null);
      if (!allFilled) return;

      const isQ1Correct = state.q1Answer === CORRECT_Q1;
      const isQ2Correct = state.q2Answer === CORRECT_Q2;
      const isQ3Correct = [1, 2, 3, 4, 5].every((num) => state.q3Cells[num] === CORRECT_Q3[num]);

      let score = 0;
      if (isQ1Correct) score++;
      if (isQ2Correct) score++;
      if (isQ3Correct) score++;

      const userQ3String = [1, 2, 3, 4, 5].map((num) => `${num}번(${state.q3Cells[num]})`).join(', ');
      const correctQ3String = [1, 2, 3, 4, 5].map((num) => `${num}번(${CORRECT_Q3[num]})`).join(', ');

      document.getElementById('finalScoreText').textContent = `${score} / 3 문제 정답`;
      document.getElementById('resultSummaryText').textContent =
        score === 3 ? '모든 문제를 정확히 맞히셨습니다!' : '수고하셨습니다. 아래에서 상세 결과를 확인하세요.';

      /* 템플릿 리터럴로 반복되는 HTML 구조를 한 번에 작성합니다.
         ${isQ1Correct ? 'badge-correct' : 'badge-wrong'}처럼 중첩 삼항 연산자로 정답 상태에 맞는 클래스를 선택합니다.
         innerHTML은 이 문자열을 실제 HTML 요소로 변환해 결과 목록에 삽입하는 속성입니다. */
      const detailHTML = `
        <div class="result-item">
          <strong>1번 퀴즈 (월 선택)</strong>
          <span class="${isQ1Correct ? 'badge-correct' : 'badge-wrong'}">${isQ1Correct ? '정답' : '오답'}</span><br/>
          선택한 답: ${state.q1Label} (현재 ${currentMonth}월 기준)
        </div>
        <div class="result-item">
          <strong>2번 퀴즈 (연도 선택)</strong>
          <span class="${isQ2Correct ? 'badge-correct' : 'badge-wrong'}">${isQ2Correct ? '정답' : '오답'}</span><br/>
          선택한 답: ${state.q2Label} (정답: ③ 2026년)
        </div>
        <div class="result-item">
          <strong>3번 퀴즈 (색깔 일치 판단)</strong>
          <span class="${isQ3Correct ? 'badge-correct' : 'badge-wrong'}">${isQ3Correct ? '정답' : '오답'}</span><br/>
          입력한 답: ${userQ3String}<br/>
          정답: ${correctQ3String}
        </div>
      `;

      document.getElementById('resultDetailList').innerHTML = detailHTML;
      goToStep(4);
    }
