    const CORRECT_Q3 = {
      1: 'O',
      2: 'O',
      3: 'X',
      4: 'O',
      5: 'X'
    };

    function toggleCell(cellNum) {
      const currentVal = state.q3Cells[cellNum];
      const nextVal = currentVal === 'O' ? 'X' : 'O';
      setStroopAnswer(cellNum, nextVal);
    }

    function setStroopAnswer(cellNum, value) {
      state.q3Cells[cellNum] = value;
      document.getElementById(`cell${cellNum}`).textContent = value;
      document.getElementById(`q3_${cellNum}_O`).classList.toggle('selected', value === 'O');
      document.getElementById(`q3_${cellNum}_X`).classList.toggle('selected', value === 'X');

      const allFilled = [1, 2, 3, 4, 5].every((num) => state.q3Cells[num] !== null);
      if (allFilled) {
        const confirmBtn = document.getElementById('confirmBtn3');
        confirmBtn.disabled = false;
        confirmBtn.classList.add('ready');
      }
    }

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
