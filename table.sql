CREATE DATABASE IF NOT EXISTS mon_artisan CHARACTER SET utf8mb4;
USE mon_artisan;

DROP TABLE IF EXISTS artisan;

CREATE TABLE artisan (
  id_artisan INT PRIMARY KEY,
  nom        VARCHAR(100) NOT NULL,
  spécialité VARCHAR(50)  NOT NULL,
  note       DECIMAL(2,1) NOT NULL,
  ville      VARCHAR(100) NOT NULL,
  a_propos   TEXT,
  email      VARCHAR(150) NOT NULL,
  site_web   VARCHAR(255),
  catégorie  VARCHAR(50)  NOT NULL
);