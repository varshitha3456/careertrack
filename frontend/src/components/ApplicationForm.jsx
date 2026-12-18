import { useState } from "react";
import { X, Save, ScanText } from "lucide-react";
import toast from "react-hot-toast";

import extractSkills from "../utils/extractSkills.js";

const statuses = [
    "Saved",
    "Applied",
    "Assessment",
    "Interview",
    "Offer",
    "Rejected"
];

const jobTypes = [
    "Internship",
    "Full-time",
    "Internship + PPO"
];

const ApplicationForm = ({
    application,
    onClose,
    onSubmit,
    submitting
}) => {

    const [jobDescription, setJobDescription] = useState("");

    const [formData, setFormData] = useState({
        company: application?.company || "",
        position: application?.position || "",
        jobType: application?.jobType || "Full-time",
        status: application?.status || "Saved",
        requiredSkills: application?.requiredSkills?.join(", ") || "",
        appliedAt: application?.appliedAt?.slice(0, 10) || "",
        deadline: application?.deadline?.slice(0, 10) || "",
        url: application?.url || "",
        notes: application?.notes || ""
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleExtractSkills = () => {

        if (!jobDescription.trim()) {
            toast.error("Please paste the job description");
            return;
        }

        const extractedSkills = extractSkills(jobDescription);

        if (extractedSkills.length === 0) {
            toast.error("No recognized technical skills found");
            return;
        }

        if (extractedSkills.length > 50) {
            toast.error("More than 50 skills found. Please enter the main requirements manually.");
            return;
        }

        setFormData((prev) => ({
            ...prev,
            requiredSkills: extractedSkills.join(", ")
        }));

        toast.success(
            `${extractedSkills.length} technical skills extracted`
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.company.trim() ||
            !formData.position.trim()) {

            toast.error("Company and job position are required");
            return;
        }

        const skills = [
            ...new Set(
                formData.requiredSkills
                    .split(",")
                    .map((skill) => skill.trim().toLowerCase())
                    .filter(Boolean)
            )
        ];

        if (skills.length > 50) {
            toast.error("Maximum 50 required skills allowed");
            return;
        }

        if (skills.some((skill) => skill.length > 100)) {
            toast.error("Each skill must be within 100 characters");
            return;
        }

        if (
            formData.url.trim() &&
            !/^https?:\/\//i.test(formData.url.trim())
        ) {
            toast.error("Enter a valid HTTP or HTTPS job link");
            return;
        }

        const data = {
            ...formData,
            company: formData.company.trim(),
            position: formData.position.trim(),
            requiredSkills: skills,
            appliedAt: formData.appliedAt || null,
            deadline: formData.deadline || null,
            url: formData.url.trim(),
            notes: formData.notes.trim()
        };

        onSubmit(data);
    };

    return (
        <div className="modal-overlay">

            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="application-form-title"
            >

                <div className="modal-header">

                    <h2 id="application-form-title">
                        {application
                            ? "Edit Application"
                            : "Add New Application"}
                    </h2>

                    <button
                        type="button"
                        className="icon-button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close form"
                    >
                        <X size={24} />
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        {/* Company */}

                        <div className="form-group">

                            <label htmlFor="company">
                                Company *
                            </label>

                            <input
                                id="company"
                                className="form-control"
                                name="company"
                                placeholder="e.g. Frigga Cloud"
                                value={formData.company}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />

                        </div>

                        {/* Job Position */}

                        <div className="form-group">

                            <label htmlFor="position">
                                Job Position *
                            </label>

                            <input
                                id="position"
                                className="form-control"
                                name="position"
                                placeholder="e.g. Software Developer"
                                value={formData.position}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />

                        </div>

                        {/* Job Type */}

                        <div className="form-group">

                            <label htmlFor="jobType">
                                Job Type
                            </label>

                            <select
                                id="jobType"
                                className="form-control"
                                name="jobType"
                                value={formData.jobType}
                                onChange={handleChange}
                            >

                                {jobTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}

                            </select>

                        </div>

                        {/* Application Status */}

                        <div className="form-group">

                            <label htmlFor="status">
                                Application Status
                            </label>

                            <select
                                id="status"
                                className="form-control"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

                                {statuses.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}

                            </select>

                        </div>

                        {/* Applied Date */}

                        <div className="form-group">

                            <label htmlFor="appliedAt">
                                Applied Date
                            </label>

                            <input
                                id="appliedAt"
                                className="form-control"
                                type="date"
                                name="appliedAt"
                                value={formData.appliedAt}
                                onChange={handleChange}
                            />

                        </div>

                        {/* Deadline */}

                        <div className="form-group">

                            <label htmlFor="deadline">
                                Deadline
                            </label>

                            <input
                                id="deadline"
                                className="form-control"
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    {/* Job Description and Skill Extraction */}

                    <div className="job-description-section">

                        <div className="extraction-heading">

                            <ScanText size={22} />

                            <div>
                                <h3>Automatic Skill Extraction</h3>

                                <p>
                                    Identify technical skills from a
                                    company's job description.
                                </p>
                            </div>

                        </div>

                        <div className="form-group">

                            <label htmlFor="jobDescription">
                                Company Job Description
                            </label>

                            <textarea
                                id="jobDescription"
                                className="form-control"
                                rows={5}
                                maxLength={20000}
                                placeholder="Copy and paste the company's official job description here..."
                                value={jobDescription}
                                onChange={(e) =>
                                    setJobDescription(e.target.value)
                                }
                            />

                            <small className="muted">
                                Optional. Paste the job description
                                to automatically identify technical
                                skills mentioned in it.
                            </small>

                        </div>

                        <button
                            type="button"
                            className="btn-extract"
                            onClick={handleExtractSkills}
                            disabled={
                                !jobDescription.trim() ||
                                submitting
                            }
                        >

                            <ScanText size={18} />

                            Extract Technical Skills

                        </button>

                    </div>

                    {/* Required Skills */}

                    <div className="form-group">

                        <label htmlFor="requiredSkills">
                            Required Skills from Job Description
                        </label>

                        <input
                            id="requiredSkills"
                            className="form-control"
                            name="requiredSkills"
                            placeholder="React, Node.js, MongoDB, Docker"
                            value={formData.requiredSkills}
                            onChange={handleChange}
                        />

                        <small className="muted">
                            Review the extracted skills or manually
                            enter the company's requirements,
                            separated by commas.
                        </small>

                        {formData.requiredSkills.trim() && (

                            <div className="extracted-skills-preview">

                                {[
                                    ...new Set(
                                        formData.requiredSkills
                                            .split(",")
                                            .map((skill) =>
                                                skill.trim().toLowerCase()
                                            )
                                            .filter(Boolean)
                                    )
                                ].map((skill) => (

                                    <span
                                        className="extracted-skill-tag"
                                        key={skill}
                                    >
                                        {skill}
                                    </span>

                                ))}

                            </div>

                        )}

                    </div>

                    {/* Job Link */}

                    <div className="form-group">

                        <label htmlFor="url">
                            Job Application Link
                        </label>

                        <input
                            id="url"
                            className="form-control"
                            type="url"
                            name="url"
                            placeholder="https://company.com/careers"
                            value={formData.url}
                            onChange={handleChange}
                        />

                    </div>

                    {/* Notes */}

                    <div className="form-group">

                        <label htmlFor="notes">
                            Notes
                        </label>

                        <textarea
                            id="notes"
                            className="form-control"
                            name="notes"
                            rows={3}
                            maxLength={2000}
                            placeholder="Interview details, preparation topics..."
                            value={formData.notes}
                            onChange={handleChange}
                        />

                    </div>

                    {/* Form Buttons */}

                    <div className="modal-actions">

                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={submitting}
                        >

                            <Save size={18} />

                            {submitting
                                ? "Saving..."
                                : application
                                    ? "Update Application"
                                    : "Add Application"}

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default ApplicationForm;