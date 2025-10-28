import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../components/UserContext"; // Import UserContext

function BecomeMentor() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    currentJob: "",
    currentCity: "",
    currentCountry: "",
  });

  const { setUserRole, setIsAuthenticated, setUserDetails } = useUser(); // Access UserContext
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.username ||
      !formData.password ||
      !formData.currentJob ||
      !formData.currentCity ||
      !formData.currentCountry
    ) {
      alert("Please fill out all required fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5001/mentors/register", {
        name: formData.firstName,
        surname: formData.lastName,
        email: formData.email,
        username: formData.username,
        password: formData.password,
        job: formData.currentJob,
        city: formData.currentCity,
        country: formData.currentCountry,
      });

      if (response.status === 201) {
        // Set user role, authentication, and details in UserContext
        setUserRole("mentor");
        setIsAuthenticated(true);
        setUserDetails({
          name: formData.firstName,
          surname: formData.lastName,
        });

        navigate("/member-landing");
        alert("Mentor registration successful!");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Failed to register as a mentor.");
    }
  };

  return (
    <Container fluid className="py-3" style={{ background: "#f8f9fa" }}>
      <Row className="justify-content-center align-items-center">
        <Col md={10} lg={8}>
          <Card className="shadow-lg border-0 rounded-lg">
            <Row className="g-0">
              <Col md={6} className="p-5 bg-white">
                <h3 className="mb-4 text-primary fw-bold text-center">
                  Join as Mentor
                </h3>
                <p className="text-muted text-center mb-4">
                  Fill out the form below to share your expertise as a mentor!
                </p>
                <Form onSubmit={handleFormSubmit}>
                  <Form.Group className="mb-3" controlId="firstName">
                    <Form.Label className="fw-bold">First Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="firstName"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="lastName">
                    <Form.Label className="fw-bold">Last Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="lastName"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label className="fw-bold">Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="username">
                    <Form.Label className="fw-bold">Username</Form.Label>
                    <Form.Control
                      type="text"
                      name="username"
                      placeholder="Choose a username"
                      value={formData.username}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="password">
                    <Form.Label className="fw-bold">Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Choose a password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="currentJob">
                    <Form.Label className="fw-bold">Current Job</Form.Label>
                    <Form.Control
                      type="text"
                      name="currentJob"
                      placeholder="Enter your current job"
                      value={formData.currentJob}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="currentCity">
                    <Form.Label className="fw-bold">Current City</Form.Label>
                    <Form.Control
                      type="text"
                      name="currentCity"
                      placeholder="Enter your current city"
                      value={formData.currentCity}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="currentCountry">
                    <Form.Label className="fw-bold">Current Country</Form.Label>
                    <Form.Control
                      type="text"
                      name="currentCountry"
                      placeholder="Enter your current country"
                      value={formData.currentCountry}
                      onChange={handleInputChange}
                      required
                      className="rounded-pill shadow-sm"
                    />
                  </Form.Group>
                  <Button
                    type="submit"
                    className="w-100 rounded-pill shadow-sm"
                    style={{
                      backgroundColor: "#6C63FF",
                      border: "none",
                      fontWeight: "bold",
                    }}
                  >
                    Submit
                  </Button>
                </Form>
              </Col>

              <Col
                md={6}
                className="d-flex justify-content-center align-items-center text-white rounded-end"
                style={{
                  background: "linear-gradient(135deg, #6C63FF 30%, #3b32c9 70%)",
                }}
              >
                <div className="text-center">
                  <h5 className="mt-4 fw-bold">Share Your Expertise</h5>
                  <p>
                    Join our platform to mentor and inspire the next generation.
                  </p>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default BecomeMentor;
