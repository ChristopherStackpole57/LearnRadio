<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // A weak attempt at basic cybersecurity
    // Not a huge concern since there isn't any sensitive data stored on the server
    // And it would be *very* unlikely that a VPS would leave a way for attackers to get ssh access or similar
    $filename = basename($_POST["quiz_source"]);
    $source = __DIR__ . "/quiz_answers/" . $filename;

    if (!is_file($source)) {
        http_response_code(404);
        exit;
    }

    $source = trim($_POST['quiz_source']);
    $correctAnswers = file("quiz_answers/" . $source, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    $results = [];

    foreach ($correctAnswers as $index => $correctAnswer) {
        $question = "q" . ($index + 1);
        $submittedAnswer = $_POST[$question] ?? null;
        $results[$question] = [
            "submitted" => $submittedAnswer,
            "correct" => $correctAnswer,
            "isCorrect" => $submittedAnswer === $correctAnswer
        ];
    }

    header("Content-Type: application/json");
    echo json_encode($results);
}

?>