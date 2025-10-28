import React, { useState, useEffect, useCallback } from "react";
import { Container, Form } from "react-bootstrap";
import { useUser } from "../components/UserContext";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "../components/Navbar";
const SecondChatPage = () => {
  const { userDetails } = useUser();
  const { mentorId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const navigate = useNavigate();
  // ✅ Fetch chat messages from backend
  const fetchChatMessages = useCallback(async () => {
    console.log("Fetching messages for:", userDetails.id, mentorId);

    try {
      const response = await axios.get(`/api/chats/${userDetails.id}/${mentorId}`);
      if (response.data) {
        const formattedMessages = response.data.map(msg => ({
          ...msg,
          studentId: Number(msg.studentId),
          mentorId: Number(msg.mentorId),
          sender: msg.role,
        }));
        setMessages(formattedMessages);
      }
    } catch (error) {
      console.error("❌ Error fetching chat messages:", error);
    }
  }, [userDetails.id, mentorId]);
  // Load chat messages on mount
  useEffect(() => {
    if (!userDetails || !userDetails.id) {
      navigate("/login");
      return;
    }
    fetchChatMessages();
  }, [userDetails, mentorId, navigate, fetchChatMessages]);
  
  // Handle sending message
  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const messageData = {
      studentId: userDetails.id,
      mentorId: mentorId,
      message: newMessage,
      timestamp: new Date().toISOString(),
      role: "student",
    };
    if (Number(mentorId) === 1){
    try {
      await axios.post("/api/chats", messageData);
      await fetchChatMessages();  // ✅ Ensure updated messages are fetched
      setNewMessage("");      
    } catch (error) {
      console.error("❌ Error sending message:", error);
    }
  } else {
    setMessages(prevMessages => [...prevMessages, messageData]);
  }
  };
  return (
    <>
      <Navbar />
      <Box sx={{ backgroundColor: "#F7F2E9", minHeight: "100vh", padding: "2rem", display: "flex", flexDirection: "column" }}>
        <Container className="d-flex flex-column justify-content-between" style={{ height: "85vh", padding: "20px" }}>
          
          {/* Chat messages */}
          <div className="flex-grow-1" style={{ overflowY: "auto", padding: "10px" }}>
            {messages.map((msg, index) => {
              const isStudentMessage = msg.sender
              return (
                <div 
                key={index} 
                className="d-flex flex-column align-items-end" 
                style={{ 
                    textAlign: msg.sender=="student" ? "right" : "left", 
                    }}>
                  <div
                    style={{
                      background: isStudentMessage=="student" ? "#9CB4AC" : "#E0E0E0",
                      color: "black",
                      borderRadius: "15px",
                      padding: "10px 15px",
                      maxWidth: "60%",
                      marginBottom: "10px",
                      alignSelf: isStudentMessage=="student" ? "flex-end" : "flex-start",
                    }}
                  >
                    <strong>
                    {msg.sender === "student" ? msg.studentName : (msg.mentorName || "Mentor")}:
                    </strong>{" "}
                    {msg.message}
                    <br />
                    <small className="text-muted">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                    </small>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Message input */}
          <Form 
          className="d-flex align-items-center" 
          style={{ borderTop: "1px solid #ccc", padding: "10px", marginTop: "auto" }}>
            <Form.Control
              type="text"
              placeholder="Write your message here..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              style={{ borderRadius: "20px", padding: "10px", flexGrow: 1 }}
            />
            <button
              type="button"
              onClick={handleSendMessage}
              style={{
                background: "#64997F",
                border: "none",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                marginLeft: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "18px",
              }}
            >
              ▶
            </button>
          </Form>
        </Container>
      </Box>
    </>
  );
};
export default SecondChatPage;