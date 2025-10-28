import { ChatController } from "../controllers/chatController.js";

class ChatRoutes {
    constructor(app) {
        this.app = app;
        this.chatController = new ChatController();
        this.initRoutes();
    }

    initRoutes() {
        // Add a new chat message
        this.app.post("/api/chats", (req, res) => 
            this.chatController.addChatMessage(req, res));

        // Get all chat messages
        this.app.get("/api/chats", (req, res) => {
            console.log("✅ Chat routes initialized.");
            this.chatController.getAllChats(req, res)});

        // Get all chats for a specific student
        this.app.get("/api/chats/student/:studentId", async(req, res) => 
            this.chatController.getStudentChats(req, res));
         
        // Get all chats for a specific mentor
        this.app.get("/api/chats/mentor/:mentorId", async(req, res) => 
            this.chatController.getMentorChats(req, res));

        // ✅ Define route to fetch chat messages between a student and mentor
this.app.get("/api/chats/:studentId/:mentorId", (req, res) =>
    this.chatController.getChatMessages(req, res)
);
    }
}

export { ChatRoutes };
