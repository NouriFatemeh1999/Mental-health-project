import React from "react";
import { Typography, Box, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Grid2 from "@mui/material/Grid2";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import rational1 from "../assets/rationalDiversity-1.jpg";
import rational2 from "../assets/rationalDiversity-2.jpg";
import rational3 from "../assets/rationalDiversity-3.jpg";
import rational4 from "../assets/rationalDiversity-4.jpg";
import rational5 from "../assets/rationalDiversity-5.jpg";
import rational6 from "../assets/rationalDiversity-6.jpg";

const articles = [
  {
    title: "Ethnic groups in Italy",
    body: "The major ethnic group in Italy is the Italians, who account for 95% (above 60 million) of the total population of Italy.",
    image: rational1,
  },
  {
    title: "Italy-Minority rights groups",
    body: "The Italian Roma community is one of the largest ethnic minorities in the country.",
    image: rational2,
  },
  {
    title: "Italian citizenship",
    body: "The victory of the country's volleyball team, led by Nigerian-born player Paola Egonu, has led to heated discussions on the conditions for...",
    image: rational3,
  },
  {
    title: "Culture & Diversity Guide Italy",
    body: "The Italy Destination Guide will provide a historical overview, scholarships, health and safety tips, and identity-specific...",
    image: rational4,
  },
  {
    title: "Population Density in Italy",
    body: "The Italian territory, with the exclusion of Republic of San Marino and Vatican City State, covers an area of 302 068 square km.",
    image: rational5,
  },
  {
    title: "Demographics of Italy",
    body: "Demographic features of the population of Italy include population density, ethnicity, education level, health of the populace...",
    image: rational6,
  },
];

function ArticleList() {
  const navigate = useNavigate();

  const handleArticleClick = (article) => {
    navigate("/article-text", { state: { article } });
  };
  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div>
      <Navbar />
      <Box sx={{ backgroundColor: "#F7F2E9" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton
            aria-label="back"
            sx={{ marginRight: "10px", marginTop: "30px", marginBottom: "20px" }}
            onClick={handleBackClick}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h5" component="h5" sx={{ marginTop: "30px", marginBottom: "20px" }}>
            Racial Diversity
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "80vh",
          }}
        >
          <Grid2 container spacing={7} justifyContent="center">
            {articles.map((article, index) => (
              <Grid2 item xs={12} sm={6} md={4} key={index}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    border: "1px solid #ccc",
                    borderRadius: 2,
                    boxShadow: 1,
                    width: "330px",
                    height: "350px",
                    backgroundColor: "#AFBEA2",
                    cursor: "pointer",
                    transition: "transform 0.3s ease-in-out", // Smooth transition
                    "&:hover": {
                      transform: "scale(1.05)", // Scale up on hover
                    },
                  }}
                  onClick={() => handleArticleClick(article)}
                >
                  <Box
                    sx={{
                      display: "flex",
                      margin: "20px",
                      borderRadius: "10px",
                      width: "250px",
                      height: "170px",
                    }}
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      style={{
                        width: "240px",
                        height: "167px",
                        borderRadius: "10px",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    component="h2"
                    sx={{ marginBottom: 1 }}
                  >
                    {article.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{
                      marginTop: 1,
                      marginLeft: 2,
                      marginRight: 2,
                      alignContent: "center",
                    }}
                  >
                    {article.body}
                  </Typography>
                </Box>
              </Grid2>
            ))}
          </Grid2>
        </Box>
      </Box>
    </div>
  );
}

export default ArticleList;