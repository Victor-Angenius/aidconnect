<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');
require 'db.php';

$token = $_POST['token'] ?? '';
if ($token !== 'ADMIN123') {
    http_response_code(401);
    echo json_encode(['success'=>false,'error'=>'Unauthorized']);
    exit;
}

$id = (int)($_POST['id'] ?? 0);
$status = $_POST['status'] ?? '';

if (!in_array($status, ['pending','ongoing','finished'])) {
    http_response_code(400);
    echo json_encode(['success'=>false,'error'=>'Invalid status']);
    exit;
}

$stmt = $mysqli->prepare("UPDATE missions SET status = ? WHERE id = ?");
$stmt->bind_param('si', $status, $id);

if ($stmt->execute()) {
    echo json_encode(['success'=>true]);
} else {
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>$mysqli->error]);
}
