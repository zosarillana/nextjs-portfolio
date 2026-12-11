
export const profile = {
  name: "Zoren Jake Sarillana",
  nick: "Zo",
  role: "Full Stack Developer",
  location: "Davao City, Philippines",
  email: "zjake.sarillana@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/zosarillana" },
    { label: "Facebook", href: "https://facebook.com/zjakesarillana" },
    { label: "Instagram", href: "https://instagram.com/zo.jake999/" },
  ],
};


export const services = [
  {
    title: "Front-End Development",
    text: "Build modern, responsive, and user-friendly interfaces using React, Angular, and TypeScript. From business dashboards and management portals to interactive messaging interfaces, I focus on usability, performance, and responsive design.",
  },
  {
    title: "Back-End Development",
    text: "Develop reliable server-side applications, REST APIs, authentication systems, and business logic using Laravel, PHP, ASP.NET, and Node.js. Build secure and maintainable backend solutions that support real-world business operations.",
  },
  {
    title: "Full-Stack Application Development",
    text: "Design and develop complete web applications from frontend to backend. Handle system architecture, database design, API development, user interfaces, and deployment to deliver solutions tailored to business requirements.",
  },
  {
    title: "Enterprise & Business Systems",
    text: "Develop business applications such as inventory management systems, attendance monitoring systems, purchase requisition platforms, IT asset management systems, and executive dashboards that streamline organizational workflows.",
  },
  {
    title: "API Integration & Automation",
    text: "Connect applications, third-party services, databases, and external systems through API integrations. Automate repetitive processes, synchronize business data, and implement real-time communication and application features.",
  },
  {
    title: "System Maintenance & Deployment",
    text: "Maintain existing applications, troubleshoot production issues, implement enhancements, and support legacy systems. Handle database maintenance, application deployment, server configuration, and ongoing system improvements.",
  },
  {
    title: "Graphic & Video Editing",
    text: "Create and edit digital visuals using Photoshop and Filmora, including custom graphics, image enhancements, promotional materials, and video content for personal and business projects.",
  },
];


export type Tool = { name: string; about: string };

export const toolGroups: { group: string; items: Tool[] }[] = [
  {
    group: "Front end",
    items: [
      {
        name: "TypeScript",
        about:
          "JavaScript with static types, developed by Microsoft. It catches mistakes early and suits large applications.",
      },
      {
        name: "Angular",
        about:
          "Google's TypeScript framework for single-page applications, with a clear standard structure for teams.",
      },
      {
        name: "React",
        about:
          "A JavaScript library for building user interfaces out of reusable components.",
      },
      {
        name: "Vite",
        about: "A fast build tool and dev server for modern web projects.",
      },
      {
        name: "Tailwind CSS",
        about:
          "A utility-first CSS framework: you style directly in your markup with predefined classes.",
      },
      {
        name: "Bootstrap",
        about:
          "A mobile-first front end framework with ready-made responsive components.",
      },
      {
        name: "JavaScript",
        about:
          "The scripting language of the web, used for interactivity like menus, animation, and dynamic content.",
      },
      {
        name: "HTML5",
        about: "The markup language that structures every web page.",
      },
      {
        name: "CSS",
        about:
          "The language that controls how HTML looks on screen, across one page or a whole site.",
      },
    ],
  },
  {
    group: "Back end",
    items: [
      {
        name: "PHP",
        about:
          "A widely used server-side scripting language built for web development.",
      },
      {
        name: "Laravel",
        about:
          "An open-source PHP framework created by Taylor Otwell for building modern web applications.",
      },
      {
        name: "ASP.NET",
        about:
          "Microsoft's framework for web APIs and apps. I pair it with Angular for company systems hosted on IIS.",
      },
      {
        name: "MySQL",
        about:
          "An open-source relational database that stores data in tables, queried with SQL.",
      },
      {
        name: "MSSQL",
        about:
          "Microsoft SQL Server, a relational database I use with ASP.NET projects.",
      },
      {
        name: "Firebase",
        about:
          "Google's backend platform for databases, authentication, and hosting.",
      },
      {
        name: "Python",
        about:
          "A general-purpose language for web apps, automation, and data analysis.",
      },
      {
        name: "Java",
        about:
          "An object-oriented, multiplatform language. I've used it for desktop management systems.",
      },
    ],
  },
  {
    group: "Others",
    items: [
      {
        name: "Flutter",
        about:
          "Google's toolkit for building mobile apps from one codebase. I paired it with Firebase for PersoTest.",
      },
      {
        name: "Photoshop",
        about:
          "Adobe's image editor, which I use for graphics and photo editing.",
      },
      {
        name: "Filmora",
        about: "Video editing software with a drag-and-drop timeline.",
      },
      {
        name: "Stack Overflow",
        about: "Where I look up how other developers solved the same problem.",
      },
    ],
  },
];

