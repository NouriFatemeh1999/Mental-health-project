import React, { useState } from "react";
import {
  Box,
  Button,
  Modal,
  IconButton,
  TextField,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../components/UserContext";
import Welcome from "../assets/Welcome.svg";

function LoginPage({ onClose }) {
  const navigate = useNavigate();
  const { setUserDetails, setUserRole, setIsAuthenticated } = useUser();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("student"); // Only for UI display
  const [error, setError] = useState("");

  const handleRoleChange = (event) => {
    setSelectedRole(event.target.value);
  };

  const handleLogin = async () => {
    setError("");

    try {
      const response = await axios.post("http://localhost:5001/api/login", {
        username,
        password,
      });

      const { user, token } = response.data;
      if (!user) {
        setError("No user data returned from server.");
        return;
      }

      console.log("✅ Login Successful:", user);

      // **Fix: Use role from backend instead of frontend selection**
      const backendRole = user.role.toLowerCase();
      console.log("🔹 Role from backend:", backendRole);

      // **Fix: Store user data & token securely**
      localStorage.setItem("userDetails", JSON.stringify(user));
      localStorage.setItem("token", token);
      localStorage.setItem("userRole", backendRole);

      setUserDetails(user);
      setIsAuthenticated(true);
      setUserRole(backendRole);

      // **Fix: Navigate based on backend role**
      if (backendRole === "mentor") {
        navigate("/mentor-profile");
      } else if (backendRole === "student") {
        navigate("/member-landing");
      } else {
        setError("Invalid role detected. Contact support.");
      }
    } catch (err) {
      console.error("❌ Login failed:", err);

      if (err.response) {
        setError(err.response.data.error || "An error occurred during login.");
      } else if (err.request) {
        setError("Unable to connect to the server. Please try again later.");
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }
    }
  };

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
          bgcolor: "#F7F2E9", // Set background color to E6D5A9
          boxShadow: 24,
          borderRadius: "15px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 3,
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

        <Typography variant="h4" sx={{ mb: 4, color: "#2C2C2C", mr: 3 }}>
          Login
        </Typography>

        {error && (
          <Typography color="error" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}

        <TextField
          label="Username"
          variant="outlined"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 2 }}
        />


        <Button
          variant="contained"
          sx={{
            backgroundColor: "#64997F",
            color: "#051D1D",
            textTransform: "none",
            fontSize: "16px",
            borderRadius: "10px",
            p: "10px 20px",
            "&:hover": { backgroundColor: "#726D2D" },
          }}
          onClick={handleLogin}
        >
          Login
        </Button>

        <img
          src={Welcome}
          alt="Welcome"
          style={{ width: "300px", height: "200px", marginTop: "1rem" }}
        />
      </Box>
    </Modal>
  );
}

export default LoginPage;
