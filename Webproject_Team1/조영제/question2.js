categoryQuestions.push('가전제품이 아닌 것은?');
categoryChoices.push(['종이', '티브이', '냉장고', '청소기', '세탁기']);
categoryAnswers.push(0);

categoryQuestions.push('꽃이 아닌 것은?');
categoryChoices.push(['장미', '국화', '튤립', '개나리', '돼지']);
categoryAnswers.push(4);

function categoryQuestion2() {
    categoryShowQuestion(1);
}

function categoryGrade2() {
    if (categoryPicked[1] == categoryAnswers[categorySelected[1]]) {
        return 1;
    }
    return 0;
}
