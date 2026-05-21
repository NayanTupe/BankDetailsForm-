<?php
error_reporting(E_ALL);
ini_set("display_errors", 1);

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

$sql = "SELECT id, name, branch, ifsc FROM banks";
$result = mysqli_query($conn, $sql);

if (!$result) {
    echo json_encode([
        "status" => false,
        "message" => mysqli_error($conn)
    ]);
    exit;
}

$banks = [];

while ($row = mysqli_fetch_assoc($result)) {
    $banks[] = $row;
}

echo json_encode($banks);
?>