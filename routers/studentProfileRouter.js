import { StudentController } from '../controllers/studentController.js';

class StudentRouter {
    constructor(app) {
        this.app = app;
        this.studentController = new StudentController();
        this.initRoutes();
    }

    initRoutes() {
        // GET /api/student/profile/:username (Get Student's Profile)
        this.app.get('/api/students/profile/:id', async (req, res) => {
            const { id } = req.params;

            try {
                const student = await this.studentController.getStudentProfile(id);
                if (!student) {
                    return res.status(404).json({ error: 'student not found' });
                }
                res.status(200).json(student);
            } catch (err) {
                console.error('Error fetching student profile:', err.message);
                res.status(500).json({ error: 'Failed to fetch student profile' });
            }
        });

        // PUT /api/students/profile (Update student's Profile)
        this.app.put('/api/students/profile', async (req, res) => {
            const { username, photo } = req.body;

            if (!username) {
                return res.status(400).json({ error: 'Username is required' });
            }

            try {
                const updateStudent = await this.studentController.updateStudentProfile({
                    username,
                    photo 
                });
                res.status(200).json(updateStudent);
            } catch (err) {
                console.error('Error updating student profile:', err.message);
                res.status(500).json({ error: 'Failed to update student profile' });
            }
        });
    }
}

export { StudentRouter };
