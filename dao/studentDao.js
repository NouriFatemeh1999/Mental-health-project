"use strict";

import db from "../db/db.js";
import bcrypt from 'bcrypt';


export default class StudentDAO {
  getAllStudents() {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM Student`;
      db.all(query, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  getStudentById(id) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM Student WHERE id = ?`;
      db.get(query, id, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  addStudent(student) {
    const { name, surname, email, age, city, country, university, photo = 'default.jpg', username, password } = student;

    return new Promise((resolve, reject) => {
      const checkQuery = `SELECT * FROM Student WHERE username = ? OR email = ?`;
    
      db.get(checkQuery, [username, email], (err, row) => {
        if (err) {
          return reject(new Error(`Error checking username or email: ${err.message}`));
        }

        if (row) {
            if (row.username === username) {
              return reject(new Error(`Username "${username}" already exists.`));
            }
            if (row.email === email) {
              return reject(new Error(`Email "${email}" already exists.`));
            }
        }

        // Hash the password
        bcrypt.hash(password, 10, (err, hashedPassword) => {
          if (err) {
            return reject(new Error(`Error hashing password: ${err.message}`));
          }

          const insertQuery = `
            INSERT INTO Student (name, surname, email, age, city, country, university, photo, username, password)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `;
          db.run(
            insertQuery,
            [name, surname, email, age, city, country, university, photo, username, hashedPassword],
            function (err) {
              if (err) {
                return reject(new Error(`Error inserting student: ${err.message}`));
              }
                resolve({ id: this.lastID, ...student });
            }
          );
        });
      });
    });
  }

  // Update a student's profile
  updateStudentProfile({ username, photo }) {
    return new Promise((resolve, reject) => {
      const updateQuery = `
        UPDATE Student
        SET photo = ?
        WHERE username = ?
      `;
      db.run(updateQuery, [photo, username], function (err) {
        if (err) {
          return reject(new Error(`Error updating student profile: ${err.message}`));
        }
        if (this.changes === 0) {
          return reject(new Error("No student found with the given username."));
        }
        resolve({ message: "Profile updated successfully" });
      });
    });
  }

}
export { StudentDAO };
