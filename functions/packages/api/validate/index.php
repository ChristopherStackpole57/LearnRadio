<?php

function main(array $event, object $context): array {
    /*return [
        "statusCode" => 200,
        "headers" => [
            "Content-Type" => "application/json"
        ],
        "body" => [
            "event" => $event
        ]
    ];*/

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

    $body = $event["http"]["body"] ?? "";
    if ($event["http"]["isBase64Encoded"] ?? false) {
        $body = base64_decode($body, true);
    }

    $payload = json_decode($body, true);
    if (!is_array($payload)) {
        echo "ERROR: Invalid JSON payload: " . $payload;
        return [
            "statusCode" => 400,
            "headers" => [
                "Content-Type" => "application/json"
            ],
            "body" => ["error" => "Invalid JSON payload"]
        ];
    }

    $filename = basename(trim($payload["quiz_source"] ?? ""));
    $source = __DIR__ . "/quiz_answers/" . $filename;

    if (empty($filename) || !is_file($source)) {
        echo "ERROR: Could not find quiz: " . $filename;
        return [
            "statusCode" => 404,
            "body" => ["error" => "Quiz not found."]
        ];
    }

    echo "Parsing for correct answers on file: " . $source;
    $correctAnswers = file(
        $source,
        FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES
    );
    echo "Found correct answers: " . $correctAnswer;

    $results = [];
    $results["filedata"] = $correctAnswers;

    foreach ($correctAnswers as $index => $correctAnswer) {
        $question = "q" . ($index + 1);
        $submittedAnswer = $payload[$question] ?? null;

        $results["meta"][$question] = $submittedAnswer;

        $results["marked"][$question] = strtolower($submittedAnswer) === strtolower($correctAnswer);
    }

    return [
        "statusCode" => 200,
        "body" => $results
    ];
}

?>