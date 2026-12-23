
import { useState } from "react";
import {
    FolderKanban,
    CheckCircle2,
    Clock3,
    AlertTriangle,
    Search,
    CalendarDays,
    Plus
} from "lucide-react";

import { projectsData } from "../data/mockData";
import {
    StatusTag,
    EmptyState
} from "../components/UIComponents";

export default function Projects() {
    const [projects] = useState(projectsData);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const filteredProjects = projects.filter(project => {
        const matchesSearch =
            project.name.toLowerCase().includes(search.toLowerCase()) ||
            project.client.toLowerCase().includes(search.toLowerCase()) ||
            project.owner.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || project.status === filter;

        return matchesSearch && matchesFilter;
    });

    const completed = projects.filter(
        p => p.status === "Completed"
    ).length;

    const inProgress = projects.filter(
        p => p.status === "In progress"
    ).length;

    const blocked = projects.filter(
        p => p.status === "Blocked"
    ).length;

    return (
        <div className="page projects-page">

            <div className="projects-heading">
                <div>
                    <div className="page-eyebrow">WORK MANAGEMENT</div>
                    <h1>Projects</h1>
                    <p className="page-description">
                        Manage projects, monitor progress and track deadlines.
                    </p>
                </div>

                <button
                    className="project-add-button"
                    onClick={() =>
                        alert("Project creation can be connected to a project form.")
                    }
                >
                    <Plus size={16} />
                    New project
                </button>
            </div>

            {/* Summary cards */}

            <div className="project-stats">

                <div className="project-stat-card">
                    <FolderKanban size={20} />
                    <span>Total projects</span>
                    <h2>{projects.length}</h2>
                </div>

                <div className="project-stat-card">
                    <Clock3 size={20} />
                    <span>In progress</span>
                    <h2>{inProgress}</h2>
                </div>

                <div className="project-stat-card">
                    <CheckCircle2 size={20} />
                    <span>Completed</span>
                    <h2>{completed}</h2>
                </div>

                <div className="project-stat-card">
                    <AlertTriangle size={20} />
                    <span>Blocked</span>
                    <h2>{blocked}</h2>
                </div>

            </div>

            {/* Project list */}

            <section className="project-management-card">

                <div className="project-list-heading">
                    <div>
                        <h2>All projects</h2>
                        <p>View and manage your active work.</p>
                    </div>
                    <span>{filteredProjects.length} projects</span>
                </div>

                <div className="project-controls">

                    <div className="project-search">
                        <Search size={17} />
                        <input
                            type="text"
                            placeholder="Search projects, clients or owners..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="All">All statuses</option>
                        <option value="In progress">In progress</option>
                        <option value="Client review">Client review</option>
                        <option value="Completed">Completed</option>
                        <option value="Blocked">Blocked</option>
                    </select>

                </div>

                {filteredProjects.length === 0 ? (

                    <EmptyState
                        title="No projects found"
                        description="Try another search or change the status filter."
                    />

                ) : (

                    <div className="projects-table-wrapper">
                        <table className="projects-table">

                            <thead>
                                <tr>
                                    <th>PROJECT</th>
                                    <th>CLIENT</th>
                                    <th>PROGRESS</th>
                                    <th>STATUS</th>
                                    <th>OWNER</th>
                                    <th>DUE DATE</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredProjects.map(project => (

                                    <tr key={project.id}>

                                        <td>
                                            <strong>{project.name}</strong>
                                            <small>{project.id}</small>
                                        </td>

                                        <td>{project.client}</td>

                                        <td>
                                            <div className="project-table-progress">
                                                <div className="progress-label">
                                                    <strong>{project.progress}%</strong>
                                                </div>

                                                <div className="progress-track">
                                                    <div
                                                        className="progress-fill"
                                                        style={{
                                                            width: `${project.progress}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <StatusTag status={project.status} />
                                        </td>

                                        <td>{project.owner}</td>

                                        <td>
                                            <span className="project-due">
                                                <CalendarDays size={13} />
                                                {project.dueDate}
                                            </span>
                                        </td>

                                    </tr>

                                ))}
                            </tbody>

                        </table>
                    </div>

                )}

            </section>

        </div>
    );
}
