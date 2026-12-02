export const portfolioData = {
  profile: {
    name: "Visarg Bhatporiya",
    role: "QA MANUAL TESTER",
    headline: "ENSURING SOFTWARE QUALITY, RELIABILITY & SEAMLESS USER EXPERIENCES.",
    bio: "I'm Visarg Bhatporiya — a motivated QA Manual Tester with hands-on experience in software testing, STLC, test case design, functional testing, regression testing, defect reporting, API testing, and database validation.",
    subBio: "Skilled in identifying, documenting, and troubleshooting software issues in Agile teams, backed by a strong technical foundation in ASP.NET Core, Web API, SQL Server, JavaScript, and Postman.",
    location: "Surat, Gujarat, India",
    availability: "Available for Full-time QA Roles",
    email: "vickybhatporiya123@gmail.com",
    phone: "+91 97122 53905",
    linkedin: "https://www.linkedin.com/in/visarg-bhatporiya/",
    github: "https://github.com/VisargBhatporiya",
    avatarImage: "/visarg-portrait.jpg",
    stats: [
      { label: "ROLE", value: "QA MANUAL TESTER" },
      { label: "BASED IN", value: "SURAT, GUJARAT" },
      { label: "QA FOCUS", value: "STLC / API / SQL" },
      { label: "EDUCATION", value: "MCA / CGPA 8.23" },
      { label: "INTERNSHIP", value: "TOSHAL INFOTECH" },
      { label: "AVAILABILITY", value: "FULL-TIME QA" }
    ]
  },

  expertise: [
    {
      id: "01",
      icon: "✓",
      title: "QA & Manual Testing",
      description: "Hands-on experience in software testing across the STLC, including test case design, functional testing, regression testing, defect reporting, and software quality assurance in Agile environments.",
      tags: ["MANUAL TESTING", "STLC", "TEST CASE DESIGN", "FUNCTIONAL TESTING", "REGRESSION TESTING", "DEFECT REPORTING"]
    },
    {
      id: "02",
      icon: "🔌",
      title: "API Testing & Database Validation",
      description: "Validating RESTful APIs, endpoint responses, and backend database integrity using Postman, SQL Server Management Studio (SSMS), SQL queries, and Selenium tooling.",
      tags: ["POSTMAN", "API TESTING", "SSMS", "SQL SERVER", "DB VALIDATION", "SELENIUM"]
    },
    {
      id: "03",
      icon: "</>",
      title: "Backend & Application Workflows",
      description: "Strong technical background in ASP.NET Core, ASP.NET Core MVC, Web API, Entity Framework Core, SignalR, C#, JavaScript, Python, Java, PHP, React.js, Node.js, and Flutter.",
      tags: ["ASP.NET CORE", "C#", "WEB API", "EF CORE", "JAVASCRIPT", "REACT.JS"]
    },
    {
      id: "04",
      icon: "⚙",
      title: "Mendix Low-Code & Developer Tools",
      description: "Building and validating business workflows in Mendix (domain modeling, microflows, pages, associations, enumerations, CRUD operations) alongside Visual Studio, VS Code, Git, GitHub, XAMPP, and Android Studio.",
      tags: ["MENDIX", "MICROFLOWS", "DOMAIN MODELING", "GIT / GITHUB", "VISUAL STUDIO", "VS CODE"]
    }
  ],

  projects: [
    {
      id: "01",
      number: "01",
      title: "BidWicket — Real-Time Cricket Auction Platform",
      category: "REAL-TIME AUCTION PLATFORM (.NET CORE)",
      period: "DEC 2025 — MAY 2026",
      description: "Developed a real-time cricket auction platform using ASP.NET Core MVC, Entity Framework Core, SignalR, and SQL Server with live bidding, countdown timers, and role-based workflows.",
      tags: ["ASP.NET Core MVC", "EF Core", "SignalR", "SQL Server", "REST API"],
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&auto=format&fit=crop",
      highlights: [
        "Developed a real-time cricket auction platform using ASP.NET Core MVC, Entity Framework Core, SignalR, and SQL Server.",
        "Implemented live bidding functionality with real-time updates, countdown timers, and auction management features.",
        "Built secure role-based authentication and authorization system for Super Admin, Admin, Team, and Viewer modules.",
        "Designed responsive and modern IPL-style user interfaces with dynamic dashboards, team management, player management, and auction analytics.",
        "Developed RESTful APIs, integrated real-time communication using SignalR, and optimized database operations for smooth auction performance."
      ]
    },
    {
      id: "02",
      number: "02",
      title: "WorkSphere — Job Portal",
      category: "FULL-STACK JOB PORTAL (MERN STACK)",
      period: "MAR 2025 — MAY 2025",
      description: "Built a job portal using the MERN stack to efficiently connect job seekers and employers with secure JWT authentication, advanced search filters, and scalable RESTful APIs.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "bcrypt"],
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop",
      highlights: [
        "Built a job portal using the MERN stack to efficiently connect job seekers and employers.",
        "Implemented secure user authentication with JWT and bcrypt.",
        "Developed advanced search filters and a responsive React-based UI.",
        "Created scalable RESTful APIs using Node.js and Express.js and managed data with MongoDB."
      ]
    },
    {
      id: "03",
      number: "03",
      title: "Learning Management System",
      category: "EDUCATION PLATFORM (LARAVEL)",
      period: "MAR 2025 — MAY 2025",
      description: "Developed a comprehensive Learning Management System using Laravel with dedicated student and admin panels, course enrollment, progress tracking, multimedia lessons, and quizzes.",
      tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Responsive UI"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
      highlights: [
        "Developed a comprehensive LMS using Laravel with dedicated student and admin panels.",
        "Implemented features including interactive course enrollment, progress tracking, multimedia lessons, and quizzes.",
        "Enhanced user experience through responsive design and secure data handling."
      ]
    },
    {
      id: "04",
      number: "04",
      title: "Medico — Pharmacy & Inventory System",
      category: "E-COMMERCE & INVENTORY (LARAVEL + ANDROID)",
      period: "DEC 2023 — FEB 2024",
      description: "Designed a user-friendly interface with role-based access for Admin and Customers, encrypted credentials, Razorpay payment integration, and real-time medicine inventory tracking.",
      tags: ["Laravel", "Android", "Razorpay", "PHP", "SQL"],
      image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=800&auto=format&fit=crop",
      highlights: [
        "Designed a user-friendly interface with role-based access for Admin and Customers.",
        "Implemented secure login and registration system with encrypted user credentials.",
        "Integrated Razorpay payment gateway for secure and seamless online transactions.",
        "Built a real-time inventory system to track medicine availability and prevent overbooking."
      ]
    }
  ],

  journal: [
    {
      id: "01",
      date: "DEC 2025 — MAY 2026",
      category: "WORK EXPERIENCE",
      title: "Intern @ Toshal Infotech Pvt. Ltd",
      summary: "Developed scalable backend services using .NET Core and C# for enterprise legal case management workflows, built interactive UIs with Bootstrap, JavaScript, and jQuery, implemented document search with Elasticsearch in an Agile environment, and assisted with API integration, database operations, debugging, and issue resolution.",
      tags: [".NET CORE", "C#", "ELASTICSEARCH", "API INTEGRATION", "DEBUGGING", "AGILE"],
      linkText: "Experience"
    },
    {
      id: "02",
      date: "2024 — 2026 • 2021 — 2024",
      category: "EDUCATION",
      title: "MCA (CGPA 8.23) & BCA (CGPA 6.86)",
      summary: "Master of Computer Application (MCA) from Uka Tarsadia University (2024–2026, CGPA 8.23) and Bachelor of Computer Application (BCA) from Veer Narmad South Gujarat University (2021–2024, CGPA 6.86).",
      tags: ["UKA TARSADIA UNIVERSITY", "VNSGU", "MCA 8.23", "BCA 6.86"],
      linkText: "Academics"
    },
    {
      id: "03",
      date: "CERTIFICATIONS",
      category: "VERIFIED CREDENTIALS",
      title: "Mendix Rapid Developer, NPTEL Python & Prompt Engineering",
      summary: "Completed Rapid Developer Certification (Mendix), Joy with Python (NPTEL), and Introduction to Prompt Engineering (LinkedIn), combining low-code application logic, Python fundamentals, and modern engineering workflows.",
      tags: ["MENDIX RAPID DEV", "NPTEL PYTHON", "LINKEDIN", "PROMPT ENGINEERING"],
      linkText: "Credentials"
    },
    {
      id: "04",
      date: "QA PRACTICE",
      category: "TESTING & QUALITY ASSURANCE",
      title: "STLC, Functional & Regression Testing, API & DB Validation",
      summary: "Applying structured test case design, functional and regression verification, defect documentation, Postman API validation, and SQL Server database checks to ensure reliable releases and smooth user experiences.",
      tags: ["STLC", "TEST CASES", "POSTMAN", "SSMS", "DEFECT REPORTING"],
      linkText: "QA Workflow"
    }
  ]
};
