<?php
// Save at https://ilogicx.com/aquakingro_contact_api.php

// CORS Headers to allow the Next.js / Vercel site to communicate with this script
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
  http_response_code(200);
  exit();
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  // Get JSON data from the request body
  $json = file_get_contents("php://input");
  $data = json_decode($json, true);

  if (!$data) {
    echo json_encode(["success" => false, "message" => "No data received"]);
    exit;
  }

  $name    = htmlspecialchars(trim($data['name'] ?? ''), ENT_QUOTES, 'UTF-8');
  $emailRaw = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL) ? trim($data['email']) : '';
  $email   = htmlspecialchars(trim($data['email'] ?? ''), ENT_QUOTES, 'UTF-8');
  $phone   = htmlspecialchars(trim($data['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
  $city    = htmlspecialchars(trim($data['city'] ?? ''), ENT_QUOTES, 'UTF-8');
  $address = htmlspecialchars(trim($data['address'] ?? ''), ENT_QUOTES, 'UTF-8');
  $source  = htmlspecialchars(trim($data['source'] ?? 'website'), ENT_QUOTES, 'UTF-8');
  $subject = htmlspecialchars(trim($data['subject'] ?? '') ?: 'Enquiry from Aqua King RO Technology Website', ENT_QUOTES, 'UTF-8');
  $message = htmlspecialchars(trim($data['message'] ?? '') ?: 'NA', ENT_QUOTES, 'UTF-8');

  $mail = new PHPMailer(true);

  try {
    // --- SMTP CONFIGURATION ---
    // Set SMTP_PASS in server environment variables, or replace the fallback value ONLY on the server (do not commit passwords to Git).
    $mail->isSMTP();
    $mail->Host       = getenv('SMTP_HOST') ?: 'mymail.ilogicx.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = getenv('SMTP_USER') ?: 'info@mymail.ilogicx.com';
    $mail->Password   = getenv('SMTP_PASS') ?: 'REPLACE_WITH_SMTP_PASSWORD';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = (int)(getenv('SMTP_PORT') ?: 587);

    $mail->setFrom(getenv('SMTP_FROM') ?: 'info@mymail.ilogicx.com', 'Aqua King RO Technology');
    $mail->addReplyTo('info@aquakingro.com', 'Aqua King RO Technology');
    $mail->isHTML(true);

    // --- 1. THANK YOU EMAIL TO THE USER (if a valid email was provided) ---
    if ($emailRaw !== '') {
      $mail->addAddress($emailRaw, $name);
      $mail->Subject = 'Thank You for Contacting Aqua King RO Technology!';

      $displayName = $name !== '' ? $name : 'Valued Customer';
      $mail->Body = "
        <div style=\"font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1b1474; max-width: 600px; margin: 0 auto; border: 1px solid #d9e6f0; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 10px rgba(27, 20, 116, 0.08);\">
          <div style=\"background-color: #007dc3; padding: 26px 24px; text-align: center; border-bottom: 4px solid #1b1474;\">
            <p style=\"color: #dbeafe; margin: 0 0 6px 0; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;\">Aqua King RO Technology</p>
            <h1 style=\"color: #ffffff; margin: 0; font-size: 24px;\">Quote &amp; Inquiry Received</h1>
          </div>
          <div style=\"padding: 32px; background-color: #ffffff;\">
            <p style=\"font-size: 16px; line-height: 1.6; margin-top: 0;\">Hello <strong>$displayName</strong>,</p>
            <p style=\"font-size: 16px; line-height: 1.6;\">Thank you for reaching out to <strong>Aqua King RO Technology</strong>. We have received your request regarding <strong>\"$subject\"</strong>.</p>
            <p style=\"font-size: 16px; line-height: 1.6;\">Our team will review your details and follow up shortly. If you need immediate assistance, call us at <strong>+91 917-558-6162</strong>.</p>
            <div style=\"margin: 28px 0; padding: 18px 20px; background-color: #f3f8fc; border-left: 4px solid #007dc3; border-radius: 6px;\">
              <p style=\"margin: 0; font-size: 13px; font-weight: 700; color: #1b1474;\">Summary of your submission:</p>
              <p style=\"margin: 8px 0 0 0; font-size: 14px; color: #475569; white-space: pre-wrap;\">$message</p>
            </div>
            <p style=\"font-size: 16px; line-height: 1.6; margin-bottom: 0;\">Best regards,<br><strong>The Aqua King RO Technology Team</strong></p>
          </div>
          <div style=\"background-color: #f3f8fc; padding: 16px; text-align: center; color: #475569; font-size: 12px; border-top: 1px solid #d9e6f0;\">
            &copy; " . date("Y") . " Aqua King RO Technology (aquakingro.com). All rights reserved.
          </div>
        </div>";

      $mail->send();
    }

    // --- 2. NOTIFICATION EMAIL TO ADMINS ---
    $mail->clearAddresses();
    $mail->addAddress('info@aquakingro.com'); // Admin 1
    $mail->addAddress('backupilogicx@gmail.com'); // Admin 2
    $mail->Subject = "New Aqua King RO Lead: " . ($name !== '' ? $name : 'Website Visitor') . " - $subject";

    $mail->Body = "
        <div style=\"font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1b1474; max-width: 640px; margin: 0 auto; border: 1px solid #d9e6f0; border-radius: 8px; overflow: hidden;\">
          <div style=\"background-color: #1b1474; padding: 18px 24px; border-bottom: 4px solid #007dc3;\">
            <h2 style=\"color: #ffffff; margin: 0; font-size: 20px;\">New Aqua King RO Technology Lead</h2>
          </div>
          <div style=\"padding: 24px; background-color: #ffffff;\">
            <table style=\"width: 100%; border-collapse: collapse; border: 1px solid #d9e6f0;\">
              <tr style=\"background-color: #f3f8fc;\">
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; width: 120px; color: #1b1474;\">Name</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$name</td>
              </tr>
              <tr>
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; color: #1b1474;\">Email</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$email</td>
              </tr>
              <tr style=\"background-color: #f3f8fc;\">
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; color: #1b1474;\">Phone</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$phone</td>
              </tr>
              <tr>
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; color: #1b1474;\">City</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$city</td>
              </tr>
              <tr style=\"background-color: #f3f8fc;\">
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; color: #1b1474;\">Address</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$address</td>
              </tr>
              <tr>
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; color: #1b1474;\">Subject</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$subject</td>
              </tr>
              <tr style=\"background-color: #f3f8fc;\">
                <th style=\"padding: 10px 12px; border: 1px solid #d9e6f0; text-align: left; color: #1b1474;\">Source</th>
                <td style=\"padding: 10px 12px; border: 1px solid #d9e6f0;\">$source</td>
              </tr>
            </table>
            <div style=\"margin-top: 20px; padding: 16px; border: 1px solid #d9e6f0; border-left: 4px solid #007dc3; background-color: #f3f8fc; border-radius: 4px;\">
              <h4 style=\"margin: 0 0 8px 0; color: #007dc3;\">Message / Quote Details:</h4>
              <p style=\"margin: 0; white-space: pre-wrap; color: #1b1474;\">$message</p>
            </div>
            <p style=\"font-size: 11px; color: #475569; margin-top: 24px; margin-bottom: 0;\">Sent from aquakingro.com contact form at " . date("Y-m-d H:i:s") . "</p>
          </div>
        </div>";

    $mail->send();

    echo json_encode(["success" => true, "message" => "Emails sent successfully"]);
  } catch (Exception $e) {
    echo json_encode(["success" => false, "message" => "Mailer Error: " . $mail->ErrorInfo]);
  }
} else {
  echo json_encode(["success" => false, "message" => "Method not allowed"]);
}
