CREATE TABLE `site_settings` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL DEFAULT '',
	`phone` text NOT NULL DEFAULT '',
	`whatsapp` text NOT NULL DEFAULT '',
	`address` text NOT NULL DEFAULT '',
	`address_hours` text NOT NULL DEFAULT ''
);
