-- Create the database if it does not exist
CREATE DATABASE IF NOT EXISTS villagelink;

-- Switch to the new database
USE villagelink;

-- ====================================================================
-- TABLE 1: businesses
-- Stores information about local village shops and businesses.
-- ====================================================================
DROP TABLE IF EXISTS businesses;
CREATE TABLE businesses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    description TEXT
);

INSERT INTO businesses (name, category, phone, address, description) VALUES
('Sri Lakshmi General Store', 'Grocery', '9876543210', 'Main Road, Village Center', 'Daily groceries, rice, wheat, and household items.'),
('Kisan Hardware', 'Hardware', '8765432109', 'Near Bus Stand', 'Farming tools, seeds, fertilizers, and building materials.'),
('Ramesh Medicals', 'Pharmacy', '7654321098', 'Opposite Panchayat Office', 'Basic medicines and first aid supplies.');

-- ====================================================================
-- TABLE 2: notices
-- Stores official announcements and notices from the Panchayat.
-- ====================================================================
DROP TABLE IF EXISTS notices;
CREATE TABLE notices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    notice_date DATE NOT NULL
);

INSERT INTO notices (title, description, notice_date) VALUES
('Gram Sabha Meeting', 'A meeting will be held to discuss the upcoming water pipeline project. All villagers are requested to attend.', '2023-11-10'),
('Polio Vaccination Drive', 'Free polio drops for children under 5 years at the Primary Health Centre.', '2023-11-15'),
('Power Outage Notice', 'Scheduled maintenance work on the main transformer. Power will be out from 10 AM to 4 PM tomorrow.', '2023-11-05');

-- ====================================================================
-- TABLE 3: events
-- Stores information about upcoming village events, fairs, or festivals.
-- ====================================================================
DROP TABLE IF EXISTS events;
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    event_date DATE NOT NULL,
    location VARCHAR(255) NOT NULL
);

INSERT INTO events (title, description, event_date, location) VALUES
('Annual Village Fair (Mela)', 'Three days of cultural programs, local food stalls, and games.', '2023-12-01', 'Village Maidan'),
('Sankranti Celebration', 'Community bonfire (Bhogi) and rangoli competition.', '2024-01-14', 'Temple Square'),
('Youth Sports Tournament', 'Cricket and Kabaddi matches between neighboring villages.', '2023-11-20', 'Government School Ground');

-- ====================================================================
-- TABLE 4: emergency_contacts
-- Stores critical phone numbers for emergencies (Ambulance, Police, etc.).
-- ====================================================================
DROP TABLE IF EXISTS emergency_contacts;
CREATE TABLE emergency_contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    service VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT
);

INSERT INTO emergency_contacts (name, service, phone, address) VALUES
('Village Ambulance', 'Medical Emergency', '108', 'Primary Health Centre'),
('Local Police Station', 'Law and Order', '100', 'Taluk Headquarter Police Station'),
('Fire Department', 'Fire Emergency', '101', 'Nearby Town Fire Station'),
('Dr. Sharma', 'General Physician', '9123456789', 'Main Road Clinic');

-- ====================================================================
-- TABLE 5: services
-- Stores basic village services like plumbers, electricians, or mechanics.
-- ====================================================================
DROP TABLE IF EXISTS services;
CREATE TABLE services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    contact VARCHAR(20) NOT NULL,
    address TEXT
);

INSERT INTO services (name, description, contact, address) VALUES
('Mohan Electrician', 'House wiring, motor repair, and general electrical work.', '9988776655', 'South Street'),
('Raju Tractor Repairs', 'Tractor engine works and puncture repairs.', '9876512345', 'Highway Road'),
('Kala Tailoring', 'Stitching of school uniforms and traditional wear.', '9765432109', 'Near Post Office');

-- ====================================================================
-- TABLE 6: jobs
-- Stores local employment opportunities, daily wage work, or farming jobs.
-- ====================================================================
DROP TABLE IF EXISTS jobs;
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    description TEXT NOT NULL,
    contact VARCHAR(20) NOT NULL,
    location VARCHAR(255) NOT NULL,
    posted_date DATE NOT NULL
);

INSERT INTO jobs (title, company, description, contact, location, posted_date) VALUES
('Farm Laborers Needed', 'Reddy Farms', 'Need 10 people for paddy harvesting starting next week.', '9112233445', 'North Fields', '2023-10-25'),
('Delivery Boy', 'Sri Lakshmi General Store', 'Morning delivery of groceries to nearby houses. Must have a bicycle or bike.', '9876543210', 'Village Center', '2023-10-28'),
('Construction Helper', 'Local Contractor', 'Helper needed for building the new community hall.', '9443322110', 'Community Hall Site', '2023-10-30');

-- ====================================================================
-- TABLE 7: complaints
-- Stores grievances reported by villagers (e.g., broken streetlights, water issues).
-- ====================================================================
DROP TABLE IF EXISTS complaints;
CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO complaints (name, phone, subject, description, status, created_at) VALUES
('Suresh Kumar', '9888777666', 'Broken Streetlight', 'The streetlight near the old banyan tree has not been working for a week.', 'Pending', '2023-10-29 10:30:00'),
('Anita Devi', '9777666555', 'Water Supply Issue', 'No drinking water supply in the East Ward since yesterday.', 'In Progress', '2023-10-30 08:15:00'),
('Gopal', '9666555444', 'Pothole on Main Road', 'Large pothole near the school gate needs immediate repair.', 'Resolved', '2023-10-20 14:45:00');

-- ====================================================================
-- TABLE 8: village_info
-- Stores core static information about the village itself.
-- ====================================================================
DROP TABLE IF EXISTS village_info;
CREATE TABLE village_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    village_name VARCHAR(255) NOT NULL,
    district VARCHAR(255) NOT NULL,
    state VARCHAR(255) NOT NULL,
    description TEXT,
    population INT,
    contact VARCHAR(255)
);

INSERT INTO village_info (village_name, district, state, description, population, contact) VALUES
('Vanukuru', 'Krishna', 'Andhra Pradesh', 'Agricultural village in Penamaluru Mandal, Krishna District, Andhra Pradesh (sample project portal data).', NULL, 'panchayat.vanukuru@example.com');

-- ====================================================================
-- TABLE 9-13: Supplementary tables queried by Backend/server.js
-- ====================================================================
CREATE TABLE IF NOT EXISTS places (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    address TEXT,
    contact VARCHAR(100),
    image VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS facilities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    address TEXT,
    contact VARCHAR(100),
    image VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS community_updates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    update_date DATE,
    image VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS education (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    description TEXT,
    address TEXT,
    contact VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
