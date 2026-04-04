exports.loadSignup = (req, res) => {
  res.render("signup");
};

exports.loadLogin = (req, res) => {
  res.render("login");
};      

exports.loadDashboard = (req, res) => {
  console.log("dashboard route hit");
  res.render("dashboard",{ user: req.user });
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};