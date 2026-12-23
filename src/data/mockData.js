
export const dashboardStats = [
    {
        title: "Active projects",
        value: "12",
        change: "+2 this month",
        icon: "projects",
        color: "purple"
    },
    {
        title: "Active clients",
        value: "18",
        change: "3 need attention",
        icon: "clients",
        color: "blue"
    },
    {
        title: "Outstanding invoices",
        value: "₹2.4L",
        change: "5 pending payments",
        icon: "finance",
        color: "orange"
    },
    {
        title: "Open opportunities",
        value: "24",
        change: "₹8.5L pipeline",
        icon: "sales",
        color: "green"
    }
];

export const attentionItems = [
    {
        id: 1,
        title: "Homepage redesign approval",
        client: "Sunrise Foods",
        module: "Projects",
        owner: "Design Team",
        waiting: "client",
        status: "Waiting for approval",
        due: "Today",
        priority: "High"
    },
    {
        id: 2,
        title: "Invoice #INV-204 payment",
        client: "Kestrel Motors",
        module: "Finance",
        owner: "Finance Team",
        waiting: "client",
        status: "Payment pending",
        due: "Today",
        priority: "High"
    },
    {
        id: 3,
        title: "Submit campaign performance report",
        client: "Bloom Skincare",
        module: "Projects",
        owner: "Marketing Team",
        waiting: "us",
        status: "In progress",
        due: "Today",
        priority: "Urgent"
    },
    {
        id: 4,
        title: "Schedule candidate interview",
        client: "Internal",
        module: "Hiring",
        owner: "HR Team",
        waiting: "us",
        status: "Action required",
        due: "Tomorrow",
        priority: "Normal"
    },
    {
        id: 5,
        title: "Confirm sales proposal",
        client: "Northwind Telecom",
        module: "Sales",
        owner: "Sales Team",
        waiting: "client",
        status: "Awaiting response",
        due: "Tomorrow",
        priority: "Normal"
    }
];

export const projectOverview = [
    {
        name: "Website redesign",
        client: "Sunrise Foods",
        progress: 75,
        status: "In progress",
        due: "Dec 28"
    },
    {
        name: "Marketing campaign",
        client: "Bloom Skincare",
        progress: 45,
        status: "In progress",
        due: "Dec 30"
    },
    {
        name: "Mobile application",
        client: "Kestrel Motors",
        progress: 90,
        status: "Client review",
        due: "Dec 26"
    }
];

export const recentActivity = [
    {
        id: 1,
        title: "New invoice generated",
        description: "Invoice INV-208 for Sunrise Foods",
        time: "20 minutes ago",
        type: "Finance"
    },
    {
        id: 2,
        title: "New candidate added",
        description: "Frontend Developer – Alex Morgan",
        time: "1 hour ago",
        type: "Hiring"
    },
    {
        id: 3,
        title: "Sales opportunity updated",
        description: "Northwind Telecom – Proposal stage",
        time: "2 hours ago",
        type: "Sales"
    }
];


export const clientMeeting = {
    client: "Sunrise Foods",
    contact: "Priya Sharma",
    designation: "Marketing Director",
    email: "priya@sunrisefoods.example",
    phone: "+91 98765 43210",
    meetingTime: "In 10 minutes",
    meetingType: "Monthly review",

    lastMessage: {
        text: "The homepage design looks good. Please make the changes to the product section and share the final version before Friday's campaign launch.",
        sender: "Priya Sharma",
        time: "Today, 9:42 AM",
        channel: "Email"
    },

    projects: [
        {
            name: "Website redesign",
            status: "In progress",
            progress: 75,
            owner: "Design Team"
        },
        {
            name: "Instagram campaign",
            status: "Client review",
            progress: 90,
            owner: "Marketing Team"
        }
    ],

    finance: {
        outstanding: "₹45,000",
        invoice: "INV-204",
        status: "Payment pending",
        due: "Dec 25, 2026"
    },

    hiring: {
        role: "Content Marketing Specialist",
        candidates: 4,
        status: "Interview stage"
    },

    sales: {
        opportunity: "Q1 Digital Marketing Expansion",
        value: "₹2,50,000",
        stage: "Proposal sent"
    },

    waitingOnClient: [
        "Homepage design approval",
        "Invoice INV-204 payment confirmation"
    ],

    waitingOnUs: [
        "Complete product section revisions",
        "Share final campaign assets"
    ]
};


