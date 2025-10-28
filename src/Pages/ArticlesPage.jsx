import React, { useEffect, useState } from "react";
import { Typography, Box, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RacialDiversity from "../assets/RacialDiversity.svg";
import Attractions from "../assets/Attractions.svg";
import Language from "../assets/Language.svg";
import Culture from "../assets/Culture.svg";
import Religion from "../assets/Relegion.svg";
import History from "../assets/History.svg";

const articles = [
  { title: "Racial diversity", image: RacialDiversity },
  { title: "Attractions", image: Attractions },
  { title: "Language", image: Language },
  { title: "Culture", image: Culture },
  { title: "Religion", image: Religion },
  { title: "History", image: History },
];

function ArticlesPage() {
  const navigate = useNavigate();
  const [articlesData, setArticlesData] = useState([]);

  useEffect(() => {
    setArticlesData(articles);
  }, []);

  const handleArticleClick = (article) => {
    navigate("/article-list", { state: { article } });
  };

  return (
    <>
      <Navbar />
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
          backgroundColor: "#F7F2E9",
          padding: "16px",
        }}
      >
        <Grid
          container
          spacing={5}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {articlesData.map((article, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  // margin: "auto",
                  ml: 2,
                  border: "1px solid #ccc",
                  borderRadius: 2,
                  boxShadow: 1,
                  width: "350px",
                  height: "250px",
                  backgroundColor: "#AFBEA2",
                  cursor: "pointer",
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)", // Scale up on hover
                  },
                }}
                onClick={() => handleArticleClick(article)}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: 2,
                    border: "1px solid #ccc",
                    borderRadius: 2,
                    width: "300px",
                    height: "170px",
                    backgroundColor: "#F7F2E9",
                  }}
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    style={{ width: "300px", height: "167px" }}
                  />
                </Box>
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{ marginBottom: 1 }}
                >
                  {article.title}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default ArticlesPage;