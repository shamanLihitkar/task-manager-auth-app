const Task = require("../models/task");
exports.loadSignup = (req, res) => {
  res.render("signup");
};

exports.loadLogin = (req, res) => {
  res.render("login");
};      

// exports.loadDashboard = (req, res) => {
//   console.log("dashboard route hit");
//   res.render("dashboard",{ user: req.user });
// };


exports.loadDashboard = async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });

  res.render("dashboard", {
    user: req.user,
    tasks
  });
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};