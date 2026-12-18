import express from "express";

import {
    createApplication,
    getApplications,
    getApplication,
    updateApplication,
    deleteApplication
} from "../controllers/applicationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createApplication);

router.get("/", getApplications);

router.get("/:id", getApplication);

router.patch("/:id", updateApplication);

router.delete("/:id", deleteApplication);

export default router;