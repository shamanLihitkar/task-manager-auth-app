const { loadSignup, loadLogin, loadDashboard, logout } = require("../controllers/viewController");
const authMiddleware = require("../middleware/authMiddleware");
const router = require("express").Router();

router.get("/signup",loadSignup);

router.get("/login", loadLogin);

router.get("/dashboard",authMiddleware, loadDashboard);

router.get("/logout",logout);

module.exports = router;