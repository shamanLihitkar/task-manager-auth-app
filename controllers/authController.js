const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// Signup
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    password: hashedPassword
  });

  await user.save();

  res.redirect("/login");
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.send("Wrong password");

  // Generate Token
  const token = jwt.sign(
    { id: user._id, name: user.name  },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  // 👉 For now: show token in browser
  res.cookie("token", token);

  res.redirect("/dashboard")
  // res.send(`
  //   <h3>Login Successful</h3>
  
  //   <p>Your Token:</p>
  //   <textarea rows="5" cols="60">${token}</textarea>
  //   <br><br>
  //   <a href="/dashboard">Go to Dashboard</a>
  // `);
};