export const projectsData = [
    {
        id: "PRJ-001",
        name: "Website redesign",
        client: "Sunrise Foods",
        owner: "Sathvik",
        progress: 75,
        status: "In progress",
        priority: "High",
        dueDate: "Dec 28, 2026"
    },
    {
        id: "PRJ-002",
        name: "Instagram marketing campaign",
        client: "Bloom Skincare",
        owner: "Mihir Kapoor",
        progress: 45,
        status: "In progress",
        priority: "Medium",
        dueDate: "Dec 30, 2026"
    },
    {
        id: "PRJ-003",
        name: "Mobile application development",
        client: "Kestrel Motors",
        owner: "Pranav Shah",
        progress: 90,
        status: "Client review",
        priority: "High",
        dueDate: "Dec 26, 2026"
    },
    {
        id: "PRJ-004",
        name: "Brand identity development",
        client: "Halo Jewellers",
        owner: "Riya Menon",
        progress: 100,
        status: "Completed",
        priority: "Medium",
        dueDate: "Dec 18, 2026"
    },
    {
        id: "PRJ-005",
        name: "Telecom advertising campaign",
        client: "Northwind Telecom",
        owner: "Arjun Kale",
        progress: 20,
        status: "Blocked",
        priority: "High",
        dueDate: "Dec 24, 2026"
    },
    {
        id: "PRJ-006",
        name: "Product photography",
        client: "Sunrise Foods",
        owner: "Mihir Kapoor",
        progress: 60,
        status: "In progress",
        priority: "Low",
        dueDate: "Jan 05, 2027"
    }
];


export const clientsData = [
    {
        id: "CL-001",
        name: "Sunrise Foods",
        contact: "Priya Sharma",
        email: "priya@sunrisefoods.example",
        phone: "+91 98765 43210",
        industry: "Food & Beverage",
        projects: 3,
        revenue: "₹4,50,000",
        outstanding: "₹45,000",
        status: "Active"
    },
    {
        id: "CL-002",
        name: "Kestrel Motors",
        contact: "Rahul Mehta",
        email: "rahul@kestrel.example",
        phone: "+91 98765 12345",
        industry: "Automotive",
        projects: 2,
        revenue: "₹6,20,000",
        outstanding: "₹80,000",
        status: "Active"
    },
    {
        id: "CL-003",
        name: "Bloom Skincare",
        contact: "Ananya Rao",
        email: "ananya@bloom.example",
        phone: "+91 98765 23456",
        industry: "Beauty & Wellness",
        projects: 2,
        revenue: "₹3,10,000",
        outstanding: "₹0",
        status: "Active"
    },
    {
        id: "CL-004",
        name: "Northwind Telecom",
        contact: "Vikram Singh",
        email: "vikram@northwind.example",
        phone: "+91 98765 34567",
        industry: "Telecommunications",
        projects: 1,
        revenue: "₹2,75,000",
        outstanding: "₹25,000",
        status: "On hold"
    },
    {
        id: "CL-005",
        name: "Halo Jewellers",
        contact: "Meera Nair",
        email: "meera@halo.example",
        phone: "+91 98765 45678",
        industry: "Retail",
        projects: 1,
        revenue: "₹1,90,000",
        outstanding: "₹0",
        status: "Active"
    }
];


