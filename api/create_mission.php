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

$title = $_POST['title'] ?? '';
$description = $_POST['description'] ?? '';
$meeting_point = $_POST['meeting_point'] ?? '';
$meeting_lat = $_POST['meeting_lat'] ?? null;
$meeting_lng = $_POST['meeting_lng'] ?? null;
$meeting_time = $_POST['meeting_time'] ?? null;

$stmt = $mysqli->prepare("INSERT INTO missions (title, description, meeting_point, meeting_lat, meeting_lng, meeting_time, status, created_by) VALUES (?, ?, ?, ?, ?, ?, 'pending', 1)");
$stmt->bind_param('ssddss', $title, $description, $meeting_point, $meeting_lat, $meeting_lng, $meeting_time);

// NOTE: bind_param requires types; if lat/lng can be null, coerce to float or set to null strings.
// Better to force float or null:
$mlat = is_numeric($meeting_lat) ? (float)$meeting_lat : null;
$mlng = is_numeric($meeting_lng) ? (float)$meeting_lng : null;

$stmt = $mysqli->prepare("INSERT INTO missions (title, description, meeting_point, meeting_lat, meeting_lng, meeting_time, status, created_by) VALUES (?, ?, ?, ?, ?, ?, 'pending', 1)");
$stmt->bind_param('sssdds', $title, $description, $meeting_point, $mlat, $mlng, $meeting_time);

if ($stmt->execute()) {
    echo json_encode(['success'=>true,'id'=>$stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>$mysqli->error]);
}
