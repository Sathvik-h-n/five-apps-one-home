
import {
    Clock3,
    AlertCircle,
    CheckCircle2,
    ArrowRight,
    FolderKanban,
    Users,
    Wallet,
    UserRoundSearch,
    ChartNoAxesCombined,
    CalendarDays
} from "lucide-react";

import StatCard from "../components/StatCard";

import {
    dashboardStats,
    attentionItems,
    projectOverview,
    recentActivity
} from "../data/mockData";

const moduleIcons = {
    Projects: FolderKanban,
    Clients: Users,
    Finance: Wallet,
    Hiring: UserRoundSearch,
    Sales: ChartNoAxesCombined
};

export default function Home() {
    const waitingOnClient = attentionItems.filter(
        item => item.waiting === "client"
    );

    const waitingOnUs = attentionItems.filter(
        item => item.waiting === "us"
    );

    return (
        <div className="page home-page">

            {/* Page heading */}
            <div className="home-heading">
                <div>
                    <div className="page-eyebrow">BUSINESS OVERVIEW</div>
                    <h1>Good morning.</h1>
                    <p className="page-description">
                        Here's what needs your attention across your business today.
                    </p>
                </div>

                <div className="date-display">
                    <CalendarDays size={17} />
                    <span>Today's overview</span>
                </div>
            </div>

            {/* Statistics */}
            <section className="stats-grid">
                {dashboardStats.map(stat => (
                    <StatCard key={stat.title} stat={stat} />
                ))}
            </section>

            {/* Attention section */}
            <section className="home-section">

                <div className="section-title">
                    <div>
                        <h2>Needs your attention</h2>
                        <p>Important actions across all five applications.</p>
                    </div>

                    <span className="attention-count">
                        {attentionItems.length} actions
                    </span>
                </div>

                <div className="attention-columns">

                    {/* Waiting on client */}
                    <div className="attention-column">
                        <div className="attention-column-heading">
                            <div className="waiting-icon client-icon">
                                <Clock3 size={17} />
                            </div>

                            <div>
                                <h3>Waiting on client</h3>
                                <p>{waitingOnClient.length} pending actions</p>
                            </div>
                        </div>

                        {waitingOnClient.map(item => (
                            <div className="action-item" key={item.id}>
                                <div className="action-item-main">
                                    <strong>{item.title}</strong>
                                    <span>{item.client} · {item.module}</span>
                                </div>

                                <div className="action-item-footer">
                                    <span className="action-status client-status">
                                        {item.status}
                                    </span>
                                    <span className="action-due">{item.due}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Waiting on us */}
                    <div className="attention-column">
                        <div className="attention-column-heading">
                            <div className="waiting-icon us-icon">
                                <AlertCircle size={17} />
                            </div>

                            <div>
                                <h3>Waiting on us</h3>
                                <p>{waitingOnUs.length} actions to complete</p>
                            </div>
                        </div>

                        {waitingOnUs.map(item => (
                            <div className="action-item" key={item.id}>
                                <div className="action-item-main">
                                    <strong>{item.title}</strong>
                                    <span>{item.client} · {item.module}</span>
                                </div>

                                <div className="action-item-footer">
                                    <span className="action-status us-status">
                                        {item.status}
                                    </span>
                                    <span className="action-due">{item.due}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Project overview */}
            <section className="home-section">
                <div className="section-title">
                    <div>
                        <h2>Project overview</h2>
                        <p>Track progress across active client projects.</p>
                    </div>
                </div>

                <div className="project-list">
                    {projectOverview.map(project => (
                        <div className="project-row" key={project.name}>

                            <div className="project-info">
                                <strong>{project.name}</strong>
                                <span>{project.client}</span>
                            </div>

                            <div className="project-progress">
                                <div className="progress-label">
                                    <span>Progress</span>
                                    <strong>{project.progress}%</strong>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${project.progress}%` }}
                                    />
                                </div>
                            </div>

                            <span className="project-status">
                                {project.status}
                            </span>

                            <span className="project-date">
                                Due {project.due}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recent activity */}
            <section className="home-section">
                <div className="section-title">
                    <div>
                        <h2>Recent activity</h2>
                        <p>Latest updates across your workspace.</p>
                    </div>
                </div>

                <div className="activity-list">
                    {recentActivity.map(activity => {
                        const Icon = moduleIcons[activity.type];

                        return (
                            <div className="activity-row" key={activity.id}>
                                <div className="activity-icon">
                                    <Icon size={17} />
                                </div>

                                <div className="activity-info">
                                    <strong>{activity.title}</strong>
                                    <span>{activity.description}</span>
                                </div>

                                <span className="activity-time">
                                    {activity.time}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Daily summary */}
            <div className="home-footer">
                <CheckCircle2 size={16} />
                Your workspace overview is up to date.
                <ArrowRight size={15} />
            </div>

        </div>
    );
}
