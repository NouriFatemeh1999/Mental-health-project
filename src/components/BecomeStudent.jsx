import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../components/UserContext"; // Import UserContext

function BecomeStudent() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    age: "",
    currentCity: "",
    currentCountry: "",
    university: "",
    photo: "",
  });

  const { setUserRole, setIsAuthenticated, setUserDetails } = useUser(); // Access UserContext
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.username ||
      !formData.password ||
      !formData.age ||
      !formData.currentCity ||
      !formData.currentCountry ||
      !formData.university
    ) {
      alert("Please fill out all required fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5001/students/register", {
        name: formData.firstName,
        surname: formData.lastName,
        email: formData.email,
        username: formData.username,
        password: formData.password,
        age: formData.age,
        city: formData.currentCity,
        country: formData.currentCountry,
        university: formData.university,
        photo: formData.photo,
      });

      if (response.status === 201) {
        // Set user role, authentication, and details in UserContext
        setUserRole("student");
        setIsAuthenticated(true);
        setUserDetails({
          name: formData.firstName,
          surname: formData.lastName,
          email: formData.email,
          username: formData.username,
          age: formData.age,
          city: formData.currentCity,
          country: formData.currentCountry,
          university: formData.university,
        });

        // Navigate to the student profile page
        navigate("/member-landing");
        alert("Student registration successful!");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Failed to register as a student.");
    }
  };

  return (
    <Container fluid className="py-3" style={{ background: "#f8f9fa" }}>
      <Row className="justify-content-center align-items-center">
        <Col md={10} lg={8}>
          <Card className="shadow-lg border-0 rounded-lg">
            <Row className="g-0">
              {/* Left Section - Form */}
              <Col md={6} className="p-5 bg-white">
                <h3 className="mb-4 text-primary fw-bold text-center">
                  Join as Student
                </h3>
                <p className="text-muted text-center mb-4">
                  Fill out the form below to become a part of our student
                  community!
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
                  <Form.Group className="mb-3" controlId="age">
                    <Form.Label className="fw-bold">Age</Form.Label>
                    <Form.Control
                      type="number"
                      name="age"
                      placeholder="Enter your age"
                      value={formData.age}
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
                  <Form.Group className="mb-3" controlId="university">
                    <Form.Label className="fw-bold">University</Form.Label>
                    <Form.Control
                      type="text"
                      name="university"
                      placeholder="Enter your university"
                      value={formData.university}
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

              {/* Right Section - Image */}
              <Col
                md={6}
                className="d-flex justify-content-center align-items-center text-white rounded-end"
                style={{
                  background: "linear-gradient(135deg, #6C63FF 30%, #3b32c9 70%)",
                }}
              >
                <div className="text-center">
                  <h5 className="mt-4 fw-bold">Join our community</h5>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default BecomeStudent;
