
<?php

session_start();

header("Content-Type: application/json");

require "db.php";

// Ambil data dari request JSON
$data = json_decode(file_get_contents("php://input"), true);

$email = trim($data["email"] ?? "");
$password = $data["password"] ?? "";

// Validasi input
if ($email === "" || $password === "") {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Email dan password wajib diisi"
    ]);

    exit;
}

// Cari user berdasarkan email
$stmt = $pdo->prepare(
    "SELECT * FROM users WHERE email = ?"
);

$stmt->execute([$email]);

$user = $stmt->fetch(PDO::FETCH_ASSOC);

// Cek user dan password
if (!$user || !password_verify($password, $user["password"])) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "Email atau password salah"
    ]);

    exit;
}

// Regenerasi session ID untuk mencegah session fixation
session_regenerate_id(true);

// Simpan informasi user ke session
$_SESSION["user"] = [
    "id" => $user["id"],
    "name" => $user["name"],
    "email" => $user["email"]
];

// Response login berhasil
echo json_encode([
    "success" => true,
    "message" => "Login berhasil",
    "user" => $_SESSION["user"]
]);
