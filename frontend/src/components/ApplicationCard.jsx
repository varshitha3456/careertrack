import {
    Building2,
    CalendarDays,
    Pencil,
    Trash2,
    ExternalLink,
    BriefcaseBusiness
} from "lucide-react";

const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    });
};

const ApplicationCard = ({
    application,
    onEdit,
    onDelete
}) => {
    const skillGap = application.skillGap;
    const match = skillGap?.matchPercentage;

    const safeUrl = /^https?:\/\//i.test(application.url || "")
        ? application.url
        : null;

    return (
        <article className="application-card">

            <div className="application-header">

                <div className="company-icon">
                    <Building2 size={24} />
                </div>

                <div className="company-details">
                    <h3>{application.company}</h3>
                    <p>{application.position}</p>
                </div>

                <span
                    className={`status-badge status-${application.status.toLowerCase()}`}
                >
                    {application.status}
                </span>

            </div>

            <div className="application-meta">
                <span>
                    <BriefcaseBusiness size={16} />
                    {application.jobType}
                </span>

                <span>
                    <CalendarDays size={16} />
                    Applied: {formatDate(application.appliedAt)}
                </span>

                <span>
                    <CalendarDays size={16} />
                    Deadline: {formatDate(application.deadline)}
                </span>
            </div>

            <div className="application-section">
                <h4>Required Skills</h4>

                <div className="skill-list">
                    {application.requiredSkills?.length > 0
                        ? application.requiredSkills.map((skill, index) => (
                            <span
                                className="skill-tag neutral-tag"
                                key={`${skill}-${index}`}
                            >
                                {skill}
                            </span>
                        ))
                        : <span className="muted">Not specified</span>}
                </div>
            </div>

            <div className="skill-gap-section">

                <div className="match-heading">
                    <h4>Skill Match</h4>

                    <strong>
                        {match == null ? "N/A" : `${match}%`}
                    </strong>
                </div>

                {match != null ? (
                    <>
                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: `${match}%` }}
                            />
                        </div>

                        <div className="gap-group">
                            <span className="gap-label">
                                Matched Skills
                            </span>

                            <div className="skill-list">
                                {skillGap.matchedSkills.length > 0
                                    ? skillGap.matchedSkills.map((skill) => (
                                        <span
                                            className="skill-tag matched-tag"
                                            key={skill}
                                        >
                                            {skill}
                                        </span>
                                    ))
                                    : <span className="muted">None</span>}
                            </div>
                        </div>

                        <div className="gap-group">
                            <span className="gap-label">
                                Skills to Learn
                            </span>

                            <div className="skill-list">
                                {skillGap.missingSkills.length > 0
                                    ? skillGap.missingSkills.map((skill) => (
                                        <span
                                            className="skill-tag missing-tag"
                                            key={skill}
                                        >
                                            {skill}
                                        </span>
                                    ))
                                    : (
                                        <span className="matched-tag skill-tag">
                                            All skills matched
                                        </span>
                                    )}
                            </div>
                        </div>
                    </>
                ) : (
                    <p className="muted">
                        Add required skills to calculate your match.
                    </p>
                )}

            </div>

            {application.notes && (
                <div className="application-section">
                    <h4>Notes</h4>
                    <p className="application-notes">
                        {application.notes}
                    </p>
                </div>
            )}

            <div className="application-footer">

                {safeUrl && (
                    <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="job-link"
                    >
                        <ExternalLink size={16} />
                        Job Link
                    </a>
                )}

                <div className="card-actions">

                    <button
                        className="btn-secondary"
                        onClick={() => onEdit(application)}
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        className="btn-danger"
                        onClick={() => onDelete(application)}
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>

                </div>

            </div>

        </article>
    );
};

export default ApplicationCard;