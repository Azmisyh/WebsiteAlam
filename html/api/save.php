<?php
// Ambil data dari JS
$data = file_get_contents("php://input");

// Simpan ke users.json
file_put_contents("data/users.json", $data);

echo "OK";
?>
