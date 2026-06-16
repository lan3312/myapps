// 1. 定義題目題庫 (可以自由修改或增加題目)
const quizData = [
    {
        question: "在 HTML 中，哪一個標籤是用來建立超連結的？",
        options: ["<link>", "<a>", "<href>", "<src>"],
        answer: 1 // 對應 options 索引，1 代表 "<a>"
    },
    {
        question: "下列哪一個 CSS 屬性可以用來改變文字的顏色？",
        options: ["font-color", "text-color", "background-color", "color"],
        answer: 3 // 3 代表 "color"
    },
    {
        question: "在 JavaScript 中，宣告一個「不能被重新賦值」的常數應該用什麼關鍵字？",
        options: ["var", "let", "const", "set"],
        answer: 2 // 2 代表 "const"
    }
];

let currentQuestionIndex = 0;
let score = 0;

// 取得 HTML 元素
const progressText = document.getElementById('progress-text');
const scoreLive = document.getElementById('score-live');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const totalScoreSpan = document.getElementById('total-score');
const evaluationText = document.getElementById('evaluation-text');

// 2. 初始化載入題目
function loadQuestion() {
    // 隱藏下一題按鈕
    nextBtn.classList.add('hidden');
    // 清空舊的選項
    optionsContainer.innerHTML = '';

    const currentQuiz = quizData[currentQuestionIndex];

    // 更新進度與題目文字
    progressText.innerText = `問題 ${currentQuestionIndex + 1} / ${quizData.length}`;
    questionText.innerText = currentQuiz.question;

    // 渲染選項按鈕
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        // 綁定點擊事件，並傳入選擇的索引
        button.onclick = () => selectOption(index, button);
        optionsContainer.appendChild(button);
    });
}

// 3. 處理玩家選擇選項
function selectOption(selectedIndex, clickedButton) {
    const currentQuiz = quizData[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    // 答題後將所有選項禁用，防止重複點擊
    allButtons.forEach(btn => btn.disabled = true);

    // 檢查答案是否正確
    if (selectedIndex === currentQuiz.answer) {
        clickedButton.classList.add('correct');
        score += Math.round(100 / quizData.length); // 依題目數量均分總分
        scoreLive.innerText = `目前得分: ${score}`;
    } else {
        clickedButton.classList.add('wrong');
        // 順便把正確答案高亮，給予即時解析回饋
        allButtons[currentQuiz.answer].classList.add('correct');
    }

    // 顯示下一題或結算按鈕
    nextBtn.classList.remove('hidden');
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.innerText = "查看結算結果";
    } else {
        nextBtn.innerText = "下一題 →";
    }
}

// 4. 切換下一題或結束測驗
function loadNextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        // 題目全部答完，顯示結算畫面
        quizBox.classList.add('hidden');
        resultBox.classList.remove('hidden');
        
        // 修正最後分數不超過 100 分
        if (score > 100 || currentQuestionIndex === quizData.length) {
            if (score >= 95) score = 100; 
        }
        totalScoreSpan.innerText = score;

        // 給予客製化評語
        if (score === 100) {
            evaluationText.innerText = "太完美了！你對前端基礎觀念瞭如指掌，拿到了滿分大滿貫！💯";
        } else if (score >= 60) {
            evaluationText.innerText = "表現不錯！你已經掌握了大部分的核心觀念，繼續加油就能更上一層樓！🚀";
        } else {
            evaluationText.innerText = "有些觀念似乎搞混了喔。別灰心，重新複習一下程式碼再挑戰一次吧！💪";
        }
    }
}

// 5. 重新開始測驗
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreLive.innerText = `目前得分: 0`;
    resultBox.classList.add('hidden');
    quizBox.classList.remove('hidden');
    nextBtn.innerText = "下一題 →";
    loadQuestion();
}

// 首次啟動執行
loadQuestion();