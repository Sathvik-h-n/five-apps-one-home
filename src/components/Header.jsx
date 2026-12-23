
import { Bell, Search, ChevronDown, Moon, Sun } from "lucide-react";

export default function Header({ role, setRole, theme, onThemeChange }) {
    return (
        <header className="top-header">
            <div className="header-breadcrumb">
                Workspace <span>/</span> Overview
            </div>

            <div className="header-actions">
                <button className="header-icon" aria-label="Search">
                    <Search size={18} />
                </button>

                <button className="header-icon" aria-label="Notifications">
                    <Bell size={18} />
                </button>

                <button
                    className="header-icon theme-toggle"
                    onClick={onThemeChange}
                    aria-label="Toggle theme"
                    title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                >
                    {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
                </button>

                <div className="role-switch">
                    <select
                        value={role}
                        onChange={(event) => setRole(event.target.value)}
                        aria-label="Switch user role"
                    >
                        <option value="admin">Admin view</option>
                        <option value="editor">Editor view</option>
                    </select>
                    <ChevronDown size={13} />
                </div>
            </div>
        </header>
    );
}
