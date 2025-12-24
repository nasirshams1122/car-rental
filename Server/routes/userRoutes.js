import express from "express";
import { registerUser, loginUser } from "../controllers/userController.js";

const userRoutes = express.Router();

// Register user
userRoutes.post("/register", registerUser);

// Login user
userRoutes.post("/login", loginUser);

export default userRoutes;
