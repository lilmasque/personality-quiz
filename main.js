document.addEventListener('DOMContentLoaded', () => {
    const quizContainer = document.getElementById('quiz-container');
    const submitBtn = document.getElementById('submit-btn');
    const resultContainer = document.getElementById('result-container');

    // 渲染測驗問題
    function renderQuiz() {
        let quizHTML = '';
        questions.forEach((q, index) => {
            quizHTML += `
                <div class="question-block">
                    <p class="question-text">${q.question}</p>
                    <div class="options-group">
            `;
            for (let i = 1; i <= 5; i++) {
                const optionId = `q${index}o${i}`;
                // 將 input 和 label 分開，並使用 for/id 連接，以便 CSS :checked + label 選擇器生效
                quizHTML += `
                    <input type="radio" name="question-${index}" value="${i}" id="${optionId}" class="visually-hidden">
                    <label for="${optionId}">${i}</label>
                `;
            }
            quizHTML += `
                    </div>
                </div>
            `;
        });
        quizContainer.innerHTML = quizHTML;
    }

    // 計算並顯示結果
    function calculateResults() {
        let scoreTiger = 0;
        let scoreLion = 0;
        let scoreBear = 0;
        let scoreRabbit = 0;
        let scoreDragon = 0;

        let allAnswered = true;

        questions.forEach((q, index) => {
            const selectedOption = document.querySelector(`input[name="question-${index}"]:checked`);

            if (selectedOption) {
                const score = parseInt(selectedOption.value);
                switch (q.animal) {
                    case 'Tiger':
                        scoreTiger += score;
                        break;
                    case 'Lion':
                        scoreLion += score;
                        break;
                    case 'Bear':
                        scoreBear += score;
                        break;
                    case 'Rabbit':
                        scoreRabbit += score;
                        break;
                    case 'Dragon':
                        scoreDragon += score;
                        break;
                }
            } else {
                allAnswered = false;
            }
        });

        if (allAnswered) {
            resultContainer.innerHTML = `
                <h2>你的性格分析結果：</h2>
                <p>老虎 (Tiger) - 領導與野心: ${scoreTiger} 分</p>
                <p>獅子 (Lion) - 自信與魅力: ${scoreLion} 分</p>
                <p>熊 (Bear) - 穩定與守護: ${scoreBear} 分</p>
                <p>兔子 (Rabbit) - 溫和與謹慎: ${scoreRabbit} 分</p>
                <p>龍 (Dragon) - 創意與熱情: ${scoreDragon} 分</p>
            `;
            // 加入 class 來觸發顯示樣式
            resultContainer.classList.add('has-results');
        } else {
            alert('請回答所有的問題！');
            resultContainer.innerHTML = '';
            resultContainer.classList.remove('has-results');
        }
    }

    // 初始渲染
    renderQuiz();

    // 綁定事件
    submitBtn.addEventListener('click', calculateResults);
});
