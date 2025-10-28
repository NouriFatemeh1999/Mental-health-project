import { ChatDAO } from "../dao/chatDao.js";

class ChatController {
    constructor() {
        this.chatDAO = new ChatDAO();
    }

    // ✅ Add a chat message & insert predefined mentor response
    async addChatMessage(req, res) {
        const { studentId, mentorId, message } = req.body;
        if (!studentId || !mentorId || !message.trim()) {
            return res.status(400).json({ error: "Missing required fields" });
        }
       
    if (Number(mentorId) !== 1) {
        console.log("Skipping DB insert for mentorId:", mentorId);
        return res.status(201).json({ message: "Message sent but not stored." });
    }
        try {
            //Insert student's message into the database
            const newMessage = await this.chatDAO.addChatMessage(studentId, mentorId, message,"student");

            //Every time the student sends a message, the mentor replies after 5 seconds
            setTimeout(async () => {
                try {
                    console.log("⏳ Generating mentor response...");
                
                    const mentorReply = "Hello, ofcourse how can I help you?";
                
                    // ✅ Ensure mentor is the sender
                    const predefinedMessage = await this.chatDAO.addChatMessage(mentorId, studentId, mentorReply,"mentor");
                
                    console.log("✅ Mentor response stored:", predefinedMessage);
                } catch (err) {
                    console.error("❌ Error inserting mentor response:", err);
                }
            }, 5000);

            // ✅ Send student's message back to frontend
            res.status(201).json(newMessage);
        } catch (err) {
            console.error("❌ Error sending message:", err);
            res.status(500).json({ error: "Failed to send message" });
        }
    }



    // ✅ Fetch all chat messages
    async getAllChats(req, res) {
        try {
            const chats = await this.chatDAO.getAllChatMessages();
            res.status(200).json(chats);
        } catch (err) {
            console.error("❌ Error fetching all chats:", err);
            res.status(500).json({ error: "Failed to fetch all chats" });
        }
    }

    // ✅ Fetch last message per mentor for student profile
    async getStudentChats(req, res) {
        const { studentId } = req.params;
        try {
            const chats = await this.chatDAO.getStudentChats(studentId);
            res.status(200).json(chats);
        } catch (err) {
            console.error("❌ Error fetching student chats:", err);
            res.status(500).json({ error: "Failed to fetch student chats" });
        }
    }

    // ✅ Fetch last message per student for mentor profile
    async getMentorChats(req, res) {
        const { mentorId } = req.params;
        try {
            const chats = await this.chatDAO.getMentorChats(mentorId);
            res.status(200).json(chats);
        } catch (err) {
            console.error("❌ Error fetching mentor chats:", err);
            res.status(500).json({ error: "Failed to fetch mentor chats" });
        }
    }

    // ✅ Fetch all messages between a specific student and mentor
async getChatMessages(req, res) {
    const { studentId, mentorId } = req.params;
    

    try {
        const chats = await this.chatDAO.getChatBetweenStudentAndMentor(studentId, mentorId);
        res.status(200).json(chats);
    } catch (err) {
        console.error("❌ Error fetching chat messages:", err);
        res.status(500).json({ error: "Failed to fetch chat messages" });
    }
}

}

export { ChatController };

//just for checking the changes