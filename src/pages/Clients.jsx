
import { useState } from "react";

import {
    Users,
    UserCheck,
    PauseCircle,
    Search,
    Plus,
    Mail,
    Phone,
    FolderKanban,
    Wallet
} from "lucide-react";

import { clientsData } from "../data/mockData";
import { StatusTag, EmptyState } from "../components/UIComponents";

export default function Clients() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [selectedClient, setSelectedClient] = useState(null);

    const filteredClients = clientsData.filter(client => {
        const matchesSearch =
            client.name.toLowerCase().includes(search.toLowerCase()) ||
            client.contact.toLowerCase().includes(search.toLowerCase()) ||
            client.industry.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || client.status === filter;

        return matchesSearch && matchesFilter;
    });

    const activeCount = clientsData.filter(
        c => c.status === "Active"
    ).length;

    const onHoldCount = clientsData.filter(
        c => c.status === "On hold"
    ).length;

    return (
        <div className="page clients-page">

            <div className="projects-heading">
                <div>
                    <div className="page-eyebrow">RELATIONSHIP MANAGEMENT</div>
                    <h1>Clients</h1>
                    <p className="page-description">
                        Manage client relationships and track business accounts.
                    </p>
                </div>

                <button
                    className="project-add-button"
                    onClick={() => alert("Client creation form coming next.")}
                >
                    <Plus size={16} />
                    Add client
                </button>
            </div>

            {/* Statistics */}

            <div className="project-stats">

                <div className="project-stat-card">
                    <Users size={20} />
                    <span>Total clients</span>
                    <h2>{clientsData.length}</h2>
                </div>

                <div className="project-stat-card">
                    <UserCheck size={20} />
                    <span>Active clients</span>
                    <h2>{activeCount}</h2>
                </div>

                <div className="project-stat-card">
                    <PauseCircle size={20} />
                    <span>On hold</span>
                    <h2>{onHoldCount}</h2>
                </div>

                <div className="project-stat-card">
                    <FolderKanban size={20} />
                    <span>Total projects</span>
                    <h2>
                        {clientsData.reduce((sum, c) => sum + c.projects, 0)}
                    </h2>
                </div>

            </div>

            {/* Client list */}

            <section className="project-management-card">

                <div className="project-list-heading">
                    <div>
                        <h2>All clients</h2>
                        <p>View client details and account information.</p>
                    </div>

                    <span>{filteredClients.length} clients</span>
                </div>

                <div className="project-controls">

                    <div className="project-search">
                        <Search size={17} />
                        <input
                            placeholder="Search clients, contacts or industries..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="All">All clients</option>
                        <option value="Active">Active</option>
                        <option value="On hold">On hold</option>
                    </select>

                </div>

                {filteredClients.length === 0 ? (

                    <EmptyState
                        title="No clients found"
                        description="Try a different search or filter."
                    />

                ) : (

                    <div className="projects-table-wrapper">

                        <table className="projects-table clients-table">

                            <thead>
                                <tr>
                                    <th>CLIENT</th>
                                    <th>CONTACT PERSON</th>
                                    <th>INDUSTRY</th>
                                    <th>PROJECTS</th>
                                    <th>REVENUE</th>
                                    <th>OUTSTANDING</th>
                                    <th>STATUS</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredClients.map(client => (

                                    <tr
                                        key={client.id}
                                        onClick={() => setSelectedClient(client)}
                                        className="client-table-row"
                                    >

                                        <td>
                                            <strong>{client.name}</strong>
                                            <small>{client.id}</small>
                                        </td>

                                        <td>
                                            <strong>{client.contact}</strong>
                                            <small>{client.email}</small>
                                        </td>

                                        <td>{client.industry}</td>

                                        <td>{client.projects}</td>

                                        <td>{client.revenue}</td>

                                        <td>
                                            <strong>{client.outstanding}</strong>
                                        </td>

                                        <td>
                                            <StatusTag status={client.status} />
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* Selected client details */}

            {selectedClient && (

                <section className="project-management-card client-detail-card">

                    <div className="project-list-heading">
                        <div>
                            <div className="page-eyebrow">CLIENT PROFILE</div>
                            <h2>{selectedClient.name}</h2>
                            <p>{selectedClient.industry}</p>
                        </div>

                        <button
                            className="client-close-button"
                            onClick={() => setSelectedClient(null)}
                        >
                            Close
                        </button>
                    </div>

                    <div className="client-detail-grid">

                        <div>
                            <Mail size={17} />
                            <span>{selectedClient.email}</span>
                        </div>

                        <div>
                            <Phone size={17} />
                            <span>{selectedClient.phone}</span>
                        </div>

                        <div>
                            <FolderKanban size={17} />
                            <span>{selectedClient.projects} active projects</span>
                        </div>

                        <div>
                            <Wallet size={17} />
                            <span>
                                Outstanding: {selectedClient.outstanding}
                            </span>
                        </div>

                    </div>

                </section>

            )}

        </div>
    );
}
