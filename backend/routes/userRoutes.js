import express from "express";

import { updateSkills } from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.patch("/skills", protect, updateSkills);

export default router;