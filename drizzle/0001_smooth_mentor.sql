CREATE TABLE `sightingReports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`location` text NOT NULL,
	`dateTime` timestamp NOT NULL,
	`details` text NOT NULL,
	`contactInfo` text,
	`verified` enum('pending','verified','rejected') NOT NULL DEFAULT 'pending',
	`latitude` text,
	`longitude` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sightingReports_id` PRIMARY KEY(`id`)
);
