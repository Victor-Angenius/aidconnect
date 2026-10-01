<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
require 'db.php';

$mission_id = $_GET['mission_id'] ?? 0;
$mission_id = (int)$mission_id;

$res = $mysqli->query("SELECT * FROM mission_members WHERE mission_id = $mission_id ORDER BY joined_at DESC");
$out = [];
while ($row = $res->fetch_assoc()) $out[] = $row;
echo json_encode($out);
