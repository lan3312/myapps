function calculateBMI() {
    // 取得身高與體重的輸入值
    const heightValue = document.getElementById('height').value;
    const weightValue = document.getElementById('weight').value;
    
    // 取得要顯示結果的 HTML 元素
    const resultContainer = document.getElementById('result-container');
    const bmiValueSpan = document.getElementById('bmi-value');
    const bmiStatusDiv = document.getElementById('bmi-status');
    const bmiAdviceDiv = document.getElementById('bmi-advice');

    // 1. 基礎驗證：檢查是否留空、是否小於等於 0
    if (!heightValue || !weightValue || heightValue <= 0 || weightValue <= 0) {
        alert("請輸入有效的身高與體重數值！");
        return;
    }

    // 2. BMI 計算公式： 體重(kg) / 身高(m)平方
    const heightInMeters = heightValue / 100;
    const bmi = (weightValue / (heightInMeters * heightInMeters)).toFixed(1);

    // 3. 根據 BMI 分數判斷健康狀態、顏色與建議
    let status = "";
    let color = "";
    let advice = "";

    if (bmi < 18.5) {
        status = "體重過輕 🦴";
        color = "#3b82f6"; // 藍色
        advice = "建議均衡飲食，攝取足夠的營養與熱量，並搭配規律的適度運動。";
    } else if (bmi >= 18.5 && bmi < 24) {
        status = "健康正常 🎉";
        color = "#10b981"; // 綠色
        advice = "太棒了！請繼續保持均衡的飲食與良好的運動習慣，維持健康體態。";
    } else if (bmi >= 24 && bmi < 27) {
        status = "體重過重 😮";
        color = "#f59e0b"; // 橘色
        advice = "注意囉！飲食可能有點稍微超標，建議減少高熱量食物，並增加有氧運動。";
    } else {
        status = "肥胖狀態 ⚠️";
        color = "#ef4444"; // 紅色
        advice = "健康亮紅燈！強烈建議調整飲食作息，並諮詢醫師或營養師規畫減重計畫。";
    }

    // 4. 將計算出來的資料渲染（更新）到網頁上
    bmiValueSpan.innerText = bmi;
    bmiStatusDiv.innerText = status;
    bmiStatusDiv.style.color = color;
    bmiAdviceDiv.innerText = advice;

    // 5. 將原本隱藏的結果區塊顯示出來（移除 hidden 樣式）
    resultContainer.classList.remove('hidden');
}