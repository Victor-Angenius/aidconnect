<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header('Content-Type: application/json');
require 'db.php';

$res = $mysqli->query('SELECT * FROM donations ORDER BY created_at DESC LIMIT 200');
if(!$res){
    http_response_code(500);
    echo json_encode(['error'=>$mysqli->error]);
    exit;
}
$out = [];
while ($row = $res->fetch_assoc()) $out[] = $row;
echo json_encode($out);
