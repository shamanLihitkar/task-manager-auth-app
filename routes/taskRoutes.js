const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  createTask,
  deleteTask,
  toggleTask
} = require("../controllers/taskController");

// Create Task
router.post("/add", authMiddleware, createTask);

// Delete Task
router.get("/delete/:id", authMiddleware, deleteTask);

// Toggle Task
router.get("/toggle/:id", authMiddleware, toggleTask);

module.exports = router;