export type Project = {
  title: string;
  summary: string;
  details: string;
  stack: string[];
  client: string;
};

export const projects: Project[] = [
  {
    title: "IMS - Inventory Management System",
    client: "Agri Exim FZE",
    stack: [
      "NAS Asustor ADM",
      "Vite",
      "Typescript",
      "Node.js",
      "Git",
      "Laravel",
      "PHP",
      "MYSQL",
      "Axios",
      "Reverb",
      "Tailwind",
      "Shadcn",
    ],
    summary:
      "An enterprise inventory and asset management system for tracking company assets, components, and stock.",
    details:
      "Developed a centralized inventory and asset management platform with a Laravel API backend and React frontend. The system manages asset records, employee assignments, asset history, and inventory information. It supports serialized assets with parent-child component relationships, as well as non-serialized inventory stocks. Built with API-driven operations, authentication, and real-time capabilities, and deployed within the company's infrastructure.",
  },
  {
    title: "CEO Dashboard",
    client: "Agri Exim FZE",
    stack: [
      "Vite",
      "Typescript",
      "Node.js",
      "Git",
      "Laravel",
      "PHP",
      "MYSQL",
      "Axios",
      "Reverb",
      "Tailwind",
      "Shadcn",
    ],
    summary:
      "A management dashboard consolidating operational and production information for executive monitoring.",
    details:
      "Developing a centralized dashboard that presents business and production information for management. Includes Daily Production Report (DPR) data synchronization from Excel workbooks, automated import monitoring, production output and yield tracking, and daily and month-to-date target comparisons. Built with a React and TypeScript frontend and Laravel API backend, with database-driven reporting and automated data synchronization.",
  },
  {
    title: "PRS - Purchase Requisition System",
    client: "Agri Exim FZE",
    stack: [
      "Vite",
      "Typescript",
      "Node.js",
      "Git",
      "Laravel",
      "PHP",
      "MYSQL",
      "Axios",
      "Reverb",
      "Tailwind",
      "Shadcn",
    ],
    summary:
      "A procurement management system for handling purchase requisitions, purchasing workflows, and procurement records.",
    details:
      "Developing a web-based Purchase Requisition System that streamlines purchasing workflows and centralizes procurement records. Includes purchase request management, purchase reports, vendor and payment information, user and department management, and other procurement-related workflows. Built with a React and TypeScript frontend and Laravel backend, with authenticated API integration.",
  },
  {
    title: "One UI/IMS (Legacy Backjob)",
    client: "Agri Exim FZE",
    stack: [
      "Laravel",
      "PHP",
      "React",
      "Javascript",
      "MYSQL",
      "Axios",
      "Tailwind",
    ],
    summary:
      "Legacy system maintenance and enhancements for an existing internal inventory management application.",
    details:
      "Handled maintenance, troubleshooting, and development backjobs for an existing inventory management application. Worked across the Laravel backend and React frontend, addressing application issues and improving existing functionality while supporting the continued operation of the legacy system.",
  },
  {
    title: "AMS/Attendance Monitoring System (Legacy Backjob)",
    client: "Agri Exim FZE",
    stack: [
      "ZK Teco Biometric",
      "Laravel",
      "PHP",
      "React",
      "Javascript",
      "MYSQL",
      "Axios",
      "Tailwind",
    ],
    summary:
      "An employee attendance and timekeeping system integrating biometric records with attendance monitoring.",
    details:
      "Maintained and enhanced the company's attendance monitoring and timekeeping application. The system works with ZKTeco biometric devices and employee records to support attendance monitoring, shift schedules, and timekeeping processes. Responsibilities include backend and frontend enhancements, troubleshooting, attendance-related logic improvements, and support for existing production workflows.",
  },
  {
    title: "Agri Exim One UI (Legacy Backjob)",
    client: "Agri Exim FZE",
    stack: [
      "Laravel",
      "PHP",
      "React Native",
      "Javascript",
      "MYSQL",
      "Axios",
      "Tailwind CSS",
    ],
    summary:
      "Legacy application support and development backjobs for an existing Agri Exim internal system.",
    details:
      "Provided ongoing maintenance and development support for an existing internal application. Worked with its Laravel backend, React Native components, and MySQL database to address issues, maintain existing functionality, and implement required enhancements as part of the company's legacy system support.",
  },
  {
    title: "Suy Portal",
    client: "Suy Group of Companies",
    stack: [
      "Angular",
      "Material UI",
      "Tailwind CSS",
      "TypeScript",
      "ASP.NET",
      "MSSQL",
      "IIS",
    ],
    summary:
      "A centralized corporate portal connecting company systems, websites, and organizational events.",
    details:
      "Contributed to the development and continued maintenance of a centralized portal for Suy Group of Companies. The platform connects company systems and websites and provides department-specific event information. Administrators and executives can publish events across companies. Also handled post-deployment backjobs, enhancements, and maintenance to support the platform's continued use. Hosted on IIS.",
  },
  {
    title: "SGC CRM",
    client: "Suy Group of Companies",
    stack: [
      "Angular",
      "Material UI",
      "Tailwind CSS",
      "TypeScript",
      "ASP.NET",
      "MSSQL",
      "IIS",
    ],
    summary:
      "A customer relationship management application designed for the business operations of Suy Group of Companies.",
    details:
      "A web-based CRM application built for Suy Group of Companies. Developed using Angular, TypeScript, ASP.NET, and Microsoft SQL Server, with deployment on IIS. Designed to provide a centralized application for customer relationship management and related business processes.",
  },
  {
    title: "ITAMS - IT Asset Management System",
    client: "Ana's Breeders Farms",
    stack: [
      "Angular",
      "Material UI",
      "Fuse Template",
      "Tailwind CSS",
      "TypeScript",
      "ASP.NET",
      "MSSQL",
      "IIS",
    ],
    summary:
      "An enterprise IT asset management system for organizing, tracking, and monitoring company IT assets.",
    details:
      "Developed a centralized IT Asset Management System to streamline the recording, organization, and tracking of company IT assets. Built using Angular, TypeScript, ASP.NET, and Microsoft SQL Server. The application remains actively used by Ana's Breeders Farms and is hosted on IIS.",
  },
  {
    title: "Arkila PH - Messaging Interface",
    client: "Arkila PH",
    stack: [
      "React",
      "Node.js",
      "JavaScript",
      "Git",
    ],
    summary:
      "A Messenger-style messaging interface designed for communication between platform users.",
    details:
      "Developed the frontend messaging experience for Arkila PH, including the messaging menu and conversation interface. Designed the interface around familiar messaging applications such as Facebook Messenger and WhatsApp, with an intuitive layout for navigating conversations and communicating with other users. Integrated frontend components with backend services and APIs.",
  },
  {
    title: "Secure Docs",
    client: "Tolentino and Associates Law Firm",
    stack: [
      "Laravel",
      "Tailwind CSS",
      "JavaScript",
      "MySQL",
      "PHP",
      "Google API",
      "Hostinger",
    ],
    summary:
      "A document management app for a law firm, secured with AES-256 and two-factor authentication.",
    details:
      "A web-based document management application that protects law firm cases with AES-256 tokenization, two-factor authentication, and hybrid security measures. Hosted on Hostinger.",
  },
  {
    title: "Timi Hardware POSIMS",
    client: "Timi Hardware",
    stack: ["Bootstrap", "JavaScript", "HTML", "CSS", "Laravel", "PHP"],
    summary:
      "Rebuilt the front end of a POS and inventory system for mobile and desktop.",
    details:
      "Improved the front end for mobile and desktop responsiveness, integrated with Laravel and PHP. The system supports Sub Branch, Main Branch, and Global Branch operations, with WebSockets and APIs for real-time updates.",
  },
  {
    title: "Cov Tracer PH",
    client: "Personal project",
    stack: ["Laravel", "PHP"],
    summary: "A Covid-19 tracker for regions across the Philippines.",
    details:
      "Pick a region to see active cases, total cases, recoveries, recovery rate, deaths, and fatality rate. Data comes from a third-party API.",
  },
  {
    title: "DJFES Student Management",
    client: "Dr. Jovito S. Francisco Elementary School",
    stack: ["Java", "SQL", "MySQL"],
    summary: "A Java application for managing student records and grades.",
    details:
      "An object-oriented Java application that manages student records, grades, and other information, with MySQL for storage.",
  },
  {
    title: "Whispering Pines Hotel Management",
    client: "Whispering Pines",
    stack: ["Java", "SQL", "MSSQL"],
    summary:
      "Client records, payments, and appointment scheduling for a hotel.",
    details:
      "A Java application built with OOP principles. It tracks payments, keeps detailed client histories, and schedules appointments, with MSSQL for storage.",
  },
  {
    title: "Paws Connect",
    client: "Personal project",
    stack: ["PHP", "JavaScript", "Tailwind CSS", "DaisyUI"],
    summary: "A dating app for furry pets, built from scratch.",
    details:
      "Built entirely from scratch with PHP on the back end, JavaScript for interactivity, and Tailwind CSS with DaisyUI for the interface.",
  },
  {
    title: "Campus Connect",
    client: "Personal project",
    stack: ["PHP", "Tailwind CSS", "DaisyUI", "MVC"],
    summary:
      "A learning management system for searching students and printing documents.",
    details:
      "Searches and manages students, prints documents, and flags duplicate and conflicting schedules. Built from scratch in pure PHP using the MVC pattern.",
  },
  {
    title: "PersoTest",
    client: "Personal project",
    stack: ["Flutter", "Firebase"],
    summary:
      "A mobile app that finds your Myers-Briggs (MBTI) personality type.",
    details:
      "Guides users through a series of questions and shows their MBTI type and what it says about their preferences and behavior.",
  },
];

