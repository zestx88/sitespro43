<?php
require_once 'includes/config.php';

session_unset();
session_destroy();
session_start();

set_alert('success', 'Você saiu com sucesso.');
redirect('index.php');
?>
