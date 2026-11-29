// 페이지를 열 때 기기의 현지 날짜에서 며칠인지만 읽습니다. 예를 들어 29일이면 29입니다.
const correctDay = new Date().getDate();

// 채점 버튼을 누르면 이 함수가 날짜 문제 점수를 돌려줍니다.
function gradeQuestion1() {
  // 날짜 입력칸에서 사용자가 쓴 값을 읽습니다. value는 문자열입니다.
  const answer = document.querySelector("#day").value;

  // 입력값을 Number로 바꿔 정답 숫자와 비교합니다. 빈칸은 0으로 변환되므로 날짜 정답과 일치하지 않습니다.
  if (Number(answer) === correctDay) {
    // 정답이면 1점을 반환하고 이 함수가 끝납니다.
    return 1;
  }

  // 정답 조건을 통과하지 못했다면 0점을 반환합니다.
  return 0;
}