"use strict";

import express from "express";
import cors from "cors";
import passport from "passport";
import session from "express-session";
import { ArticleDAO } from "./dao/articleDao.js";
import { CategoryDAO } from "./dao/categoryDao.js";
import { StudentDAO } from "./dao/studentDao.js";
import { MentorDAO } from "./dao/mentorDao.js";
import { ChatDAO } from "./dao/chatDao.js";
import { ArticleReviewDAO } from "./dao/ArticleReviewDao.js";
import { AuthRoutes } from "./routers/authRouter.js";
import { AuthController } from "./controllers/authController.js";
import { Strategy as LocalStrategy } from "passport-local";
import { MentorRoutes } from "./routers/mentorProfileRouter.js";
import { StudentRouter } from "./routers/studentProfileRouter.js";
import { ChatRoutes } from "./routers/chatRouter.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5001;

// Middleware
app.use(express.json());
app.use(cors());

// Passport and session setup
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Initialize AuthController
const authController = new AuthController();

// Passport Local Strategy for login
passport.use(
  new LocalStrategy(
    { usernameField: "username", passwordField: "password" },
    async (username, password, done) => {
      try {
        const user = await authController.login(username, password);
        if (!user) {
          return done(null, false, { message: "Invalid username or password" });
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// Serialize user for session
passport.serializeUser((user, done) => {
  const userId = user.user?.id || user.id;
  if (userId) {
    done(null, userId);
  } else {
    done(new Error("Invalid user object for serialization"));
  }
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  console.log("🔍 Deserializing user ID:", id, "Type:", typeof id);
  try {
    const user = await authController.getUserById(id);
    if (!user) throw new Error("User not found");
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// DAO instances
const articleDAO = new ArticleDAO();
const categoryDAO = new CategoryDAO();
const studentDAO = new StudentDAO();
const mentorDAO = new MentorDAO();
const chatDAO = new ChatDAO();
const articleReviewDAO = new ArticleReviewDAO();

///// API Endpoints /////

// Student API Endpoints
app.get("/students", async (req, res) => {
  try {
    const students = await studentDAO.getAllStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// getting an student by ID
app.get("/students/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const student = await studentDAO.getStudentById(id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});

app.post("/students/register", async (req, res) => {
  const {
    name,
    surname,
    email,
    age,
    city,
    country,
    university,
    username,
    password,
  } = req.body;
  if (
    !name ||
    !surname ||
    !email ||
    !age ||
    !city ||
    !country ||
    !university ||
    !username ||
    !password
  ) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    const newStudent = await studentDAO.addStudent({
      name,
      surname,
      email,
      age,
      city,
      country,
      university,
      username,
      password,
    });
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: "Failed to register student" });
  }
});

// Mentor API Endpoints
app.get("/mentors", async (req, res) => {
  try {
    const mentors = await mentorDAO.getAllMentors();
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentors" });
  }
});

// getting a mentor by ID
app.get("/mentors/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const mentor = await mentorDAO.getMentorById(id);
    if (!mentor) {
      return res.status(404).json({ error: "Mentor not found" });
    }
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentor" });
  }
});

app.post("/mentors/register", async (req, res) => {
  const { name, surname, email, job, city, country, username, password } =
    req.body;
  if (
    !name ||
    !surname ||
    !email ||
    !job ||
    !city ||
    !country ||
    !username ||
    !password
  ) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    const newMentor = await mentorDAO.addMentor({
      name,
      surname,
      email,
      job,
      city,
      country,
      username,
      password,
    });
    res.status(201).json(newMentor);
  } catch (err) {
    res.status(500).json({ error: "Failed to register mentor" });
  }
});

// searching for mentors by name
app.get("/mentors/search/:name", async (req, res) => {
  const { name } = req.params;
  try {
    const mentors = await mentorDAO.searchMentorByName(name);
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ error: "Failed to search for mentors" });
  }
});

// Article API Endpoints
app.get("/articles/recent", async (req, res) => {
  try {
    const articles = await articleDAO.getRecentArticles();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch recent articles" });
  }
});

app.get("/articles/category/:categoryId", async (req, res) => {
  const { categoryId } = req.params;
  try {
    const articles = await articleDAO.getArticlesByCategory(categoryId);
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch articles by category" });
  }
});

app.get("/articles/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const article = await articleDAO.getArticleById(id);
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch article" });
  }
});

app.post("/articles", async (req, res) => {
  const { preview, content, author, dateWritten, rating, categoryId } =
    req.body;
  if (!preview || !content || !author || !dateWritten || !categoryId) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    const newArticle = await articleDAO.addArticle({
      preview,
      content,
      author,
      dateWritten,
      rating,
      categoryId,
    });
    res.status(201).json(newArticle);
  } catch (err) {
    res.status(500).json({ error: "Failed to add article" });
  }
});

app.delete("/articles/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await articleDAO.deleteArticleById(id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to delete article" });
  }
});

