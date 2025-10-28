import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Container,
} from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import Navbar from "../components/Navbar";
import MentoresProfile from "../assets/MentoresProfile.svg";
import JohnDoe from "../assets/John.webp";
import JaneSmith from "../assets/Jane.webp";
import MichaelJohnson from "../assets/michael.webp";
import EmilyDavis from "../assets/Emily.webp";
import RobertBrown from "../assets/Robert.webp";
import SophiaWilson from "../assets/Sophia.webp";
import { useUser } from "../components/UserContext";

const MentorList = () => {
  const navigate = useNavigate();
  const { userDetails } = useUser();

  const [users] = useState([
    {
      id: 1,
      name: "David Doe",
      rating: 4,
      status: "View",
      image: "John.webp",
    },
    {
      id: 2,
      name: "Jane Smith",
      rating: 5,
      status: "View",
      image: "Jane.webp",
    },
    {
      id: 3,
      name: "Michael Johnson",
      rating: 3,
      status: "View",
      image: "Michael.webp",
    },
    {
      id: 4,
      name: "Emily Davis",
      rating: 2,
      status: "View",
      image: "Emily.webp",
    },
    {
      id: 5,
      name: "Robert Brown",
      rating: 3,
      status: "View",
      image: "Robert.webp",
    },
    {
      id: 6,
      name: "Sophia Wilson",
      rating: 4,
      status: "View",
      image: "Sophia.webp",
    },
  ]);

  const mentorImages = {
    "David Doe": JohnDoe,
    "Jane Smith": JaneSmith,
    "Michael Johnson": MichaelJohnson,
    "Emily Davis": EmilyDavis,
    "Robert Brown": RobertBrown,
    "Sophia Wilson": SophiaWilson,
  };

  // Navigate to mentor profile when status is "View"
  const handleViewButtonClick = (userId) => {
    navigate(`/mentor/${userId}`);
  };

  // Shared style for mentor images
  const imageStyle = {
    width: 120,
    height: 120,
    borderRadius: "50%",
    objectFit: "cover",
    margin: "0 auto",
    cursor: "pointer",
  };

  return (
    <Box sx={{ backgroundColor: "#F7F2E9", minHeight: "100vh", py: 4 }}>
      <Navbar />

      {/* Page Header */}
      <Container maxWidth="lg" sx={{ mb: 4, textAlign: "center" }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            background: "#45311A",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 1,
            mt: 3,
          }}
        >
          Our Esteemed Mentors
        </Typography>
        <Typography variant="body1" sx={{ color: "#45311A", mb: 3 }}>
          Connect with experienced professionals who are here to guide you on
          your journey.
        </Typography>
      </Container>

      {/* Mentor Cards */}
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {users.map((user) => {
            // Check for mentor verification flag in localStorage.
            const isMentorVerified =
              localStorage.getItem(`mentor_verified_${user.id}`) === "true";

            return (
              <Grid item xs={12} sm={6} md={4} key={user.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "#AFBEA2",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "scale(1.03)" },
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    backgroundColor: "#AFBEA2",
                  }}
                  onClick={() => navigate(`/mentor/${user.id}`)}
                >
                  <CardContent sx={{ flexGrow: 1, textAlign: "center" }}>
                    <Box
                      component="img"
                      src={mentorImages[user.name] || MentoresProfile}
                      alt={user.name}
                      sx={imageStyle}
                      onClick={() => navigate(`/mentor/${user.id}`)}
                    />
                    <Typography
                      variant="h6"
                      sx={{ mt: 2, fontWeight: "bold", color: "#3E2C6D" }}
                    >
                      {user.name}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        mt: 1,
                      }}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          style={{
                            color: i < user.rating ? "#FFD700" : "#CCC",
                            fontSize: "30px",
                          }}
                        >
                          ★
                        </span>
                      ))}
                    </Box>
                    {isMentorVerified && (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          mt: 1,
                        }}
                      >
                        <VerifiedIcon sx={{ color: "#45311A", fontSize: 20 }} />
                        <Typography
                          variant="body2"
                          sx={{ ml: 0.5, color: "#45311A" }}
                        >
                          Verified
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                  <CardActions>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: "#64997F",
                        "&:hover": {
                          backgroundColor: "#726D2D",
                        },
                        textTransform: "none",
                        borderRadius: 2,
                        py: 1,
                      }}
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click navigation
                        handleViewButtonClick(user.id);
                      }}
                    >
                      View
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default MentorList;