export const invoicesData = [
    {
        id: "INV-201",
        client: "Sunrise Foods",
        amount: 45000,
        issueDate: "Dec 01, 2026",
        dueDate: "Dec 25, 2026",
        status: "Pending"
    },
    {
        id: "INV-202",
        client: "Kestrel Motors",
        amount: 80000,
        issueDate: "Nov 20, 2026",
        dueDate: "Dec 05, 2026",
        status: "Overdue"
    },
    {
        id: "INV-203",
        client: "Bloom Skincare",
        amount: 65000,
        issueDate: "Dec 10, 2026",
        dueDate: "Dec 30, 2026",
        status: "Paid"
    },
    {
        id: "INV-204",
        client: "Northwind Telecom",
        amount: 25000,
        issueDate: "Dec 12, 2026",
        dueDate: "Dec 24, 2026",
        status: "Pending"
    },
    {
        id: "INV-205",
        client: "Halo Jewellers",
        amount: 90000,
        issueDate: "Nov 15, 2026",
        dueDate: "Nov 30, 2026",
        status: "Paid"
    },
    {
        id: "INV-206",
        client: "Sunrise Foods",
        amount: 35000,
        issueDate: "Dec 15, 2026",
        dueDate: "Dec 28, 2026",
        status: "Pending"
    }
];


export const candidatesData = [
    {
        id: "CAN-001",
        name: "Aarav Sharma",
        role: "Frontend Developer",
        email: "aarav@example.com",
        experience: "2 years",
        stage: "Interview",
        interviewDate: "Dec 24, 2026",
        recruiter: "Sathvik"
    },
    {
        id: "CAN-002",
        name: "Diya Nair",
        role: "UI/UX Designer",
        email: "diya@example.com",
        experience: "3 years",
        stage: "Shortlisted",
        interviewDate: "Dec 26, 2026",
        recruiter: "Mihir Kapoor"
    },
    {
        id: "CAN-003",
        name: "Rohan Mehta",
        role: "Backend Developer",
        email: "rohan@example.com",
        experience: "4 years",
        stage: "Offer",
        interviewDate: "Dec 20, 2026",
        recruiter: "Pranav Shah"
    },
    {
        id: "CAN-004",
        name: "Ananya Rao",
        role: "Marketing Executive",
        email: "ananya@example.com",
        experience: "1 year",
        stage: "Applied",
        interviewDate: "Not scheduled",
        recruiter: "Riya Menon"
    },
    {
        id: "CAN-005",
        name: "Vikram Singh",
        role: "Full Stack Developer",
        email: "vikram@example.com",
        experience: "3 years",
        stage: "Rejected",
        interviewDate: "Dec 18, 2026",
        recruiter: "Arjun Kale"
    },
    {
        id: "CAN-006",
        name: "Meera Iyer",
        role: "Product Manager",
        email: "meera@example.com",
        experience: "5 years",
        stage: "Interview",
        interviewDate: "Dec 27, 2026",
        recruiter: "Sathvik"
    }
];


export const salesData = [
    {
        id: "DEAL-001",
        company: "Sunrise Foods",
        opportunity: "Annual marketing contract",
        value: 450000,
        stage: "Negotiation",
        probability: 80,
        owner: "Sathvik",
        closingDate: "Dec 28, 2026"
    },
    {
        id: "DEAL-002",
        company: "Kestrel Motors",
        opportunity: "Website development",
        value: 620000,
        stage: "Proposal",
        probability: 60,
        owner: "Mihir Kapoor",
        closingDate: "Dec 30, 2026"
    },
    {
        id: "DEAL-003",
        company: "Bloom Skincare",
        opportunity: "Social media campaign",
        value: 310000,
        stage: "Won",
        probability: 100,
        owner: "Pranav Shah",
        closingDate: "Dec 18, 2026"
    },
    {
        id: "DEAL-004",
        company: "Northwind Telecom",
        opportunity: "Brand awareness campaign",
        value: 275000,
        stage: "Qualified",
        probability: 30,
        owner: "Riya Menon",
        closingDate: "Jan 05, 2027"
    },
    {
        id: "DEAL-005",
        company: "Halo Jewellers",
        opportunity: "Product photography",
        value: 190000,
        stage: "Lost",
        probability: 0,
        owner: "Arjun Kale",
        closingDate: "Dec 15, 2026"
    },
    {
        id: "DEAL-006",
        company: "Sunrise Foods",
        opportunity: "Digital advertising package",
        value: 350000,
        stage: "Negotiation",
        probability: 75,
        owner: "Sathvik",
        closingDate: "Jan 08, 2027"
    }
];
