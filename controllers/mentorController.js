import { MentorDAO } from "../dao/mentorDao.js";
import { ChatDAO } from "../dao/chatDao.js";

class MentorController {
  constructor() {
    this.mentorDAO = new MentorDAO();
    this.chatDAO = new ChatDAO(); // Correctly initialize ChatDAO
  }

  async getMentorProfile(id) {
    return new Promise((resolve, reject) => {
      this.mentorDAO
        .getMentorById(id)
        .then((mentor) => {
          if (!mentor) {
            reject(new Error("Mentor not found."));
          } else {
            resolve(mentor);
          }
        })
        .catch((err) =>
          reject(new Error(`Failed to fetch mentor profile: ${err.message}`))
        );
    });
  }

  async updateMentorProfile(data) {
    return new Promise((resolve, reject) => {
      this.mentorDAO
        .updateMentorProfile(data)
        .then((updatedMentor) => resolve(updatedMentor))
        .catch((err) =>
          reject(new Error(`Failed to update mentor profile: ${err.message}`))
        );
    });
  }

  async getRecentChatsByMentorId(mentorId) {
    return new Promise(async (resolve, reject) => {
      try {
        const recentChats = await this.chatDAO.getRecentChatsByMentorId(
          mentorId
        );
        resolve(recentChats);
      } catch (err) {
        reject(
          new Error(`Failed to fetch recent chats for mentor: ${err.message}`)
        );
      }
    });
  }

  async verifyMentor(id, certificatePath) {
    return new Promise((resolve, reject) => {
      this.mentorDAO
        .updateMentorVerification(id, certificatePath)
        .then(() =>
          resolve({
            message: "Mentor verified successfully",
            certificate: certificatePath,
          })
        )
        .catch((err) =>
          reject(new Error(`Failed to verify mentor: ${err.message}`))
        );
    });
  }
}

export { MentorController };
