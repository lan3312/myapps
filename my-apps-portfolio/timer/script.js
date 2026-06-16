let timerInterval = null;
let totalSeconds = 25 * 60; // 預設 25 分鐘
let isRunning = false;

// 取得 HTML 顯示元素
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');

// 更新畫面的時間大字
function updateDisplay() {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    
    // 如果數字小於 10，前面自動補 0 (例如: 05)
    minutesDisplay.innerText = mins < 10 ? '0' + mins : mins;
    secondsDisplay.innerText = secs < 10 ? '0' + secs : secs;
}

// 切換「開始」或「暫停」狀態
function toggleTimer() {
    if (isRunning) {
        // 暫停計時器
        clearInterval(timerInterval);
        startBtn.innerText = '開始';
        startBtn.className = 'ctrl-btn start';
        isRunning = false;
    } else {
        // 啟動計時器
        if (totalSeconds <= 0) return;
        
        isRunning = true;
        startBtn.innerText = '暫停';
        startBtn.className = 'ctrl-btn pause';
        
        timerInterval = setInterval(() => {
            totalSeconds--;
            updateDisplay();
            
            // 時間到
            if (totalSeconds <= 0) {
                clearInterval(timerInterval);
                alert('時間到囉！休息一下或開始專注吧！⏰');
                resetTimer();
            }
        }, 1000);
    }
}

// 重設計時器
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    
    // 恢復成目前模式所對應的時間（看畫面上選哪一個）
    const activeMode = document.querySelector('.mode-btn.active');
    if (activeMode) {
        activeMode.click(); // 模擬點擊來重新設定時間
    } else {
        totalSeconds = 25 * 60;
        updateDisplay();
    }
    
    startBtn.innerText = '開始';
    startBtn.className = 'ctrl-btn start';
}

// 點擊快捷按鈕切換時間模式
function setTimer(minutes, seconds, buttonElement) {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.innerText = '開始';
    startBtn.className = 'ctrl-btn start';

    totalSeconds = minutes * 60 + seconds;
    updateDisplay();

    // 切換按鈕的 active 藍紫色高亮狀態
    const modeBtns = document.querySelectorAll('.mode-btn');
    modeBtns.forEach(btn => btn.classList.remove('active'));
    if (buttonElement) {
        buttonElement.classList.add('active');
    }
}

// 自訂輸入時間並套用
function applyCustomTime() {
    const customMins = parseInt(document.getElementById('custom-minutes').value);
    
    if (isNaN(customMins) || customMins <= 0) {
        alert('請輸入大於 0 的有效分鐘數！');
        return;
    }

    // 取消快捷按鈕的高亮
    const modeBtns = document.querySelectorAll('.mode-btn');
    modeBtns.forEach(btn => btn.classList.remove('active'));

    setTimer(customMins, 0, null);
}

// 初始化顯示
updateDisplay();