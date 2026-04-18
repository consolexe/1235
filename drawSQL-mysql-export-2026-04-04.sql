CREATE TABLE `table_1`(
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `rating` DECIMAL(8, 2) NOT NULL,
    `duration` INT NOT NULL,
    `description` TEXT NOT NULL,
    `filename` VARCHAR(255) NOT NULL,
    `poster_url` VARCHAR(100) NOT NULL
);