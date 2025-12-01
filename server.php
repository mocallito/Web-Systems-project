<?php
session_start();

//Initializing error array
$errors = array(); 

//Connecting to the database
$db = mysqli_connect('localhost', 'root', '', 'webproject');

//Check connection
if (!$db) 
{
  echo "Failed to connect to MySQL: " . mysqli_connect_error();
  exit();
 }

function validate($data)
{
  $data=trim($data);
  $data=stripslashes($data);
  $data=htmlspecialchars($data);
  return $data;
}

//Registering user
$reg_state=isset($_POST['reg_user']);
if ($reg_state) 
{
  //Checking if user have entered everything and password matches
  $username=$_POST['username'];
  $email=$_POST['email'];
  $password_1=$_POST['password_1'];
  $password_2=$_POST['password_2'];
  $advanced=$_POST['advanced'];
  $username = validate( $username);
  $email = validate( $email);
  $password_1 = validate( $password_1);
  $password_2 = validate( $password_2);
  $advanced = !empty(validate( $advanced));//not empty means advanced
  
  if (empty($username)) 
    array_push($errors, "Username is required!"); 
  if (empty($email))
    array_push($errors, "Email is required!");
  if (empty($password_1))
    array_push($errors, "Password is required!");
  if ($password_1 != $password_2)
  	array_push($errors, "The two passwords do not match!");


  //Checking if user already exist
  $user_check_query = "SELECT * FROM users
  WHERE username='$username' OR email='$email' LIMIT 1";
  $result = mysqli_query($db, $user_check_query);
  $user = mysqli_fetch_assoc($result);
  
  if ($user) {
    $fetched_user=$user['username'];
    if ($fetched_user === $username)
      array_push($errors, "Username already exists!");
    $fetched_email=$user['email'];
    if ($fetched_email === $email) 
      array_push($errors, "Email already exists!");
  }

  //Registering user
  if (count($errors) == 0)
  {
  	$password = md5($password_1);

  	$query = "INSERT INTO users (username,email,password,advanced)
  			  VALUES('$username', '$email', '$password', '$advanced')";
  	mysqli_query($db, $query);

  	$_SESSION['username'] = $username;
    if($advanced==0)
    	header('location: normal_user.php');
    else
      header('location: advanced_user.php');
  }
}

//Logging in
$log_state=isset($_POST['login_user']);
if ($log_state) 
{
  $username=$_POST['username'];
  $password=$_POST['password'];
  $username = validate( $username);
  $password = validate( $password);

  //Checking if user have entered the bellow
  if (empty($username))
  	array_push($errors, "Username is required!");
  if (empty($password))
  	array_push($errors, "Password is required!");

  //Checking in the database
  if (count($errors) == 0)
  {
  	$password = md5($password);
  	$query = "SELECT * FROM users
    WHERE username='$username' AND password='$password'";
  	$results = mysqli_query($db, $query);
  	if (mysqli_num_rows($results) == 1)
    {
      $dictionary = mysqli_fetch_assoc($results);
  	  $_SESSION['username'] = $username;
      $_SESSION['advanced'] = $dictionary['advanced'];
      if($dictionary['advanced']==0)
    	  header('location: normal_user.php');
      else
        header('location: advanced_user.php');
  	}else
  		array_push($errors, "Wrong username/password combination!");
  }
}

?>