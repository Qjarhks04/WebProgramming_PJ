const correctDay = new Date().getDate();

function gradeQuestion1() {
  const answer = document.querySelector("#day").value;

  if (Number(answer) === correctDay) {
    return 1;
  }

  return 0;
}