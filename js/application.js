$(document).ready(function(){
    const startButton = document.getElementById('start-timer');
    const checkAnswerButton = document.getElementById('check-answer');
    const questionElement = document.getElementById('add-question');
    const answerElement = document.getElementById('answer-text');
    const currentScoreElement = document.getElementById('current-score');
    const highScoreElement = document.getElementById('high-score');

    let [question, answer] = generateQuestionAnswer();
    let timeLimit = 10;
    let timer = null;
    let currentScore = 0
    let highScore = 0

    const counter = function(count) {
        document.getElementById('time').innerHTML = `${count}`;
    };
    
    const stopTimer = function() {
        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }
    };

    const startCounter = function(count) {
        stopTimer();
        $(answerElement).val('')
        timeLimit = count;
        currentScoreElement.innerHTML = `Current Score: ${currentScore}`
        checkAnswerButton.disabled = false
        startButton.disabled = true
        timer = setInterval(function(){
            counter(timeLimit);
            timeLimit--;
            if (timeLimit < 0) {
                stopTimer();
                startButton.disabled = false
                checkAnswerButton.disabled = true
                if (currentScore > highScore) {
                    highScore = currentScore
                    highScoreElement.innerHTML = `High Score: ${highScore}`
                }
                document.getElementById('time').innerHTML = "TIME IS UP :(";
                currentScore = 0
                $(answerElement).val('')
            } 
        }, 1000);
    };

    startButton.addEventListener('click', () => {
        [question, answer] = generateQuestionAnswer();
        questionElement.innerHTML = question;
        startCounter(10);
    });

    $(checkAnswerButton).click(function() {
        let userAnswer = parseInt($(answerElement).val());
        $(answerElement).val('');

        if (userAnswer === answer) {
            currentScore++
            currentScoreElement.innerHTML = `Current Score: ${currentScore}`
            timeLimit += 1; 
            [question, answer] = generateQuestionAnswer();
            questionElement.innerHTML = question;
        }
    });
});

const generateQuestionAnswer = function() {
    let firstNum = Math.floor(getRandomArbitrary(0, 11)); 
    let secondNum = Math.floor(getRandomArbitrary(0, 11));
    let answer = firstNum + secondNum;
    return ([`${firstNum} + ${secondNum}`, answer]);
};

function getRandomArbitrary(min, max) {
  return Math.random() * (max - min) + min;
}
