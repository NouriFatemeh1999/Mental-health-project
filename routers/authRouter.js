import express from 'express';
import { AuthController } from '../controllers/authController.js';

class AuthRoutes {
        constructor(app) {
            this.app = app;
            this.authController = new AuthController();
        }

    initRoutes() {
        // POST /api/register/student (Student Registration)
        this.app.post('/api/register/student', async (req, res) => {
            const { name, surname, email, age, city, country, university, username, password } = req.body;

            try {
                if (!name || !surname || !email || !age || !city || !country || !university || !username || !password) {
                    return res.status(400).json({ error: 'Missing required fields for student registration' });
                }

                // Call the AuthController's registerStudent method
                const result = await this.authController.registerStudent({
                    name,
                    surname,
                    email,
                    age,
                    city,
                    country,
                    university,
                    username,
                    password
                });

                return res.status(201).json(result);
            } catch (err) {
                console.error('Student Registration error:', err.message);
                return res.status(400).json({ error: err.message });
            }
        });

        // POST /api/register/mentor (Mentor Registration)
        this.app.post('/api/register/mentor', async (req, res) => {
            
            const { name, surname, email, job, city, country, username, password } = req.body;

            try {
                if (!name || !surname || !email || !job || !city || !country || !username || !password) {
                    return res.status(400).json({ error: 'Missing required fields for mentor registration' });
                }

                // Call the AuthController's registerMentor method
                const result = await this.authController.registerMentor({ 
                    name,
                    surname,
                    email,
                    job,
                    city,
                    country,
                    username,
                    password
                });

                return res.status(201).json(result);
            } catch (err) {
                console.error('Mentor Registration error:', err.message);
                return res.status(400).json({ error: err.message });
            }
        });

        // POST /api/login (Login)
        this.app.post('/api/login', async(req, res, next) => {
            const { username, password } = req.body;
            try {
                const result = await this.authController.login(username, password);
                return res.status(200).json(result);
            } catch (err) {
                return res.status(401).json({ error: err.message });
            }
        });

        // DELETE /api/logout (Logout)
        this.app.delete('/api/logout', (req, res) => {
                return res.status(200).json({ message: 'Logout successful' });            
        });
    }
}

export { AuthRoutes };
