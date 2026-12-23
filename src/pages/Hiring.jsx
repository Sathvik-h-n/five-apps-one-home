
import { useState } from "react";

import {
    Users,
    UserCheck,
    CalendarCheck,
    Award,
    Search,
    Plus,
    Mail,
    BriefcaseBusiness,
    CalendarDays
} from "lucide-react";

import { candidatesData } from "../data/mockData";

import {
    StatusTag,
    EmptyState
} from "../components/UIComponents";

export default function Hiring() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [selectedCandidate, setSelectedCandidate] = useState(null);

    const candidates = candidatesData;

    const filteredCandidates = candidates.filter(candidate => {
        const matchesSearch =
            candidate.name.toLowerCase().includes(search.toLowerCase()) ||
            candidate.role.toLowerCase().includes(search.toLowerCase()) ||
            candidate.email.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || candidate.stage === filter;

        return matchesSearch && matchesFilter;
    });

    const interviews = candidates.filter(
        c => c.stage === "Interview"
    ).length;

    const shortlisted = candidates.filter(
        c => c.stage === "Shortlisted"
    ).length;

    const offers = candidates.filter(
        c => c.stage === "Offer"
    ).length;

    return (
        <div className="page hiring-page">

            <div className="projects-heading">
                <div>
                    <div className="page-eyebrow">TALENT MANAGEMENT</div>
                    <h1>Hiring</h1>
                    <p className="page-description">
                        Manage candidates, interviews and recruitment progress.
                    </p>
                </div>

                <button
                    className="project-add-button"
                    onClick={() => alert("Candidate creation form coming next.")}
                >
                    <Plus size={16} />
                    Add candidate
                </button>
            </div>

            {/* Statistics */}

            <div className="project-stats">

                <div className="project-stat-card">
                    <Users size={20} />
                    <span>Total candidates</span>
                    <h2>{candidates.length}</h2>
                </div>

                <div className="project-stat-card">
                    <UserCheck size={20} />
                    <span>Shortlisted</span>
                    <h2>{shortlisted}</h2>
                </div>

                <div className="project-stat-card">
                    <CalendarCheck size={20} />
                    <span>Interviews scheduled</span>
                    <h2>{interviews}</h2>
                </div>

                <div className="project-stat-card">
                    <Award size={20} />
                    <span>Offers made</span>
                    <h2>{offers}</h2>
                </div>

            </div>

            {/* Candidate list */}

            <section className="project-management-card">

                <div className="project-list-heading">
                    <div>
                        <h2>All candidates</h2>
                        <p>Track candidates throughout the hiring process.</p>
                    </div>

                    <span>{filteredCandidates.length} candidates</span>
                </div>

                <div className="project-controls">

                    <div className="project-search">
                        <Search size={17} />

                        <input
                            placeholder="Search candidates, roles or email..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="All">All stages</option>
                        <option value="Applied">Applied</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                </div>

                {filteredCandidates.length === 0 ? (

                    <EmptyState
                        title="No candidates found"
                        description="Try another search or recruitment stage."
                    />

                ) : (

                    <div className="projects-table-wrapper">

                        <table className="projects-table hiring-table">

                            <thead>
                                <tr>
                                    <th>CANDIDATE</th>
                                    <th>POSITION</th>
                                    <th>EXPERIENCE</th>
                                    <th>STAGE</th>
                                    <th>INTERVIEW DATE</th>
                                    <th>RECRUITER</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredCandidates.map(candidate => (

                                    <tr
                                        key={candidate.id}
                                        className="candidate-row"
                                        onClick={() => setSelectedCandidate(candidate)}
                                    >

                                        <td>
                                            <strong>{candidate.name}</strong>
                                            <small>{candidate.id}</small>
                                        </td>

                                        <td>{candidate.role}</td>

                                        <td>{candidate.experience}</td>

                                        <td>
                                            <StatusTag status={candidate.stage} />
                                        </td>

                                        <td>
                                            <span className="project-due">
                                                <CalendarDays size={13} />
                                                {candidate.interviewDate}
                                            </span>
                                        </td>

                                        <td>{candidate.recruiter}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* Candidate details */}

            {selectedCandidate && (

                <section className="project-management-card candidate-detail-card">

                    <div className="project-list-heading">

                        <div>
                            <div className="page-eyebrow">CANDIDATE PROFILE</div>
                            <h2>{selectedCandidate.name}</h2>
                            <p>{selectedCandidate.id}</p>
                        </div>

                        <button
                            className="client-close-button"
                            onClick={() => setSelectedCandidate(null)}
                        >
                            Close
                        </button>

                    </div>

                    <div className="client-detail-grid">

                        <div>
                            <BriefcaseBusiness size={17} />
                            <span>{selectedCandidate.role}</span>
                        </div>

                        <div>
                            <Mail size={17} />
                            <span>{selectedCandidate.email}</span>
                        </div>

                        <div>
                            <CalendarDays size={17} />
                            <span>{selectedCandidate.interviewDate}</span>
                        </div>

                        <div>
                            <UserCheck size={17} />
                            <span>Recruiter: {selectedCandidate.recruiter}</span>
                        </div>

                    </div>

                </section>

            )}

        </div>
    );
}
