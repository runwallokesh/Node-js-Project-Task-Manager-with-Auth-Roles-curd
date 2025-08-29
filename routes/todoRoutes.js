const express = require("express");
const router = express.Router();
const {
  createTodo,
  getMyTodos,
  getAllTodos,
  updateTodo,
  deleteTodo
} = require("../controllers/todoController");

const protect = require("../middleware/auth");
const roleCheck = require("../middleware/roleCheck");

router.post("/", protect, createTodo);
router.get("/me", protect, getMyTodos);
router.get("/all", protect, roleCheck("admin"), getAllTodos);
router.put("/:id", protect, updateTodo);
router.delete("/:id", protect, deleteTodo);

module.exports = router;
