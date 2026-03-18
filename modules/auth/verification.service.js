const UserVerification = require("../../entities/userverification");

exports.generateOTP = async (email, userId) => {

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const expireAt = new Date(Date.now() + 5 * 60 * 1000);

  await UserVerification.create({
    user_id: userId,
    email: email,
    verification_code: otp,
    expire_at: expireAt,
    status: "pending"
  });

  return otp;
};


exports.verifyUser = async (data) => {

  const { user_id, verification_code } = data;

  const record = await UserVerification.findOne({
    where: {
      user_id,
      verification_code
    }
  });

  if (!record) {
    throw new Error("Invalid OTP");
  }

  if (record.expire_at < new Date()) {
    throw new Error("OTP expired");
  }

  record.status = "verified";
  await record.save();

  return record;
};