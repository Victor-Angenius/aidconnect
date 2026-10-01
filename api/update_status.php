<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');
require 'db.php';
$id = intval($_POST['id'] ?? 0);
$status = $_POST['status'] ?? '';
if (!in_array($status, ['pending','sent','received'])) {
    http_response_code(400);
    echo json_encode(['error'=>'invalid status']);
    exit;
}
$stmt = $mysqli->prepare("UPDATE reports SET status=? WHERE id=?");
$stmt->bind_param('si', $status, $id);
if ($stmt->execute()) echo json_encode(['success'=>true]);
else { http_response_code(500); echo json_encode(['error'=>$mysqli->error]); }
