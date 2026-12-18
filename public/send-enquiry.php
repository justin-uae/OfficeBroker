<?php
header('Content-Type: application/json');

function json_fail(string $msg): void {
    http_response_code(200);
    echo json_encode(['success' => false, 'message' => $msg]);
    exit;
}

function clean($v): string {
    // Strip CR/LF to prevent email header injection, then trim.
    return trim(str_replace(["\r", "\n"], '', (string) $v));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_fail('Invalid request method');
}

$token = $_POST['g-recaptcha-response'] ?? '';
if ($token === '') {
    json_fail('Please confirm you are not a robot');
}

$secret = '6Lf7nE4tAAAAAGSFnlYfEqKs0qeOrR1HlIcl0xjO';
$verifyUrl = 'https://www.google.com/recaptcha/api/siteverify?' . http_build_query([
    'secret'   => $secret,
    'response' => $token,
    'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '',
]);

$verifyResponse = @file_get_contents($verifyUrl);
if ($verifyResponse === false) {
    json_fail('Unable to verify reCAPTCHA, please try again later');
}

$result = json_decode($verifyResponse, true);
if (empty($result['success'])) {
    json_fail('reCAPTCHA verification failed');
}

// Whitelist and sanitize incoming fields.
$name    = clean($_POST['name'] ?? '');
$email   = filter_var(clean($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone   = clean($_POST['phone'] ?? '');
$context = clean($_POST['context'] ?? '');
$page    = substr(clean($_POST['page'] ?? ''), 0, 300);
// Free-text in the request but only ever a short dropdown label — cap length defensively.
$interest = substr(clean($_POST['interest'] ?? ''), 0, 100);
$teamSize = substr(clean($_POST['team_size'] ?? ''), 0, 50);
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_fail('Please provide a valid name and email address');
}

$to      = 'info@officebroker.ae';
$subject = 'New Office Enquiry from ' . $name . ($interest !== '' ? ' - ' . $interest : '');

date_default_timezone_set('Asia/Dubai');
$timestamp = date('j M l Y');

function email_row(string $label, string $value): string {
    if ($value === '') {
        return '';
    }
    return '<tr>'
        . '<td style="padding:10px 0;border-bottom:1px solid #eef6ff;font-size:13px;font-weight:600;color:#1a3771;width:120px;vertical-align:top;">' . htmlspecialchars($label) . '</td>'
        . '<td style="padding:10px 0;border-bottom:1px solid #eef6ff;font-size:14px;color:#334155;vertical-align:top;">' . $value . '</td>'
        . '</tr>';
}

$body = '<!DOCTYPE html><html><body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">'
    . '<tr><td align="center">'
    . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">'
    . '<tr><td style="background-color:#1a49b5;padding:24px 32px;">'
    . '<span style="font-size:18px;font-weight:700;color:#ffffff;letter-spacing:0.02em;">Office Broker</span>'
    . '<div style="font-size:12px;color:#d9eaff;margin-top:2px;">New website enquiry</div>'
    . '</td></tr>'
    . '<tr><td style="padding:32px;">'
    . '<h2 style="margin:0 0 16px;font-size:18px;color:#0f172a;">New Enquiry Received</h2>'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">'
    . email_row('Received', htmlspecialchars($timestamp))
    . email_row('Name', htmlspecialchars($name))
    . email_row('Email', htmlspecialchars($email))
    . email_row('Phone', htmlspecialchars($phone))
    . email_row('Interested in', htmlspecialchars($interest))
    . email_row('Team size', htmlspecialchars($teamSize))
    . email_row('Source', htmlspecialchars($context))
    . email_row('Page', htmlspecialchars($page))
    . '</table>'
    . ($message !== ''
        ? '<div style="margin-top:20px;">'
            . '<div style="font-size:13px;font-weight:600;color:#1a3771;margin-bottom:6px;">Message</div>'
            . '<div style="font-size:14px;line-height:1.6;color:#334155;background-color:#f8fafc;border:1px solid #eef6ff;border-radius:8px;padding:14px;">' . nl2br(htmlspecialchars($message)) . '</div>'
            . '</div>'
        : '')
    . '</td></tr>'
    . '<tr><td style="padding:20px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;">'
    . '<span style="font-size:12px;color:#64748b;">Sent automatically from the Office Broker website contact form.</span>'
    . '</td></tr>'
    . '</table>'
    . '</td></tr>'
    . '</table>'
    . '</body></html>';

$fromHost = preg_replace('/[^a-zA-Z0-9.\-]/', '', $_SERVER['HTTP_HOST'] ?? 'localhost');

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= 'From: no-reply@' . $fromHost . "\r\n";
$headers .= 'Reply-To: ' . $email . "\r\n";

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(['success' => true]);
} else {
    json_fail('Failed to send email, please try again later');
}
