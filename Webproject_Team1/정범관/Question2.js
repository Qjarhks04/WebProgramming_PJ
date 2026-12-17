function randomFrom1To100() {
  return Math.floor(Math.random() * 100) + 1;
}

const addA = randomFrom1To100();
const addB = randomFrom1To100();

const first = randomFrom1To100();
const second = randomFrom1To100();
const subtractA = Math.max(first, second);
const subtractB = Math.min(first, second);

document.querySelector("#addition-text").textContent = addA + " + " + addB + " =";

document.querySelector("#subtraction-text").textContent = subtractA + " - " + subtractB + " =";

function gradeQuestion2() {
  const addAnswer = document.querySelector("#addition-answer").value;
  const subtractAnswer = document.querySelector("#subtraction-answer").value.trim();
  let score = 0;

  if (Number(addAnswer) === addA + addB) {
    score = score + 1;
  }

  if (subtractAnswer !== "" && Number(subtractAnswer) === subtractA - subtractB) {
    score = score + 1;
  }

  return score;
}