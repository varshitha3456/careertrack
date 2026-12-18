import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BriefcaseBusiness,
    Send,
    Users,
    Trophy,
    Building2,
    ArrowRight,
    Plus,
    RefreshCw
} from "lucide-react";

import api from "../api/axios.js";
import { useAuth } from "../context/useAuth.js";

const statuses = [
    { name: "Saved", color: "#94a3b8" },
    { name: "Applied", color: "#2563eb" },
    { name: "Assessment", color: "#d97706" },
    { name: "Interview", color: "#9333ea" },
    { name: "Offer", color: "#16a34a" },
    { name: "Rejected", color: "#dc2626" }
];

const Dashboard = () => {
    const { user } = useAuth();

    const [stats, setStats] = useState({
        total: 0,
        Saved: 0,
        Applied: 0,
        Assessment: 0,
        Interview: 0,
        Offer: 0,
        Rejected: 0
    });

    const [recentApplications, setRecentApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchDashboard = async () => {
            setLoading(true);
            setError("");

            try {
                const [statsResponse, applicationsResponse] =
                    await Promise.all([
                        api.get("/dashboard/stats", {
                            signal: controller.signal
                        }),
                        api.get("/applications", {
                            signal: controller.signal
                        })
                    ]);

                if (controller.signal.aborted) return;

                setStats(statsResponse.data.stats);

                setRecentApplications(
                    applicationsResponse.data.applications.slice(0, 5)
                );

            } catch (error) {
                if (controller.signal.aborted) return;

                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard"
                );

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchDashboard();

        return () => controller.abort();

    }, [retry]);

    const statCards = [
        {
            title: "Total Applications",
            value: stats.total,
            icon: BriefcaseBusiness,
            color: "blue"
        },
        {
            title: "Applied",
            value: stats.Applied,
            icon: Send,
            color: "indigo"
        },
        {
            title: "Interviews",
            value: stats.Interview,
            icon: Users,
            color: "purple"
        },
        {
            title: "Offers",
            value: stats.Offer,
            icon: Trophy,
            color: "green"
        }
    ];

    if (loading) {
        return (
            <div className="content-loading">
                <div className="spinner"></div>
                <p>Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="empty-state">
                <h3>{error}</h3>

                <button
                    className="btn-primary"
                    onClick={() => setRetry((prev) => prev + 1)}
                >
                    <RefreshCw size={18} />
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div>

            <div className="page-heading heading-with-action">

                <div>
                    <h1>Welcome back, {user?.name?.split(" ")[0]}!</h1>

                    <p>
                        Here's an overview of your career journey.
                    </p>
                </div>

                <Link to="/applications" className="btn-primary">
                    <Plus size={18} />
                    Manage Applications
                </Link>

            </div>

            <div className="stats-grid">

                {statCards.map(({ title, value, icon: Icon, color }) => (
                    <div className="stat-card" key={title}>

                        <div className={`stat-icon stat-${color}`}>
                            <Icon size={23} />
                        </div>

                        <p>{title}</p>

                        <h2>{value}</h2>

                    </div>
                ))}

            </div>

            <div className="dashboard-grid">

                <section className="panel">

                    <h2>Application Status Overview</h2>

                    <p className="muted">
                        Distribution of your job applications
                    </p>

                    <div className="status-overview">

                        {statuses.map(({ name, color }) => {
                            const count = stats[name] || 0;

                            const percentage = stats.total
                                ? (count / stats.total) * 100
                                : 0;

                            return (
                                <div className="overview-item" key={name}>

                                    <div className="overview-label">
                                        <span>{name}</span>
                                        <strong>{count}</strong>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${percentage}%`,
                                                backgroundColor: color
                                            }}
                                        />
                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </section>

                <section className="panel">

                    <div className="panel-heading">
                        <h2>Recent Applications</h2>

                        <Link to="/applications" className="view-all">
                            View all
                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    {recentApplications.length === 0 ? (
                        <div className="empty-recent">
                            <BriefcaseBusiness size={35} />
                            <p>No applications added yet.</p>

                            <Link to="/applications">
                                Add your first application
                            </Link>
                        </div>

                    ) : (
                        <div className="recent-list">

                            {recentApplications.map((application) => (
                                <div
                                    className="recent-item"
                                    key={application._id}
                                >

                                    <div className="company-icon">
                                        <Building2 size={20} />
                                    </div>

                                    <div className="recent-details">
                                        <strong>
                                            {application.company}
                                        </strong>

                                        <span>
                                            {application.position}
                                        </span>
                                    </div>

                                    <span
                                        className={`status-badge status-${application.status.toLowerCase()}`}
                                    >
                                        {application.status}
                                    </span>

                                </div>
                            ))}

                        </div>
                    )}

                </section>

            </div>

            <section className="panel dashboard-tip">

                <div>
                    <h2>Improve Your Skill Match</h2>

                    <p className="muted">
                        Keep your technical skills updated to identify
                        skill gaps and prepare for job opportunities.
                    </p>
                </div>

                <Link to="/profile" className="btn-secondary">
                    Update My Skills
                    <ArrowRight size={17} />
                </Link>

            </section>

        </div>
    );
};

export default Dashboard;