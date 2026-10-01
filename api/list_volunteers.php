<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');
require 'db.php';
$res = $mysqli->query('SELECT * FROM volunteers ORDER BY created_at DESC LIMIT 200');
$out = [];
while ($row = $res->fetch_assoc()) $out[] = $row;
echo json_encode($out);
