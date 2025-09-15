import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import { getToken } from "../config/token.js";

export const signUp = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    //Check is user has entered all fields
    if (!name || !username || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    // Check if the username already exists
    const existingUserName = await User.findOne({ username });
    if (existingUserName) {
      return res.status(400).json({ message: "Username is already in use" });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10); // 10 shows number of rounds the password is randomized
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a new user
    const newUser = new User({
      name,
      username,
      password: hashedPassword
    });

    await newUser.save();

    const token = await getToken(newUser._id);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: true,
      maxAge: 30 * 24 * 60 * 60 * 1000
    });
    res.status(201).json({ message: "User created successfully", user: newUser, token: token });
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



export const signIn = async (req, res) => {
  //username and password
  //verify if user exists
  //bcrypt compare password
  //allow user to login

  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields required" })
    }

    const user = await User.findOne({ username })

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const token = await getToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: true,
      maxAge: 30 * 24 * 60 * 60 * 1000
    });
    res.status(200).json({ message: "Login successful", user, token })

  } catch (err) {

    console.error("Error during signin:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}
