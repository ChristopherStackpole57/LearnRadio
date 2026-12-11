let quiz = null;
let form = null;

function markResponses(results) {
    const marked = results["marked"];
    for (const [qnum, isCorrect] of Object.entries(marked)) {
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
    for (const question of questions) {
        const qnum = question.id;

        const checkboxes = question.querySelectorAll('input[type="checkbox"]');
        const atLeastOneChecked = Array.from(checkboxes).some(checkbox => checkbox.checked);
        if (checkboxes.length > 0) {
            checkboxes[0].setCustomValidity(
                atLeastOneChecked
                    ? '' 
                    : 'Please select at least one answer.'
            );
            if (!atLeastOneChecked) {
                // Form invalid, don't submit
                checkboxes[0].reportValidity();
                return;
            }
        }

        const selected = question.querySelectorAll('input[type="checkbox"]:checked');
        const values = Array.from(selected)
            .map(input => input.value)
            .join(",");

        if (values.length > 0) formData.set(qnum, values);
    }

    try {
        const payload = Object.fromEntries(formData.entries());
        const response = await fetch(form.action, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        const responseText = await response.text();
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}\n${responseText}`);
        }
        console.log(responseText);

        const results = JSON.parse(responseText);

        markResponses(results);
    } catch(error) {
        console.log('Fetch failed.', error);
    }
} 

async function awaitQuizInit() {
    let quizzes = document.querySelectorAll("quiz-form");

    await Promise.all(
        [...quizzes].map(quiz => quiz.ready)
    );

    form = document.querySelector("quiz-form form");
    form.addEventListener("submit", handleSubmit);
    form.addEventListener("change", event => {
        if (event.target.matches('input[type="checkbox"]')) {
            const question = event.target.closest("quiz-question");

            // Note; there should never be a case where the nullable option chains fail, but check anyways
            const firstCheckbox = question?.querySelector('input[type="checkbox"]');
            firstCheckbox?.setCustomValidity('');
        }
    });
}



awaitQuizInit();