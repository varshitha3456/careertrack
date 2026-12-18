import User from "../models/User.js";
import { normalizeSkills } from "../utils/normalizeSkills.js";

export const updateSkills = async (req, res) => {
    try {
        const { skills } = req.body || {};

        if (!Array.isArray(skills)) {
            return res.status(400).json({
                success: false,
                message: "Skills must be an array"
            });
        }

        if (skills.length > 50) {
            return res.status(400).json({
                success: false,
                message: "Maximum 50 skills are allowed"
            });
        }

        const invalidSkill = skills.some(
            skill =>
                typeof skill !== "string" ||
                !skill.trim() ||
                skill.length > 100
        );

        if (invalidSkill) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill provided"
            });
        }

        const normalizedSkills = normalizeSkills(skills);

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                $set: {
                    skills: normalizedSkills
                }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Skills updated successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                skills: user.skills
            }
        });

    } catch (error) {
        console.error("Update skills error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};