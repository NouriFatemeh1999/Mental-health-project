import { MentorController } from "../controllers/mentorController.js";
import multer from "multer";
import path from "path";
import fs from "fs";
class MentorRoutes {
  constructor(app) {
    this.app = app;
    this.mentorController = new MentorController();
    this.upload = this.setupMulter();
    this.initRoutes();
  }

  setupMulter() {
    const storage = multer.diskStorage({
      destination: (req, file, cb) => {
        const dir = "uploads/certificates/";
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
      },
      filename: (req, file, cb) => {
        cb(null, `certificate_${Date.now()}${path.extname(file.originalname)}`);
      },
    });

    return multer({
      storage,
      fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png/;
        const extName = allowedTypes.test(
          path.extname(file.originalname).toLowerCase()
        );
        const mimeType = allowedTypes.test(file.mimetype);

        if (mimeType && extName) {
          return cb(null, true);
        } else {
          return cb(new Error("Only images (JPG, JPEG, PNG) are allowed."));
        }
      },
    });
  }

  initRoutes() {
    // certificate Upload
    this.app.post(
      "/api/mentors/:id/upload-certificate",
      this.upload.single("certificate"),
      async (req, res) => {
        const { id } = req.params;

        if (!req.file) {
          return res
            .status(400)
            .json({ error: "No certificate file uploaded" });
        }

        try {
          const certificatePath = `/uploads/certificates/${req.file.filename}`;
          const response = await this.mentorController.verifyMentor(
            id,
            certificatePath
          );
          res.status(200).json(response);
        } catch (err) {
          console.error("Error verifying mentor:", err.message);
          res.status(500).json({ error: "Failed to verify mentor" });
        }
      }
    );

    // GET /api/mentors/profile/:username (Get Mentor's Profile)
    this.app.get("/api/mentors/profile/:id", async (req, res) => {
      const { id } = req.params;

      try {
        const mentor = await this.mentorController.getMentorProfile(id);
        if (!mentor) {
          return res.status(404).json({ error: "Mentor not found" });
        }
        res.status(200).json(mentor);
      } catch (err) {
        console.error("Error fetching mentor profile:", err.message);
        res.status(500).json({ error: "Failed to fetch mentor profile" });
      }
    });

    this.app.get("/api/mentors/profile/:id", async (req, res) => {
      const { id } = req.params;

      try {
        const mentor = await this.mentorController.getMentorProfile(id);
        if (!mentor) {
          return res.status(404).json({ error: "Mentor not found" });
        }
        res
          .status(200)
          .json({ name: mentor.name, surname: mentor.surname, ...mentor });
      } catch (err) {
        console.error("Error fetching mentor profile:", err.message);
        res.status(500).json({ error: "Failed to fetch mentor profile" });
      }
    });

    // PUT /api/mentors/profile (Update Mentor's Profile)
    this.app.put("/api/mentors/profile", async (req, res) => {
      const { username, description, photo } = req.body;

      if (!username) {
        return res.status(400).json({ error: "Username is required" });
      }

      try {
        const updatedMentor = await this.mentorController.updateMentorProfile({
          username,
          description,
          photo,
        });
        res.status(200).json(updatedMentor);
      } catch (err) {
        console.error("Error updating mentor profile:", err.message);
        res.status(500).json({ error: "Failed to update mentor profile" });
      }
    });

    // GET /api/mentors/:id/chats
    this.app.get("/api/mentors/:id/chats", async (req, res) => {
      const { id: mentorId } = req.params;

      if (!mentorId) {
        return res.status(400).json({ error: "mentorId is required" });
      }

      try {
        const chatsShowed =
          await this.mentorController.getRecentChatsByMentorId(mentorId);
        res.status(200).json(chatsShowed);
      } catch (err) {
        console.error("Error showing mentors chats:", err.message);
        res.status(500).json({ error: "Failed to show mentors chats" });
      }
    });
  }
}

export { MentorRoutes };
