import mongoose from "mongoose";
import Application from "../models/Application.js";
import { calculateSkillGap } from "../utils/skillGap.js";
import { normalizeSkills } from "../utils/normalizeSkills.js";

const allowedFields = [
    "company",
    "position",
    "jobType",
    "status",
    "requiredSkills",
    "appliedAt",
    "deadline",
    "url",
    "notes"
];

// Extract only allowed application fields

const getApplicationData = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body, field)) {
            data[field] = body[field];
        }
    }

    return data;
};

// Validate required skills

const validSkills = (skills) => {
    return (
        Array.isArray(skills) &&
        skills.length <= 50 &&
        skills.every(
            skill =>
                typeof skill === "string" &&
                skill.trim().length > 0 &&
                skill.length <= 100
        )
    );
};

// Validate application input

const validateApplicationData = (data) => {
    const stringFields = [
        "company",
        "position",
        "jobType",
        "status",
        "url",
        "notes"
    ];

    for (const field of stringFields) {
        if (
            Object.hasOwn(data, field) &&
            typeof data[field] !== "string"
        ) {
            return `Invalid ${field}`;
        }
    }

    if (
        Object.hasOwn(data, "requiredSkills") &&
        !validSkills(data.requiredSkills)
    ) {
        return "Invalid required skills";
    }

    if (
        Object.hasOwn(data, "company") &&
        !data.company.trim()
    ) {
        return "Company name is required";
    }

    if (
        Object.hasOwn(data, "position") &&
        !data.position.trim()
    ) {
        return "Job position is required";
    }

    if (
        data.url &&
        !/^https?:\/\//i.test(data.url.trim())
    ) {
        return "Invalid job application URL";
    }

    return null;
};

// Handle database errors

const handleError = (error, res) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid application data"
        });
    }

    console.error("Application error:", error);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

// 1. Create application

export const createApplication = async (req, res) => {
    try {
        const data = getApplicationData(req.body || {});

        const validationError =
            validateApplicationData(data);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        if (!data.company?.trim() || !data.position?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Company and position are required"
            });
        }

        if (Object.hasOwn(data, "requiredSkills")) {
            data.requiredSkills = normalizeSkills(
                data.requiredSkills
            );
        }

        const application = await Application.create({
            ...data,
            userId: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Application added successfully",
            application
        });

    } catch (error) {
        return handleError(error, res);
    }
};

// 2. Get all applications

export const getApplications = async (req, res) => {
    try {
        const { search, status, jobType } = req.query;

        const filter = {
            userId: req.user._id
        };

        if (typeof status === "string" && status) {
            filter.status = status;
        }

        if (typeof jobType === "string" && jobType) {
            filter.jobType = jobType;
        }

        if (
            typeof search === "string" &&
            search.trim()
        ) {
            const escapedSearch = search
                .trim()
                .slice(0, 100)
                .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            const regex = new RegExp(
                escapedSearch,
                "i"
            );

            filter.$or = [
                { company: regex },
                { position: regex }
            ];
        }

        const applications = await Application
            .find(filter)
            .sort({ createdAt: -1 })
            .lean();

        const result = applications.map(application => ({
            ...application,

            skillGap: calculateSkillGap(
                req.user.skills,
                application.requiredSkills
            )
        }));

        return res.status(200).json({
            success: true,
            count: result.length,
            applications: result
        });

    } catch (error) {
        return handleError(error, res);
    }
};

// 3. Get a single application

export const getApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOne({
            _id: id,
            userId: req.user._id
        }).lean();

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,

            application: {
                ...application,

                skillGap: calculateSkillGap(
                    req.user.skills,
                    application.requiredSkills
                )
            }
        });

    } catch (error) {
        return handleError(error, res);
    }
};

// 4. Update application

export const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const data = getApplicationData(req.body || {});

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided for update"
            });
        }

        const validationError =
            validateApplicationData(data);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        if (Object.hasOwn(data, "requiredSkills")) {
            data.requiredSkills = normalizeSkills(
                data.requiredSkills
            );
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: id,
                userId: req.user._id
            },
            {
                $set: data
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        return handleError(error, res);
    }
};

// 5. Delete application

export const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            userId: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });

    } catch (error) {
        return handleError(error, res);
    }
};