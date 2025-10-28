"use strict";
import bcrypt from "bcrypt";
import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

// Define __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Now use __dirname
const dbPath = path.join(__dirname, "db.db");
//console.log(dbPath);
console.log("Database file path being used:", dbPath);

//const dbPath = path.join(__dirname, "db.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) throw err;
  console.log("Connected to the database.");
});

db.exec("PRAGMA foreign_keys = ON;", (err) => {
  if (err) {
    console.error("Error enabling foreign keys:", err);
  } else {
    console.log("Foreign keys enabled.");
  }
});

const createTablesSQL = `
CREATE TABLE IF NOT EXISTS Category (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS Article (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    preview TEXT NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(255) NOT NULL,
    dateWritten TEXT NOT NULL,
    rating INTEGER,
    categoryId INTEGER NOT NULL,
    FOREIGN KEY (categoryId) REFERENCES Category(id)
);

CREATE TABLE IF NOT EXISTS Student (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) NOT NULL,
    surname VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INTEGER NOT NULL,
    city VARCHAR(50) NOT NULL,
    country VARCHAR(50) NOT NULL,
    university VARCHAR(100) NOT NULL,
    photo TEXT DEFAULT 'default.jpg',
    username VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'student'
);

CREATE TABLE IF NOT EXISTS Mentor (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) NOT NULL,
    surname VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    job VARCHAR(50) NOT NULL,
    city VARCHAR(50) NOT NULL,
    country VARCHAR(50) NOT NULL,
    rating REAL DEFAULT 0,
    isVerified BOOLEAN DEFAULT FALSE,
    certificate TEXT NOT NULL DEFAULT 'default.jpg',
    description TEXT DEFAULT 'No description provided',
    photo TEXT NOT NULL DEFAULT 'default.jpg',
    username VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'mentor'
);

CREATE TABLE IF NOT EXISTS Chat (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    studentId INTEGER NOT NULL,
    studentName TEXT NOT NULL, 
    mentorId INTEGER NOT NULL,
    mentorName TEXT NOT NULL, 
    message TEXT NOT NULL,
    role TEXT CHECK (role IN ('student', 'mentor')) NOT NULL,
    timestamp TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (studentId) REFERENCES Student(id),
    FOREIGN KEY (mentorId) REFERENCES Mentor(id)
);

CREATE TABLE IF NOT EXISTS ArticleReview (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  studentId INTEGER NOT NULL,
  articleId INTEGER NOT NULL,
  text TEXT NOT NULL,
  rating INTEGER NOT NULL,
  FOREIGN KEY (studentId) REFERENCES Student(id),
  FOREIGN KEY (articleId) REFERENCES Article(id)
);
`;

db.exec(createTablesSQL, (err) => {
  if (err) {
    console.error("Error creating tables:", err);
  } else {
    console.log("Tables created or already exist.");
  }
});

const hashPassword = async (password) => {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
};

// Insert default users
const insertDefaultUsers = async () => {
  try {
      const hashedStudentPassword = await hashPassword("1234");
      const hashedMentorPassword = await hashPassword("1234");

      db.serialize(() => {
          db.run("BEGIN TRANSACTION;");

            db.run(
                `INSERT INTO Student (name, surname, email, age, city, country, university, photo, username, password, role)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                 ON CONFLICT(username) DO NOTHING;`,
                ["Emma", "Li", "emma@example.com", 22, "New York", "USA", "Harvard", "default.jpg", "emma", hashedStudentPassword, "student"],
                function (err) {
                    if (err) console.error("Error inserting default student:", err.message);
                }
            );

            db.run(
                `INSERT INTO Mentor (name, surname, email, job, city, country, rating, isVerified, certificate, description, photo, username, password, role)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                 ON CONFLICT(username) DO NOTHING;`,
                ["David", "Doe", "david@example.com", "Software Engineer", "San Francisco", "USA", 5.0, 1, "cert.jpg", "Experienced mentor", "default.jpg", "david", hashedMentorPassword, "mentor"],
                function (err) {
                    if (err) console.error("Error inserting default mentor:", err.message);
                }
            );

          db.run("COMMIT;", (err) => {
              if (err) {
                  console.error("Transaction commit failed:", err.message);
                  db.run("ROLLBACK;");
              } else {
                  console.log("Default users inserted successfully.");
              }
          });
      });
  } catch (err) {
      console.error("Error hashing password:", err.message);
  }
};

insertDefaultUsers();

export default db;