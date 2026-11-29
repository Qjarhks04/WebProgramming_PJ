// 50과 100을 포함한 정수가 51개이므로 0~50을 뽑아 50을 더합니다.
const c = Math.floor(Math.random() * 51) + 50;
// b와 빈칸에 각각 최소 1을 남기기 위해 a는 1부터 c - 2까지 뽑습니다.
const a = Math.floor(Math.random() * (c - 2)) + 1;
// 빈칸에 최소 1을 남기기 위해 b는 1부터 c - a - 1까지 뽑습니다.
const b = Math.floor(Math.random() * (c - a - 1)) + 1;
// 목표값에서 제시한 두 수를 빼면 빈칸의 정답입니다. 결과는 항상 1 이상입니다.
const missingAnswer = c - a - b;

// a + b + ? = c 형태로 조합한 글자를 문제 label에 넣습니다.
document.querySelector("#missing-text").textContent =
  a + " + " + b + " + ? = " + c;

// 채점 버튼이 눌리면 이 함수가 빈칸 문제 점수를 돌려줍니다.
function gradeQuestion3() {
  // 빈칸 입력값을 문자열로 읽습니다.
  const answer = document.querySelector("#missing-answer").value;

  // 입력값을 숫자로 바꾸고 계산해 둔 정답과 비교합니다.
  if (Number(answer) === missingAnswer) {
    // 정답이면 1점을 반환합니다.
    return 1;
  }

  // 틀리거나 비워 두면 0점을 반환합니다.
  return 0;
}