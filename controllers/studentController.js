import { StudentDAO } from "../dao/studentDao.js";

class StudentController {
    constructor() {
        this.studentDAO = new StudentDAO();
    }

    async getStudentProfile(id) {
        return new Promise((resolve, reject) => {
            this.studentDAO.getStudentById(id)
                .then((student) => {
                    if (!student) {
                        reject(new Error("Student not found."));
                    } else {
                        resolve(student);
                    }
                })
                .catch((err) => reject(new Error(`Failed to fetch student profile: ${err.message}`)));
        });
    }

    async updateStudentProfile(data) {
        return new Promise((resolve, reject) => {
            this.studentDAO.updateStudentProfile(data)
                .then((updatedStudent) => resolve(updatedStudent))
                .catch((err) => reject(new Error(`Failed to update student profile: ${err.message}`)));
        });
    }
}

export { StudentController };