<?php
error_reporting(E_ALL);
ini_set("display_errors", 1);

$host = "localhost";
$user = "root";
$password = "";
$database = "bankdb";

$conn = mysqli_connect($host, $user, $password, $database);

if (!$conn) {
    echo json_encode([
        "status" => false,
        "message" => "Database connection failed",
        "error" => mysqli_connect_error()
    ]);
    exit;
}
?>