import React from "react";
import { Box, Button, Typography, AppBar, Toolbar } from "@mui/material";
import LandingPhoto from "../assets/LandingPhoto.svg";
import BecomeMember from "./BecomeMember";
import LoginPage from "./LoginPage";

function LandingPage() {
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);
  const [isLoginOpen, setIsLoginOpen] = React.useState(false);

  const handleJoinUsClick = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  const handleLoginClick = () => {
    setIsLoginOpen(true);
  };

  const handleCloseLogin = () => {
    setIsLoginOpen(false);
  };

  return (
    <Box sx={{ backgroundColor: "#F7F2E9", minHeight: "100vh" }}>
      {/* Navbar with Gradient Background */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          top: 0,
          left: 0,
          width: "100%",
          background: "linear-gradient(90deg, #9CB4AC ,#726D2D )", // Darker gradient
          zIndex: 1000,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 16px",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", color: "#051D1D" }}
          >
            Unity Link
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#64997F",
              color: "#051D1D",
              textTransform: "none",
              padding: "10px 10px",
              borderRadius: "10px",
              fontSize: "12px",
              "&:hover": {
                backgroundColor: "#726D2D",
              },
            }}
            onClick={handleLoginClick}
          >
            Already a member
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          padding: "16px",
          backgroundColor: "#F7F2E9", // Ensure background color is consistent
          paddingTop: "64px",
        }}
      >
        {/* Left Section - Image */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={LandingPhoto}
            alt="Illustration"
            style={{ width: "100%", maxWidth: "1000px" }}
          />
        </Box>

        {/* Right Section - Text */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left",
            padding: "16px",
          }}
        >
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", marginBottom: "16px", color: "#051D1D" }}
          >
            We are here for you!
          </Typography>
          <Typography
            variant="body1"
            sx={{ marginBottom: "24px", lineHeight: 1.6, color: "#051D1D" }}
          >
            Unity-link is a platform designed to help immigrants tackle
            loneliness and isolation by connecting them with experienced
            mentors. These mentors understand the unique challenges of starting
            life in a new country, including cultural and language barriers. The
            service aims to provide guidance, support, and foster meaningful
            relationships, helping immigrants build confidence and a sense of
            belonging in their new environment.
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#64997F",
              color: "#051D1D",
              textTransform: "none",
              padding: "10px 20px",
              fontSize: "16px",
              borderRadius: "10px",
              "&:hover": {
                backgroundColor: "#726D2D",
              },
              marginLeft: "40%",
            }}
            onClick={handleJoinUsClick}
          >
            Join us
          </Button>
        </Box>
      </Box>

      {/* Popup */}
      {isPopupOpen && <BecomeMember onClose={handleClosePopup} />}
      {isLoginOpen && <LoginPage onClose={handleCloseLogin} />}
    </Box>
  );
}

export default LandingPage;
