<?php

//-----------------------------------------------------------
// 1) CONFIGURATION
//-----------------------------------------------------------
$room_link = "https://iranianhighlands.collocall.de/rooms/pav-tzn-eja-jms/join";

$organizer_email = "fellows@iranhighlands.com";  // receives copies
$sender_email    = "fellows@iranhighlands.com";  // From:
$data_file       = __DIR__ . "/data/registrations.csv";


//-----------------------------------------------------------
// 2) VALIDATE REQUEST
//-----------------------------------------------------------
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit("Method not allowed.");
}

$fullname    = trim($_POST["fullname"] ?? "");
$affiliation = trim($_POST["affiliation"] ?? "");
$email       = trim($_POST["email"] ?? "");
$gdpr        = isset($_POST["gdpr"]);

if ($fullname === "" || $email === "" || !$gdpr) {
    exit("Please fill in all required fields and accept the GDPR consent.");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    exit("Invalid email address.");
}


//-----------------------------------------------------------
// 3) WRITE TO CSV
//-----------------------------------------------------------
if (!file_exists(__DIR__ . "/data")) {
    mkdir(__DIR__ . "/data", 0775, true);
}

$firstLine = !file_exists($data_file);
$f = fopen($data_file, "a");

if ($firstLine) {
    fputcsv($f, ["Full Name", "Affiliation", "Email", "Timestamp"]);
}

fputcsv($f, [
    $fullname,
    $affiliation,
    $email,
    date("Y-m-d H:i:s")
]);

fclose($f);


//-----------------------------------------------------------
// 4) EMAIL TO PARTICIPANT (UTF-8 SAFE)
//-----------------------------------------------------------
$subject_user = "=?UTF-8?B?" . base64_encode("Your access link – Anthropogenic Landscapes Workshop") . "?=";

$message_user = "
Dear $fullname,

Thank you for registering for the online workshop:
“Dynamic Interplay in the Iranian Highlands: In Searching for Anthropogenic Landscapes”
(16–18 December 2025).

Your access link for the Main Room:
$room_link

This link remains valid throughout all three days.

If you experience technical difficulties, please use the
“Technical assistance” link on our website or contact us:
fellows@iranhighlands.com.

Best regards,
Organizing Team
";

$headers_user  = "MIME-Version: 1.0\r\n";
$headers_user .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers_user .= "Content-Transfer-Encoding: 8bit\r\n";
$headers_user .= "From: Workshop Team <{$sender_email}>\r\n";
$headers_user .= "Reply-To: {$sender_email}\r\n";

mail($email, $subject_user, $message_user, $headers_user);


//-----------------------------------------------------------
// 5) SEND COPY TO ORGANIZERS
//-----------------------------------------------------------
$subject_org = "New registration received";

$message_org = "
A new participant has registered.

Full Name: $fullname
Affiliation: $affiliation
Email: $email
Time: " . date("Y-m-d H:i:s") . "

CSV saved in: /data/registrations.csv
";

$headers_org  = "MIME-Version: 1.0\r\n";
$headers_org .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers_org .= "Content-Transfer-Encoding: 8bit\r\n";
$headers_org .= "From: Registration Bot <{$sender_email}>\r\n";

mail($organizer_email, $subject_org, $message_org, $headers_org);


//-----------------------------------------------------------
// 6) CONFIRMATION FOR USER
//-----------------------------------------------------------
echo "<h2>Thank you for registering!</h2>";
echo "<p>The access link has been sent to <strong>$email</strong>.</p>";
echo "<p>Please check your spam folder if you do not see the email.</p>";

?>
