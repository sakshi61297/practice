const express = require("express");
const router = express.Router();

const authController = require("./auth.controller");
const verificationController = require("./verification.Controller");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/verifyUser", verificationController.verifyUser);

module.exports = router;