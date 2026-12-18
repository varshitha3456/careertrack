import { useState } from "react";
import { UserRound, Mail, Plus, X, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth.js";

const Profile = () => {
    const { user, updateSkills } = useAuth();

    const [skills, setSkills] = useState(user?.skills || []);
    const [newSkill, setNewSkill] = useState("");
    const [saving, setSaving] = useState(false);

    const addSkill = () => {
        const skill = newSkill.trim().toLowerCase();

        if (!skill) return;

        if (skills.includes(skill)) {
            toast.error("Skill already exists");
            return;
        }

        if (skills.length >= 50 || skill.length > 100) {
            toast.error("Skill limit exceeded");
            return;
        }

        setSkills([...skills, skill]);
        setNewSkill("");
    };

    const removeSkill = (skill) => {
        setSkills(skills.filter((item) => item !== skill));
    };

    const handleSave = async () => {
        setSaving(true);

        try {
            await updateSkills(skills);
            toast.success("Skills updated successfully");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update skills"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <div className="page-heading">
                <h1>My Profile & Skills</h1>
                <p>Manage your personal information and technical skills.</p>
            </div>

            <div className="profile-grid">

                <section className="panel">
                    <h2>Personal Information</h2>

                    <div className="profile-avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <div className="profile-info">
                        <UserRound size={20} />
                        <div>
                            <span>Full name</span>
                            <strong>{user?.name}</strong>
                        </div>
                    </div>

                    <div className="profile-info">
                        <Mail size={20} />
                        <div>
                            <span>Email address</span>
                            <strong>{user?.email}</strong>
                        </div>
                    </div>
                </section>

                <section className="panel">
                    <h2>Technical Skills</h2>

                    <p className="muted">
                        Add your skills to compare them with job requirements.
                    </p>

                    <form
                        className="skill-input-row"
                        onSubmit={(e) => {
                            e.preventDefault();
                            addSkill();
                        }}
                    >
                        <input
                            className="form-control"
                            placeholder="e.g. React, Java, MongoDB"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            maxLength={100}
                        />

                        <button className="btn-primary" type="submit">
                            <Plus size={18} />
                            Add
                        </button>
                    </form>

                    <div className="skill-list">
                        {skills.length === 0 && (
                            <p className="muted">No skills added yet.</p>
                        )}

                        {skills.map((skill) => (
                            <span className="skill-tag" key={skill}>
                                {skill}

                                <button
                                    type="button"
                                    className="icon-button"
                                    aria-label={`Remove ${skill}`}
                                    onClick={() => removeSkill(skill)}
                                >
                                    <X size={15} />
                                </button>
                            </span>
                        ))}
                    </div>

                    <p className="muted skill-count">
                        {skills.length} skills added
                    </p>

                    <button
                        className="btn-primary"
                        onClick={handleSave}
                        disabled={saving}
                    >
                        <Save size={18} />
                        {saving ? "Saving..." : "Save Skills"}
                    </button>
                </section>

            </div>
        </div>
    );
};

export default Profile;