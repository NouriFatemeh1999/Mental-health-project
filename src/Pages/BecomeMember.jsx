import React from "react";
import { Box, Button, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import JoiningPicture from "../assets/JoiningPicture.svg";
import { useNavigate } from "react-router-dom";

function BecomeMember({ onClose }) {
  const navigate = useNavigate();
  return (
    <Modal
      open={true}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          height: 250,
          bgcolor: "#F7F2E9",
          boxShadow: 24,
          borderRadius: "15px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 3,
        }}
      >
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            color: "#051D1D",
          }}
        >
          <CloseIcon />
        </IconButton>

        {/* Left Section: Buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#64997F",
              color: "#051D1D",
              textTransform: "none",
              fontSize: "20px",
              fontWeight: "bold",
              borderRadius: "10px",
              width: "200px",
              padding: "10px 20px",
              "&:hover": {
                backgroundColor: "#726D2D",
              },
            }}
            onClick={() => navigate("/become-student")}
          >
            Join as Student
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#64997F",
              color: "#051D1D",
              textTransform: "none",
              fontSize: "20px",
              fontWeight: "bold",
              width: "200px",
              borderRadius: "10px",
              padding: "10px 20px",
              "&:hover": {
                backgroundColor: "#726D2D",
              },
            }}
            onClick={() => navigate("/become-mentor")}
          >
            Join as Mentor
          </Button>
        </Box>

        {/* Right Section: Image */}
        <Box
          component="img"
          src={JoiningPicture}
          alt="Sample"
          sx={{
            width: 150,
            height: 150,
            borderRadius: "50%",
            marginTop: "45%",
            marginLeft: "10%",
          }}
        />
      </Box>
    </Modal>
  );
}

export default BecomeMember;
