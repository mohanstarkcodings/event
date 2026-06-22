CREATE DATABASE eventregdb;

USE eventregdb;

# Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NULL,
    role ENUM('participant','organizer','admin') NOT NULL,
    provider ENUM('local','google') DEFAULT 'local',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

select * from users;
  
# Events Table
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    department ENUM('CSE','IT','AIDS','EEE','ECE','MECH') NOT NULL,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    venue VARCHAR(150) NOT NULL,
    capacity INT NOT NULL CHECK (capacity > 0),
    organizer_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (organizer_id) REFERENCES users(id)
);

select * from events;

# Registrations Table
CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    participant_id INT NOT NULL,
    event_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('registered','cancelled') DEFAULT 'registered',
    UNIQUE(participant_id, event_id),
    FOREIGN KEY (participant_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

select * from registrations;

INSERT INTO events
(title, description, department, event_date, event_time, venue, capacity, organizer_id)
VALUES

('Web Development Workshop', 'Learn HTML, CSS and JavaScript fundamentals.', 'CSE', '2026-07-10', '10:00:00', 'Lab A', 100, 2),

('Node.js Bootcamp', 'Hands-on backend development with Node.js and Express.', 'CSE', '2026-07-12', '09:30:00', 'Lab B', 80, 2),

('Database Design Seminar', 'Introduction to relational databases and SQL.', 'IT', '2026-07-15', '11:00:00', 'Seminar Hall', 120, 2),

('Cyber Security Awareness', 'Best practices for securing web applications.', 'IT', '2026-07-18', '02:00:00', 'Auditorium', 150, 2),

('Artificial Intelligence Summit', 'Overview of AI applications and trends.', 'AIDS', '2026-07-20', '10:00:00', 'Conference Hall', 200, 2),

('Machine Learning Workshop', 'Build machine learning models using Python.', 'AIDS', '2026-07-22', '09:00:00', 'Lab C', 100, 2),

('Deep Learning Fundamentals', 'Introduction to neural networks and deep learning.', 'AIDS', '2026-07-24', '11:30:00', 'Lab D', 90, 2),

('Power Systems Seminar', 'Modern power generation and distribution concepts.', 'EEE', '2026-07-26', '10:00:00', 'EEE Block', 100, 2),

('Renewable Energy Workshop', 'Explore solar and wind energy technologies.', 'EEE', '2026-07-28', '02:00:00', 'EEE Lab', 80, 2),

('Embedded Systems Training', 'Develop embedded applications using microcontrollers.', 'ECE', '2026-07-30', '09:00:00', 'ECE Lab', 75, 2),

('VLSI Design Basics', 'Introduction to chip design and fabrication.', 'ECE', '2026-08-02', '10:30:00', 'ECE Seminar Hall', 90, 2),

('Wireless Communication Seminar', 'Concepts of modern communication systems.', 'ECE', '2026-08-05', '11:00:00', 'Auditorium', 130, 2),

('Robotics Workshop', 'Build and program simple robotic systems.', 'MECH', '2026-08-08', '09:00:00', 'Mechanical Lab', 60, 2),

('CAD Design Training', 'Learn AutoCAD and 3D modeling techniques.', 'MECH', '2026-08-10', '10:00:00', 'CAD Lab', 70, 2),

('Automobile Engineering Seminar', 'Latest advancements in automotive technology.', 'MECH', '2026-08-12', '02:00:00', 'Mechanical Block', 120, 2),

('Cloud Computing Seminar', 'Introduction to cloud platforms and services.', 'CSE', '2026-08-15', '11:00:00', 'Conference Hall', 140, 2),

('DevOps Workshop', 'CI/CD pipelines and deployment strategies.', 'IT', '2026-08-18', '09:30:00', 'Lab A', 90, 2),

('Data Science Bootcamp', 'Data analysis and visualization using Python.', 'AIDS', '2026-08-20', '10:00:00', 'Lab C', 110, 2),

('Internet of Things Seminar', 'Connect devices and build smart systems.', 'ECE', '2026-08-22', '11:30:00', 'Innovation Center', 100, 2),

('Industry Readiness Program', 'Career guidance, resume building and interview preparation.', 'CSE', '2026-08-25', '10:00:00', 'Main Auditorium', 250, 2);

INSERT INTO registrations
(participant_id, event_id, status)
VALUES

(3,1,'registered'),
(3,2,'registered'),
(3,5,'registered'),
(3,10,'registered'),
(3,15,'registered'),

(4,1,'registered'),
(4,3,'registered'),
(4,6,'registered'),
(4,8,'registered'),
(4,12,'registered'),

(5,2,'registered'),
(5,4,'registered'),
(5,7,'registered'),
(5,11,'registered'),
(5,18,'registered'),

(6,5,'registered'),
(6,9,'registered'),
(6,13,'registered'),
(6,17,'registered'),
(6,20,'registered'),

(7,3,'registered'),
(7,6,'registered'),
(7,10,'registered'),
(7,14,'registered'),
(7,19,'registered'),

(8,4,'registered'),
(8,8,'registered'),
(8,12,'registered'),
(8,16,'registered'),
(8,20,'registered');

insert into users(full_name,email,password,role,provider) 
values ('xxx','xxx@gmail.com','$2b$10$KKZm3mgo85a4qxOKXXG4OORDu12FGrK5cMQgIwBxQLoumI2mSVEkK','admin','local');


insert into users(full_name,email,password_hash,role,provider) 
values ('waiter','waiter@gmail.com','$2b$10$5QX0ITa0r/MjDjKEcjgk0uBR0Z2BWh.T1FRQ0Q5wLr7cHmSGyg7G6','Waiter','local');

insert into users(full_name,email,password_hash,role,provider) 
values ('kitchen','kitchen@gmail.com','$2b$10$5QX0ITa0r/MjDjKEcjgk0uBR0Z2BWh.T1FRQ0Q5wLr7cHmSGyg7G6','KitchenStaff','local');

insert into users(full_name,email,password_hash,role,provider) 
values ('inventory','inventory@gmail.com','$2b$10$5QX0ITa0r/MjDjKEcjgk0uBR0Z2BWh.T1FRQ0Q5wLr7cHmSGyg7G6','InventoryManager','local');

insert into users(full_name,email,password_hash,role,provider) 
values ('general','general@gmail.com','$2b$10$5QX0ITa0r/MjDjKEcjgk0uBR0Z2BWh.T1FRQ0Q5wLr7cHmSGyg7G6','GeneralManager','local');

UPDATE users
SET provider = 'google'
WHERE email = 'mohanstarkcodings@gmail.com';