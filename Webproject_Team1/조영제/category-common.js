let categoryQuestions = [];
let categoryChoices = [];
let categoryAnswers = [];
let categorySelected = [];
let categoryPicked = [-1, -1, -1];
let categoryCurrent = 0;

function categoryMakeQuiz() {
    categorySelected = [];
    categoryPicked = [-1, -1, -1];
    categoryCurrent = 0;
    let used = [false, false, false, false, false];

    while (categorySelected.length < 3) {
        let n = Math.floor(Math.random() * 5);
        if (used[n] == false) {
            categorySelected.push(n);  
            used[n] = true;  
        }
    }
    categoryShowCurrent();
}

function categoryShowCurrent() {
    if (categoryCurrent == 0) {
        categoryQuestion1();
    } else if (categoryCurrent == 1) {
        categoryQuestion2();
    } else {
        categoryQuestion3();
    }

    document.getElementById('category-prev').style.display = 'inline-block';
    document.getElementById('category-next').style.display = 'inline-block';
    document.getElementById('category-check').style.display = 'none';

    document.getElementById('category-prev-chapter').hidden = categoryCurrent !== 0;
    document.getElementById('category-next-chapter').hidden = categoryCurrent !== 2;

    if (categoryCurrent == 0) {
        document.getElementById('category-prev').style.display = 'none';
    }
    if (categoryCurrent == 2) {
        document.getElementById('category-next').style.display = 'none';
        document.getElementById('category-check').style.display = 'inline-block';
    }
    document.getElementById('category-result').textContent = '';
}

function categoryShowQuestion(number) {
    let n = categorySelected[number];
    document.getElementById('category-number').textContent =
        '문제 ' + (number + 1) + '/3';
    document.getElementById('category-question').textContent = categoryQuestions[n];

    let radios = document.getElementsByName('category-answer');
    for (let i = 0; i < 5; i++) {
        document.getElementById('category-choice' + i).textContent =
            (i + 1) + '. ' + categoryChoices[n][i];
        radios[i].checked = (categoryPicked[number] == i);
    }
}

function categorySaveAnswer() {
    let radios = document.getElementsByName('category-answer');
    categoryPicked[categoryCurrent] = -1;
    for (let i = 0; i < 5; i++) {
        if (radios[i].checked) {
            categoryPicked[categoryCurrent] = i;
        }
    }
}

function categoryNext() {
    categorySaveAnswer();
    if (categoryPicked[categoryCurrent] == -1) {
        alert('답을 선택하세요.');  
        return;
    }
    if (categoryCurrent < 2) {
        categoryCurrent++;
        categoryShowCurrent();
    }
}

function categoryPrev() {
    categorySaveAnswer();
    if (categoryCurrent > 0) {
        categoryCurrent--;
        categoryShowCurrent();
    }
}

function categoryCheckAnswer() {
    categorySaveAnswer();
    for (let i = 0; i < 3; i++) {
        if (categoryPicked[i] == -1) {
            alert('모든 문제의 답을 선택하세요.');
            return;
        }
    }

    let score = categoryGrade1() + categoryGrade2() + categoryGrade3();
    document.getElementById('category-result').textContent =
        '3문제 중 ' + score + '문제를 맞혔습니다.';
}

document.getElementById('category-prev').addEventListener('click', categoryPrev);
document.getElementById('category-next').addEventListener('click', categoryNext);
document.getElementById('category-check').addEventListener('click', categoryCheckAnswer);
document.getElementById('category-again').addEventListener('click', categoryMakeQuiz);
document.getElementById('category-prev-chapter').addEventListener('click', function () {
    location.href = '../정범관/index.html';
});
document.getElementById('category-next-chapter').addEventListener('click', function () {
    location.href = '../조희수/퀴즈.html';
});
