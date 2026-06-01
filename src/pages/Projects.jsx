import { Github, ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import project1 from "@/assets/projects_img/project.png";
import project2 from "@/assets/projects_img/Interview-prep.png";
import project3 from "@/assets/projects_img/dashboard.png";
import project4 from "@/assets/projects_img/ecommerce.webp";
import project5 from "@/assets/projects_img/gemini.png";
import project6 from "@/assets/projects_img/weather.png";
import project7 from "@/assets/projects_img/expense.webp";

const projects = [
  {
    title: "Prism AI SaaS App",
    description:
      "An all-in-one AI SaaS platform with a versatile suite of tools for everyday workflows and creative tasks.",
    image: project1,
    code: "https://github.com/muzammilrahman-code/prism-ai",
    live: "https://prism-ai-saasapp.vercel.app/",
    tags: ["AI", "SaaS", "Productivity", "React"],
  },
  {
    title: "AI Mock Interview Prep",
    description:
      "An AI-powered app that simulates real interview scenarios and helps users sharpen their interview skills.",
    image: project2,
    code: "https://github.com/muzammilrahman-code/InterviewGenie",
    live: "https://interview-genie-ten.vercel.app/",
    tags: ["AI", "Interview Prep", "React", "Practice"],
  },
  {
    title: "Admin Dashboard",
    description:
      "A user-friendly admin dashboard for managing administrative tasks and presenting system data clearly.",
    image: project3,
    code: "https://github.com/muzammilrahman-code/Admin-Dashboard",
    live: "https://admin-dashboard-muzammil.vercel.app/",
    tags: ["Dashboard", "UI", "Management", "Responsive"],
  },
  {
    title: "Ecommerce Website",
    description:
      "A frontend ecommerce experience designed to showcase products, improve browsing, and keep the shopping flow simple.",
    image: project4,
    code: "https://github.com/muzammilrahman-code/ecommerce",
    live: "https://khareedo-ecommerce-website.netlify.app/",
    tags: ["Ecommerce", "UI", "Shopping", "Responsive"],
  },
  {
    title: "Gemini AI Clone",
    description:
      "A chat interface inspired by Gemini that focuses on clean interaction and responsive layout.",
    image: project5,
    code: "https://github.com/muzammilrahman-code/gemini-clone",
    live: "https://gemini-chat-muzammil.vercel.app/",
    tags: ["AI", "Chat UI", "React", "Clone"],
  },
  {
    title: "Weather App",
    description:
      "A real-time weather application for checking live forecasts across locations worldwide.",
    image: project6,
    live: "https://muzammilrahmanweatherappreact.netlify.app/",
    tags: ["Weather", "API", "Frontend", "Responsive"],
  },
  {
    title: "Expense Tracker",
    description:
      "An expense tracking application that helps users monitor spending and manage financial activity.",
    image: project7,
    live: "https://expense-tracker-muzammil.vercel.app/",
    tags: ["Finance", "Tracking", "React", "Utilities"],
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Featured Projects
        </h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.title}>
            <div className="bg-gray-800/60 rounded-lg overflow-hidden h-full flex flex-col">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-sm bg-purple-500/20 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.code ? (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  ) : null}
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Projects;
