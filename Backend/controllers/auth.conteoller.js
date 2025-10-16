import { User } from "../models/user.model";
import bcrypt from "bcryptjs";
export const signup = async (req, res) => {
  const { email, password, name } = req.body;
  try {
    if (!email || !password || !nam) {
      throw new error("all fields are requires");
    }
    const userAlreadyExists = await User.findOne({ email });
    if (userAlreadyExists) {
      return res.status(400).json({ message: "user already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    //main create a user
    const user = new User({
      email,
      password: hashedPassword,
      name,
    });
    await user.save();
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
export const login = async (req, res) => {
  res.send("login Route");
};
export const logout = async (req, res) => {
  res.send("logout Route");
};
