const Task = require("../models/task");

// ✅ Create Task
exports.createTask = async (req, res) => {
  const { title } = req.body;

  const task = new Task({
    title,
    userId: req.user.id
  });

  await task.save();

  res.redirect("/dashboard");
};

// ✅ Get All Tasks
// exports.getTasks = async (req, res) => {
//   const tasks = await Task.find({ userId: req.user.id });

//   return tasks;
// };

// ✅ Delete Task
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect("/dashboard");
};

// ✅ Toggle Complete
exports.toggleTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  task.completed = !task.completed;
  await task.save();

  res.redirect("/dashboard");
};