<?php
$db = mysqli_connect('localhost', 'root', '', 'webproject');
$query = "SELECT * FROM sensordata";
$result = mysqli_query($db, $query);

$data = array();
while($row = mysqli_fetch_array($result))
{
    $data[] = array('time' => $row["time"], 'value' => $row["value"]);
}
header("Content-Type: application/json");
echo json_encode($data);
exit();
?>