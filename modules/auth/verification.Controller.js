const verificationService = require("./verification.service");

exports.verifyUser = async (req, res) => {

  try {
    const result = await verificationService.verifyUser(req.body);
    res.status(200).json({
      message: "User verified successfully",
      data: result
    });

  } catch (error) {

    res.status(400).json({
      message: error.message
    });
  }
};