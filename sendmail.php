<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/src/Exception.php';
require 'phpmailer/src/PHPMailer.php';

$mail = new PHPMailer(true);
$mail->CharSet = 'UTF-8';
$mail->setLanguage('ru', 'phpmailer/language/');
$mail->IsHTML(true);

$mail->setFrom('info@bellydance.ru', 'Belly Dance School');
$mail->addAddress('example@gmail.com'); //ВОТ ТУТ УКАЗЫВАТЬ E-mail
$mail->Subject = 'Заявка на обратный звонок';
$body = '<h1>Заявка на обратный звонок</h1>';

if (isset($_POST['username']) && trim(!empty($_POST['username']))) {
    $body .= '<p><strong>Имя:</strong> ' . htmlspecialchars($_POST['username']) . '</p>';
}
if (isset($_POST['phone']) && trim(!empty($_POST['phone']))) {
    $body .= '<p><strong>Телефон:</strong> ' . htmlspecialchars($_POST['phone']) . '</p>';
}

$mail->Body = $body;

try {
    $mail->send();
    $response = [
        'success' => true,
        'message' => 'Ваша заявка отправлена! Скоро мы свяжемся с вами'
    ];
} catch (Exception $e) {
    $response = [
        'success' => false,
        'message' => 'Ошибка отправки письма: ' . $mail->ErrorInfo
    ];
}

header('Content-type: application/json');
echo json_encode($response);
