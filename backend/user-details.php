<?php
error_reporting(E_ALL);
ini_set("display_errors", 1);

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

$userId = $_GET["userId"] ?? "";

if (!$userId) {
    echo json_encode([
        "status" => false,
        "message" => "User ID is required"
    ]);
    exit;
}

$userSql = "
SELECT 
    users.*,
    banks.name AS bank_name,
    banks.branch,
    banks.ifsc
FROM users
JOIN banks ON users.bank_id = banks.id
WHERE users.id = $userId
";

$userResult = mysqli_query($conn, $userSql);

if (!$userResult) {
    echo json_encode([
        "status" => false,
        "message" => mysqli_error($conn)
    ]);
    exit;
}

$user = mysqli_fetch_assoc($userResult);

$transactionSql = "
SELECT id, type, amount, description, transaction_date
FROM transactions
WHERE user_id = $userId
ORDER BY transaction_date DESC
";

$transactionResult = mysqli_query($conn, $transactionSql);

if (!$transactionResult) {
    echo json_encode([
        "status" => false,
        "message" => mysqli_error($conn)
    ]);
    exit;
}

$transactions = [];

while ($row = mysqli_fetch_assoc($transactionResult)) {
    $transactions[] = $row;
}

echo json_encode([
    "user" => $user,
    "transactions" => $transactions
]);
?>