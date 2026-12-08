-- Mantra Experiences LLP — Dynamic Itineraries & Client Quotes Schema
-- Import this file once inside cPanel -> phpMyAdmin

CREATE TABLE IF NOT EXISTS itineraries (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(160) NOT NULL,
  title VARCHAR(255) NOT NULL,
  destination_name VARCHAR(120) NOT NULL,
  destination_slug VARCHAR(120) DEFAULT '',
  category VARCHAR(40) NOT NULL DEFAULT 'domestic',
  theme VARCHAR(120) DEFAULT '',
  nights INT UNSIGNED NOT NULL DEFAULT 0,
  days_count INT UNSIGNED NOT NULL DEFAULT 1,
  travel_dates VARCHAR(160) DEFAULT '',
  guests_summary VARCHAR(255) DEFAULT '',
  rooms_summary VARCHAR(255) DEFAULT '',
  meal_plan VARCHAR(120) DEFAULT '',
  hotel_category VARCHAR(80) DEFAULT '',
  cover_image VARCHAR(255) DEFAULT '/images/domestic-kashmir.webp',
  visibility ENUM('public', 'private') NOT NULL DEFAULT 'public',
  price_mode ENUM('exact', 'tiers', 'request') NOT NULL DEFAULT 'exact',
  price_display VARCHAR(255) DEFAULT '',
  summary TEXT,
  data_json LONGTEXT NOT NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_itineraries_slug (slug),
  KEY idx_visibility_published (visibility, is_published),
  KEY idx_category (category),
  KEY idx_destination_slug (destination_slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
