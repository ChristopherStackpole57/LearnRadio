let quiz = null;
let form = null;

function markResponses(results) {
    for (const [qnum, isCorrect] of Object.entries(results)) {
        const questionFieldset = form.querySelector(`#${qnum} fieldset`);
        
        if (isCorrect) {
            questionFieldset.className = "correct";
        } else {
            questionFieldset.className = "wrong";
        }
    }
}

async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(form);

    const questions = document.querySelectorAll("quiz-question");
    questions.forEach(question => {
        const qnum = question.id;

        const selected = question.querySelectorAll('input[type="checkbox"]:checked');
        const values = Array.from(selected)
            .map(input => input.value)
            .join(",");

        if (values.length > 0) formData.set(qnum, values);
    });

    const response = await fetch(form.action, {
        method: form.method,
        body: formData
    });

    const results = await response.json();

    markResponses(results);
} 

async function awaitQuizInit() {
    let quizzes = document.querySelectorAll("quiz-form");

    await Promise.all(
        [...quizzes].map(quiz => quiz.ready)
    );

    form = document.querySelector("quiz-form form");
    form.addEventListener("submit", handleSubmit);
}

awaitQuizInit();