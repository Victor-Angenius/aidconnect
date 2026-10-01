<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');

require 'db.php';

$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$address = $_POST['address'] ?? '';
$skills = $_POST['skills'] ?? '';

$stmt = $mysqli->prepare("INSERT INTO volunteers (name, email, phone, address, skills) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param('sssss', $name, $email, $phone, $address, $skills);

if ($stmt->execute()) {
    echo json_encode(['success'=>true,'id'=>$stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>$mysqli->error]);
}
