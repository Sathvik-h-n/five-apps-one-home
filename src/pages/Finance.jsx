
import { useState } from "react";

import {
    Wallet,
    CheckCircle2,
    Clock3,
    AlertTriangle,
    Search,
    Plus,
    IndianRupee,
    CalendarDays
} from "lucide-react";

import { invoicesData } from "../data/mockData";

import {
    StatusTag,
    EmptyState
} from "../components/UIComponents";

export default function Finance() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const invoices = invoicesData;

    const filteredInvoices = invoices.filter(invoice => {
        const matchesSearch =
            invoice.id.toLowerCase().includes(search.toLowerCase()) ||
            invoice.client.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || invoice.status === filter;

        return matchesSearch && matchesFilter;
    });

    const totalRevenue = invoices
        .filter(i => i.status === "Paid")
        .reduce((sum, i) => sum + i.amount, 0);

    const pending = invoices.filter(
        i => i.status === "Pending"
    );

    const overdue = invoices.filter(
        i => i.status === "Overdue"
    );

    const formatCurrency = amount =>
        `₹${amount.toLocaleString("en-IN")}`;

    return (
        <div className="page finance-page">

            <div className="projects-heading">
                <div>
                    <div className="page-eyebrow">FINANCIAL MANAGEMENT</div>
                    <h1>Finance</h1>
                    <p className="page-description">
                        Track invoices, payments and business revenue.
                    </p>
                </div>

                <button
                    className="project-add-button"
                    onClick={() => alert("Invoice creation form coming next.")}
                >
                    <Plus size={16} />
                    Create invoice
                </button>
            </div>

            {/* Statistics */}

            <div className="project-stats">

                <div className="project-stat-card">
                    <IndianRupee size={20} />
                    <span>Revenue received</span>
                    <h2>{formatCurrency(totalRevenue)}</h2>
                </div>

                <div className="project-stat-card">
                    <Wallet size={20} />
                    <span>Outstanding</span>
                    <h2>
                        {formatCurrency(
                            [...pending, ...overdue]
                                .reduce((sum, i) => sum + i.amount, 0)
                        )}
                    </h2>
                </div>

                <div className="project-stat-card">
                    <Clock3 size={20} />
                    <span>Pending invoices</span>
                    <h2>{pending.length}</h2>
                </div>

                <div className="project-stat-card">
                    <AlertTriangle size={20} />
                    <span>Overdue invoices</span>
                    <h2>{overdue.length}</h2>
                </div>

            </div>

            {/* Invoice table */}

            <section className="project-management-card">

                <div className="project-list-heading">
                    <div>
                        <h2>All invoices</h2>
                        <p>Monitor payments and invoice deadlines.</p>
                    </div>

                    <span>{filteredInvoices.length} invoices</span>
                </div>

                <div className="project-controls">

                    <div className="project-search">
                        <Search size={17} />

                        <input
                            placeholder="Search invoice or client..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="All">All payments</option>
                        <option value="Paid">Paid</option>
                        <option value="Pending">Pending</option>
                        <option value="Overdue">Overdue</option>
                    </select>

                </div>

                {filteredInvoices.length === 0 ? (

                    <EmptyState
                        title="No invoices found"
                        description="Try another search or payment filter."
                    />

                ) : (

                    <div className="projects-table-wrapper">

                        <table className="projects-table finance-table">

                            <thead>
                                <tr>
                                    <th>INVOICE</th>
                                    <th>CLIENT</th>
                                    <th>AMOUNT</th>
                                    <th>ISSUE DATE</th>
                                    <th>DUE DATE</th>
                                    <th>STATUS</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredInvoices.map(invoice => (

                                    <tr key={invoice.id}>

                                        <td>
                                            <strong>{invoice.id}</strong>
                                        </td>

                                        <td>{invoice.client}</td>

                                        <td>
                                            <strong>
                                                {formatCurrency(invoice.amount)}
                                            </strong>
                                        </td>

                                        <td>{invoice.issueDate}</td>

                                        <td>
                                            <span className="project-due">
                                                <CalendarDays size={13} />
                                                {invoice.dueDate}
                                            </span>
                                        </td>

                                        <td>
                                            <StatusTag status={invoice.status} />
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
