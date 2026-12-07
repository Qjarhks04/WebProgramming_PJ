// 문제, 보기, 정답을 각각 배열에 저장합니다. 문제별 JS 파일에서 이 배열에 자료를 추가합니다.
let categoryQuestions = [];
let categoryChoices = [];
let categoryAnswers = [];
// 무작위로 뽑힌 문제의 원래 번호를 저장합니다.
let categorySelected = [];
// 사용자가 선택한 보기 번호를 저장합니다. -1은 아직 답을 선택하지 않았다는 뜻입니다.
let categoryPicked = [-1, -1, -1];
// 현재 화면의 문제 번호입니다. 배열은 0부터 시작하므로 0은 첫 번째 문제입니다.
let categoryCurrent = 0;

/* 5문제 중 중복 없이 3문제를 선택하는 함수입니다.
   다시 출제할 때는 이전 문제 번호, 답안, 현재 위치를 초기화합니다. */
function categoryMakeQuiz() {
    categorySelected = [];
    categoryPicked = [-1, -1, -1];
    categoryCurrent = 0;
    // false는 아직 선택하지 않은 문제, true는 이미 선택한 문제입니다.
    let used = [false, false, false, false, false];

    // 배열의 length는 저장된 요소의 개수입니다. 3개가 될 때까지 반복합니다.
    while (categorySelected.length < 3) {
        // Math.random()은 0 이상 1 미만의 난수, Math.floor()는 내림을 수행합니다.
        // 두 함수를 이용해 0~4 사이의 정수(문제 번호)를 만듭니다.
        let n = Math.floor(Math.random() * 5);
        // 이미 뽑은 번호는 건너뛰고 처음 나온 번호만 배열에 넣습니다.
        if (used[n] == false) {
            categorySelected.push(n); // push는 배열의 끝에 값을 추가합니다.
            used[n] = true; // 다음 반복에서 같은 번호를 뽑지 않도록 표시합니다.
        }
    }
    categoryShowCurrent();
}

// 현재 위치에 따라 문제별 JS 파일의 화면 출력 함수를 호출합니다.
function categoryShowCurrent() {
    if (categoryCurrent == 0) {
        categoryQuestion1();
    } else if (categoryCurrent == 1) {
        categoryQuestion2();
    } else {
        categoryQuestion3();
    }

    // style.display로 버튼의 표시 여부를 변경합니다. 먼저 기본 상태로 설정합니다.
    document.getElementById('category-prev').style.display = 'inline-block';
    document.getElementById('category-next').style.display = 'inline-block';
    document.getElementById('category-check').style.display = 'none';

    // 정범관수정: 첫 문제와 마지막 문제에 챕터 이동 버튼 표시
    document.getElementById('category-prev-chapter').hidden = categoryCurrent !== 0;
    document.getElementById('category-next-chapter').hidden = categoryCurrent !== 2;

    // 첫 문제에서는 이전 버튼을 숨깁니다.
    if (categoryCurrent == 0) {
        document.getElementById('category-prev').style.display = 'none';
    }
    // 마지막 문제에서는 다음 버튼 대신 정답 확인 버튼을 표시합니다.
    if (categoryCurrent == 2) {
        document.getElementById('category-next').style.display = 'none';
        document.getElementById('category-check').style.display = 'inline-block';
    }
    document.getElementById('category-result').textContent = '';
}

/* 공통 화면 출력 함수입니다. number는 출제된 세 문제 중 현재 위치입니다.
   categorySelected[number]를 통해 원래 5문제 배열에서 문제 번호를 가져옵니다. */
function categoryShowQuestion(number) {
    let n = categorySelected[number];
    // getElementById로 HTML 요소를 찾고 textContent로 화면의 글자를 변경합니다.
    document.getElementById('category-number').textContent =
        '문제 ' + (number + 1) + '/3';
    document.getElementById('category-question').textContent = categoryQuestions[n];

    // 같은 name을 가진 라디오 버튼 5개를 가져옵니다.
    let radios = document.getElementsByName('category-answer');
    for (let i = 0; i < 5; i++) {
        document.getElementById('category-choice' + i).textContent =
            (i + 1) + '. ' + categoryChoices[n][i];
        // 이전에 선택한 답이 있으면 checked를 true로 설정해 복원합니다.
        radios[i].checked = (categoryPicked[number] == i);
    }
}

// 사용자가 선택한 보기를 확인하여 현재 문제의 답안 배열에 저장합니다.
function categorySaveAnswer() {
    // 같은 name을 가진 라디오 버튼 5개를 가져옵니다.
    let radios = document.getElementsByName('category-answer');
    categoryPicked[categoryCurrent] = -1;
    for (let i = 0; i < 5; i++) {
        // checked는 라디오 버튼이 선택되어 있는지 알려주는 속성입니다.
        if (radios[i].checked) {
            categoryPicked[categoryCurrent] = i;
        }
    }
}

// 다음 문제로 이동하기 전에 현재 답을 저장하고, 미선택이면 이동하지 않습니다.
function categoryNext() {
    categorySaveAnswer();
    if (categoryPicked[categoryCurrent] == -1) {
        alert('답을 선택하세요.'); // 경고창을 보여 줍니다.
        return;
    }
    if (categoryCurrent < 2) {
        categoryCurrent++;
        categoryShowCurrent();
    }
}

// 이전 문제로 이동할 때도 현재 선택한 답을 먼저 저장합니다.
function categoryPrev() {
    categorySaveAnswer();
    if (categoryCurrent > 0) {
        categoryCurrent--;
        categoryShowCurrent();
    }
}

/* 범주화 문제 3개만 별도로 채점합니다.
   문제별 함수에서 정답이면 1, 오답이면 0을 반환하므로 세 값을 더하면 총점이 됩니다. */
function categoryCheckAnswer() {
    categorySaveAnswer();
    // 답을 선택하지 않은 문제가 있는지 먼저 확인합니다.
    for (let i = 0; i < 3; i++) {
        if (categoryPicked[i] == -1) {
            alert('모든 문제의 답을 선택하세요.');
            return;
        }
    }

    let score = categoryGrade1() + categoryGrade2() + categoryGrade3();
    // 계산한 점수를 HTML의 결과 영역에 표시합니다.
    document.getElementById('category-result').textContent =
        '3문제 중 ' + score + '문제를 맞혔습니다.';
}

// addEventListener는 버튼에 클릭 이벤트를 연결합니다. 클릭할 때 지정한 함수가 실행됩니다.
document.getElementById('category-prev').addEventListener('click', categoryPrev);
document.getElementById('category-next').addEventListener('click', categoryNext);
document.getElementById('category-check').addEventListener('click', categoryCheckAnswer);
document.getElementById('category-again').addEventListener('click', categoryMakeQuiz);
// 정범관수정: 정범관 첫 문제로 이동
document.getElementById('category-prev-chapter').addEventListener('click', function () {
    location.href = '../정범관/index.html';
});
// 정범관수정: 조희수 첫 문제로 이동
document.getElementById('category-next-chapter').addEventListener('click', function () {
    location.href = '../조희수/퀴즈.html';
});
