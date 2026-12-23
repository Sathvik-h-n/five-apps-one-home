
import { useState } from "react";

import {
    TrendingUp,
    Target,
    Trophy,
    XCircle,
    Search,
    Plus,
    CalendarDays,
    IndianRupee
} from "lucide-react";

import { salesData } from "../data/mockData";

import {
    StatusTag,
    EmptyState
} from "../components/UIComponents";

export default function Sales() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [selectedDeal, setSelectedDeal] = useState(null);

    const deals = salesData;

    const filteredDeals = deals.filter(deal => {
        const matchesSearch =
            deal.company.toLowerCase().includes(search.toLowerCase()) ||
            deal.opportunity.toLowerCase().includes(search.toLowerCase()) ||
            deal.owner.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || deal.stage === filter;

        return matchesSearch && matchesFilter;
    });

    const pipelineValue = deals
        .filter(deal => !["Won", "Lost"].includes(deal.stage))
        .reduce((sum, deal) => sum + deal.value, 0);

    const wonDeals = deals.filter(
        deal => deal.stage === "Won"
    );

    const lostDeals = deals.filter(
        deal => deal.stage === "Lost"
    );

    const openDeals = deals.filter(
        deal => !["Won", "Lost"].includes(deal.stage)
    );

    const formatCurrency = amount =>
        `₹${amount.toLocaleString("en-IN")}`;

    return (
        <div className="page sales-page">

            {/* Heading */}

            <div className="projects-heading">
                <div>
                    <div className="page-eyebrow">REVENUE MANAGEMENT</div>
                    <h1>Sales</h1>
                    <p className="page-description">
                        Track opportunities, manage your pipeline and close deals.
                    </p>
                </div>

                <button
                    className="project-add-button"
                    onClick={() => alert("Opportunity creation form coming next.")}
                >
                    <Plus size={16} />
                    New opportunity
                </button>
            </div>

            {/* Statistics */}

            <div className="project-stats">

                <div className="project-stat-card">
                    <IndianRupee size={20} />
                    <span>Open pipeline</span>
                    <h2>{formatCurrency(pipelineValue)}</h2>
                </div>

                <div className="project-stat-card">
                    <TrendingUp size={20} />
                    <span>Open opportunities</span>
                    <h2>{openDeals.length}</h2>
                </div>

                <div className="project-stat-card">
                    <Trophy size={20} />
                    <span>Won deals</span>
                    <h2>{wonDeals.length}</h2>
                </div>

                <div className="project-stat-card">
                    <XCircle size={20} />
                    <span>Lost deals</span>
                    <h2>{lostDeals.length}</h2>
                </div>

            </div>

            {/* Sales pipeline */}

            <section className="project-management-card">

                <div className="project-list-heading">
                    <div>
                        <h2>Sales pipeline</h2>
                        <p>Monitor opportunities and their current stages.</p>
                    </div>

                    <span>{filteredDeals.length} opportunities</span>
                </div>

                {/* Search and filters */}

                <div className="project-controls">

                    <div className="project-search">
                        <Search size={17} />

                        <input
                            placeholder="Search companies, opportunities or owners..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="All">All stages</option>
                        <option value="Qualified">Qualified</option>
                        <option value="Proposal">Proposal</option>
                        <option value="Negotiation">Negotiation</option>
                        <option value="Won">Won</option>
                        <option value="Lost">Lost</option>
                    </select>

                </div>

                {filteredDeals.length === 0 ? (

                    <EmptyState
                        title="No opportunities found"
                        description="Try another search or sales stage."
                    />

                ) : (

                    <div className="projects-table-wrapper">

                        <table className="projects-table sales-table">

                            <thead>
                                <tr>
                                    <th>OPPORTUNITY</th>
                                    <th>COMPANY</th>
                                    <th>DEAL VALUE</th>
                                    <th>PROBABILITY</th>
                                    <th>STAGE</th>
                                    <th>OWNER</th>
                                    <th>CLOSING DATE</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredDeals.map(deal => (

                                    <tr
                                        key={deal.id}
                                        className="sales-row"
                                        onClick={() => setSelectedDeal(deal)}
                                    >

                                        <td>
                                            <strong>{deal.opportunity}</strong>
                                            <small>{deal.id}</small>
                                        </td>

                                        <td>{deal.company}</td>

                                        <td>
                                            <strong>{formatCurrency(deal.value)}</strong>
                                        </td>

                                        <td>
                                            <div className="sales-probability">
                                                <strong>{deal.probability}%</strong>
                                                <div className="progress-track">
                                                    <div
                                                        className="progress-fill"
                                                        style={{
                                                            width: `${deal.probability}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <StatusTag status={deal.stage} />
                                        </td>

                                        <td>{deal.owner}</td>

                                        <td>
                                            <span className="project-due">
                                                <CalendarDays size={13} />
                                                {deal.closingDate}
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* Selected opportunity */}

            {selectedDeal && (

                <section className="project-management-card sales-detail-card">

                    <div className="project-list-heading">

                        <div>
                            <div className="page-eyebrow">OPPORTUNITY DETAILS</div>
                            <h2>{selectedDeal.opportunity}</h2>
                            <p>{selectedDeal.company} · {selectedDeal.id}</p>
                        </div>

                        <button
                            className="client-close-button"
                            onClick={() => setSelectedDeal(null)}
                        >
                            Close
                        </button>

                    </div>

                    <div className="client-detail-grid">

                        <div>
                            <IndianRupee size={17} />
                            <span>Deal value: {formatCurrency(selectedDeal.value)}</span>
                        </div>

                        <div>
                            <Target size={17} />
                            <span>Probability: {selectedDeal.probability}%</span>
                        </div>

                        <div>
                            <TrendingUp size={17} />
                            <span>Stage: {selectedDeal.stage}</span>
                        </div>

                        <div>
                            <CalendarDays size={17} />
                            <span>Closing: {selectedDeal.closingDate}</span>
                        </div>

                    </div>

                </section>

            )}

        </div>
    );
}
