
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which company developed JavaScript?",
        answer: "netscape"
    }
];

function runQuiz() {

    // Ask User Details
    let name = prompt("Enter Your Name:");

    if (name === null || name.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    let age = prompt("Enter Your Age:");

    if (age === null || age.trim() === "" ||
        isNaN(age) || Number(age) <= 0) {
        alert("Please enter a valid age!");
        return;
    }

    // Welcome Message
    alert("Welcome " + name.trim() + "!\nYour Age: " + age);

    // Initialize Score
    let score = 0;

    // Start Quiz
    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n" +
            quizQuestions[i].question
        );

        if (userAnswer === null) {
            userAnswer = "";
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            score++;

            alert("Correct Answer! Well Done " + name + "!");

        } else {

            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // Final Result
    alert(
        "QUIZ COMPLETED!\n\n" +
        "Name: " + name.trim() +
        "\nAge: " + age +
        "\nYour Score: " + score +
        " / " + quizQuestions.length
    );
}

// Run Quiz
runQuiz();
