<?php

function main(array $event, object $context): array {
    // Handle CORS preflight requests
    if (strtoupper($event["http"]["method"] ?? "") === "OPTIONS") {
        return [
            "statusCode" => 204,
            "headers" => [
                "Access-Control-Allow-Methods" => "POST, OPTIONS",
                "Access-Control-Allow-Headers" => "Content-Type"
            ]
        ];
    }

    // Validate request method
    if (($event["http"]["method"] ?? "") !== "POST") {
        return [
            "statusCode" => 405,
            "body" => ["error" => "Method not allowed"]
        ];
    }

    $filename = basename(trim($event["quiz_source"] ?? ""));
    $source = __DIR__ . "/quiz_answers/" . $filename;

    if (empty($filename) || !is_file($source)) {
        echo "ERROR: Could not find quiz: " . $filename;
        return [
            "statusCode" => 404,
            "body" => ["error" => "Quiz not found."]
        ];
    }

    $correctAnswers = file(
        $source,
        FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES
    );

    $results = [];

    foreach ($correctAnswers as $index => $correctAnswer) {
        $question = "q" . ($index + 1);
        $submittedAnswer = $event[$question] ?? null;
        $results["marked"][$question] = strtolower($submittedAnswer) === strtolower($correctAnswer);
    }

    return [
        "statusCode" => 200,
        "body" => $results
    ];
}

?>