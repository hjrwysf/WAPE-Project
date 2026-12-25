
const express = require("express");
const router = express.Router();

const {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.get("/", getMovies);
router.get("/:id", getMovie);

// Protected routes
router.post("/", authMiddleware, createMovie);
router.put("/:id", authMiddleware, updateMovie);
router.delete("/:id", authMiddleware, deleteMovie);

module.exports = router;
