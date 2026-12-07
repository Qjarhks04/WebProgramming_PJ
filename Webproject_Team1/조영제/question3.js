categoryQuestions.push('교통수단이 아닌 것은?');
categoryChoices.push(['자전거', '비행기', '자동차', '가을', '트럭']);
categoryAnswers.push(3);

function categoryQuestion3() {
    categoryShowQuestion(2);
}

function categoryGrade3() {
    if (categoryPicked[2] == categoryAnswers[categorySelected[2]]) {
        return 1;
    }
    return 0;
}
