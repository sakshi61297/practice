const authService = require("./auth.service");

exports.register = async (req, res) => {
  try {

    const result = await authService.registerUser(req.body);

    res.status(201).json({
      message: "User registered successfully",
      data: {
        user: result.user,
        otp: result.otp
      }
    });

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }
};
exports.login = async (req, res) => {
  try {
      const result = await authService.loginUser(req.body);
      res.status(200).json({
      message: "Login successful",
      token: result.token,
      user: result.user
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });

  }
};