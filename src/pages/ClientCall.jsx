
import {
    Mail,
    Phone,
    Clock,
    CalendarDays,
    MessageSquare,
    FolderKanban,
    Wallet,
    UserRoundSearch,
    ChartNoAxesCombined,
    CheckCircle2,
    Clock3,
    ArrowUpRight,
    CircleAlert,
    Building2
} from "lucide-react";

import { clientMeeting } from "../data/mockData";

export default function ClientCall() {
    const meeting = clientMeeting;

    const sections = [
        {
            title: "Projects",
            icon: FolderKanban,
            items: meeting.projects.map(project => ({
                name: project.name,
                detail: `${project.progress}% completed · ${project.owner}`,
                status: project.status
            }))
        },
        {
            title: "Finance",
            icon: Wallet,
            items: [{
                name: `Invoice ${meeting.finance.invoice}`,
                detail: `Due ${meeting.finance.due}`,
                status: meeting.finance.status
            }]
        },
        {
            title: "Hiring",
            icon: UserRoundSearch,
            items: [{
                name: meeting.hiring.role,
                detail: `${meeting.hiring.candidates} candidates`,
                status: meeting.hiring.status
            }]
        },
        {
            title: "Sales",
            icon: ChartNoAxesCombined,
            items: [{
                name: meeting.sales.opportunity,
                detail: meeting.sales.value,
                status: meeting.sales.stage
            }]
        }
    ];

    return (
        <div className="page client-call-page">

            {/* Header */}
            <div className="call-heading">
                <div>
                    <div className="page-eyebrow">MEETING PREPARATION</div>
                    <h1>Before the client call</h1>
                    <p className="page-description">
                        Everything you need for your next client conversation.
                    </p>
                </div>

                <div className="meeting-time">
                    <Clock size={17} />
                    <span>{meeting.meetingTime}</span>
                </div>
            </div>

            {/* Client information */}
            <section className="client-profile-card">

                <div className="client-profile-main">
                    <div className="client-company-icon">
                        <Building2 size={25} />
                    </div>

                    <div>
                        <h2>{meeting.client}</h2>
                        <p>Client workspace · {meeting.meetingType}</p>
                    </div>
                </div>

                <div className="client-contact-details">
                    <div>
                        <strong>{meeting.contact}</strong>
                        <span>{meeting.designation}</span>
                    </div>

                    <div className="contact-item">
                        <Mail size={15} />
                        <span>{meeting.email}</span>
                    </div>

                    <div className="contact-item">
                        <Phone size={15} />
                        <span>{meeting.phone}</span>
                    </div>
                </div>
            </section>

            {/* LAST CLIENT MESSAGE - ABOVE THE FOLD */}
            <section className="last-message-card">

                <div className="message-heading">
                    <div className="message-heading-left">
                        <div className="message-icon">
                            <MessageSquare size={19} />
                        </div>

                        <div>
                            <h2>Last message from client</h2>
                            <p>Most recent communication</p>
                        </div>
                    </div>

                    <span className="message-channel">
                        {meeting.lastMessage.channel}
                    </span>
                </div>

                <blockquote className="client-message">
                    "{meeting.lastMessage.text}"
                </blockquote>

                <div className="message-footer">
                    <div>
                        <strong>{meeting.lastMessage.sender}</strong>
                        <span> · {meeting.lastMessage.time}</span>
                    </div>
                    <span className="message-indicator">
                        Latest message
                    </span>
                </div>

            </section>

            {/* Action ownership */}
            <section className="call-section">

                <div className="section-title">
                    <div>
                        <h2>Action items</h2>
                        <p>Know exactly who needs to take the next step.</p>
                    </div>
                </div>

                <div className="call-action-grid">

                    <div className="call-action-card">
                        <div className="call-action-title">
                            <Clock3 size={18} />
                            <h3>Waiting on client</h3>
                        </div>

                        {meeting.waitingOnClient.map((item, index) => (
                            <div className="call-action-item" key={index}>
                                <CircleAlert size={15} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="call-action-card">
                        <div className="call-action-title us">
                            <CheckCircle2 size={18} />
                            <h3>Waiting on us</h3>
                        </div>

                        {meeting.waitingOnUs.map((item, index) => (
                            <div className="call-action-item" key={index}>
                                <CheckCircle2 size={15} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* All application information */}
            <section className="call-section">

                <div className="section-title">
                    <div>
                        <h2>Complete client overview</h2>
                        <p>Information consolidated from all business applications.</p>
                    </div>
                </div>

                <div className="client-overview-grid">

                    {sections.map(section => {
                        const Icon = section.icon;

                        return (
                            <article className="overview-card" key={section.title}>

                                <div className="overview-card-heading">
                                    <div className="overview-icon">
                                        <Icon size={19} />
                                    </div>
                                    <h3>{section.title}</h3>
                                </div>

                                {section.items.map(item => (
                                    <div className="overview-item" key={item.name}>
                                        <strong>{item.name}</strong>
                                        <p>{item.detail}</p>
                                        <span>{item.status}</span>
                                    </div>
                                ))}

                            </article>
                        );
                    })}

                </div>
            </section>

            <div className="home-footer">
                <CalendarDays size={16} />
                Client meeting preparation overview
                <ArrowUpRight size={15} />
            </div>

        </div>
    );
}
