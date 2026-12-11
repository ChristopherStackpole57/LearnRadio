<?php

function main(array $event, object $context): array {
    // Handle CORS preflight requests
    if (($event["http"]["method"] ?? "") === "OPTIONS") {
        return [
            "statusCode" => 204,
            "headers" => [
                "Access-Control-Allow-Origin" => "https://learn-radio-xreu8.ondigitalocean.app",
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
        return [
            "statusCode" => 404,
            "body" => ["error" => "Quiz not found"]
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

        $results[$question] = strtolower($submittedAnswer) === strtolower($correctAnswer);
    }

    return [
        "statusCode" => 200,
        "headers" => [
            "Access-Control-Allow-Origin" => "https://learn-radio-xreu8.ondigitalocean.app"
        ],
        "body" => $results
    ];
}

?>