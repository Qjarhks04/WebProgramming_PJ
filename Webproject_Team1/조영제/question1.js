categoryQuestions.push('동물이 아닌 것은?');
categoryChoices.push(['토끼', '호랑이', '리코더', '고양이', '뱀']);
categoryAnswers.push(2);

categoryQuestions.push('나라가 아닌 것은?');
categoryChoices.push(['한국', '나무', '미국', '중국', '러시아']);
categoryAnswers.push(1);

function categoryQuestion1() {
    categoryShowQuestion(0);
}

function categoryGrade1() {
    if (categoryPicked[0] == categoryAnswers[categorySelected[0]]) {
        return 1;
    }
    return 0;
}
