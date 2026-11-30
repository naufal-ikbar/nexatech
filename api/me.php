<?php

session_start();

header("Content-Type: application/json");

if (isset($_SESSION["user"])) {
    echo json_encode([
        "success" => true,
        "user" => $_SESSION["user"]
    ]);
} else {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "Anda belum login"
    ]);
}
