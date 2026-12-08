let quiz = null;
let form = null;

async function markResponses()
{

}

async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(form);

    console.log("sending: ");
    console.log(JSON.stringify(Object.fromEntries(formData)));

    const response = await fetch(form.action, {
        method: form.method,
        body: formData
    });
    
    const results = await response.json();
    console.log(results);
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