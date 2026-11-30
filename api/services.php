<?php

session_start();
header("Content-Type: application/json");

require "db.php";

function respond($status, $payload) {
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        description TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $method = $_SERVER["REQUEST_METHOD"];

    if ($method === "GET") {
        $id = isset($_GET["id"]) ? (int) $_GET["id"] : 0;

        if ($id > 0) {
            $stmt = $pdo->prepare("SELECT id, name, description, created_at, updated_at FROM services WHERE id = ?");
            $stmt->execute([$id]);
            $service = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$service) {
                respond(404, ["success" => false, "message" => "Layanan tidak ditemukan"]);
            }

            respond(200, ["success" => true, "data" => $service]);
        }

        $stmt = $pdo->query("SELECT id, name, description, created_at, updated_at FROM services ORDER BY id DESC");
        respond(200, ["success" => true, "data" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
    }

    if (!isset($_SESSION["user"])) {
        respond(401, ["success" => false, "message" => "Anda harus login untuk mengubah data"]);
    }

    $data = json_decode(file_get_contents("php://input"), true) ?: [];

    if ($method === "POST") {
        $name = trim($data["name"] ?? "");
        $description = trim($data["description"] ?? "");

        if ($name === "" || $description === "") {
            respond(400, ["success" => false, "message" => "Nama dan deskripsi layanan wajib diisi"]);
        }

        $stmt = $pdo->prepare("INSERT INTO services (name, description) VALUES (?, ?)");
        $stmt->execute([$name, $description]);

        respond(201, [
            "success" => true,
            "message" => "Layanan berhasil ditambahkan",
            "data" => ["id" => (int) $pdo->lastInsertId(), "name" => $name, "description" => $description]
        ]);
    }

    if ($method === "PUT") {
        $id = (int) ($data["id"] ?? $_GET["id"] ?? 0);
        $name = trim($data["name"] ?? "");
        $description = trim($data["description"] ?? "");

        if ($id <= 0) {
            respond(400, ["success" => false, "message" => "ID layanan wajib diisi"]);
        }
        if ($name === "" || $description === "") {
            respond(400, ["success" => false, "message" => "Nama dan deskripsi layanan wajib diisi"]);
        }

        $check = $pdo->prepare("SELECT id FROM services WHERE id = ?");
        $check->execute([$id]);
        if (!$check->fetch()) {
            respond(404, ["success" => false, "message" => "Layanan tidak ditemukan"]);
        }

        $stmt = $pdo->prepare("UPDATE services SET name = ?, description = ? WHERE id = ?");
        $stmt->execute([$name, $description, $id]);

        respond(200, ["success" => true, "message" => "Layanan berhasil diperbarui"]);
    }

    if ($method === "DELETE") {
        $id = (int) ($data["id"] ?? $_GET["id"] ?? 0);

        if ($id <= 0) {
            respond(400, ["success" => false, "message" => "ID layanan wajib diisi"]);
        }

        $stmt = $pdo->prepare("DELETE FROM services WHERE id = ?");
        $stmt->execute([$id]);

        if ($stmt->rowCount() === 0) {
            respond(404, ["success" => false, "message" => "Layanan tidak ditemukan"]);
        }

        respond(200, ["success" => true, "message" => "Layanan berhasil dihapus"]);
    }

    respond(405, ["success" => false, "message" => "Metode tidak didukung"]);
} catch (Throwable $e) {
    respond(500, ["success" => false, "message" => "Terjadi kesalahan pada server"]);
}
