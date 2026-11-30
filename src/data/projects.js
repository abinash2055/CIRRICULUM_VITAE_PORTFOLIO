
const projectsData = [
  // ==========================================
  // HTML / CSS PROJECTS (4)
  // ==========================================
  {
    id: 1,
    title: "TO DO APP",
    category: "HTML/CSS",
    description:
      "A user-friendly To-Do App for creating, organizing, and managing daily tasks efficiently while keeping track of personal productivity.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    image: "/projects/ToDoApp.png",
    githubLink: "https://github.com/abinash2055/To-Do-App",
    liveLink: "https://abinash2055.github.io/To-Do-App/",
    featured: true,
  },
  {
    id: 2,
    title: "Diary-Milky Landing Page",
    category: "HTML/CSS",
    description:
      "A digital diary platform where users can record daily thoughts, personal experiences, and memorable moments in an organized and convenient way.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    image: "/projects/Milky-Diary.png",
    githubLink: "https://github.com/abinash2055/HTML-DairyWebsite",
    liveLink: "https://abinash2055.github.io/HTML-DairyWebsite/",
    featured: false,
  },
  {
    id: 3,
    title: "Golf Website",
    category: "HTML/CSS",
    description:
      "A restaurant website featuring a menu, services, gallery, and contact section with a mobile-friendly layout.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    image: "/projects/restaurant.png",
    githubLink: "https://github.com/your-username/restaurant",
    liveLink: "",
    featured: false,
  },
  {
    id: 4,
    title: "E-Commerce UI Design",
    category: "HTML/CSS",
    description:
      "A frontend shopping interface with product cards, navigation, category sections, and responsive styling.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Flexbox", "Grid"],
    image: "/projects/ecommerce-ui.png",
    githubLink: "https://github.com/your-username/ecommerce-ui",
    liveLink: "",
    featured: false,
  },

  // ==========================================
  // REACTJS PROJECTS (4)
  // ==========================================
  {
    id: 5,
    title: "Task Management Application",
    category: "ReactJS",
    description:
      "A task management application for organizing daily activities, tracking progress, and managing tasks efficiently.",
    technologies: ["ReactJS", "JavaScript", "Tailwind CSS"],
    image: "/projects/task-manager.png",
    githubLink: "https://github.com/your-username/task-manager",
    liveLink: "",
    featured: true,
  },
  {
    id: 6,
    title: "Weather Forecast Application",
    category: "ReactJS",
    description:
      "A weather application that displays current weather conditions and forecasts using a weather API.",
    technologies: ["ReactJS", "JavaScript", "REST API", "CSS"],
    image: "/projects/weather-app.png",
    githubLink: "https://github.com/your-username/weather-app",
    liveLink: "",
    featured: false,
  },
  {
    id: 7,
    title: "Movie Explorer",
    category: "ReactJS",
    description:
      "A movie discovery application that allows users to explore movies, search titles, and view movie information.",
    technologies: ["ReactJS", "JavaScript", "API", "Tailwind CSS"],
    image: "/projects/movie-explorer.png",
    githubLink: "https://github.com/your-username/movie-explorer",
    liveLink: "",
    featured: false,
  },
  {
    id: 8,
    title: "Expense Tracker",
    category: "ReactJS",
    description:
      "A personal expense tracking interface for recording income, monitoring spending, and viewing financial summaries.",
    technologies: ["ReactJS", "JavaScript", "CSS", "Charts"],
    image: "/projects/expense-tracker.png",
    githubLink: "https://github.com/your-username/expense-tracker",
    liveLink: "",
    featured: false,
  },

  // ==========================================
  // MERN STACK PROJECTS (4)
  // ==========================================
  {
    id: 9,
    title: "E-Commerce Platform",
    category: "MERN",
    description:
      "A full-stack e-commerce platform with product management, authentication, shopping cart, and order processing.",
    technologies: ["MongoDB", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/mern-ecommerce.png",
    githubLink: "https://github.com/your-username/mern-ecommerce",
    liveLink: "",
    featured: true,
  },
  {
    id: 10,
    title: "Learning Management System",
    category: "MERN",
    description:
      "An online learning platform for managing courses, student accounts, learning materials, and course progress.",
    technologies: ["MongoDB", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/learning-management.png",
    githubLink: "https://github.com/your-username/learning-management",
    liveLink: "",
    featured: false,
  },
  {
    id: 11,
    title: "Real-Time Chat Application",
    category: "MERN",
    description:
      "A real-time messaging application with user authentication, chat rooms, and instant communication.",
    technologies: ["MongoDB", "Express.js", "ReactJS", "Node.js", "Socket.IO"],
    image: "/projects/chat-app.png",
    githubLink: "https://github.com/your-username/chat-app",
    liveLink: "",
    featured: false,
  },
  {
    id: 12,
    title: "Job Portal Application",
    category: "MERN",
    description:
      "A job portal connecting employers and job seekers with job listings, applications, and user dashboards.",
    technologies: ["MongoDB", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/job-portal.png",
    githubLink: "https://github.com/your-username/job-portal",
    liveLink: "",
    featured: false,
  },

  // ==========================================
  // PERN STACK PROJECTS (4)
  // ==========================================
  {
    id: 13,
    title: "Inventory Management System",
    category: "PERN",
    description:
      "A full-stack inventory system for managing products, stock levels, suppliers, and inventory transactions.",
    technologies: ["PostgreSQL", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/inventory-system.png",
    githubLink: "https://github.com/your-username/inventory-system",
    liveLink: "",
    featured: true,
  },
  {
    id: 14,
    title: "Hospital Management System",
    category: "PERN",
    description:
      "A hospital management application for organizing patient records, appointments, staff, and medical services.",
    technologies: ["PostgreSQL", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/hospital-management.png",
    githubLink: "https://github.com/your-username/hospital-management",
    liveLink: "",
    featured: false,
  },
  {
    id: 15,
    title: "Event Management Platform",
    category: "PERN",
    description:
      "An event management platform for creating events, managing registrations, and tracking participant information.",
    technologies: ["PostgreSQL", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/event-management.png",
    githubLink: "https://github.com/your-username/event-management",
    liveLink: "",
    featured: false,
  },
  {
    id: 16,
    title: "Project Collaboration System",
    category: "PERN",
    description:
      "A collaborative project management platform with team workspaces, task assignments, and progress tracking.",
    technologies: ["PostgreSQL", "Express.js", "ReactJS", "Node.js"],
    image: "/projects/project-collaboration.png",
    githubLink: "https://github.com/your-username/project-collaboration",
    liveLink: "",
    featured: false,
  },

  // ==========================================
  // PYTHON PROJECTS (4)
  // ==========================================
  {
    id: 17,
    title: "Library Management System",
    category: "Python",
    description:
      "A library management application for maintaining book records, managing members, and tracking book borrowing.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    image: "/projects/library-management.png",
    githubLink: "https://github.com/your-username/library-management",
    liveLink: "",
    featured: true,
  },
  {
    id: 18,
    title: "Student Management System",
    category: "Python",
    description:
      "A student information system for managing student profiles, academic records, attendance, and results.",
    technologies: ["Python", "Django", "MySQL", "Bootstrap"],
    image: "/projects/student-management.png",
    githubLink: "https://github.com/your-username/student-management",
    liveLink: "",
    featured: false,
  },
  {
    id: 19,
    title: "File Management Automation",
    category: "Python",
    description:
      "A Python automation utility that organizes files into folders based on file extensions and categories.",
    technologies: ["Python", "OS Module", "Pathlib", "Automation"],
    image: "/projects/file-automation.png",
    githubLink: "https://github.com/your-username/file-automation",
    liveLink: "",
    featured: false,
  },
  {
    id: 20,
    title: "Web Scraping Application",
    category: "Python",
    description:
      "A web scraping application that collects structured information from web pages and exports the results.",
    technologies: ["Python", "BeautifulSoup", "Requests", "Pandas"],
    image: "/projects/web-scraping.png",
    githubLink: "https://github.com/your-username/web-scraping",
    liveLink: "",
    featured: false,
  },

  // ==========================================
  // AI / ML PROJECTS (4)
  // ==========================================
  {
    id: 21,
    title: "AI Chatbot Assistant",
    category: "AI/ML",
    description:
      "An intelligent chatbot interface designed to answer user questions and provide conversational assistance.",
    technologies: ["Python", "Machine Learning", "NLP", "LLM"],
    image: "/projects/ai-chatbot.png",
    githubLink: "https://github.com/your-username/ai-chatbot",
    liveLink: "",
    featured: true,
  },
  {
    id: 22,
    title: "House Price Prediction",
    category: "AI/ML",
    description:
      "A machine learning model that estimates house prices using property features and historical housing data.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    image: "/projects/house-price.png",
    githubLink: "https://github.com/your-username/house-price-prediction",
    liveLink: "",
    featured: false,
  },
  {
    id: 23,
    title: "Sentiment Analysis System",
    category: "AI/ML",
    description:
      "A natural language processing application that identifies sentiment in text, reviews, and user feedback.",
    technologies: ["Python", "NLP", "NLTK", "Scikit-learn"],
    image: "/projects/sentiment-analysis.png",
    githubLink: "https://github.com/your-username/sentiment-analysis",
    liveLink: "",
    featured: false,
  },
  {
    id: 24,
    title: "Image Classification System",
    category: "AI/ML",
    description:
      "An image classification project that uses deep learning to identify and categorize images.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN"],
    image: "/projects/image-classification.png",
    githubLink: "https://github.com/your-username/image-classification",
    liveLink: "",
    featured: false,
  },
];

export default projectsData;
