import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AuthDAO } from '../dao/authDAO.js';
import { StudentDAO } from '../dao/studentDao.js';
import { MentorDAO } from '../dao/mentorDao.js';
import dotenv from 'dotenv';
dotenv.config();

class AuthController {

    constructor() {
        // Instantiate DAO classes
        this.studentDAO = new StudentDAO();
        this.mentorDAO = new MentorDAO();
    }

   //REGIsTRATION
   
   /**
     * Registers a new student.
     * @param {Object} studentData - Student details for registration.
     * @returns {Promise<Object>} - A promise that resolves with a success message or rejects with an error.
     */
    async registerStudent(studentData) {
        return new Promise((resolve, reject) => {
            this.studentDAO.addStudent(studentData)
                .then((result) => resolve({ message: 'Student registered successfully', student: result }))
                .catch((err) => reject(new Error(`Registration failed: ${err.message}`)));
        });
    }

    /**
     * Registers a new mentor.
     * @param {Object} mentorData - Mentor details for registration.
     * @returns {Promise<Object>} - A promise that resolves with a success message or rejects with an error.
     */
    async registerMentor(mentorData) {
        return new Promise((resolve, reject) => {
            this.mentorDAO.addMentor(mentorData)
                .then((result) => resolve({ message: 'Mentor registered successfully', mentor: result }))
                .catch((err) => reject(new Error(`Registration failed: ${err.message}`)));
        });
    }

   /**
     * Authenticates a user and generates a JWT.
     * @param {string} identifier - Username or email of the user.
     * @param {string} password - Password of the user.
     * @returns {Promise<Object>} - A promise that resolves with a JWT or rejects with an error.
     */
   async login(identifier, password) {
        return new Promise((resolve, reject) => {
            AuthDAO.loginUser(identifier, password, (err, user) => {
                if (err) return reject(new Error(`Authentication error: ${err.message}`));
                if (!user) return reject(new Error('Invalid username/email or password.'));

                // Generate a JWT token
                const token = jwt.sign(
                    { id: user.id, email: user.email },
                    process.env.JWT_SECRET,
                    { expiresIn: '1h' }
                );

                resolve({ message: 'Login successful', token, user });
            });
        });
    }

    /**
     * Retrieves a user by username.
     * @param {string} username - Username of the user.
     * @returns {Promise<Object>} - A promise that resolves with the user or rejects with an error.
     */
        async getUserByUsername(username) {
            return new Promise((resolve, reject) => {
                AuthDAO.findByUsername(username, (err, user) => {
                    if (err) return reject(new Error(`Database error: ${err.message}`));
                    if (!user) return reject(new Error('User not found.'));
                    resolve(user);
                });
            });
        }
    
        /**
         * Retrieves a user by email.
         * @param {string} email - Email of the user.
         * @returns {Promise<Object>} - A promise that resolves with the user or rejects with an error.
         */
        async getUserByEmail(email) {
            return new Promise((resolve, reject) => {
                AuthDAO.findByEmail(email, (err, user) => {
                    if (err) return reject(new Error(`Database error: ${err.message}`));
                    if (!user) return reject(new Error('User not found.'));
                    resolve(user);
                });
            });
        }

        /**
         * Retrieves a user by ID.
         * @param {number} id - The ID of the user.
         * @returns {Promise<Object>} - A promise that resolves with the user or rejects with an error.
         */
        async getUserById(id) {
            return new Promise((resolve, reject) => {
                // Query both Student and Mentor tables for the user by ID
                const query = `
                    SELECT id, username, email, 'Student' AS role FROM Student WHERE id = ?
                    UNION ALL
                    SELECT id, username, email, 'Mentor' AS role FROM Mentor WHERE id = ?`;
                AuthDAO.db.get(query, [id, id], (err, user) => {
                    if (err) return reject(new Error(`Database error: ${err.message}`));
                    if (!user) return reject(new Error('User not found.'));
                    resolve(user);
                });
            });
        }

    
}

export { AuthController };

//just for checking the changes