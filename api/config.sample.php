<?php
// Copy this file to config.php (same folder) OR, better, to tud-config.php one level ABOVE public_html,
// then fill in your details. config.php / tud-config.php are never committed to git.
return [
  // cPanel > MySQL Databases: create a database + user, give the user ALL PRIVILEGES on it.
  'db_host' => 'localhost',
  'db_name' => 'cpaneluser_tud',
  'db_user' => 'cpaneluser_tud',
  'db_pass' => 'CHANGE_ME',
  // 'dsn'  => 'sqlite:/path/to/leads.sqlite',   // optional: overrides the MySQL settings above

  // Lead notification email
  'mail_to'   => 'info@tudspaces.com',     // add more with a comma
  'mail_from' => 'website@tudspaces.com',  // must be a mailbox that exists on your domain

  // Send lead emails through Google Workspace (recommended; the server's own mail is often dropped).
  // smtp_user: a Google Workspace mailbox. smtp_pass: a 16-letter App Password from
  // myaccount.google.com > Security > App passwords (needs 2-Step Verification). Not your normal password.
  'smtp_host' => 'smtp.gmail.com',
  'smtp_port' => 465,
  'smtp_user' => '',
  'smtp_pass' => '',

  // Password for /api/leads.php (the leads dashboard). Use a long one.
  'admin_password' => 'CHANGE_ME_TO_A_LONG_PASSWORD',

  // Backup copy of every lead as CSV (folder is created automatically, keep it outside public_html)
  'csv_dir' => __DIR__ . '/../../tud-leads',
];