// Article Review API Endpoints

app.post("/articles/:articleId/reviews", async (req, res) => {
  const { articleId } = req.params;
  const { studentId, text, rating } = req.body;

  if (!studentId || !text || !rating) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be between 1 and 5" });
  }

  try {
    const review = await articleReviewDAO.addArticleReview({
      studentId,
      articleId,
      text,
      rating,
    });
    res.status(201).json(review);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add article review" });
  }
});

app.get("/articles/:articleId/reviews", async (req, res) => {
  const { articleId } = req.params;

  if (!articleId) {
    return res.status(400).json({ error: "Article ID is required" });
  }

  try {
    const reviews = await articleReviewDAO.getArticleReviews(articleId);
    res.status(200).json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch article reviews" });
  }
});

// Category API Endpoints
app.get("/categories", async (req, res) => {
  try {
    const categories = await categoryDAO.getAllCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

app.post("/categories", async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Category name is required" });
  }
  try {
    const newCategory = await categoryDAO.addCategory(name);
    res.status(201).json(newCategory);
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT") {
      return res.status(400).json({ error: "Category already exists" });
    }
    res.status(500).json({ error: "Failed to add category" });
  }
});

app.delete("/categories/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await categoryDAO.deleteCategoryById(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json({ message: "Category deleted successfully", id });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete category" });
  }
});

// Initialize AuthRoutes
const authRouter = new AuthRoutes(app, passport);
authRouter.initRoutes();

// Initialize Mentor Routes
const mentorRouter = new MentorRoutes(app);
mentorRouter.initRoutes();

// Initialize Student Routes
const studentRouter = new StudentRouter(app);
studentRouter.initRoutes();

// Initialize Chat Routes
const chatRouter = new ChatRoutes(app);
chatRouter.initRoutes();

// Seed test users for development
async function seedTestUsers() {
  try {
    const students = await studentDAO.getAllStudents();
    if (!students || students.length === 0) {
      await studentDAO.addStudent({
        name: "Dev",
        surname: "Student",
        email: "dev.student@example.com",
        age: 22,
        city: "DevCity",
        country: "DevCountry",
        university: "DevUniversity",
        username: "student1",
        password: "pass123",
      });
      console.log(
        "Seed student created -> username: student1 , password: pass123"
      );
    }

    const mentors = await mentorDAO.getAllMentors();
    if (!mentors || mentors.length === 0) {
      await mentorDAO.addMentor({
        name: "Dev",
        surname: "Mentor",
        email: "dev.mentor@example.com",
        job: "Mentor",
        city: "DevCity",
        country: "DevCountry",
        username: "mentor1",
        password: "pass123",
      });
      console.log(
        "Seed mentor created  -> username: mentor1 , password: pass123"
      );
    }
  } catch (err) {
    console.error("Failed to seed users:", err);
  }
}

seedTestUsers();

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
