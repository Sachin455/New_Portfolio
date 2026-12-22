import txnshare from "../assets/projects/txnshare.jpg";
import gateway from "../assets/projects/llm-gateway.svg";
import chhito from "../assets/projects/chhito.jpg";
import island from "../assets/projects/island-survival.jpg";

export const EMAIL = "karkisachin455@gmail.com";
export const RESUME_LINK = "https://drive.google.com/file/d/1EG0vFlrI5G7PvSHlAmsybF1E_ls09yvn/view?usp=sharing";

export const HERO_CONTENT = `I build APIs and backend systems with Python, FastAPI and Flask. Right now I'm building an LLM gateway that connects apps to AI providers like OpenAI and Claude. I'm based in Banepa, Nepal, and open to remote work.`;

export const EXPERIENCES = [
  {
    year: "Current",
    role: "Freelance Developer",
    company: "Independent",
    description: `Working on client projects on my own, from planning and database design to the finished interface.`,
    technologies: ["Python", "Flutter", "Firebase"],
  },
  {
    year: "Jan 2024 - Jul 2024",
    role: "Junior Python Developer",
    company: "Vanilla Transtechnor",
    description: `Designed and developed features with a cross-functional team, wrote unit and integration tests, and took part in code reviews.`,
    technologies: ["Python", "FastAPI", "Postgres", "pytest"],
  },
  {
    year: "Sep 2023 - Dec 2023",
    role: "Backend Intern",
    company: "Vanilla Transtechnor",
    description: `Built REST APIs with FastAPI and Django, optimized SQL queries, tested APIs in Postman and reached 95% unit test coverage.`,
    technologies: ["Python", "FastAPI", "Django", "SQL"],
  },
];

export const PROJECTS = [
  {
    id: 1,
    name: "TxnShare",
    image: txnshare,
    description:
      "Gives each account holder private access to their own transactions and documents. An admin imports Excel or CSV files, and users filter their records and download PDF statements. Screenshot shows sample data.",
    githubLink: "https://github.com/Sachin455/samrat",
    technologies: ["Python", "Flask", "SQLite", "openpyxl", "ReportLab", "pytest"],
  },
  {
    id: 2,
    name: "Chhito",
    image: chhito,
    description:
      "A free Nepali typing trainer for the Romanized layout, with a speed test, a six-level practice game and a Mac keyboard layout. It works without installing a Nepali keyboard.",
    githubLink: "https://github.com/Sachin455/Nepali-Typing",
    liveLink: "https://sachin455.github.io/Nepali-Typing/",
    technologies: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: 3,
    name: "llm-gateway",
    status: "In progress",
    image: gateway,
    description:
      "One FastAPI service between an app and its AI providers. The Docker setup and first endpoint are done. Login checks, rate limits, fallback and cost tracking come next.",
    githubLink: "https://github.com/Sachin455/llm-gateway",
    technologies: ["Python", "FastAPI", "Docker"],
  },
  {
    id: 4,
    name: "Island Survival",
    status: "In progress",
    image: island,
    description:
      "A 3D island survival game in Godot, with an animated character, a follow camera, a day and night cycle and touch controls for mobile.",
    githubLink: "https://github.com/Sachin455/godot_game",
    technologies: ["Godot", "GDScript", "Python"],
  },
];
