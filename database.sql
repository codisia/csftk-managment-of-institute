
-- Institute Platform Database Schema
-- Run this script to set up the database

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    hashed_password TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'student', 'teacher')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profiles table
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    avatar_url TEXT
);

-- Students table
CREATE TABLE students (
    id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    student_id TEXT UNIQUE NOT NULL,
    credits INTEGER DEFAULT 0,
    average DECIMAL(4,2) DEFAULT 0.0,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    pfe_eligible BOOLEAN DEFAULT FALSE,
    pfe_status TEXT DEFAULT 'not_eligible' CHECK (pfe_status IN ('eligible', 'conditional', 'not_eligible'))
);

-- Teachers table
CREATE TABLE teachers (
    id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    teacher_id TEXT UNIQUE NOT NULL,
    department TEXT NOT NULL,
    specializations TEXT -- JSON array as text
);

-- PFE Projects table
CREATE TABLE pfe_projects (
    id SERIAL PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    supervisor_id UUID REFERENCES teachers(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected')),
    submitted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pre-registrations table
CREATE TABLE pre_registrations (
    id SERIAL PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- News table
CREATE TABLE news (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    published_at TIMESTAMPTZ DEFAULT NOW(),
    category TEXT NOT NULL
);

-- Events table
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    date TIMESTAMPTZ NOT NULL,
    location TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('academic', 'social', 'sports'))
);

-- Sample data
-- Insert sample users (passwords are hashed 'password123')
INSERT INTO users (id, email, hashed_password, role) VALUES
('admin-uuid', 'admin@institute.edu', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj8JZwHdQcK', 'admin'),
('student-uuid', 'student@institute.edu', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj8JZwHdQcK', 'student'),
('teacher-uuid', 'teacher@institute.edu', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj8JZwHdQcK', 'teacher');

INSERT INTO profiles (id, first_name, last_name) VALUES
('admin-uuid', 'Admin', 'User'),
('student-uuid', 'John', 'Doe'),
('teacher-uuid', 'Jane', 'Smith');

INSERT INTO students (id, student_id, credits, average, status, pfe_eligible, pfe_status) VALUES
('student-uuid', 'STU001', 108, 14.8, 'active', true, 'eligible');

INSERT INTO teachers (id, teacher_id, department, specializations) VALUES
('teacher-uuid', 'TCH001', 'Computer Science', '["Web Development", "Database Systems"]');

INSERT INTO pfe_projects (student_id, title, description, status) VALUES
('student-uuid', 'AI Attendance Tracking System', 'A machine learning based attendance tracking system', 'submitted');

INSERT INTO pre_registrations (first_name, last_name, email, phone) VALUES
('Alice', 'Johnson', 'alice@email.com', '+1234567890'),
('Bob', 'Wilson', 'bob@email.com', '+1234567891');

INSERT INTO news (title, content, author, category) VALUES
('Welcome to New Academic Year', 'We are excited to start the new academic year...', 'Admin', 'announcement'),
('PFE Guidelines Updated', 'New guidelines for PFE projects have been published...', 'Academic Office', 'academic');

INSERT INTO events (title, description, date, location, type) VALUES
('Orientation Day', 'Welcome event for new students', '2024-09-01 09:00:00+00', 'Main Hall', 'academic'),
('Sports Tournament', 'Annual inter-department sports competition', '2024-10-15 14:00:00+00', 'Sports Complex', 'sports');

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_students_student_id ON students(student_id);
CREATE INDEX idx_teachers_teacher_id ON teachers(teacher_id);
CREATE INDEX idx_pfe_projects_student_id ON pfe_projects(student_id);
CREATE INDEX idx_pfe_projects_supervisor_id ON pfe_projects(supervisor_id);
