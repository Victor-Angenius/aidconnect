<?php
if($_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: *");
    header("Access-Control-Allow-Methods: POST, OPTIONS");
    exit;
}
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');
require 'db.php';

$donor = $_POST['donor_name'] ?? '';
$type = $_POST['type'] ?? 'barang';
$details = $_POST['details'] ?? '';

$stmt = $mysqli->prepare("INSERT INTO donations (donor_name, type, details) VALUES (?, ?, ?)");
if(!$stmt){
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>$mysqli->error]);
    exit;
}
$stmt->bind_param('sss', $donor, $type, $details);
if ($stmt->execute()) {
    echo json_encode(['success'=>true,'id'=>$stmt->insert_id]);
} else {    
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>$stmt->error]);
}
