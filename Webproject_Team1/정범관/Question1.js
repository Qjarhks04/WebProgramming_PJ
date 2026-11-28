// 1번
const correctDay = new Date().getDate();
const dayAnswer = prompt("오늘은 며칠인가요?");

if(Number(dayAnswer) === correctDay) {
    alert('정답입니다!');
} else {
    alert('오답입니다.');
}