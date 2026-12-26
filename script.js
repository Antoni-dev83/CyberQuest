
document.querySelectorAll(".quiz-form").forEach(form => {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const questions = form.querySelectorAll(".quiz-question");
        let score = 0;
        let answered = 0;

        questions.forEach(question => {
            const selected = question.querySelector(
                'input[type="radio"]:checked'
            );

            const feedback = question.querySelector(".quiz-feedback");
            const correctAnswer = question.dataset.answer;

            feedback.className = "quiz-feedback";

            if (!selected) {
                feedback.textContent = "Wybierz odpowiedź.";
                feedback.classList.add("incorrect");
                return;
            }

            answered++;

            if (selected.value === correctAnswer) {
                score++;
                feedback.textContent = "✓ Brawo! To poprawna odpowiedź.";
                feedback.classList.add("correct");
            } else {
                feedback.textContent =
                    "✗ Niestety, to niepoprawna odpowiedź. " +
                    question.dataset.explanation;
                feedback.classList.add("incorrect");
            }
        });

        const result = form.querySelector(".quiz-result");

        if (answered !== questions.length) {
            result.style.display = "block";
            result.textContent =
                "Uzupełnij wszystkie pytania, aby zakończyć quiz.";
            return;
        }

        result.style.display = "block";
        result.innerHTML =
            "<strong>Twój wynik: " + score + " / " +
            questions.length + "</strong><br>" +
            (score === questions.length
                ? "Świetnie! Znasz zasady bezpieczeństwa. Zdobywasz komplet punktów!"
                : "Dobra próba! Przejrzyj wyjaśnienia i spróbuj ponownie.");

        result.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
});