export const certificates = [
  {
    title: "TESDA CSS NC2",
    sub: "Computer Systems Servicing National Certificate II",
  },
  {
    title: "ITS - Networking",
    sub: "IT Specialist certification in Networking",
  },
  {
    title: "ITS - Network Security",
    sub: "IT Specialist certification in Network Security",
  },
  {
    title: "MediaOne PH",
    sub: "Internship certificate of completion",
  },
];

// ─────────────────────────────────────────────
// PROFESSIONAL TIMELINE
// ─────────────────────────────────────────────

export const timeline = [
  // ────────────── Work ──────────────
  {
    period: "Aug 2025 — Present",
    title: "Information Technology Supervisor",
    org: "Agri Exim FZE · Philippines · On-site",
    current: true,
    points: [
      "Lead the development, deployment, and maintenance of internal business systems across the organization, including six deployed systems and legacy applications.",
      "Make technical decisions on system architecture, frameworks, database structures, and development workflows.",
      "Develop and maintain full-stack applications using Laravel, PHP, React, TypeScript, MySQL, and related technologies.",
      "Build and integrate REST APIs, authentication systems, real-time features, automated processes, and third-party services.",
      "Manage application deployments, production troubleshooting, database maintenance, and system integrations.",
      "Collaborate with management and department stakeholders to translate business requirements into practical software solutions.",
      "Provide additional IT support, including computer troubleshooting and technical assistance when needed.",
    ],
  },
  {
    period: "Aug 2025 — Present",
    title: "Front End Developer",
    org: "Arkila PH · Davao Region, PH · Remote",
    current: true,
    points: [
      "Develop and maintain React.js interfaces for the Arkila PH platform.",
      "Designed and developed the frontend messaging menu and messaging interface, following familiar Messenger-style interaction patterns.",
      "Built conversation views and messaging UI components and integrated them with backend services and APIs.",
      "Contribute to Node.js services, API integration, and other front-end functionality.",
      "Collaborate remotely with a distributed product team to deliver application features.",
    ],
  },
  {
    period: "Jan 2022 — Present",
    title: "Full Stack Developer",
    org: "Freelance · Remote",
    current: true,
    points: [
      "Design, develop, and deploy custom web applications and software solutions for independent clients.",
      "Build responsive front-end interfaces, REST APIs, database structures, and backend services.",
      "Handle the complete development lifecycle, from requirements gathering and system planning to deployment and maintenance.",
      "Work with various technologies, including Laravel, PHP, JavaScript, React, MySQL, and other modern development tools.",
    ],
  },
  {
    period: "Aug 2024 — Aug 2025",
    title: "Project Software Developer",
    org: "Ana's Breeders Farms Inc. · Davao Region, PH · On-site",
    points: [
      "Developed and delivered enterprise applications using Angular, TypeScript, ASP.NET, and Microsoft SQL Server.",
      "Built ITAMS (IT Asset Management System), a centralized solution for tracking and managing company IT assets, which remains actively used today.",
      "Contributed to the development of Suy Portal, a centralized corporate platform connecting company systems and websites, which continues to serve the organization.",
      "Handled post-deployment backjobs, enhancements, and maintenance for Suy Portal, ensuring continued functionality and usability.",
      "Translated operational requirements into functional software solutions through direct collaboration with company stakeholders.",
      "Participated in application deployment, production troubleshooting, and ongoing system improvements.",
    ],
  },
  {
    period: "Feb 2024 — Jun 2024",
    title: "IT Intern",
    org: "MediaOne · Full-time",
    points: [
      "Rebuilt the front end of POSIMS and developed APIs connecting frontend and backend services.",
      "Improved the interfaces of LGU-Kabacan Treasury and MedtrackerPH.",
      "Assisted with client training, system maintenance, and hardware troubleshooting.",
      "Gained practical experience in full-stack development, client communication, and technical support.",
    ],
  },

  // ────────────── Education ──────────────
  {
    period: "2020 — 2024",
    title: "BS Information Technology",
    org: "University of Mindanao",
    type: "education",
    points: [
      "Studied software development, database management, networking, and cybersecurity.",
      "Developed academic software projects and gained practical industry experience through an internship.",
    ],
  },
  {
    period: "2018 — 2020",
    title: "Senior High School · ICT Strand",
    org: "Philippine Women's College of Davao",
    type: "education",
    points: [
      "Studied programming fundamentals, including Python, Java, JavaScript, PHP, HTML, and CSS.",
      "Developed foundational knowledge in information technology and software development.",
    ],
  },
  {
    period: "2014 — 2018",
    title: "Junior High School",
    org: "Daniel R. Aguinaldo NHS",
    type: "education",
    points: [
      "Developed an early interest in information technology, computer hardware, and troubleshooting.",
      "Gained foundational experience in computer systems servicing, maintenance, and upgrading.",
    ],
  },
];
