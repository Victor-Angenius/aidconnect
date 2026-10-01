<?php
// Update credentials
$DB_HOST = 'mysql.railway.internal';
$DB_USER = 'root';
$DB_PASS = 'TsXvujxJughLpWdAxNpOkGRdTTjQiwWh';
$DB_NAME = 'railway';

$mysqli = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME. 3306);
if ($mysqli->connect_errno) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connect failed: '.$mysqli->connect_error]);
    exit;
}
$mysqli->set_charset('utf8mb4');
