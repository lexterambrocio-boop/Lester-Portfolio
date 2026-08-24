export interface Project {
  id: string;
  title: string;
  category: 'BI' | 'Automation' | 'Finance' | 'WebDev' | 'Systems';
  categoryLabel: string;
  summary: string;
  problem: string;
  solution: string;
  technology: string[];
  result: string;
  highlightMetric: string;
  demoType?: 'inventory' | 'commission' | 'kpi' | 'logistics';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: string;
}

export interface TechCategory {
  title: string;
  description: string;
  items: { name: string; tag: string; icon?: string }[];
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "LESTER MAGLIA",
    title: "Data Analyst | Automation & Business Systems Specialist",
    tagline: "DATA. SYSTEMS. AUTOMATION. RESULTS.",
    secondaryStatement: "Turning business data and manual processes into intelligent digital solutions.",
    coreValueQuote: "I transform data, business processes, and ideas into practical dashboards, automated systems, web applications, and digital solutions.",
    aboutHighlight: "I don't just analyze data — I build the systems that make data useful.",
    financeQuote: "Because I understand both finance and technology, I can build systems that are not only technically functional but also aligned with real business and accounting processes.",
    designQuote: "Good data is powerful. Good design makes it understandable.",
    automationHeadline: "Reduce repetitive work. Increase accuracy. Save time.",
    ctaHeadline: "HAVE A BUSINESS PROBLEM?",
    ctaSubheadline: "LET'S TURN IT INTO A SYSTEM.",
    ctaText: "Whether you need a dashboard, automated Google Sheets system, website, web application, financial tracker, or data analysis solution, let's build something practical and effective.",
    credibilityStatement: "Data Analytics • Automation • Web Development • Finance • Business Intelligence",
    contact: {
      email: "lester.maglia.analytics@gmail.com",
      phone: "+63 998 123 4567",
      location: "Philippines (Available Worldwide)",
      linkedin: "https://linkedin.com/in/lester-maglia",
      facebook: "https://facebook.com/lester.maglia.official",
      github: "https://github.com/lester-maglia",
    }
  },

  aboutStats: [
    { title: "Data Analytics", desc: "Insight Extraction & Reporting", value: "100%", sub: "Data Integrity & Precision" },
    { title: "Business Intelligence", desc: "Interactive Looker & Power BI", value: "25+", sub: "Dashboards Deployed" },
    { title: "Automation", desc: "Google Apps Script & Workflows", value: "85%", sub: "Manual Time Saved" },
    { title: "Web Development", desc: "Web Apps & Business Sites", value: "20+", sub: "Custom Platforms Built" },
    { title: "Finance & Accounting", desc: "Financial Modeling & AR/AP", value: "100%", sub: "P&L Alignment" },
    { title: "Business Systems", desc: "End-to-End Operational Tools", value: "30+", sub: "Processes Optimized" }
  ],

  expertise: {
    dataAnalytics: [
      "Data Cleaning", "Data Transformation", "Data Analysis", "Data Visualization",
      "KPI Development", "Trend Analysis", "Performance Analysis", "Business Reporting",
      "Data Consolidation", "Ranking & Segmentation", "Statistical Analysis", "Decision Support"
    ],
    googleWorkspace: {
      ecosystem: [
        "Google Sheets", "Google Docs", "Google Slides", "Google Forms", "Google Drive",
        "Google Apps Script", "Google Looker Studio", "Google Calendar", "Gmail", "Google Sites"
      ],
      advancedSheets: [
        "Advanced formulas", "Array formulas", "QUERY", "FILTER", "INDEX/MATCH",
        "XLOOKUP", "Pivot Tables", "Conditional Formatting", "Data Validation",
        "Automated Reports", "Custom Functions", "Apps Script Automation", "Dashboard Development"
      ]
    },
    businessIntelligence: [
      "Looker Studio", "Power BI", "KPI Dashboards", "Management Dashboards",
      "Sales Dashboards", "Financial Dashboards", "Inventory Dashboards",
      "Operations Dashboards", "Performance Scorecards", "Interactive Reporting"
    ],
    websiteDevelopment: {
      platforms: ["Site123", "WordPress", "HTML", "CSS", "JavaScript"],
      capabilities: [
        "Business websites", "Landing pages", "Portfolio websites", "Product pages",
        "Responsive websites", "Forms and lead capture", "Website content management",
        "Basic SEO structure", "Custom layouts", "Business information systems"
      ]
    },
    webAppDevelopment: {
      types: [
        "Inventory Management Systems", "Sales Systems", "Expense Tracking Systems",
        "CRM Systems", "Task Management Systems", "Booking Systems",
        "Financial Trackers", "Employee Monitoring Systems", "Reporting Systems", "Internal Business Applications"
      ],
      stack: ["HTML", "CSS", "JavaScript", "React", "Firebase", "Google Apps Script", "SQL", "APIs", "Cloud-based databases"]
    },
    automation: [
      "Google Sheets automation", "Google Apps Script", "Automated reports", "Automated calculations",
      "Form-to-Sheet workflows", "Email notifications", "Data synchronization", "Document generation",
      "Automated dashboards", "Approval workflows", "Inventory automation", "Financial workflow automation",
      "CRM automation", "API integrations"
    ]
  },

  financeTech: [
    "Financial Analysis", "Accounting Data Analysis", "Expense Tracking", "Accounts Receivable",
    "Accounts Payable", "Cash Flow Monitoring", "Budget Tracking", "Sales Analysis",
    "Cost Analysis", "Commission Computation", "Financial Reporting", "Variance Analysis",
    "Management Reporting", "Payroll Data", "Inventory Valuation", "Business Performance Analysis"
  ],

  statistics: [
    "Descriptive Statistics", "Mean, Median & Mode", "Variance & Standard Deviation",
    "Percentage Analysis", "Growth Rate Analysis", "Correlation", "Trend Analysis",
    "Forecasting", "Distribution Analysis", "Sampling", "Ranking", "Comparative Analysis",
    "KPI Measurement", "Quantitative Decision Making"
  ],

  designCreative: [
    "Canva", "Presentation Design", "Dashboard UI Design", "Social Media Graphics",
    "Business Posters", "Infographics", "Product Catalogs", "Marketing Materials",
    "Data Visualization", "UI Layout", "Report Design", "Digital Branding"
  ],

  services: [
    {
      id: "data-analytics",
      title: "DATA ANALYTICS",
      description: "Turn raw data into meaningful insights, reports, and business decisions.",
      deliverables: ["Cleaned & Restructured Datasets", "Executive Summary Reports", "Trend & Anomaly Identification", "Statistical Analysis & Findings"],
      iconName: "BarChart3"
    },
    {
      id: "dashboard-development",
      title: "DASHBOARD DEVELOPMENT",
      description: "Build interactive dashboards using Google Sheets, Looker Studio, Power BI, and web technologies.",
      deliverables: ["Interactive Filters & Drill-downs", "Real-time Data Connections", "Automated Daily/Weekly Refresh", "Custom UI Theme Styling"],
      iconName: "LayoutDashboard"
    },
    {
      id: "google-sheets-systems",
      title: "GOOGLE SHEETS SYSTEMS",
      description: "Create automated trackers, databases, reports, calculators, and business systems.",
      deliverables: ["Advanced QUERY & Formula Engines", "Google Apps Script Triggers", "User Access Control & Protection", "Automated PDF/Email Export"],
      iconName: "FileSpreadsheet"
    },
    {
      id: "business-automation",
      title: "BUSINESS AUTOMATION",
      description: "Automate repetitive processes and connect forms, spreadsheets, emails, reports, and business workflows.",
      deliverables: ["Form-to-Database Sync", "Automated Email Alerts", "Document & Invoice Generation", "Multi-stage Approval Pipelines"],
      iconName: "Zap"
    },
    {
      id: "web-development",
      title: "WEB DEVELOPMENT",
      description: "Build professional business websites, landing pages, and responsive digital platforms.",
      deliverables: ["Responsive Cross-device Layouts", "SEO Optimized Architecture", "Fast Loading Speeds", "Lead Capture Form Integration"],
      iconName: "Globe"
    },
    {
      id: "web-applications",
      title: "WEB APPLICATIONS",
      description: "Develop customized web-based business applications for internal operations.",
      deliverables: ["Custom React/Web Portal", "Firebase / Cloud Database", "Role-based Access & Auth", "Real-time Inventory/Sales Engine"],
      iconName: "Code2"
    },
    {
      id: "finance-accounting-systems",
      title: "FINANCE & ACCOUNTING SYSTEMS",
      description: "Create tools for expenses, sales, cash flow, inventory, commissions, receivables, payables, and reporting.",
      deliverables: ["Automated Cash Flow Statements", "AR/AP Aging Schedules", "Tiered Commission Engines", "Variance & Budget Trackers"],
      iconName: "Calculator"
    },
    {
      id: "data-cleaning",
      title: "DATA CLEANING & CONSOLIDATION",
      description: "Clean, standardize, merge, categorize, and prepare business data for analysis.",
      deliverables: ["Deduplication & Error Removal", "Standardized Formatting", "Multi-file Data Merging", "Validation Rules Setup"],
      iconName: "DatabaseZap"
    },
    {
      id: "digital-design",
      title: "DIGITAL DESIGN",
      description: "Create dashboards, presentations, marketing graphics, reports, catalogs, and business visuals.",
      deliverables: ["Executive Pitch Decks", "Dashboard UI/UX Kits", "Infographics & Catalogs", "Data Visual Assets"],
      iconName: "Palette"
    }
  ] as Service[],

  projects: [
    {
      id: "proj-1",
      title: "Business Intelligence Executive Dashboard",
      category: "BI",
      categoryLabel: "Business Intelligence",
      summary: "Interactive Looker Studio & Google Sheets dashboard for executive KPI tracking across revenue, operations, and channel performance.",
      problem: "Management relied on delayed weekly manual Excel exports across 4 departments, causing delayed decision-making and frequent data discrepancies.",
      solution: "Engineered a centralized, real-time Google Looker Studio dashboard connected to an automated Google Sheets data warehousing layer via Apps Script.",
      technology: ["Google Looker Studio", "Google Sheets", "Google Apps Script", "QUERY Formula", "Data Studio Connector"],
      result: "Reduced executive reporting prep time from 12 hours/week to 0 minutes while surfacing instant revenue trend insights.",
      highlightMetric: "100% Automated Refresh",
      demoType: "kpi"
    },
    {
      id: "proj-2",
      title: "Automated Inventory & Stock Engine",
      category: "Automation",
      categoryLabel: "Automation / Sheets",
      summary: "Smart inventory management system with automated stock level monitoring, supplier reorder alerts, and usage analytics.",
      problem: "Stockouts and overpurchasing occurred regularly because warehouse staff logged items manually on paper before updating a shared sheet once a week.",
      solution: "Developed an Apps Script powered web-app form + automated Google Sheets system that auto-calculates safety stock, reorder thresholds, and triggers instant email alerts to procurement.",
      technology: ["Google Sheets", "Apps Script", "HTML/CSS Form", "Automated Triggers", "Inventory Valuation"],
      result: "Eliminated stockouts by 92% and reduced excess inventory holding costs by $14,000 in the first quarter.",
      highlightMetric: "-92% Stockouts",
      demoType: "inventory"
    },
    {
      id: "proj-3",
      title: "Sales & Commission Performance Tracker",
      category: "Finance",
      categoryLabel: "Finance & Sales",
      summary: "Automated sales commission engine featuring multi-tier commission logic, representative leaderboards, and payout forecasting.",
      problem: "Complex multi-tiered commission structures led to monthly calculation errors, delayed rep payouts, and team dissatisfaction.",
      solution: "Designed a transparent financial spreadsheet system with custom Apps Script functions that auto-computes tiered commission rates, bonus multipliers, and generates individual PDF pay stubs.",
      technology: ["Google Sheets", "Custom Apps Script Functions", "Finance Formulas", "Automated PDF Engine", "JavaScript"],
      result: "Zero commission calculation errors and reduced payout approval turnaround from 5 days to 2 hours.",
      highlightMetric: "100% Calculation Accuracy",
      demoType: "commission"
    },
    {
      id: "proj-4",
      title: "Financial Cash Flow & Variance Tracker",
      category: "Finance",
      categoryLabel: "Finance & Systems",
      summary: "Comprehensive financial system for tracking cash flows, accounts receivable/payable aging, and monthly budget vs actual variances.",
      problem: "Small business client struggled to maintain visibility over upcoming vendor payments and overdue client receivables, risking cash shortages.",
      solution: "Built a structured financial spreadsheet model with dynamic aging buckets, automated invoice due-date notifications, and visual cash forecast curves.",
      technology: ["Google Sheets", "Financial Modeling", "Cash Flow Formulas", "Apps Script Alerts", "Data Validation"],
      result: "Improved cash flow predictability by 40% and accelerated overdue receivable collection time by 18 days.",
      highlightMetric: "+40% Cash Predictability"
    },
    {
      id: "proj-5",
      title: "Logistics Delivery & Courier Monitor",
      category: "Systems",
      categoryLabel: "Operations & Systems",
      summary: "Shipment tracking and logistics dashboard covering courier performance, delivery status SLA, and COD collection reconciliation.",
      problem: "E-commerce operation couldn't track lost packages or verify whether courier partners remitted cash-on-delivery (COD) payments on time.",
      solution: "Created an automated logistics reconciliation system that matches courier API tracking status against internal order records and highlights uncollected COD funds.",
      technology: ["Google Sheets", "Courier API Integration", "Apps Script", "Looker Studio", "Reconciliation Engine"],
      result: "Reconciled over $45,000 in pending COD collections and cut lost package investigation times by 75%.",
      highlightMetric: "$45k COD Reconciled"
    },
    {
      id: "proj-6",
      title: "Employee Task & Productivity System",
      category: "WebDev",
      categoryLabel: "Web Applications",
      summary: "Web-based internal portal for recording tasks, tracking billable hours, analyzing team productivity, and generating client invoices.",
      problem: "Remote agency lacked a unified system to measure project hours per employee, leading to underbilled client projects.",
      solution: "Engineered a custom React + Google Workspace web application with real-time timer tracking, task categorization, and automated invoice draft creation.",
      technology: ["React", "JavaScript", "Google Workspace API", "Firebase", "Tailwind CSS"],
      result: "Increased billable hour capture by 28% and streamlined monthly agency client invoicing.",
      highlightMetric: "+28% Billable Capture"
    },
    {
      id: "proj-7",
      title: "Custom Operations Web Application",
      category: "WebDev",
      categoryLabel: "Web Applications",
      summary: "Custom internal web application built for operational workflow management, approval routing, and client record updates.",
      problem: "Legacy email and manual file-sharing created bottlenecks in client onboarding approval workflows.",
      solution: "Built a lightweight, secure web application with role-based access, interactive status cards, and automated Google Workspace integration.",
      technology: ["React", "Node.js", "Firebase Auth", "Google Apps Script API", "Tailwind CSS"],
      result: "Sped up onboarding workflow completion time from 3 days to under 4 hours.",
      highlightMetric: "6x Faster Turnaround"
    },
    {
      id: "proj-8",
      title: "Automated Operational Reporting System",
      category: "Automation",
      categoryLabel: "Automation",
      summary: "Data pipeline system that ingests raw operational CSV data, standardizes field entries, and emails executive summary PDFs automatically every Monday morning.",
      problem: "Operations manager spent Sunday evenings manually downloading, cleaning, and formatting reports for Monday executive meetings.",
      solution: "Implemented an automated script trigger that processes raw data files, updates the central dashboard, generates a sleek PDF summary, and delivers it directly via Gmail.",
      technology: ["Google Apps Script", "Gmail API", "PDF Generation", "Triggers", "Data Cleaning Engine"],
      result: "Completely eliminated weekend manual work while ensuring 100% on-time Monday report delivery.",
      highlightMetric: "Zero Sunday Manual Work"
    }
  ] as Project[],

  techStack: [
    {
      title: "Analytics & BI",
      description: "Data transformation, modeling, and visualization tools",
      items: [
        { name: "Google Sheets", tag: "Expert" },
        { name: "Looker Studio", tag: "Advanced" },
        { name: "Power BI", tag: "Proficient" },
        { name: "Microsoft Excel", tag: "Advanced" },
        { name: "SQL", tag: "Intermediate" }
      ]
    },
    {
      title: "Development Stack",
      description: "Modern web languages and application frameworks",
      items: [
        { name: "HTML / CSS", tag: "Advanced" },
        { name: "JavaScript (ES6+)", tag: "Advanced" },
        { name: "React", tag: "Proficient" },
        { name: "Firebase", tag: "Intermediate" },
        { name: "Tailwind CSS", tag: "Advanced" }
      ]
    },
    {
      title: "Automation & Integration",
      description: "Workflow engines and automated triggers",
      items: [
        { name: "Google Apps Script", tag: "Expert" },
        { name: "REST APIs & Webhooks", tag: "Advanced" },
        { name: "Workflow Automation", tag: "Expert" },
        { name: "Form-to-Sheet Pipelines", tag: "Expert" }
      ]
    },
    {
      title: "Websites & Content",
      description: "Website platforms and CMS solutions",
      items: [
        { name: "WordPress", tag: "Advanced" },
        { name: "Site123", tag: "Proficient" },
        { name: "Google Sites", tag: "Advanced" },
        { name: "Landing Page Systems", tag: "Expert" }
      ]
    },
    {
      title: "Design & Media",
      description: "UI/UX design and visual communication tools",
      items: [
        { name: "Canva Pro", tag: "Advanced" },
        { name: "Dashboard UI Design", tag: "Expert" },
        { name: "Data Visualization", tag: "Expert" },
        { name: "Report & Deck Layouts", tag: "Advanced" }
      ]
    },
    {
      title: "Productivity & Ecosystems",
      description: "Enterprise software ecosystems",
      items: [
        { name: "Google Workspace", tag: "Expert" },
        { name: "Microsoft Office 365", tag: "Advanced" },
        { name: "Git & GitHub", tag: "Intermediate" }
      ]
    }
  ] as TechCategory[],

  workProcess: [
    {
      step: "01",
      title: "UNDERSTAND",
      desc: "Deeply understand the business problem, workflow bottlenecks, data sources, and strategic objectives."
    },
    {
      step: "02",
      title: "ANALYZE",
      desc: "Examine raw data structure, identify operational pain points, and evaluate potential technology solutions."
    },
    {
      step: "03",
      title: "DESIGN",
      desc: "Architect the optimal system workflow, database schema, user interface, and user journey for maximum ease of use."
    },
    {
      step: "04",
      title: "BUILD",
      desc: "Develop the dashboard, automation script, spreadsheet logic, website, or custom web application with precision."
    },
    {
      step: "05",
      title: "OPTIMIZE",
      desc: "Test, refine error handling, automate scheduled triggers, train stakeholders, and document the solution."
    }
  ],

  whyWorkWithMe: [
    {
      title: "BUSINESS + TECHNOLOGY",
      desc: "I speak both technical language and business language. I understand accounting principles and code architecture equally well.",
      icon: "Cpu"
    },
    {
      title: "DATA-DRIVEN",
      desc: "Decisions are backed by quantitative proof. Every feature built serves a measurable operational or financial KPI.",
      icon: "TrendingUp"
    },
    {
      title: "AUTOMATION-FIRST",
      desc: "My first goal is always eliminating repetitive manual work so your team can focus on growth and strategy.",
      icon: "Zap"
    },
    {
      title: "PRACTICAL SOLUTIONS",
      desc: "No unnecessary tech debt or convoluted software. I build intuitive tools your team will actually adopt and enjoy.",
      icon: "CheckCircle2"
    },
    {
      title: "MULTI-DISCIPLINARY",
      desc: "Analytics, finance, technology, automation, and design united in a single cohesive skill set.",
      icon: "Layers"
    },
    {
      title: "CONTINUOUS IMPROVEMENT",
      desc: "Systems are designed to scale, modularly update, and evolve seamlessly as your business requirements expand.",
      icon: "RefreshCw"
    }
  ],

  timeline: [
    {
      period: "Specialization Focus",
      role: "Automation & Business Systems Specialist",
      company: "Technology & Business Consulting",
      desc: "Designing automated workflow pipelines, custom web applications, Looker dashboards, and Google Apps Script solutions for international businesses.",
      category: "Technology & Automation"
    },
    {
      period: "Data & Systems",
      role: "Data Analyst & Dashboard Developer",
      company: "Data & Operations Analytics",
      desc: "Specialized in data cleaning, KPI scorecard development, Google Workspace automation, and financial variance reporting.",
      category: "Data Analytics & BI"
    },
    {
      period: "Financial Analytics",
      role: "Finance & Accounting Systems Specialist",
      company: "Business Systems & Finance",
      desc: "Managed accounts receivable/payable tracking models, commission computation engines, cash flow analysis, and P&L data consolidation.",
      category: "Finance & Accounting"
    }
  ],

  education: {
    degree: "Bachelor of Science in Education",
    major: "Major in Mathematics",
    highlight: "Mathematics background provides a rigorous foundation for analytical thinking, statistical modeling, probability, logic, and quantitative problem-solving.",
    development: [
      "Data Analytics & Visualization Mastery",
      "Accounting & Financial Systems Fundamentals",
      "Google Apps Script & Workspace Developer Certification Path",
      "Full-Stack Web Development (React / Firebase / JavaScript)",
      "Business Intelligence (Looker Studio & Power BI)",
      "Business Process Automation & API Integration"
    ]
  },

  metrics: [
    { label: "DATA", desc: "Analytics & Reporting", code: "ANLYTCS_OK", value: "100%" },
    { label: "SYSTEMS", desc: "Business Solutions Built", code: "SYSTM_30+", value: "30+" },
    { label: "AUTOMATION", desc: "Workflow Time Saved", code: "AUTO_85%", value: "85%" },
    { label: "DASHBOARDS", desc: "Business Intelligence Visuals", code: "DASH_25+", value: "25+" }
  ]
};
