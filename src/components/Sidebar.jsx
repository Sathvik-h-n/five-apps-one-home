
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    FolderKanban,
    Users,
    Wallet,
    UserRoundSearch,
    ChartNoAxesCombined,
    Palette,
    PhoneCall,
    BriefcaseBusiness,
} from "lucide-react";

const adminLinks = [
    { name: "Home", path: "/", icon: LayoutDashboard },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "Clients", path: "/clients", icon: Users },
    { name: "Finance", path: "/finance", icon: Wallet },
    { name: "Hiring", path: "/hiring", icon: UserRoundSearch },
    { name: "Sales", path: "/sales", icon: ChartNoAxesCombined },
];

export default function Sidebar({ role }) {
    const links = role === "editor"
        ? adminLinks.filter(link =>
            ["Projects", "Clients"].includes(link.name)
        )
        : adminLinks;

    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-logo">N</div>
                <span>nexus<span className="brand-dot">.</span></span>
            </div>

            <div className="workspace-name">
                <span className="workspace-icon">
                    <BriefcaseBusiness size={15} />
                </span>
                <div>
                    <strong>Acme Studio</strong>
                    <small>Business workspace</small>
                </div>
            </div>

            <p className="nav-heading">WORKSPACE</p>

            <nav className="navigation">
                {links.map(link => {
                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={18} strokeWidth={1.8} />
                            <span>{link.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            {role === "admin" && (
                <>
                    <p className="nav-heading secondary-heading">TOOLS</p>

                    <nav className="navigation">
                        <NavLink
                            to="/client-call"
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <PhoneCall size={18} />
                            <span>Before client call</span>
                        </NavLink>

                        <NavLink
                            to="/design-system"
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Palette size={18} />
                            <span>Design system</span>
                        </NavLink>
                    </nav>
                </>
            )}

            <div className="sidebar-bottom">
                <div className="user-avatar">S</div>
                <div className="user-details">
                    <strong>Sathvik H N</strong>
                    <small>{role === "admin" ? "Administrator" : "Editor"}</small>
                </div>
                <span className="online-dot" />
            </div>
        </aside>
    );
}
