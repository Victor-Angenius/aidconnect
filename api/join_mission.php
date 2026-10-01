<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');
require 'db.php';

$mission_id = $_POST['mission_id'] ?? '';
$name = $_POST['name'] ?? '';
$phone = $_POST['phone'] ?? '';

if (empty($mission_id) || empty($name)) {
    http_response_code(400);
    echo json_encode(['success'=>false,'error'=>'mission_id & name required']);
    exit;
}

$stmt = $mysqli->prepare("INSERT INTO mission_members (mission_id, name, phone) VALUES (?, ?, ?)");
$stmt->bind_param('iss', $mission_id, $name, $phone);

if ($stmt->execute()) {
    echo json_encode(['success'=>true, 'id'=>$stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>$mysqli->error]);
}
