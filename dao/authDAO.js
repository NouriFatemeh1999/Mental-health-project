import bcrypt from 'bcrypt';
import db from '../db/db.js';

class AuthDAO {
    /**
     * Authenticate a user during login
     * @param {string} identifier - The username or email of the user
     * @param {string} password - The plain text password of the user
     * @param {Function} callback - Callback function to handle the result
     */
    static loginUser(identifier, password, callback) {
        const sql = `
        SELECT id, name, surname, username, email, password, 'Student' AS role 
        FROM Student 
        WHERE username = ? OR email = ? 
        UNION ALL 
        SELECT id, name, surname, username, email, password, 'Mentor' AS role 
        FROM Mentor 
        WHERE username = ? OR email = ?`;
        db.get(sql, [identifier, identifier, identifier, identifier], (err, row) => {
            if (err) {
                console.error('Error finding user during login:', err.message);
                callback(err);
            } else if (!row) {
                callback(null, null);
            } else {
                // Compare the hashed password with the provided password
                bcrypt.compare(password, row.password, (err, isMatch) => {
                    if (err) {
                        console.error('Error comparing passwords:', err.message);
                        callback(err);
                    } else if (isMatch) {
                        console.log('User authenticated successfully.');
                        callback(null, row);
                    } else {
                        console.log('Invalid password.');
                        callback(null, null); 
                    }
                });
            }
        });
    }

    /**
     * Find a user by username
     * @param {string} username - The username to search for
     * @param {Function} callback - Callback function to handle the result
     */
    static findByUsername(username, callback) {
        const sql = `
        SELECT id, name, surname, email, username, 'Student' AS role FROM Student WHERE username = ? 
        UNION ALL 
        SELECT id, name, surname, email, username, 'Mentor' AS role FROM Mentor WHERE username = ?`;
        db.get(sql, [username, username], (err, row) => {
            if (err) {
                console.error('Error finding user by username:', err.message);
                return callback(err);
            }
            callback(null, row);
        });
    }

    /**
     * Find a user by email
     * @param {string} email - The email to search for
     * @param {Function} callback - Callback function to handle the result
     */
    static findByEmail(email, callback) {
        const sql = `
        SELECT id, name, surname, email, 'Student' AS role FROM Student WHERE email = ? 
        UNION ALL 
        SELECT id, name, surname, email, 'Mentor' AS role FROM Mentor WHERE email = ?`;
        db.get(sql, [email, email], (err, row) => {
            if (err) {
                console.error('Error finding user by email:', err.message);
                callback(err);
            } else {
                callback(null, row);
            }
        });
    }
}

export { AuthDAO };

//just for checking the changes