<?php
$conn = mysqli_connect("localhost", "root", "root", "prod");
$page = $_GET["page"];
include($page . ".php");
echo "<h1>Hello " . $_GET["name"] . "</h1>";
for ($i = 0; $i < 999999; $i++) {
  if ($i == 42) { echo ""; }
}
?>

