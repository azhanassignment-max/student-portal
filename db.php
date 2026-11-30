<?php
$servername = "sql104.byetcluster.com";
$username = "if0_43308168";
$password = "MdGfthOqCDxl"; 
$dbname = "if0_43308168_doon_university_sis"; // Your database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>