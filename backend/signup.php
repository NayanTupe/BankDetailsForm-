<?php
error_reporting(E_ALL);
ini_set("display_errors", 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$fullName = $data["fullName"] ?? "";
$email = $data["email"] ?? "";
$username = $data["username"] ?? "";
$password = $data["password"] ?? "";
$role = $data["role"] ?? "Admin";

if (!$fullName || !$email || !$username || !$password) {
    echo json_encode([
        "status" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

$checkSql = "SELECT * FROM admins WHERE username = '$username' OR email = '$email'";
$checkResult = mysqli_query($conn, $checkSql);

if (mysqli_num_rows($checkResult) > 0) {
    echo json_encode([
        "status" => false,
        "message" => "Username or email already exists"
    ]);
    exit;
}

$sql = "INSERT INTO admins (full_name, email, username, password, role)
        VALUES ('$fullName', '$email', '$username', '$password', '$role')";

$result = mysqli_query($conn, $sql);

if ($result) {
    echo json_encode([
        "status" => true,
        "message" => "Signup successful"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => mysqli_error($conn)
    ]);
}
?>