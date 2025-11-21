<?php
$conn = new mysqli("localhost", "root", "", "alam");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
