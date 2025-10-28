import React from "react";
import { Box, IconButton, Rating, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";

function ArticleTextPage() {
  const location = useLocation();
  const { article } = location.state || { article: {} };
  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div>
      <Navbar />
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          backgroundColor: "#F7F2E9",
        }}
      >
        <IconButton
          aria-label="back"
          sx={{ marginLeft: "20px" }}
          onClick={handleBackClick}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            marginLeft: "20px",
            marginTop: "40px",
            width: "300px",
            height: "500px",
            padding: "16px",
            borderRadius: "10px",
            backgroundColor: "#AFBEA2",
          }}
        >
          <Box
            sx={{
              display: "flex",
              margin: "10px",
              borderRadius: "10px",
              width: "250px",
              height: "170px",
              // backgroundColor: "white",
            }}
          >
            <img
              src={article.image}
              alt={article.title}
              style={{ width: "240px", height: "167px", borderRadius: "10px" }}
            />
          </Box>
          <Typography
            variant="h6"
            sx={{ textAlign: "center", marginTop: "5px", marginBottom: "10px" }}
          >
            {article.title}
          </Typography>
          <Box
            sx={{
              width: "80%",
              height: "2px",
              backgroundColor: "#535252",
              marginTop: "5px",
              borderRadius: "25%",
            }}
          />
          <Typography
            variant="body1"
            sx={{ marginTop: "30px", marginRight: "auto", marginLeft: "20px" }}
          >
            Name of Article: {article.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{ marginTop: "10px", marginRight: "auto", marginLeft: "20px" }}
          >
            Time of the publication: 2021-10-10
          </Typography>
          <Rating
            name="read-only"
            value={4}
            readOnly
            sx={{ marginTop: "40px", marginLeft: "20px", alignSelf: "inherit" }}
          />
        </Box>
        <Box
          sx={{
            marginLeft: "20px",
          }}
        >
          <Typography
            variant="body1"
            sx={{ marginTop: "10px", marginRight: "20px", marginLeft: "20px" }}
          >
            <Box>
              <Typography
                variant="body1"
                sx={{
                  marginTop: "10px",
                  marginRight: "40px",
                  marginLeft: "20px",
                  textAlign: "justify",
                }}
              >
                <Box>
                  <Typography
                    variant="body1"
                    sx={{
                      marginTop: "50px",
                      marginRight: "auto",
                      marginLeft: "20px",
                    }}
                  >
                    <h2>{article.title}</h2>
                    <p>
                      The major ethnic group in Italy is the Italians, who
                      account for 95% (above 60 million) of the total population
                      of Italy. The remaining 5% of the population consists of
                      ethnicities like Albanians, Romanians, Ukrainians, and
                      other Europeans (2.5%); Africans (1.5%), and several other
                      minorities (1%). Italians For a long period, the region
                      where modern days Italy exists as a single state was
                      divided into separate provinces controlled by different
                      ethnicities. In the past, Greeks, Celts, Romans, and older
                      Italian peoples had control of the Italian peninsula. The
                      Romans were strong in northern Italy, while Greeks
                      dominated the south, and the early Italian tribes were
                      found in the northern and central parts of the peninsula.
                      Others that ruled different regions of the Italian
                      peninsula in varied periods belonged to ethnicities that
                      included Catalans, Norman, Swabian, and Angevin. Because
                      of this joint occupation, several descendants of the
                      different ethnic groups remained back in Italy and
                      eventually accepted themselves as Italians. The culture of
                      the Italians has been strongly influenced by those of the
                      Romans, who were very aggressive rulers in the history of
                      Italy. As Italy had remained in a divided form for several
                      centuries, the Italians from each of these provinces had
                      their own regional dialects and culture, which can still
                      be seen in Italy. One survey claims that Italians choose
                      to settle in rural locations rather than larger cities. It
                      claims that only about 60% of Italians stay in cities,
                      which is the lowest compared to other populations in other
                      European countries. Many Italians prefer to be identified
                      by their province, which is their native region. Major
                      Italians are Roman Catholics though some minor groups
                      follow Protestantism or Judaism. Italians from diverse
                      fields have contributed a lot to our world. Numerous
                      Italian scientists that have created some world-famous
                      inventions include but are not limited to Leonardo Da
                      Vinci, Galileo, the man who showed practically Kepler’s
                      laws of planetary movement, Antonio Meucci- who invented
                      the telephone, Antonio Pacinotti- who invented the dynamo
                      and Alessandro Volta- who invented an electric battery.
                      Africans Around two thousand years ago, the island of
                      Sicily was ruled by the African Arabs for nearly two
                      hundred years. Though it has been long since their defeat
                      by the Normans, even today, about half a million African
                      Arabs settled in Italy. There are also another 100,000
                      Africans apart from the Arabs, who have immigrated to
                      Italy in recent years. Support our content creation by
                      using our Italian translation services.
                    </p>
                    <p style={{ marginTop: "30px", marginBottom: "50px" }}>
                      <h2>Italian speaking population</h2>
                      Italian is the native language of around 70 million people
                      in Italy. Apart from these, another 50 million Italian
                      speakers are spread throughout different countries around
                      the world. These countries include: Switzerland, Croatia,
                      Slovenia, San Marino, Australia, Argentina, Belgium,
                      Brazil, Canada, Chile, France, Germany, Ireland, Monaco,
                      Mexico, South Africa, Spain, Venezuela, Uruguay, the
                      United Kingdom and the United States of America. Italian
                      speaking population in the United States of America The
                      United States has the third largest Italian speaking
                      population in the world, amounting to nearly 20 million
                      people, according to a recent survey. Historians observe
                      that small Italian speaking populations existed in United
                      States from the seventeenth century. In the twentieth
                      century the Italians migrated in large groups, and as a
                      result, the US population of Italian speakers crossed the
                      two million mark during this period. Today, the Italian
                      speaking population has grown to ten times its past size.
                      Though the earlier Italians in United States were mostly
                      poor farmers staying in slums, with education and
                      consistent hard work, the latest generations have acquired
                      some of the influential positions in public and private
                      organization in diverse fields. They are considered as one
                      of the first five ethnic groups in United States and play
                      an important role in American politics. The different
                      locations in United States where this Italian speaking
                      population is found in large groups include: Boston,
                      Chicago, California, Connecticut, Florida, Illinois,
                      Louisiana, Michigan, Miami, Maryland, New York, New
                      Jersey, Rhode Island, San Francisco, Ohio, Philadelphia
                      and Pittsburg.
                    </p>
                  </Typography>
                </Box>
              </Typography>
            </Box>
          </Typography>
        </Box>
      </Box>
    </div>
  );
}

export default ArticleTextPage;
