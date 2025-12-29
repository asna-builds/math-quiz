// Game state
let currentDifficulty = '';
let score = 0;
let currentQuestion = {};
let highScore = 0;

// Difficulty settings
const difficulties = {
    easy: {
        name: 'Easy',
        min: 1,
        max: 10,
        operations: ['+', '-']
    },
    medium: {
        name: 'Medium',
        min: 1,
        max: 50,
        operations: ['+', '-', '×']
    },
    hard: {
        name: 'Hard',
        min: 1,
        max: 100,
        operations: ['+', '-', '×', '÷']
    }
};

// Load high score from localStorage
function loadHighScore() {
    const saved = localStorage.getItem('mathQuizHighScore');
    highScore = saved ? parseInt(saved) : 0;
    document.getElementById('highScore').textContent = highScore;
}

// Save high score to localStorage
function saveHighScore() {
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('mathQuizHighScore', highScore);
        document.getElementById('highScore').textContent = highScore;
    }
}

// Start game with selected difficulty
function startGame(difficulty) {
    currentDifficulty = difficulty;
    score = 0;
    
    // Update UI
    document.getElementById('difficultyScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    document.getElementById('score').textContent = score;
    document.getElementById('currentDifficulty').textContent = difficulties[difficulty].name;
    
    // Generate first question
    generateQuestion();
}

// Generate random number within difficulty range
function getRandomNumber(difficulty) {
    const diff = difficulties[difficulty];
    return Math.floor(Math.random() * (diff.max - diff.min + 1)) + diff.min;
}

// Generate random operation based on difficulty
function getRandomOperation(difficulty) {
    const operations = difficulties[difficulty].operations;
    return operations[Math.floor(Math.random() * operations.length)];
}

// Generate a new question
function generateQuestion() {
    const difficulty = currentDifficulty;
    let num1 = getRandomNumber(difficulty);
    let num2 = getRandomNumber(difficulty);
    let operation = getRandomOperation(difficulty);
    let answer;
    
    // Special handling for division to ensure whole numbers
    if (operation === '÷') {
        // Make sure we get a whole number result
        num2 = getRandomNumber(difficulty);
        num1 = num2 * getRandomNumber(difficulty);
        answer = num1 / num2;
    } else if (operation === '×') {
        answer = num1 * num2;
    } else if (operation === '+') {
        answer = num1 + num2;
    } else if (operation === '-') {
        // Ensure positive result for subtraction
        if (num1 < num2) {
            [num1, num2] = [num2, num1];
        }
        answer = num1 - num2;
    }
    
    // Store current question
    currentQuestion = {
        num1: num1,
        num2: num2,
        operation: operation,
        answer: Math.round(answer) // Round to handle floating point precision
    };
    
    // Display question
    document.getElementById('question').textContent = `${num1} ${operation} ${num2} = ?`;
    
    // Clear input and feedback
    document.getElementById('answerInput').value = '';
    document.getElementById('feedback').classList.add('hidden');
    
    // Focus on input
    document.getElementById('answerInput').focus();
}

// Check user's answer
function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answerInput').value);
    const feedback = document.getElementById('feedback');
    
    // Validate input
    if (isNaN(userAnswer)) {
        feedback.textContent = '⚠️ Please enter a number!';
        feedback.className = 'feedback incorrect';
        feedback.classList.remove('hidden');
        return;
    }
    
    // Check if answer is correct
    if (userAnswer === currentQuestion.answer) {
        score++;
        document.getElementById('score').textContent = score;
        feedback.textContent = '✅ Correct! Well done!';
        feedback.className = 'feedback correct';
        
        // Update high score
        saveHighScore();
        
        // Generate next question after a short delay
        setTimeout(() => {
            generateQuestion();
        }, 1000);
    } else {
        feedback.textContent = `❌ Incorrect! The answer is ${currentQuestion.answer}`;
        feedback.className = 'feedback incorrect';
        
        // Generate next question after showing correct answer
        setTimeout(() => {
            generateQuestion();
        }, 2000);
    }
    
    feedback.classList.remove('hidden');
}

// Restart game
function restartGame() {
    document.getElementById('gameScreen').classList.add('hidden');
    document.getElementById('difficultyScreen').classList.remove('hidden');
    score = 0;
}

// Allow Enter key to submit answer
document.addEventListener('DOMContentLoaded', function() {
    loadHighScore();
    
    const answerInput = document.getElementById('answerInput');
    if (answerInput) {
        answerInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                checkAnswer();
            }
        });
    }
});
