import React, { useState, useEffect } from "react";
import { Box, Button, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LandingPhoto from "../assets/LandingPhoto.svg";
import Navbar from "../components/Navbar";
import rational1 from "../assets/rationalDiversity-1.jpg";
import rational2 from "../assets/rationalDiversity-2.jpg";

const articles = [
  {
    title: "Ethnic groups in Italy",
    body: "The major ethnic group in Italy is the Italians, who account for 95% (above 60 million) of the total population of Italy. Italians For a long period, the region where modern days Italy exists as a single state was divided into separate provinces controlled by different ethnicities.",
    image: rational1,
  },
  {
    title: "Italy-Minoirty rights groups",
    body: "The Italian Roma community is one of the largest ethnic minorities in the country. The major ethnic group in Italy is the Italians, who account for 95% (above 60 million) of the total population of Italy.",
    image: rational2,
  },
];

const MemberLandingPage = () => {
  const [showArticles, setShowArticles] = useState(false);
  const navigate = useNavigate();

  const handleArticleClick = (article) => {
    navigate("/article-text", { state: { article } });
  };

  // Listen for scroll events to reveal the articles section
  useEffect(() => {
    const handleScroll = () => {
      const articlesSection = document.getElementById("latest-articles");
      if (
        articlesSection &&
        window.scrollY > articlesSection.offsetTop - window.innerHeight + 100
      ) {
        setShowArticles(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar />
      <Box sx={{ backgroundColor: "#F7F2E9", minHeight: "100vh" }}>
        <Grid
          container
          sx={{
            height: "80vh",
            p: 2,
            backgroundColor: "#F7F2E9",
          }}
        >
          {/* Left Side - Illustration */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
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
          </Grid>

          {/* Right Side - Text Content */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              p: 2,
              textAlign: "left",
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              We are here for you!
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7, fontSize: "18px" }}>
              Unity-link is a platform designed to help immigrants tackle
              loneliness and isolation by connecting them with experienced
              mentors. Our mentors understand the unique challenges of starting
              life in a new country, including cultural and language barriers.
            </Typography>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#64997F",
                color: "#051D1D",
                textTransform: "none",
                align: "center",
                p: "10px 20px",
                fontSize: "16px",
                width: "200px",
                borderRadius: "10px",
                "&:hover": { backgroundColor: "#726D2D" },
              }}
              href="/mentores"
            >
              Find a mentor
            </Button>
          </Grid>
        </Grid>

        {/* Latest Articles Section */}
        <Box
          id="latest-articles"
          sx={{
            p: 4,
            mt: 4,
            backgroundColor: "#F7F2E9",
          }}
        >
          <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
            Latest Articles
          </Typography>
          {showArticles ? (
            <Grid container spacing={2}>
              {articles.map((article, index) => (
                <Box key={index} xs={12} sm={6}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        ml: 7,
                        mb: 3,
                        mt: 4,
                        border: "1px solid #ccc",
                        borderRadius: 2,
                        boxShadow: 1,
                        width: 270,
                        height: 220,
                        backgroundColor: "#AFBEA2",
                        cursor: "pointer",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          mt: 4,
                          mr: 5,
                          ml: 5,
                          borderRadius: "10px",
                          width: "200px",
                          height: "100px",
                        }}
                      >
                        <img
                          src={article.image}
                          alt={article.image}
                          style={{
                            width: "200px",
                            height: "160px",
                            borderRadius: "10px",
                          }}
                        />
                      </Box>
                    </Box>
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="h4" sx={{ ml: 2, marginBottom: 3 }}>
                        {article.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ mb: 1, ml: 2, marginBottom: 5 }}
                      >
                        {article.body}
                      </Typography>
                      <Button
                        size="small"
                        variant="contained"
                        sx={{
                          backgroundColor: "#64997F",
                          color: "#051D1D",
                          textTransform: "none",
                          p: "10px 20px",
                          marginRight: "",
                          fontSize: "16px",
                          borderRadius: "10px",
                          "&:hover": { backgroundColor: "#726D2D" },
                          ml: "40%",
                        }}
                        onClick={() => {
                          window.scrollTo(0, 0);
                          handleArticleClick(article);
                        }}
                      >
                        View
                      </Button>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Grid>
          ) : (
            <Typography variant="body1">
              Scroll down to load articles...
            </Typography>
          )}
        </Box>
      </Box>
    </>
  );
};

export default MemberLandingPage;
