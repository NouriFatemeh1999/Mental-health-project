import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { UserProvider } from "../src/components/UserContext"; // Import UserProvider

import LandingPage from "./Pages/LandingPage";
import ArticlesPage from "./Pages/ArticlesPage";
import ArticleTextPage from "./Pages/ArticleTextPage";
import ArticleList from "./Pages/ArticleList";
import MentorProfile from "./Pages/MentorProfile";
import StudentProfile from "./Pages/StudentProfile";
import BecomeStudent from "./components/BecomeStudent";
import BecomeMentor from "./components/BecomeMentor";
import Mentores from "./Pages/Mentores";
import LoginPage from "./Pages/LoginPage";
import MemberLandingPage from "./Pages/MemberLandingPage";
import MentorInfo from "./Pages/MentorInfoPage";
import ChatPage from "./Pages/ChatPage";
import SecondChatPage from "./Pages/SeondChatPage";
import "./App.css";

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/article-list" element={<ArticleList />} />
          <Route path="/article-text" element={<ArticleTextPage />} />
          <Route path="/mentor-profile" element={<MentorProfile />} />
          <Route path="/student-profile" element={<StudentProfile />} />
          <Route path="/become-student" element={<BecomeStudent />} />
          <Route path="/become-mentor" element={<BecomeMentor />} />
          <Route path="/mentores" element={<Mentores />} />
          <Route path="/member-landing" element={<MemberLandingPage />} />
          <Route path="/mentor-info" element={<MentorInfo />} />
          <Route path="/mentor/:id" element={<MentorInfo />} /> 
          <Route path="/chat/:studentId/:mentorId" element={<ChatPage />} />
          <Route path="/chat/:studentId/:mentorId" element={<SecondChatPage />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
