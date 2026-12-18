import { useEffect, useState, useCallback } from "react";
import {
    Plus,
    Search,
    ClipboardList,
    RefreshCw
} from "lucide-react";

import toast from "react-hot-toast";

import api from "../api/axios.js";
import ApplicationForm from "../components/ApplicationForm.jsx";
import ApplicationCard from "../components/ApplicationCard.jsx";

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [jobType, setJobType] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingApplication, setEditingApplication] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const fetchApplications = useCallback(async (signal) => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/applications", {
                params: {
                    search: search.trim(),
                    status,
                    jobType
                },
                signal
            });

            if (!signal?.aborted) {
                setApplications(response.data.applications);
            }

        } catch (error) {
            if (signal?.aborted) return;

            setError(
                error.response?.data?.message ||
                "Failed to load applications"
            );

        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, [search, status, jobType]);

    useEffect(() => {
        const controller = new AbortController();

        const timer = setTimeout(() => {
            fetchApplications(controller.signal);
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [fetchApplications]);

    const openAddForm = () => {
        setEditingApplication(null);
        setShowForm(true);
    };

    const openEditForm = (application) => {
        setEditingApplication(application);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingApplication(null);
    };

    const handleSubmit = async (data) => {
        setSubmitting(true);

        try {
            if (editingApplication) {
                await api.patch(
                    `/applications/${editingApplication._id}`,
                    data
                );

                toast.success("Application updated successfully");

            } else {
                await api.post("/applications", data);

                toast.success("Application added successfully");
            }

            closeForm();
            await fetchApplications();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to save application"
            );

        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (application) => {
        const confirmed = window.confirm(
            `Delete your application for ${application.company}?`
        );

        if (!confirmed) return;

        try {
            await api.delete(`/applications/${application._id}`);

            toast.success("Application deleted successfully");

            await fetchApplications();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete application"
            );
        }
    };

    const clearFilters = () => {
        setSearch("");
        setStatus("");
        setJobType("");
    };

    return (
        <div>

            <div className="page-heading heading-with-action">
                <div>
                    <h1>Job Applications</h1>
                    <p>Track and manage your career opportunities.</p>
                </div>

                <button
                    className="btn-primary"
                    onClick={openAddForm}
                >
                    <Plus size={20} />
                    Add Application
                </button>
            </div>

            <div className="filter-bar">

                <div className="search-box">
                    <Search size={20} />

                    <input
                        placeholder="Search company or position..."
                        aria-label="Search applications"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    className="form-control"
                    aria-label="Filter by status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    <option>Saved</option>
                    <option>Applied</option>
                    <option>Assessment</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Rejected</option>
                </select>

                <select
                    className="form-control"
                    aria-label="Filter by job type"
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                >
                    <option value="">All Job Types</option>
                    <option>Internship</option>
                    <option>Full-time</option>
                    <option>Internship + PPO</option>
                </select>

                <button
                    className="btn-secondary"
                    onClick={clearFilters}
                >
                    Clear
                </button>

            </div>

            {loading ? (
                <div className="content-loading">
                    <div className="spinner"></div>
                    <p>Loading applications...</p>
                </div>

            ) : error ? (
                <div className="empty-state">
                    <h3>{error}</h3>

                    <button
                        className="btn-primary"
                        onClick={() => fetchApplications()}
                    >
                        <RefreshCw size={17} />
                        Retry
                    </button>
                </div>

            ) : applications.length === 0 ? (
                <div className="empty-state">
                    <ClipboardList size={48} />

                    <h3>No applications found</h3>

                    <p>
                        {search || status || jobType
                            ? "Try changing your search or filters."
                            : "Add your first job application to get started."}
                    </p>

                    <button
                        className="btn-primary"
                        onClick={search || status || jobType
                            ? clearFilters
                            : openAddForm}
                    >
                        {search || status || jobType
                            ? "Clear Filters"
                            : "Add Application"}
                    </button>
                </div>

            ) : (
                <>
                    <p className="result-count">
                        {applications.length} application(s) found
                    </p>

                    <div className="applications-grid">
                        {applications.map((application) => (
                            <ApplicationCard
                                key={application._id}
                                application={application}
                                onEdit={openEditForm}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                </>
            )}

            {showForm && (
                <ApplicationForm
                    application={editingApplication}
                    onClose={closeForm}
                    onSubmit={handleSubmit}
                    submitting={submitting}
                />
            )}

        </div>
    );
};

export default Applications;