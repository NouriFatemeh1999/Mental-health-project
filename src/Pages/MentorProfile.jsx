import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Card, Form, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUser } from "../components/UserContext";
import Navbar from "../components/Navbar";
import Box from "@mui/material/Box";
import axios from "axios";
import CheckCircleIcon from "@mui/icons-material/CheckCircle"; // Import the checkmark icon

const MentorProfile = () => {
  const navigate = useNavigate();
  const { userDetails, setUserDetails, userRole, chats } = useUser();

  const [aboutMe, setAboutMe] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState("https://via.placeholder.com/150");
  const [isVerified, setIsVerified] = useState(false); // State to track verification status
  const [isUploading, setIsUploading] = useState(false); // State to track if document is being uploaded

  // Ensure only mentors can access this page
  useEffect(() => {
    if (userRole !== "mentor") {
      navigate("/");
    }
  }, [userRole, navigate]);

  // Fetch mentor profile data
  useEffect(() => {
    if (!userDetails?.id) return;

    const fetchMentorProfile = async () => {
      try {
        const response = await axios.get(`/api/mentors/profile/${userDetails.id}`);
        setUserDetails(response.data);
      } catch (error) {
        console.error("Error fetching mentor profile:", error);
      }
    };

    fetchMentorProfile();
  }, [userDetails?.id, setUserDetails]);

  // Load persistent data from localStorage
  useEffect(() => {
    setAboutMe(localStorage.getItem("mentorAboutMe") || "Passionate about mentoring.");
    setProfileImage(localStorage.getItem("mentorProfileImage") || "https://via.placeholder.com/150");
    setIsVerified(localStorage.getItem("mentorVerified") === "true"); // Load verification status
  }, []);

  // Save about me to localStorage
  const handleSave = () => {
    localStorage.setItem("mentorAboutMe", aboutMe);
    setIsEditing(false);
  };

  // Handle profile image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result);
        localStorage.setItem("mentorProfileImage", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle document upload for verification
  const handleDocumentUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsUploading(true);
      setTimeout(() => {
        setIsVerified(true);
        localStorage.setItem("mentorVerified", "true"); // Persist verification status
        setIsUploading(false);
      }, 4000); // Simulate verification after 4 seconds
    }
  };

  // Button styles
  const buttonStyle = {
    backgroundColor: "#64997F",
    color: "white",
    border: "none",
    transition: "background-color 0.3s ease",
  };

  const buttonHoverStyle = {
    backgroundColor: "#726D2D",
    color: "white",
  };

  return (
    <>
      <Navbar />
      <Box sx={{ backgroundColor: "#F7F2E9", minHeight: "100vh", padding: "2rem" }}>
        <Container className="mt-4">
          {/* Welcome Section */}
          <Row className="mb-4">
            <Col>
              <Card
                className="text-center p-4"
                style={{
                  background: "#64997F",
                  color: "#051D1D",
                  borderRadius: "15px",
                }}
              >
                <Card.Body>
                  <Card.Title style={{ fontSize: "2rem", fontWeight: "bold" }}>
                    Hello, {userDetails?.name || "Mentor"}!
                  </Card.Title>
                  <Card.Text>
                    Manage your profile and connect with mentees.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Mentor Details */}
          <Row className="mb-4">
            <Col>
              <Card className="shadow-sm p-3 rounded">
                <Card.Body className="d-flex flex-column align-items-center">
                  <Image
                    src={profileImage}
                    roundedCircle
                    style={{
                      width: "120px",
                      height: "120px",
                      border: "4px solid #726D2D",
                    }}
                  />
                  <h5 className="mt-3">
                    {userDetails?.name} {userDetails?.surname}
                    {isVerified && <CheckCircleIcon style={{ color: "green", marginLeft: "5px" }} />}
                  </h5>
                  <p className="text-muted">Experienced Mentor</p>

                  {/* Upload Picture Button */}
                  <Form.Label
                    className="btn mt-2"
                    style={buttonStyle}
                    onMouseEnter={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                    onMouseLeave={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
                  >
                    Upload Picture
                    <Form.Control
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      hidden
                    />
                  </Form.Label>

                  {/* Document Upload for Verification Button */}
                  <Form.Label
                    className="btn mt-2"
                    style={{
                      ...buttonStyle,
                      backgroundColor: isVerified ? "#726D2D" : buttonStyle.backgroundColor,
                      cursor: isVerified ? "not-allowed" : "pointer",
                    }}
                    onMouseEnter={(e) => !isVerified && (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                    onMouseLeave={(e) => !isVerified && (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
                  >
                    {isVerified ? "Upload Document Done" : isUploading ? "Verifying..." : "Upload Document for Verification"}
                    <Form.Control
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleDocumentUpload}
                      hidden
                      disabled={isUploading || isVerified}
                    />
                  </Form.Label>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* About Me Section */}
          <Row className="mb-4">
            <Col>
              <Card className="shadow-sm p-3 rounded">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <h3>About Me</h3>
                    {/* Edit Button */}
                    <Button
                      size="md"
                      onClick={() => setIsEditing(true)}
                      style={buttonStyle}
                      onMouseEnter={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                      onMouseLeave={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
                    >
                      Edit
                    </Button>
                  </div>
                  {isEditing ? (
                    <>
                      <Form.Control
                        as="textarea"
                        rows="4"
                        value={aboutMe}
                        onChange={(e) => setAboutMe(e.target.value)}
                      />
                      {/* Save Button */}
                      <Button
                        className="mt-2"
                        size="md"
                        onClick={handleSave}
                        style={buttonStyle}
                        onMouseEnter={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                        onMouseLeave={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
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
              <Card className="shadow-sm p-3 rounded">
                <Card.Body>
                  <h3>Chats</h3>
                  {chats.length > 0 ? (
                    chats.map((chat, index) => (
                      <div
                        key={index}
                        className="d-flex justify-content-between align-items-center p-2 border-bottom"
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/chat/${chat.studentId}/${chat.mentorId}`)}
                      >
                        <strong>{chat.studentName || "Unknown Student"}</strong>
                        <span className="text-muted">{chat.message}</span>
                        <small className="text-muted">
                          {chat.timestamp
                            ? new Date(chat.timestamp).toLocaleTimeString()
                            : "N/A"}
                        </small>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted text-center">No chats available</p>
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

export default MentorProfile;