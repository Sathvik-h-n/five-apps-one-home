
import { useState } from "react";
import {
    CheckCircle2,
    AlertCircle,
    Info,
    XCircle,
    Search,
    FolderKanban
} from "lucide-react";

// 1. BUTTON
export function Button({
    children,
    variant = "primary",
    onClick,
    disabled = false
}) {
    return (
        <button
            className={`ui-button ${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

// 2. INPUT
export function Input({
    placeholder = "Enter text...",
    value,
    onChange,
    type = "text"
}) {
    return (
        <input
            className="ui-input"
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
    );
}

// 3. STATUS TAG
export function StatusTag({ status = "Pending" }) {
    const styles = {
        "Completed": "success",
        "Active": "success",
        "In progress": "progress",
        "Pending": "pending",
        "On hold": "danger",
        "Blocked": "danger",
        "Client review": "review",
        "Paid": "success",
        "Overdue": "danger",
        "Shortlisted": "review",
        "Interview": "progress",
        "Offer": "success",
        "Applied": "pending",
        "Rejected": "danger",
        "Qualified": "progress",
        "Proposal": "review",
        "Negotiation": "pending",
        "Won": "success",
        "Lost": "danger"
    };

    return (
        <span className={`ui-status ${styles[status] || "pending"}`}>
            {status}
        </span>
    );
}

// 4. CARD
export function Card({ title, children }) {
    return (
        <section className="ui-card">
            {title && <h3>{title}</h3>}
            {children}
        </section>
    );
}

// 5. TABLE ROW
export function TableRow({ name, owner, status }) {
    return (
        <div className="ui-table-row">
            <strong>{name}</strong>
            <span>{owner}</span>
            <StatusTag status={status} />
        </div>
    );
}

// 6. TABS
export function Tabs({ options = [], active, onChange }) {
    return (
        <div className="ui-tabs">
            {options.map(option => (
                <button
                    key={option}
                    className={active === option ? "active" : ""}
                    onClick={() => onChange(option)}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}

// 7. EMPTY STATE
export function EmptyState({
    title = "Nothing here yet",
    description = "Your information will appear here."
}) {
    return (
        <div className="ui-empty-state">
            <div className="ui-empty-icon">
                <FolderKanban size={24} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

// 8. ALERT
export function Alert({
    type = "info",
    message
}) {
    const icons = {
        success: CheckCircle2,
        warning: AlertCircle,
        danger: XCircle,
        info: Info
    };

    const Icon = icons[type] || Info;

    return (
        <div className={`ui-alert ${type}`}>
            <Icon size={18} />
            <span>{message}</span>
        </div>
    );
}
