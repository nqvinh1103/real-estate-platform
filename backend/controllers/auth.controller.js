import User from "../models/User";
import sendEmail from "../utils/sendEmail";

// Register
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const emailExist = await User.findOne({ email });

    if (emailExist) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const verificationToken = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();

    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role,
      isApproved: role === "seller" ? false : true,
      verificationToken,
    });

    try {
      await sendEmail({
        email,
        subject: "Verify Your Email - Real Estate Platform",
        message: `<p>Your email verification code is: <strong>${verificationToken}</strong></p><p>Please enter this code on the verification page to activate your account</p>`,
      });
    } catch (emailError) {
      console.error("Failed to send verification email", emailError);
    }

    res.status(200).json({
      message:
        "User registered. Please check your email for the verification code",
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
