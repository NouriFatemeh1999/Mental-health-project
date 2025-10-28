// src/components/Navbar.jsx
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Popover,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useUser } from "../components/UserContext";

function Navbar() {
  const navigate = useNavigate();
  const {
    userRole,
    isAuthenticated,
    setUserDetails,
    setIsAuthenticated,
    setUserRole,
    notifications,
    setNotifications,
  } = useUser();

  // Determine role from context or localStorage.
  const role = (userRole || localStorage.getItem("userRole") || "").toLowerCase();
  console.log("Navbar reading role as:", role);

  // Popover state for notifications
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleNotificationsClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAnchorEl(null);
    // Optionally clear notifications on close
    setNotifications([]);
  };
  const open = Boolean(anchorEl);

  const handleProfileClick = () => {
    if (isAuthenticated) {
      if (role === "mentor") {
        navigate("/mentor-profile");
      } else if (role === "student") {
        navigate("/student-profile");
      } else {
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  };

  const handleLogout = () => {
    setUserDetails(null);
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.removeItem("userDetails");
    localStorage.removeItem("userRole");
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  // Navigate to the member-landing page when the Unity Link is clicked (if student)
  const handleUnityLinkClick = () => {
    if (role === "student") {
      navigate("/member-landing");
    } else {
      // For other roles, customize the navigation as needed
      navigate("/");
    }
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: "linear-gradient(90deg,  #726D2D, #9CB4AC)",
          boxShadow: "none",
          px: 2,
        }}
      >
        <Toolbar>
          {/* Make the Unity Link clickable by adding an onClick event and a pointer cursor */}
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: "bold",
              color: "#051D1D",
              cursor: "pointer",
            }}
            onClick={handleUnityLinkClick}
          >
            Unity Link
          </Typography>
          <Button
            component={Link}
            to="/articles"
            sx={{
              textTransform: "none",
              color: "#051D1D",
              fontWeight: "bold",
              mr: 2,
            }}
          >
            Articles
          </Button>
          <IconButton sx={{ color: "#051D1D", mr: 1 }} onClick={handleNotificationsClick}>
            <Badge badgeContent={notifications.length} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <IconButton sx={{ color: "#051D1D" }} onClick={handleProfileClick}>
            <AccountCircleIcon />
          </IconButton>
          {isAuthenticated && (
            <Button
              onClick={handleLogout}
              sx={{ textTransform: "none", color: "#051D1D", fontWeight: "bold", ml: 2 }}
            >
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <List sx={{ width: "300px" }}>
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <ListItem
                key={notification.id}
                button
                onClick={() => {
                  handlePopoverClose();
                  // Navigate to the chat page using the chatLink from the notification
                  navigate(notification.chatLink);
                }}
                sx={{
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "#f0f0f0" },
                }}
              >
                <ListItemText primary={`${notification.from} connected to ${notification.to}`} />
              </ListItem>
            ))
          ) : (
            <ListItem>
              <ListItemText primary="No notifications" />
            </ListItem>
          )}
        </List>
      </Popover>
    </>
  );
}

export default Navbar;
