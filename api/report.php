<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');

require 'db.php';

$name = $_POST['name'] ?? '';
$phone = $_POST['phone'] ?? '';
$status = $_POST['status'] ?? '';
$description = $_POST['description'] ?? '';
$lat = $_POST['lat'] ?? null;
$lng = $_POST['lng'] ?? null;

$photo_path = null;

if (!empty($_FILES['photo']) && $_FILES['photo']['error'] == 0) {
    $uploads_dir = __DIR__ . '/uploads';

    if (!is_dir($uploads_dir)) {
        mkdir($uploads_dir, 0755, true);
    }

    $tmp = $_FILES['photo']['tmp_name'];
    $fn = time() . "_" . basename($_FILES['photo']['name']);
    $target = $uploads_dir . '/' . $fn;

    if (move_uploaded_file($tmp, $target)) {
        $photo_path = 'uploads/' . $fn;
    }
}

$stmt = $mysqli->prepare(
    "INSERT INTO reports (name, phone, status, description, lat, lng, photo) 
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);
$stmt->bind_param('sssssss', $name, $phone, $status, $description, $lat, $lng, $photo_path);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'id' => $stmt->insert_id]);
} else {
    echo json_encode(['success' => false, 'error' => $mysqli->error]);
}
