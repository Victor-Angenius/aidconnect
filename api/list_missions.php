<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
require 'db.php';

// return missions with member count
$sql = "
  SELECT m.*, 
    (SELECT COUNT(*) FROM mission_members mm WHERE mm.mission_id = m.id) AS members_count
  FROM missions m
  ORDER BY m.created_at DESC
";
$res = $mysqli->query($sql);
$out = [];
while ($row = $res->fetch_assoc()) $out[] = $row;
echo json_encode($out);
