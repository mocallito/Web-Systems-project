<?php 
//create a session
session_start(); 
//redirect to login of one of any bellow is true
  if (!isset($_SESSION['username'])) {
  	$_SESSION['msg'] = "You must log in first";
  	header('location: login.php');
  }
  if ($_SESSION['advanced']==0)
  {
    $_SESSION['msg'] = "You are not advanced user";
    header('location: login.php');
  }
  if (isset($_GET['logout'])) {
  	session_destroy();
    unset($_SESSION['advanced']);
  	unset($_SESSION['username']);
  	header("location: login.php");
  }
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script type="text/javascript" src="jquery.js"></script>
  <script type="text/javascript" src="chart.js"></script>
  <link rel="stylesheet" type="text/css" href="css/style.css">
  <title>Monitor Patient</title>
</head>
<body>
    <!--if login sucessful, write some stuff on website-->
    <?php  if (isset($_SESSION['username'])) : ?>
    	<p>Welcome <strong><?php echo $_SESSION['username']; ?></strong></p>
    	<p> <a href="advanced_user.php?logout='1'" class = "off_signal" style="color: red;">logout</a> </p>
    <?php endif ?>
    <a class = "button fix-me off_signal" href="#">Stop Scanning</a>
    <a class = "button under-fix-me" id = "on_signal" href="#">Start Scanning</a>
    <a class = "button last-fix-button" id = "restart_signal" href="#">Connect Device</a>
    <div id="status"></div>
    <!--make a canvas for heart beat graph-->
    <div class="container">
    <canvas id="myChart"></canvas>
  </div>
  <!--make a canvas for pulse graph-->
  <div class="kontainer">
    <canvas id="pulseChart"></canvas>
    </div>
    <p id="output"></p>
  <!--scripts-->
  <script src="mqttws31.min.js" type="text/javascript"></script>
  <script src="main.js"></script>
    <script src = "update.js"></script>
    <script src="pulse.js" type="text/javascript"></script>
    <script src="to_mosquitto.js" type="text/javascript"></script>
</body>
</html>