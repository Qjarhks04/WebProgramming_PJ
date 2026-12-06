// 워크북 338쪽의 문제 자료를 공통 배열에 추가합니다.
// 질문, 보기 5개, 정답 번호를 같은 순서로 저장합니다.
// 정답 번호는 배열의 위치이므로 첫 번째 보기는 0부터 시작합니다.
categoryQuestions.push('가전제품이 아닌 것은?');
categoryChoices.push(['종이', '티브이', '냉장고', '청소기', '세탁기']);
categoryAnswers.push(0);

categoryQuestions.push('꽃이 아닌 것은?');
categoryChoices.push(['장미', '국화', '튤립', '개나리', '돼지']);
categoryAnswers.push(4);

// 출제된 2번째 문제를 공통 화면 출력 함수로 보여 줍니다.
// 실제 문제는 무작위로 정해지므로 위의 문제 자료로 고정되지 않습니다.
function categoryQuestion2() {
    categoryShowQuestion(1);
}

/* 2번째 문제 채점 함수입니다.
   categoryPicked[1]는 선택한 보기 번호이고,
   categoryAnswers[categorySelected[1]]는 실제 출제된 문제의 정답 번호입니다.
   두 값이 같으면 1점, 다르면 0점을 반환합니다. */
function categoryGrade2() {
    if (categoryPicked[1] == categoryAnswers[categorySelected[1]]) {
        return 1;
    }
    return 0;
}
