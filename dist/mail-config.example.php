<?php
/**
 * SMTP login for the contact form (contact.php).
 *
 * 1. Copy this file and name the copy  mail-config.php
 * 2. Put in the password of the mailbox noreply@laserexprts.de
 *    (hPanel -> Emails -> create/manage the mailbox).
 * 3. Upload mail-config.php to the folder ABOVE public_html
 *    (the folder that contains public_html), NOT into public_html.
 *
 * Without this file the form falls back to PHP mail(), which is unreliable.
 */
return [
    'host' => 'smtp.hostinger.com',
    'port' => 465,
    'user' => 'noreply@laserexprts.de',
    'pass' => '',   // <- mailbox password here
];
