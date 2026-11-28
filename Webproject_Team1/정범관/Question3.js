const c = Math.floor(Math.random() * 51) + 50;
const a = Math.floor(Math.random() * (c - 2)) + 1;
const b = Math.floor(Math.random() * (c - a - 1)) + 1;
const missingAnswer = c - a - b;

document.querySelector("#missing-text").textContent =
  a + " + " + b + " + ? = " + c;

function gradeQuestion3() {
  const answer = document.querySelector("#missing-answer").value;

  if (Number(answer) === missingAnswer) {
    return 1;
  }

  return 0;
}