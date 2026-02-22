-- MySQL Database Setup for Health Surveillance System
-- Run this file to create database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS health_surveillance;
USE health_surveillance;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'doctor', 'user') NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create wards table (optional - for storing ward data)
CREATE TABLE IF NOT EXISTS wards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  zone ENUM('Central', 'North', 'South', 'East', 'West') NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  population INT NOT NULL,
  risk_level ENUM('low', 'medium', 'high') NOT NULL,
  risk_score DECIMAL(3, 1) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_zone (zone),
  INDEX idx_risk_level (risk_level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create water_quality table (optional)
CREATE TABLE IF NOT EXISTS water_quality (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ward_id INT NOT NULL,
  ph DECIMAL(3, 1) NOT NULL,
  turbidity DECIMAL(5, 2) NOT NULL,
  chlorine DECIMAL(4, 2) NOT NULL,
  tds INT,
  status ENUM('good', 'moderate', 'poor') NOT NULL,
  tested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ward_id) REFERENCES wards(id) ON DELETE CASCADE,
  INDEX idx_ward_id (ward_id),
  INDEX idx_tested_at (tested_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create health_data table (optional)
CREATE TABLE IF NOT EXISTS health_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ward_id INT NOT NULL,
  admissions INT NOT NULL,
  disease_type VARCHAR(100),
  symptoms TEXT,
  trend ENUM('increasing', 'stable', 'decreasing') NOT NULL,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ward_id) REFERENCES wards(id) ON DELETE CASCADE,
  INDEX idx_ward_id (ward_id),
  INDEX idx_recorded_at (recorded_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create alerts table (optional)
CREATE TABLE IF NOT EXISTS alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ward_id INT NOT NULL,
  message TEXT NOT NULL,
  severity ENUM('warning', 'critical') NOT NULL,
  status ENUM('active', 'resolved') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP NULL,
  FOREIGN KEY (ward_id) REFERENCES wards(id) ON DELETE CASCADE,
  INDEX idx_ward_id (ward_id),
  INDEX idx_severity (severity),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Show tables
SHOW TABLES;

-- Display success message
SELECT 'Database setup completed successfully!' AS message;
