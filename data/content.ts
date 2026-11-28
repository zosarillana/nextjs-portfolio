export const profile = {
  name: "Zoren Jake Sarillana",
  nick: "Zo",
  role: "Web Developer",
  location: "Davao City, Philippines",
  email: "zhou991818@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/zosarillana" },
    { label: "Facebook", href: "https://facebook.com/zjakesarillana" },
    { label: "Instagram", href: "https://instagram.com/zo.jake999/" },
  ],
};

export const services = [
  {
    title: "Front end",
    text: "Clean, responsive interfaces built with modern tools. I focus on user experience so your site looks right and works well on every device.",
  },
  {
    title: "Back end",
    text: "Data handling, API integration, and custom features built with frameworks like Laravel and ASP.NET. Reliable and ready to scale.",
  },
  {
    title: "Editing",
    text: "Photoshop and video editing for custom graphics, image touch-ups, and visuals that match your project's style.",
  },
];

export type Tool = { name: string; about: string };
export const toolGroups: { group: string; items: Tool[] }[] = [
  {
    group: "Front end",
    items: [
      { name: "TypeScript", about: "JavaScript with static types, developed by Microsoft. It catches mistakes early and suits large applications." },
      { name: "Angular", about: "Google's TypeScript framework for single-page applications, with a clear standard structure for teams." },
      { name: "React", about: "A JavaScript library for building user interfaces out of reusable components." },
      { name: "Vite", about: "A fast build tool and dev server for modern web projects." },
      { name: "Tailwind CSS", about: "A utility-first CSS framework: you style directly in your markup with predefined classes." },
      { name: "Bootstrap", about: "A mobile-first front end framework with ready-made responsive components." },
      { name: "JavaScript", about: "The scripting language of the web, used for interactivity like menus, animation, and dynamic content." },
      { name: "HTML5", about: "The markup language that structures every web page." },
      { name: "CSS", about: "The language that controls how HTML looks on screen, across one page or a whole site." },
    ],
  },
  {
    group: "Back end",
    items: [
      { name: "PHP", about: "A widely used server-side scripting language built for web development." },
      { name: "Laravel", about: "An open-source PHP framework (created by Taylor Otwell) for building modern web applications." },
      { name: "ASP.NET", about: "Microsoft's framework for web APIs and apps. I pair it with Angular for company systems hosted on IIS." },
      { name: "MySQL", about: "An open-source relational database that stores data in tables, queried with SQL." },
      { name: "MSSQL", about: "Microsoft SQL Server, a relational database I use with ASP.NET projects." },
      { name: "Firebase", about: "Google's backend platform for databases, authentication, and hosting." },
      { name: "Python", about: "A general-purpose language for web apps, automation, and data analysis." },
      { name: "Java", about: "An object-oriented, multiplatform language. I've used it for desktop management systems." },
    ],
  },
  {
    group: "Others",
    items: [
      { name: "Flutter", about: "Google's toolkit for building mobile apps from one codebase. I paired it with Firebase for PersoTest." },
      { name: "Photoshop", about: "Adobe's image editor, which I use for graphics and photo editing." },
      { name: "Filmora", about: "Video editing software with a drag-and-drop timeline." },
      { name: "Stack Overflow", about: "Where I look up how other developers solved the same problem." },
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
  { title: "Suy Portal", client: "Suy Group of Companies", stack: ["Angular", "Material UI", "Tailwind CSS", "TypeScript", "ASP.NET", "MSSQL", "IIS"],
    summary: "A portal for all the systems and websites of Suy Group of Companies.",
    details: "The central portal for the group's systems and websites. It shows events posted by every department (filtered), and lets admins and executives post events across the companies. Hosted on IIS." },
  { title: "SGC CRM", client: "Suy Group of Companies", stack: ["Angular", "Material UI", "Tailwind CSS", "TypeScript", "ASP.NET", "MSSQL", "IIS"],
    summary: "A customer relationship management system built for Suy Group of Companies.",
    details: "A CRM tailored for the group's companies, designed and built end to end. Hosted on IIS." },
  { title: "ITAMS - IT Asset Management System", client: "Ana's Breeders Farms", stack: ["Angular", "Material UI", "Fuse Template", "Tailwind CSS", "TypeScript", "ASP.NET", "MSSQL", "IIS"],
    summary: "A comprehensive IT asset management system for Ana's Breeders Farms.",
    details: "Streamlines the management of IT assets, with efficient tracking and organization. Hosted on IIS." },
  { title: "Secure Docs", client: "Tolentino and Associates Law Firm", stack: ["Laravel", "Tailwind CSS", "JavaScript", "MySQL", "PHP", "Google API", "Hostinger"],
    summary: "A document management app for a law firm, secured with AES-256 and two-factor authentication.",
    details: "A web-based document management application that protects law firm cases with AES-256 tokenization, two-factor authentication, and hybrid security measures. Hosted on Hostinger." },
  { title: "Timi Hardware POSIMS", client: "Timi Hardware", stack: ["Bootstrap", "JavaScript", "HTML", "CSS", "Laravel", "PHP"],
    summary: "Rebuilt the front end of a POS and inventory system for mobile and desktop.",
    details: "Improved the front end for mobile and desktop responsiveness, integrated with Laravel and PHP. The system supports Sub Branch, Main Branch, and Global Branch operations, with WebSockets and APIs for real-time updates." },
  { title: "Cov Tracer PH", client: "Personal project", stack: ["Laravel", "PHP"],
    summary: "A Covid-19 tracker for regions across the Philippines.",
    details: "Pick a region to see active cases, total cases, recoveries, recovery rate, deaths, and fatality rate. Data comes from a third-party API." },
  { title: "DJFES Student Management", client: "Dr. Jovito S. Francisco Elementary School", stack: ["Java", "SQL", "MySQL"],
    summary: "A Java application for managing student records and grades.",
    details: "An object-oriented Java application that manages student records, grades, and other information, with MySQL for storage." },
  { title: "Whispering Pines Hotel Management", client: "Whispering Pines", stack: ["Java", "SQL", "MSSQL"],
    summary: "Client records, payments, and appointment scheduling for a hotel.",
    details: "A Java application built with OOP principles. It tracks payments, keeps detailed client histories, and schedules appointments, with MSSQL for storage." },
  { title: "Paws Connect", client: "Personal project", stack: ["PHP", "JavaScript", "Tailwind CSS", "DaisyUI"],
    summary: "A dating app for furry pets, built from scratch.",
    details: "Built entirely from scratch with PHP on the back end, JavaScript for interactivity, and Tailwind CSS with DaisyUI for the interface." },
  { title: "Campus Connect", client: "Personal project", stack: ["PHP", "Tailwind CSS", "DaisyUI", "MVC"],
    summary: "A learning management system for searching students and printing documents.",
    details: "Searches and manages students, prints documents, and flags duplicate and conflicting schedules. Built from scratch in pure PHP using the MVC pattern." },
  { title: "PersoTest", client: "Personal project", stack: ["Flutter", "Firebase"],
    summary: "A mobile app that finds your Myers-Briggs (MBTI) personality type.",
    details: "Guides users through a series of questions and shows their MBTI type and what it says about their preferences and behavior." },
];

export const certificates = [
  { title: "TESDA CSS NC2", sub: "Computer Systems Servicing National Certificate II" },
  { title: "ITS - Networking", sub: "IT Specialist certification in Networking" },
  { title: "ITS - Network Security", sub: "IT Specialist certification in Network Security" },
  { title: "MediaOne PH", sub: "Internship certificate of completion" },
];

export const timeline = [
  { period: "2024 - Present", title: "Project Software Developer Jr.", org: "Anas Breeders Farms Inc.",
    points: ["Build and maintain company systems with Angular, React, IIS, MSSQL, and TypeScript.", "Troubleshoot and finish projects that were left incomplete.", "Keep clear communication with management and support other developers."] },
  { period: "2023 - 2024", title: "Freelance Developer", org: "H3Dev Team",
    points: ["Front end work with Laravel, JavaScript, and MySQL.", "Delivered custom UI/UX, reports, capstones, web systems, and Java apps for direct clients, and trained them to use what I built."] },
  { period: "Feb - Jun 2024", title: "Intern", org: "MediaOne",
    points: ["Rebuilt the POSIMS front end and wrote the APIs that pass data from back end to front end.", "Improved the front end of LGU-Kabacan Treasury and MedtrackerPH.", "Trained clients on POSIMS and maintained company hardware."] },
  { period: "2020 - 2024", title: "BS Information Technology", org: "University of Mindanao",
    points: ["Coursework in databases, software development, networking, and cybersecurity, plus hands-on projects and an internship."] },
  { period: "2018 - 2020", title: "Senior High, ICT", org: "Philippine Women's College of Davao",
    points: ["Studied Python, Java, JavaScript, PHP, HTML, and CSS, which set me on the path to web development."] },
  { period: "2014 - 2018", title: "Junior High, ICT", org: "Daniel R. Aguinaldo NHS",
    points: ["First exposure to ICT, with a focus on computer hardware servicing: troubleshooting, maintaining, and upgrading systems."] },
];