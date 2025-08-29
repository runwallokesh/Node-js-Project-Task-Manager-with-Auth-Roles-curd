const Todo = require("../models/Todo");

exports.createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    description: req.body.description,
    user: req.user.id
  });
  res.json(todo);
};

exports.getMyTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
};

exports.getAllTodos = async (req, res) => {
  const todos = await Todo.find().populate("user", "name email");
  res.json(todos);
};

exports.updateTodo = async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
