ALTER TABLE `orders` ADD `reminder_sent_at` integer;--> statement-breakpoint
CREATE INDEX `jobs_status_created_idx` ON `jobs` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `jobs_error_created_idx` ON `jobs` (`error_code`,`created_at`,`id`);