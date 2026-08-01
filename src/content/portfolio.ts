import leadsImage from "../assets/leadsTracker.webp";
import portfolioImage from "../assets/myPortfolio.webp";
import youtubeImage from "../assets/ytClone.webp";
import movieImage from "../assets/Movie_Recommender.webp";

export const portfolio = {
  name: "Ashish Kumar",
  role: "Software developer in progress",
  tagline: "I design and build thoughtful digital experiences.",
  email: "kumar.ashish15905@gmail.com",
  location: "India",
  resumeUrl: "/Ashish_Kumar_Resume.pdf",
  socials: {
    github: "https://github.com/Ashish-Galaxy07",
    linkedin: "https://www.linkedin.com/in/ashish-galaxy/",
    instagram: "https://www.instagram.com/ash_erazz/",
  },
  about: {
    heading: "Curious by nature. Intentional by default.",
    body: "I’m a Computer Science student who enjoys turning a rough idea into a clear, useful product. I’m currently sharpening my foundations in data structures, full-stack development, and product-minded front-end engineering—while exploring AI/ML and developer tooling.",
  },
  skills: [
    { category: "Languages", items: ["Java", "Python", "JavaScript", "C++", "Assembly"] },
    { category: "Full Stack", items: ["React", "TypeScript", "HTML & CSS", "Tailwind CSS", "Next.js", "NestJS","Rest APIs"] },
    { category: "Workflow", items: ["Git & GitHub", "Figma", "Vite", "Vercel", "VS Code"] },
    { category: "Foundations", items: ["Data Structures", "OOPs", "Algorithms"] },
  ],
  projects: [
    {
      number: "01",
      title: "LeadsTracker",
      summary: "A frictionless way to collect and revisit useful links.",
      description:
        "A Chrome extension built around a small but useful habit: save a lead in one click, then find it when it matters. Local persistence keeps the experience fast and private.",
      outcome: "Focused on a minimal workflow with no account or setup friction.",
      tech: ["JavaScript", "Chrome APIs", "Local Storage"],
      github: "https://github.com/Ashish-Galaxy07/leads-tracker-extension",
      image: leadsImage,
    },
    {
      number: "02",
      title: "Portfolio",
      summary: "A personal site designed as a living product, not a template.",
      description:
        "A responsive portfolio that combines content strategy, motion, and interface craft to make projects and progress easy to explore.",
      outcome: "Built with reusable content and component patterns for continuous iteration.",
      tech: ["React19", "TypeScript", "Framer Motion", "Tailwind CSS", "shadcn/UI", "Formspree", "Vite7"],
      github: "https://github.com/Ashish-Galaxy07/galaxy-portfolio",
      image: portfolioImage,
    },
    // {
    //   number: "03",
    //   title: "Weather App",
    //   summary: "A clear weather experience for any city in the world.",
    //   description:
    //     "A responsive interface that turns live OpenWeather data into the essentials: current conditions, location, and an atmosphere that responds to the result.",
    //   outcome: "Practiced asynchronous data states and API-driven UI design.",
    //   tech: ["React", "OpenWeather API", "CSS"],
    //   github: "https://github.com/Ashish-Galaxy07/weather-app",
    //   image: weatherImage,
    // },
    {
      number: "03",
      title: "Movie Recommendation System",
      summary:
        "A hybrid recommendation engine that suggests movies using collaborative and content-based filtering.",
      description:
        "Built a hybrid movie recommendation system combining SVD-based Collaborative Filtering and TF-IDF Content-Based Filtering to recommend movies based on user preferences and movie genres.",
      outcome:
        "Achieved an RMSE of 0.7675 and MAE of 0.6205 on a dataset of 17,754 ratings from 500 users across trial of 200+ movies, while gaining practical experience with recommendation algorithms and machine learning workflows.",
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Scikit-Surprise", "Matplotlib"],
      github: "https://github.com/Ashish-Galaxy07/movie-recommendation-system",
      image: movieImage,
    },
    {
      number: "04",
      title: "YouTube Clone",
      summary: "A close study of a familiar interface and its responsive behavior.",
      description:
        "A responsive front-end recreation of the YouTube home page with a light/dark theme toggle and a layout that adapts cleanly across screen sizes.",
      outcome: "Strengthened layout, responsive CSS, and interaction fundamentals.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Ashish-Galaxy07/youtube_clone",
      image: youtubeImage,
    },
  ],
  journey: [
    {
      period: "2024 — 2028",
      title: "B.Tech, Computer Science Engineering",
      org: "VIT Bhopal University",
      detail: "Building a grounding in computer science, systems, and problem solving.",
    },
    {
      period: "2025 — Present",
      title: "Independent Frontend Developer",
      org: "Personal projects & freelance work",
      detail:
        "Shipping interfaces, learning in public, and turning coursework into useful experiments.",
    },
    {
      period: "2026 — Present",
      title: "Open-source contributor",
      org: "GirlScript Summer of Code",
      detail:
        "Contributing to collaborative software while refining Git, UI/UX, and developer workflows.",
    },
    {
      period: "2026 — Present",
      title: "Summer Intern",
      org: "VLED, IIT Ropar",
      detail:
        "AI Fundamentals, MERN, Real World Open Source Projects, Contribution to VLED",
    }
  ],
};
