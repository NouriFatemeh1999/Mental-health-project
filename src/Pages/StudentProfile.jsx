// src/pages/StudentProfile.jsx
import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  FloatingLabel,
  Image,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useUser } from "../components/UserContext";
import axios from "axios";
import Box from "@mui/material/Box";

const StudentProfile = () => {
  const navigate = useNavigate();
  const {
    userDetails,
    setUserDetails,
    setIsAuthenticated,
    setUserRole,
    chats,
    setChats,
  } = useUser();
  const [aboutMe, setAboutMe] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(
    "https://via.placeholder.com/150"
  );

  // Create a ref for the file input element.
  const fileInputRef = useRef(null);

  // Define theme colors (adjust as needed)
  const theme = {
    dark: "#231942",
    mid: "#64997F",
    accent: "#9F86C0",
    light: "#BE95C4",
  };

  // Load user details and stored profile info on mount
  useEffect(() => {
    if (!userDetails) {
      const savedDetails = JSON.parse(localStorage.getItem("userDetails"));
      if (savedDetails) setUserDetails(savedDetails);
    }
    setAboutMe(
      localStorage.getItem("studentAboutMe") ||
        "Excited to connect with mentors!"
    );
    setProfileImage(
      localStorage.getItem("studentProfileImage") ||
        "https://via.placeholder.com/150"
    );
  }, [setUserDetails, userDetails]);

  // Fetch chats on mount
  useEffect(() => {
    if (userDetails?.id) {
      axios
        .get(`/api/chats/student/${userDetails.id}`)
        .then((response) => setChats(response.data))
        .catch((error) => console.error("❌ Error fetching chats:", error));
    }
  }, [userDetails?.id, setChats]);

  // Save updated "About Me" text
  const handleSave = () => {
    localStorage.setItem("studentAboutMe", aboutMe);
    setIsEditing(false);
  };

  // Handle image upload; store the image in state and localStorage
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result);
        localStorage.setItem("studentProfileImage", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Logout handler
  const handleLogout = () => {
    setUserDetails(null);
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.clear();
    navigate("/");

    setTimeout(() => {
      navigate("/");
    }, 0);
  };

  return (
    <>
      {/* Inline styles for custom buttons and card shadow effects */}
      <style>
        {`
          .btn-custom {
            background-color: #64997f !important;
            border-color: #64997f !important;
            color: #fff !important;
            transition: background-color 0.3s ease, border-color 0.3s ease;
            padding: 0.6rem 1.2rem !important;
            font-size: 1.1rem !important;
          }
          .btn-custom:hover {
            background-color: #726d2d !important;
            border-color: #726d2d !important;
          }
          .card-3d {
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2) !important;
            border-radius: 15px !important;
          }
        `}
      </style>
      <Navbar />
      <Box
        sx={{
          backgroundColor: "#F7F2E9",
          minHeight: "100vh",
          py: 4,
          px: { xs: 2, md: 4 },
        }}
      >
        <Container className="mt-4">
          {/* Welcome Section */}
          <Row className="mb-4">
            <Col>
              <Card
                className="card-3d"
                style={{
                  background: theme.mid,
                  color: "#051D1D",
                  padding: "2rem",
                  textAlign: "center",
                }}
              >
                <Card.Body>
                  <Card.Title style={{ fontSize: "2rem", fontWeight: "bold" }}>
                    Hello, {userDetails?.name || "Student"}!
                  </Card.Title>
                  <Card.Text>
                    Manage your profile and connect with mentors.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Profile Section */}
          <Row className="mb-4">
            <Col>
              <Card className="card-3d p-3">
                <Card.Body className="d-flex flex-column align-items-center">
                  <Image
                    src={profileImage}
                    alt="Profile"
                    roundedCircle
                    style={{
                      width: "120px",
                      height: "120px",
                      border: `4px solid ${theme.accent}`,
                    }}
                  />
                  <h5 className="mt-3">
                    {userDetails?.name} {userDetails?.surname}
                  </h5>
                  <p className="text-muted">Enthusiastic Learner</p>
                  {/* Upload Picture Button */}
                  <Button
                    size="sm"
                    className="btn-custom mt-2 shadow-sm"
                    style={{ borderRadius: "10px" }}
                    onClick={() =>
                      fileInputRef.current && fileInputRef.current.click()
                    }
                  >
                    Upload Picture
                  </Button>
                  {/* Hidden file input triggered by the button */}
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: "none" }}
                    ref={fileInputRef}
                  />
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* About Me Section */}
          <Row className="mb-4">
            <Col>
              <Card className="card-3d p-3">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3>About Me</h3>
                    <Button
                      size="sm"
                      className="btn-custom shadow-sm"
                      style={{ borderRadius: "10px" }}
                      onClick={() => setIsEditing(true)}
                    >
                      Edit
                    </Button>
                  </div>
                  {isEditing ? (
                    <>
                      <FloatingLabel
                        controlId="aboutMe"
                        label="Tell us about yourself"
                      >
                        <Form.Control
                          as="textarea"
                          rows={4}
                          value={aboutMe}
                          onChange={(e) => setAboutMe(e.target.value)}
                        />
                      </FloatingLabel>
                      <Button
                        size="sm"
                        className="btn-custom mt-2 shadow-sm"
                        style={{ borderRadius: "10px" }}
                        onClick={handleSave}
                      >
                        Save
                      </Button>
                    </>
                  ) : (
                    <p className="text-muted">{aboutMe}</p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Chats Section */}
          <Row className="mb-4">
            <Col>
              <Card className="card-3d p-3">
                <Card.Body>
                  <h3 className="mb-4">Chats</h3>
                  {chats && chats.length > 0 ? (
                    Object.values(
                      chats.reduce((acc, chat) => {
                        acc[chat.mentorId] = chat;
                        return acc;
                      }, {})
                    ).map((chat, index) => (
                      <div
                        key={index}
                        className="d-flex justify-content-between align-items-center p-2 border-bottom"
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/chat/${chat.studentId}/${chat.mentorId}`)}
                      >
                        <strong>{chat.mentorName}</strong>
                        <span className="text-muted">{chat.message}</span>
                        <small className="text-muted">{chat.timestamp}</small>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted text-center">
                      No chats available
                    </p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </Box>
    </>
  );
};

export default StudentProfile;
