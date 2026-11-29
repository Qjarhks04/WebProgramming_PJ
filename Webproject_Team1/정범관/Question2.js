// 덧셈과 뺄셈에 사용할 1부터 100까지의 정수를 뽑는 함수입니다.
function randomFrom1To100() {
  // 0 이상 1 미만인 난수에 100을 곱해 내림하면 0~99입니다. 1을 더하면 1~100이 됩니다.
  return Math.floor(Math.random() * 100) + 1;
}

// 덧셈의 첫 번째 숫자를 뽑습니다.
const addA = randomFrom1To100();
// 덧셈의 두 번째 숫자를 별도로 뽑습니다.
const addB = randomFrom1To100();

// 뺄셈에 쓸 숫자를 새로 뽑습니다.
const first = randomFrom1To100();
// 뺄셈에 쓸 두 번째 숫자를 뽑습니다.
const second = randomFrom1To100();
// 두 수 중 큰 수를 뺄셈의 앞에 둡니다.
const subtractA = Math.max(first, second);
// 작은 수를 뒤에 둬서 답이 음수가 되지 않게 합니다. 같으면 답은 0입니다.
const subtractB = Math.min(first, second);

// 뽑은 숫자를 연결해 덧셈 식을 label에 표시합니다.
document.querySelector("#addition-text").textContent =
  addA + " + " + addB + " =";

// 뺄셈 식도 표시합니다. 숫자는 페이지를 열 때 한 번만 뽑습니다.
document.querySelector("#subtraction-text").textContent =
  subtractA + " - " + subtractB + " =";

// 두 입력칸을 채점해 0점부터 2점까지 반환합니다.
function gradeQuestion2() {
  // 덧셈 입력칸의 값을 문자열로 읽습니다.
  const addAnswer = document.querySelector("#addition-answer").value;
  // 뺄셈 입력칸의 값을 문자열로 읽습니다.
  const subtractAnswer = document.querySelector("#subtraction-answer").value;
  // 맞힌 문항 수를 0으로 시작합니다.
  let score = 0;

  // 덧셈 답을 숫자로 바꿔 두 수의 합과 비교합니다.
  if (Number(addAnswer) === addA + addB) {
    // 덧셈 정답이면 1점을 더합니다.
    score = score + 1;
  }

  // 빈 문자열은 Number로 바꾸면 0입니다. 뺄셈의 답이 0일 수 있으므로 빈칸을 먼저 제외합니다.
  if (subtractAnswer !== "" && Number(subtractAnswer) === subtractA - subtractB) {
    // 뺄셈 정답이면 1점을 더합니다.
    score = score + 1;
  }

  // 덧셈과 뺄셈에서 맞힌 문항 수를 전체 채점 코드에 돌려줍니다.
  return score;
}