import mongoose from "mongoose";

const roundSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        type: {
            type: String,
            enum: [
                "Screening",
                "Assessment",
                "Assignment",
                "Technical Interview",
                "HR Interview",
                "Managerial Interview",
                "Group Discussion",
                "Other"
            ],
            default: "Assessment"
        },

        scheduledAt: {
            type: Date,
            default: null
        },

        deadline: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Scheduled",
                "In Progress",
                "Completed",
                "Cleared",
                "Not Cleared",
                "Cancelled"
            ],
            default: "Pending"
        },

        link: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },

        notes: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        }
    },
    { timestamps: true }
);

const statusHistorySchema = new mongoose.Schema(
    {
        previousStatus: {
            type: String,
            default: null
        },

        status: {
            type: String,
            required: true
        },

        changedAt: {
            type: Date,
            default: Date.now
        }
    },
    { _id: false }
);

const applicationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        company: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        position: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        companyDetails: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },

        location: {
            type: String,
            trim: true,
            maxlength: 150,
            default: ""
        },

        salary: {
            type: String,
            trim: true,
            maxlength: 100,
            default: ""
        },

        eligibility: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: ""
        },

        jobDescription: {
            type: String,
            maxlength: 20000,
            default: ""
        },

        jobType: {
            type: String,
            enum: [
                "Internship",
                "Full-time",
                "Internship + PPO"
            ],
            default: "Full-time"
        },

        status: {
            type: String,
            enum: [
                "Saved",
                "Applied",
                "Assessment",
                "Interview",
                "Offer",
                "Rejected"
            ],
            default: "Saved"
        },

        requiredSkills: {
            type: [String],
            default: []
        },

        appliedAt: {
            type: Date,
            default: null
        },

        deadline: {
            type: Date,
            default: null
        },

        url: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },

        notes: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },

        rounds: {
            type: [roundSchema],
            default: []
        },

        statusHistory: {
            type: [statusHistorySchema],
            default: []
        }
    },
    {
        timestamps: true,
        optimisticConcurrency: true
    }
);

applicationSchema.index({
    userId: 1,
    createdAt: -1
});

export default mongoose.model(
    "Application",
    applicationSchema
);