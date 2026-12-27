CREATE USER IF NOT EXISTS 'api_artisan'@'localhost' IDENTIFIED BY 'TestMDP';
GRANT SELECT ON mon_artisan.artisan TO 'api_artisan'@'localhost';