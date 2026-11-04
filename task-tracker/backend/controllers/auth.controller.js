// backend/controllers/auth.controller.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const normalizeEmail = (value = '') => String(value).trim().toLowerCase();

// ✅ Signup Controller
export const signup = async (req, res) => {
  try {
    const { name, password, country, avatar } = req.body;
    const email = normalizeEmail(req.body.email);

    if (!name?.trim() || !email || !password || !country?.trim()) {
      return res.status(400).json({ message: "Name, email, password, and country are required" });
    }
    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      return res.status(400).json({ message: "Password must be at least 8 characters and include a letter and number" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email,
      password: hashed,
      country: country.trim(),
      avatar: avatar || "" // ✅ store avatar if provided
    });

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(201).json({ message: "Signup Successful", token });
  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message });
  }
};


// ✅ Login Controller
export const login = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
    if (!emailPattern.test(email)) return res.status(400).json({ message: "Enter a valid email address" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Wrong Password" });

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: "Login Successful", token });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

// ✅ Google Login Controller
export const googleLogin = async (req, res) => {
  try {
    if (!process.env.FIREBASE_PROJECT_ID) {
      return res.status(503).json({ message: "Google login is not configured on the server" });
    }
    if (!req.body.idToken) {
      return res.status(400).json({ message: "Google identity token is required" });
    }
    if (!getApps().length) initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID });
    const profile = await getAuth().verifyIdToken(req.body.idToken);
    const email = normalizeEmail(profile.email);
    const name = profile.name || email.split('@')[0];
    const avatar = profile.picture || '';

    if (!email || !emailPattern.test(email) || !name?.trim()) return res.status(400).json({ message: "Valid Google profile details are required" });

    let user = await User.findOne({ email });

    if (!user) {
      const randomPassword = Math.random().toString(36).slice(-8);
      const hashed = await bcrypt.hash(randomPassword, 10);
      user = await User.create({
        name,
        email,
        password: hashed,
        avatar: avatar || '',
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    res.status(401).json({ message: "Google identity could not be verified", error: err.message });
  }
};
