"use strict";

import db from "../db/db.js";

export default class ChatDAO {
  // ✅ Add a new chat message with student and mentor names
  addChatMessage(studentId, mentorId, message, userRole) {
    console.log("📝 addChatMessage function called!");
    return new Promise((resolve, reject) => {
        if (!studentId || !mentorId || !message.trim()) {
            return reject(new Error("Invalid input data"));
        }

        const userQuery = `
            SELECT s.name AS studentName, m.name AS mentorName
            FROM Student s
            JOIN Mentor m ON m.id = ?
            WHERE s.id = ?
        `;

        db.get(userQuery, [mentorId, studentId], (err, row) => {
            if (err || !row) {
                console.error("❌ Error fetching student/mentor names:", err);
                return reject(new Error("Student or mentor not found"));
            }

            const { studentName, mentorName } = row;
            const role = userRole;

            console.log("📝 Adding message - studentId:", studentId, 
                        "mentorId:", mentorId, 
                        "message:", message, 
                        "userRole:", userRole);

            const insertQuery = `
                INSERT INTO Chat (studentId, studentName, mentorId, mentorName, message, timestamp, role) 
                VALUES (?, ?, ?, ?, ?, datetime('now'), ?)
            `;

            db.run(insertQuery, [studentId, studentName, mentorId, mentorName, message, role], function (err) {
                if (err) {
                    console.error("❌ Error inserting chat message:", err);
                    return reject(err);
                }

                resolve({
                    id: this.lastID,
                    studentId,
                    studentName,
                    mentorId,
                    mentorName,
                    message,
                    timestamp: new Date().toISOString(),
                    role
                });
            });
        });
    });
}


  // Get all chat messages
  getAllChatMessages() {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM Chat ORDER BY timestamp ASC;`
      db.all(query, [], (err, rows) => {
        if (err) {
          console.error("Error fetching all chat messages:", err);
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
}

  // Get all chats for a student
  getStudentChats(studentId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT c.*, m.name AS mentorName 
        FROM Chat c
        JOIN Mentor m ON c.mentorId = m.id
        WHERE c.studentId = ?
        AND c.timestamp = (
            SELECT MAX(timestamp) FROM Chat 
            WHERE studentId = c.studentId AND mentorId = c.mentorId
        )
        ORDER BY c.timestamp DESC;

      `;
      db.all(query, [studentId], (err, rows) => {
        if (err) {
          console.error("❌ Error fetching student chats:", err);
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // Get all chats for a mentor
  getMentorChats(mentorId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT c.*, s.name AS studentName 
        FROM Chat c
        JOIN Student s ON c.studentId = s.id 
        WHERE c.mentorId = ?
        AND c.timestamp = (
            SELECT MAX(timestamp) FROM Chat 
            WHERE mentorId = c.mentorId AND studentId = c.studentId
        )
        ORDER BY c.timestamp DESC;
      `;
  
      db.all(query, [mentorId], (err, rows) => {
        if (err) {
          console.error("❌ Error fetching mentor chats:", err);
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }
  
  // ✅ Get messages between a specific student and mentor
getChatBetweenStudentAndMentor(studentId, mentorId) {
  return new Promise((resolve, reject) => {
      const query = `
          SELECT * FROM Chat
          WHERE (studentId = ? AND mentorId = ?)
          ORDER BY timestamp ASC
      `;
      db.all(query, [studentId, mentorId], (err, rows) => {
          if (err) {
              console.error("❌ Error fetching chat messages:", err);
              reject(err);
          } else {
              resolve(rows);
          }
      });
  });
}

}

export { ChatDAO };