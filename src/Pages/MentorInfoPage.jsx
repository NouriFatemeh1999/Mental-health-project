// src/pages/MentorInfo.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Container, Row, Col, Form, FloatingLabel } from "react-bootstrap";
import Navbar from "../components/Navbar";

// Import mentor images
import JohnDoe from "../assets/John.webp";
import JaneSmith from "../assets/Jane.webp";
import MichaelJohnson from "../assets/michael.webp";
import EmilyDavis from "../assets/Emily.webp";
import RobertBrown from "../assets/Robert.webp";
import SophiaWilson from "../assets/Sophia.webp";

import { useUser } from "../components/UserContext";

const MentorInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setNotifications, userDetails } = useUser();
  const [mentor, setMentor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("Connect");

  const mentors = [
    {
      id: 1,
      name: "David Doe",
      image: JohnDoe,
      rating: 4,
      description:
        "David is an international student mentor with over 8 years of experience helping students adjust to life abroad. Having studied in three different countries himself, he understands the challenges of cultural adaptation and is passionate about creating a sense of belonging for students far from home.",
    },
    {
      id: 2,
      name: "Jane Smith",
      image: JaneSmith,
      rating: 5,
      description:
        "Jane is a cultural integration specialist with 10 years of experience working with international students. She organizes community events and provides one-on-one mentoring to help students feel less isolated and more connected to their new surroundings.",
    },
    {
      id: 3,
      name: "Michael Johnson",
      image: MichaelJohnson,
      rating: 3,
      description:
        "Michael is a career coach and former international student who has lived and worked in five countries. With a focus on mental health and community building, he mentors students to build confidence, make friends, and thrive in their new environments.",
    },
    {
      id: 4,
      name: "Emily Davis",
      image: EmilyDavis,
      rating: 2,
      description: "Emily is a psychologist and wellness coach who specializes in supporting international students. With a focus on mental health, she helps students cope with loneliness, stress, and cultural differences, ensuring they feel heard and supported.",
    },
    {
      id: 5,
      name: "Robert Brown",
      image: RobertBrown,
      rating: 3,
      description: "Robert is a peer mentor and graduate student who has been through the journey of being an international student himself. He offers practical advice on managing academics, finding social groups, and overcoming homesickness while fostering a supportive network.",
    },
    {
      id: 6,
      name: "Sophia Wilson",
      image: SophiaWilson,
      rating: 4,
      description: "Sophia is a global community leader with 12 years of experience in organizing cultural exchange programs. She mentors international students by connecting them with local communities, helping them build friendships, and creating a home away from home.",
    },
  ];

  const mentorReviews = {
    1: [
      {
        id: 1,
        reviewerName: "Alice Smith",
        text: "David made me feel at home when I was struggling with loneliness abroad. His warmth and guidance helped me build a support system and feel connected. Forever grateful!",
        rating: 5,
      },
      {
        id: 2,
        reviewerName: "Bob Johnson",
        text: "A great mentor who knows how to explain complex topics simply.",
        rating: 4,
      },
    ],
    2: [
      {
        id: 3,
        reviewerName: "Emily Davis",
        text: "Jane's design insights are invaluable. She helped me improve my skills in communicating with others.",
        rating: 5,
      },
    ],
    3: [
      {
        id: 4,
        reviewerName: "Robert Brown",
        text: "Michael's support was a game-changer for my mental health. He helped me cope with loneliness and stress, and I finally feel like I’m thriving in my new home.",
        rating: 4,
      },
    ],
    4: [
      {
        id: 5,
        reviewerName: "Sophia Wilson",
        text: "Emily's understanding and empathy helped me through a really tough time. She made me feel seen and supported, and I’m so thankful for her guidance.",
        rating: 5,
      },
    ],
    5: [
      {
        id: 6,
        reviewerName: "John Doe",
        text: "Robert introduced me to a wonderful community of people who made me feel welcomed and valued. His mentorship helped me overcome isolation and build lasting friendships.",
        rating: 4,
      },
    ],
    6: [
      {
        id: 7,
        reviewerName: "Jane Smith",
        text: "Sophia's support was a game-changer for my mental health. She helped me cope with loneliness and stress, and I finally feel like I’m thriving in my new home.",
        rating: 5,
      },
    ],
  };

  useEffect(() => {
    const selectedMentor = mentors.find((m) => m.id === parseInt(id, 10));
    if (selectedMentor) {
      setMentor(selectedMentor);
      const storedReviews = localStorage.getItem(`reviews-${id}`);
      if (storedReviews) {
        setReviews(JSON.parse(storedReviews));
      } else {
        setReviews(mentorReviews[id] || []);
      }
      const storedStatus = localStorage.getItem(`connectionStatus-${id}`);
      if (storedStatus) {
        setConnectionStatus(storedStatus);
      }
    }
  }, [id]);

  const [newReview, setNewReview] = useState({
    reviewerName: "",
    text: "",
    rating: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReviewData = {
      id: reviews.length + 1,
      ...newReview,
    };
    const updatedReviews = [...reviews, newReviewData];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews-${id}`, JSON.stringify(updatedReviews));
    setNewReview({ reviewerName: "", text: "", rating: 0 });
  };

  const handleConnectionClick = () => {
    if (connectionStatus === "Connect") {
      setConnectionStatus("Requested");
      localStorage.setItem(`connectionStatus-${id}`, "Requested");

      setTimeout(() => {
        setConnectionStatus("Chat");
        localStorage.setItem(`connectionStatus-${id}`, "Chat");
        const notification = {
          id: new Date().getTime(),
          from: userDetails?.name || "You",
          to: mentor.name,
          chatLink: `/chat/${mentor.id}`, // Link to the chat page with this mentor
        };
        setNotifications((prev) => [...prev, notification]);
      }, 5000);
    } else if (connectionStatus === "Chat") {
      navigate(`/chat/${userDetails.id}/${mentor.id}`);
    }
  };

  if (!mentor) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold" style={{color: "#45311a"}}>Meet Your Mentor</h1>
          <p className="text-muted">
            Learn from the best, and achieve your goals with personalized guidance.
          </p>
        </div>

        <Card className="mb-5 shadow-lg border-0" style={{ borderRadius: "20px", backgroundColor: "#F7F2E9" }}>
          <Card.Body>
            <Row className="align-items-center">
              <Col xs={12} md={4} className="text-center">
                <img
                  src={mentor.image}
                  alt="Mentor"
                  className="rounded-circle shadow"
                  style={{ width: "200px", height: "200px", objectFit: "cover" }}
                />
              </Col>
              <Col xs={12} md={8} className="text-md-start text-center mt-4 mt-md-0">
                <h2 className="fw-bold text-dark">{mentor.name}</h2>
                <p className="text-muted mb-3">
                  {"⭐".repeat(mentor.rating)}
                  {Array(5 - mentor.rating).fill("☆").join("")}
                </p>
                <p className="text-muted">{mentor.description}</p>
                <Button
                  variant="primary"
                  size="lg"
                  className="px-5 shadow-sm mt-3"
                  style={{
                    backgroundColor:
                      connectionStatus === "Requested" ? "#726D2D" : connectionStatus === "Chat" ? "#008000" : "#64997F",
                    border: "none",
                  }}
                  onClick={handleConnectionClick}
                >
                  {connectionStatus}
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <div className="mb-5">
          <h3 className="fw-bold text-secondary mb-4">What Others Say</h3>
          <Row className="g-4">
            {reviews.map((review) => (
              <Col xs={12} md={6} key={review.id}>
                <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: "15px", backgroundColor: "#F7F2E9" }}>
                  <Card.Body>
                    <h5 className="fw-bold">{review.reviewerName}</h5>
                    <p className="text-warning mb-2">
                      {"⭐".repeat(review.rating)}
                      {Array(5 - review.rating).fill("☆").join("")}
                    </p>
                    <p className="text-muted">{review.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
            {reviews.length === 0 && (
              <p className="text-center text-muted">
                No reviews yet. Be the first to share your experience!
              </p>
            )}
          </Row>
        </div>

        <div>
          <h3 className="fw-bold text-secondary mb-4">Leave a Review</h3>
          <Card className="shadow-lg border-0" style={{ borderRadius: "15px", backgroundColor: "#F7F2E9" }}>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <FloatingLabel controlId="reviewerName" label="Your Name">
                      <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        value={newReview.reviewerName}
                        onChange={(e) => setNewReview({ ...newReview, reviewerName: e.target.value })}
                        required
                      />
                    </FloatingLabel>
                  </Col>
                  <Col md={6}>
                    <FloatingLabel controlId="reviewRating" label="Rating (1-5)">
                      <Form.Control
                        type="number"
                        min={1}
                        max={5}
                        placeholder="Rate out of 5"
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value, 10) })}
                        required
                      />
                    </FloatingLabel>
                  </Col>
                </Row>
                <FloatingLabel controlId="reviewText" label="Your Review" className="mt-3">
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Write your review"
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    required
                  />
                </FloatingLabel>
                <div className="text-center mt-4">
                  <Button type="submit" variant="success" size="lg" className="px-5" style={{ backgroundColor: "#64997F", border: "none" }}>
                    Submit Review
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </Container>
    </>
  );
};

export default MentorInfo;
