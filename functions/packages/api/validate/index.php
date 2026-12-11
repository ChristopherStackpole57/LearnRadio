<?php

$input = json_decode(file_get_contents("php://input"), true);

if (!is_array(input)) {
    http_response_code(400);
    exit(json_encode(["error" => "Invalid JSON Payload"]));
}

$filename = basename(trim($input["quiz_source"] ?? ""));
$source = __DIR__ . "/quiz_answers/" . $filename;

if (empty($filename) || !is_file($source)) {
    http_response_code(404);
    exit(json_encode(["error" => "Quiz not found"]));
}

$correctAnswers = file(
    $source,
    FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES
);

$results = [];

foreach ($correctAnswers as $index => $correctAnswer) {
    $question = "q" . ($index + 1);
    $submittedAnswer = $input[$question] ?? null;

    $results[$question] = strtolower($submittedAnswer) === strtolower($correctAnswer);
}

header("Content-Type: application/json");
echo json_encode($results);

?>