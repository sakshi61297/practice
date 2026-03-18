const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../entities/users");
const verificationService = require("./verification.service");
const UserVerification = require("../../entities/userverification");


exports.registerUser = async (data) => {

  const { name, email, password, gender, age } = data;
  const existingUser = await User.findOne({
    where: { email }
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    gender,
    age
  }); 
  
  const otp = await verificationService.generateOTP(email, newUser.id);

  return {
    user: newUser,
    otp: otp
  };
}
exports.loginUser = async (data) => {
  const { email, password } = data;
  const user = await User.findOne({
    where: { email }
  });
  if (!user) {
    throw new Error("User not found");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid password");
  }
  const token = jwt.sign(
    { id: user.id, email: user.email },
    "secretkey",
    { expiresIn: "1d" }
  );
  return {
    user,
    token
  };
};