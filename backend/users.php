<?php
error_reporting(E_ALL);
ini_set("display_errors", 1);

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

$bankId = $_GET["bankId"] ?? "";

if (!$bankId) {
    echo json_encode([]);
    exit;
}

$sql = "
SELECT id, user_code, full_name, account_type, balance
FROM users
WHERE bank_id = $bankId
";

$result = mysqli_query($conn, $sql);

if (!$result) {
    echo json_encode([
        "status" => false,
        "message" => mysqli_error($conn)
    ]);
    exit;
}

$users = [];

while ($row = mysqli_fetch_assoc($result)) {
    $users[] = $row;
}

echo json_encode($users);
?>