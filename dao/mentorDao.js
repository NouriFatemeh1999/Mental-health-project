"use strict";

import db from "../db/db.js";
import bcrypt from "bcrypt";

export default class MentorDAO {
  getAllMentors() {
    return new Promise((resolve, reject) => {
      const query = `SELECT id, name, surname, rating, isVerified, photo FROM Mentor`;
      db.all(query, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  getMentorById(id) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM Mentor WHERE id = ?`;
      db.get(query, id, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  searchMentorByName(name) {
    return new Promise((resolve, reject) => {
      const query = `SELECT id, name, surname, rating, isVerified, photo FROM Mentor WHERE name LIKE ?`;
      db.all(query, [`%${name}%`], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  //name, surname, email, job, city, country, rating, isVerified, certificate, description, photo, username, password

  addMentor(mentor) {
    const {
      name,
      surname,
      email,
      job,
      city,
      country,
      rating = 0,
      isVerified = false,
      certificate = "default.jpg",
      description = "No description provided",
      photo = "default.jpg",
      username,
      password,
    } = mentor;

    return new Promise((resolve, reject) => {
      const checkQuery = `SELECT * FROM Mentor WHERE username = ? OR email = ?`;
      db.get(checkQuery, [username, email], (err, row) => {
        if (err) {
          return reject(
            new Error(`Error checking username or email: ${err.message}`)
          );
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
            INSERT INTO Mentor (name, surname, email, job, city, country, rating, isVerified, certificate, description, photo, username, password)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `;
          db.run(
            insertQuery,
            [
              name,
              surname,
              email,
              job,
              city,
              country,
              rating,
              isVerified,
              certificate,
              description,
              photo,
              username,
              hashedPassword,
            ],
            function (err) {
              if (err) {
                return reject(
                  new Error(`Error inserting Mentor: ${err.message}`)
                );
              }
              resolve({ id: this.lastID, ...mentor });
            }
          );
        });
      });
    });
  }

  // Update a mentor's profile
  updateMentorProfile({ username, description, photo }) {
    return new Promise((resolve, reject) => {
      const updateQuery = `
        UPDATE Mentor
        SET description = ?, photo = ?
        WHERE username = ?
      `;
      db.run(updateQuery, [description, photo, username], function (err) {
        if (err) {
          return reject(
            new Error(`Error updating mentor profile: ${err.message}`)
          );
        }
        if (this.changes === 0) {
          return reject(new Error("No mentor found with the given username."));
        }
        resolve({ message: "Profile updated successfully" });
      });
    });
  }

  // Update a mentor's verification status
  updateMentorVerification(id, certificate) {
    return new Promise((resolve, reject) => {
      const query = `
          UPDATE Mentor 
          SET certificate = ?, isVerified = 1 
          WHERE id = ?
      `;
      db.run(query, [certificate, id], function (err) {
        if (err) {
          return reject(
            new Error(`Error updating mentor verification: ${err.message}`)
          );
        }
        if (this.changes === 0) {
          return reject(new Error("No mentor found with the given ID."));
        }
        resolve({ message: "Mentor verified successfully" });
      });
    });
  }
}

export { MentorDAO };
