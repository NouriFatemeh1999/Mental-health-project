// src/components/UserContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // Initialize state from localStorage.
  const [userRole, setUserRole] = useState(() => localStorage.getItem("userRole") || null);
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    JSON.parse(localStorage.getItem("isAuthenticated")) || false
  );
  const [userDetails, setUserDetails] = useState(() => {
    const savedDetails = localStorage.getItem("userDetails");
    return savedDetails ? JSON.parse(savedDetails) : null;
  });
  const [chats, setChats] = useState(() => {
    const savedChats = localStorage.getItem("chats");
    return savedChats ? JSON.parse(savedChats) : [];
  });

  // Global notifications state
  const [notifications, setNotifications] = useState([]);

  // Persist changes in localStorage.
  useEffect(() => {
    if (userRole) {
      localStorage.setItem("userRole", userRole);
    } else {
      localStorage.removeItem("userRole");
    }
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem("isAuthenticated", JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    if (userDetails) {
      localStorage.setItem("userDetails", JSON.stringify(userDetails));
    } else {
      localStorage.removeItem("userDetails");
    }
  }, [userDetails]);

  // Ensure role is correctly set when the app reloads.
  useEffect(() => {
    const storedRole = localStorage.getItem("userRole");
    if (storedRole && storedRole !== userRole) {
      setUserRole(storedRole);
    }
  }, [userRole]);

  useEffect(() => {
    if (userRole && userDetails?.id) {
      fetchChats(userDetails.id, userRole);
    }
  }, [userDetails, userRole]);

  console.log("Fetching chats from:", `/api/chats/student/${userDetails?.id}`);
  const fetchChats = async (userId, role) => {
    try {
      const endpoint = role === "student" ? `/api/chats/student/${userId}` : `/api/chats/mentor/${userId}`;
      console.log("🟢 Fetching chats from:", endpoint);

      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("Failed to fetch chats");
      const data = await response.json();
      console.log("✅ Chats received:", data);

      setChats(data);
      localStorage.setItem("chats", JSON.stringify(data));
    } catch (error) {
      console.error("❌ Error fetching chats:", error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        userRole,
        setUserRole,
        isAuthenticated,
        setIsAuthenticated,
        userDetails,
        setUserDetails,
        chats,
        setChats,
        notifications,    // Expose notifications
        setNotifications, // Expose notifications setter
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
