// Questions, 4 options per question, and index of the correct option
const quizData = [
    {
        question: "1. Which HTML tag is used to define an internal style sheet?",
        options: ["<css>", "<script>", "<style>", "<link>"],
        answer: 2
    },
    {
        question: "2. Which CSS property is used to change the text color of an element?",
        options: ["fgcolor", "text-color", "font-color", "color"],
        answer: 3
    },
    {
        question: "3. Inside which HTML element do we put the JavaScript code?",
        options: ["<javascript>", "<script>", "<js>", "<scripting>"],
        answer: 1
    },
    {
        question: "4. How do you declare a constant variable in modern JavaScript (ES6)?",
        options: ["const", "var", "constant", "let"],
        answer: 0
    },
    {
        question: "5. Which method is used to select an HTML element by its ID in JavaScript?",
        options: [
            "document.querySelectorAll()",
            "document.getElementsByClass()",
            "document.getElementById()",
            "document.findElement()"
        ],
        answer: 2
    }
];

const quizForm = document.getElementById("quizf");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const feedbackText = document.getElementById("feedback-text");

// Render all questions and radio options into the form
function loadQuiz() {
    quizForm.innerHTML = "";

    quizData.forEach((item, questionIndex) => {
        const questionDiv = document.createElement("div");
        questionDiv.classList.add("question-block");

        const questionTitle = document.createElement("div");
        questionTitle.classList.add("question-text");
        questionTitle.textContent = item.question;
        questionDiv.appendChild(questionTitle);

        const optionsList = document.createElement("ul");
        optionsList.classList.add("options-list");

        item.options.forEach((optionText, optionIndex) => {
            const listItem = document.createElement("li");
            listItem.classList.add("option-item");

            const label = document.createElement("label");
            label.classList.add("option-label");
            label.id = `q${questionIndex}_opt${optionIndex}`;

            const radioInput = document.createElement("input");
            radioInput.type = "radio";
            radioInput.name = `question${questionIndex}`;
            radioInput.value = optionIndex;

            label.appendChild(radioInput);
            label.appendChild(document.createTextNode(optionText));
            listItem.appendChild(label);
            optionsList.appendChild(listItem);
        });

        questionDiv.appendChild(optionsList);
        quizForm.appendChild(questionDiv);
    });
}

// Validate answers, calculate score, and highlight results
function submitQuiz() {
    let score = 0;
    let unansweredCount = 0;

    quizData.forEach((_, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        if (!selected) {
            unansweredCount++;
        }
    });

    if (unansweredCount > 0) {
        alert(`Please answer all questions before submitting. (${unansweredCount} remaining)`);
        return;
    }

    quizData.forEach((item, questionIndex) => {
        const selectedInput = document.querySelector(`input[name="question${questionIndex}"]:checked`);
        const selectedValue = parseInt(selectedInput.value, 10);
        const correctValue = item.answer;

        const correctLabel = document.getElementById(`q${questionIndex}_opt${correctValue}`);
        const selectedLabel = document.getElementById(`q${questionIndex}_opt${selectedValue}`);

        if (selectedValue === correctValue) {
            score++;
            selectedLabel.classList.add("correct-answer");
        } else {
            selectedLabel.classList.add("wrong-answer");
            correctLabel.classList.add("correct-answer");
        }

        const allInputs = document.querySelectorAll(`input[name="question${questionIndex}"]`);
        allInputs.forEach(input => {
            input.disabled = true;
        });
    });

    const percentage = Math.round((score / quizData.length) * 100);
    scoreText.textContent = `Your Final Score: ${score} out of ${quizData.length} (${percentage}%)`;

    if (percentage >= 80) {
        feedbackText.textContent = "Excellent work! You have a strong grasp of the concepts.";
    } else if (percentage >= 50) {
        feedbackText.textContent = "Good effort! Review the highlighted answers to improve further.";
    } else {
        feedbackText.textContent = "Keep practicing! Check the correct answers highlighted in green.";
    }
 
    resultBox.style.display = "block";
    submitBtn.disabled = true;
    restartBtn.style.display = "inline-block";
    resultBox.scrollIntoView({ behavior: "smooth" });
}

// Reset quiz to initial state
function restartQuiz() {
    resultBox.style.display = "none";
    submitBtn.disabled = false;
    restartBtn.style.display = "none";
    loadQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

submitBtn.addEventListener("click", submitQuiz);
restartBtn.addEventListener("click", restartQuiz);

loadQuiz();