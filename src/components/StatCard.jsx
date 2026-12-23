
import {
    FolderKanban,
    Users,
    Wallet,
    ChartNoAxesCombined,
    ArrowUpRight
} from "lucide-react";

const icons = {
    projects: FolderKanban,
    clients: Users,
    finance: Wallet,
    sales: ChartNoAxesCombined
};

export default function StatCard({ stat }) {
    const Icon = icons[stat.icon];

    return (
        <article className="stat-card">
            <div className="stat-card-top">
                <span>{stat.title}</span>
                <div className={`stat-icon ${stat.color}`}>
                    <Icon size={19} />
                </div>
            </div>

            <h2>{stat.value}</h2>

            <div className="stat-card-footer">
                <ArrowUpRight size={14} />
                <span>{stat.change}</span>
            </div>
        </article>
    );
}
