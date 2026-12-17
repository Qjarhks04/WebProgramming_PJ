const correctDay = new Date().getDate();

function gradeQuestion1() {
  const answer = document.querySelector("#day").value;
  return Number(answer) === correctDay ? 1 : 0;
}