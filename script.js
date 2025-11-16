const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')

const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonsElement = document.getElementById('answer-buttons')

let shuffledQuestions, currectQuestionIndex;
let quizScore = 0;


startButton.addEventListener('click', startGame)

nextButton.addEventListener('click', () => {
    currectQuestionIndex++
    setnextQuestion()
})

function startGame() {
    startButton.classList.add('hide')
    // Corrected typo: currectQuestionIndex -> currentQuestionIndex (though keeping your variable name for consistency)
    shuffledQuestions = questions.sort(() => Math.random() - 0.5)
    currectQuestionIndex = 0;
    questionContainerElement.classList.remove('hide')
    quizScore = 0
    document.getElementById('right-answers').innerText = quizScore // Reset displayed score
    setnextQuestion()
}

function setnextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currectQuestionIndex])
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    question.answers.forEach((answer) => {
        const button = document.createElement('button')
        button.innerText = answer.text;
        button.classList.add('btn')
        if (answer.correct) {
            // dataset.correct will be the string "true" for correct answers
            button.dataset.correct = answer.correct
        }
        button.addEventListener('click', selectAnswer)
        answerButtonsElement.appendChild(button)
    })
}


function resetState() {
    clearStatusClass(document.body)
    nextButton.classList.add('hide')
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild)
    }
}

function setStatusClass(element, correct) {
    clearStatusClass(element)
    // Check for the presence of the dataset attribute 'correct'
    if (correct) {
        element.classList.add("correct")
    }
    else {
        element.classList.add("wrong")
    }
}

function selectAnswer(e) {
    const selectedButton = e.target
    const correct = selectedButton.dataset.correct // 'true' or undefined

    // Disable all buttons after an answer is selected
    Array.from(answerButtonsElement.children).forEach(button => {
        button.removeEventListener('click', selectAnswer)
    })

    // Apply color to the body based on the selected answer
    setStatusClass(document.body, correct)
    
    // Show the correct/wrong status for ALL buttons
    Array.from(answerButtonsElement.children).forEach((button) => {
        // **FIXED TYPO:** 'buttton' changed to 'button'
        setStatusClass(button, button.dataset.correct) 
    })

    // **CRITICAL FIX:** Changed assignment (=) to check for truthiness of dataset.correct
    if (correct) { 
        quizScore++
    }
    document.getElementById('right-answers').innerText = quizScore

    // Check if there are more questions
    if (shuffledQuestions.length > currectQuestionIndex + 1) {
        nextButton.classList.remove("hide")
    }
    else {
        startButton.innerText = "Restart"
        startButton.classList.remove("hide")
    }
}


function clearStatusClass(element) { // **FIXED:** Removed incorrect code block and unused parameter
    element.classList.remove('correct')
    element.classList.remove('wrong')
}

// Your existing questions array
const questions = [
    {
        question: 'which one of these is a javaScript framework ?',
        answers: [
            { text: 'python', correct: false },
            { text: 'Django', correct: false },
            { text: 'react', correct: true },
            { text: 'Eclipse', correct: false }
        ],
    },
    {
        question: 'Which of the three banks will be merged with the other two to create Indias third-largest bank?',
        answers: [
            { text: 'Punjab National Bank', correct: false },
            { text: ' Indian Bank', correct: true },
            { text: ' Bank of Baroda ', correct: false },
            { text: 'Dena Bank', correct: false }
        ],
    },
    {
        question: 'Where was Indias first national Museum opened?',
        answers: [
            { text: 'Delhi', correct: false },
            { text: 'Hyderabad', correct: false },
            { text: 'Rajasthan', correct: false },
            { text: 'Mumbai', correct: true }
        ],
    },
    {
        question: 'When was Pravasi Bhartiya Divas held in Varanasi?',
        answers: [
            { text: '2017', correct: false },
            { text: '2015', correct: false },
            { text: '2019', correct: true },
            { text: '2020', correct: false }
        ],
    },

]