import {
  Code2,
  Layout,
  Server,
  Database,
  Terminal,
} from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import {
  JavaScriptLogo,
  ReactLogo,
  NodeLogo,
  MongoDBLogo,
  TailwindLogo,
  ExpressLogo,
} from "@/components/TechLogos";

const skills = [
  {
    category: "Front-End Development",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "React.js", icon: <ReactLogo /> },
      { name: "Tailwind", icon: <TailwindLogo /> },
      { name: "Responsive Design", icon: <Layout className="w-4 h-4" /> },
      { name: "Redux", icon: <Code2 className="w-4 h-4" /> },
    ],
  },
  {
    category: "Back-End Development",
    icon: <Server className="w-6 h-6" />,
    items: [
      { name: "Node.js", icon: <NodeLogo /> },
      { name: "Express", icon: <ExpressLogo /> },
      { name: "JWT", icon: <Code2 className="w-4 h-4" /> },
      { name: "Rest API Development", icon: <Code2 className="w-4 h-4" /> },
    ],
  },
  {
    category: "Databases & Cloud Storage",
    icon: <Database className="w-6 h-6" />,
    items: [
      { name: "MongoDB", icon: <MongoDBLogo /> },
      { name: "Cloudinary", icon: <Code2 className="w-4 h-4" /> },
    ],
  },
  {
    category: "Version Control",
    icon: <Terminal className="w-6 h-6" />,
    items: [
      { name: "Git", icon: <Terminal className="w-4 h-4" /> },
      { name: "GitHub", icon: <Terminal className="w-4 h-4" /> },
      { name: "Vercel", icon: <Terminal className="w-4 h-4" /> },
      { name: "Netlify", icon: <Terminal className="w-4 h-4" /> },
      { name: "Render", icon: <Terminal className="w-4 h-4" /> },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "VS Code", icon: <Terminal className="w-4 h-4" /> },
      { name: "Git Desktop", icon: <Terminal className="w-4 h-4" /> },
      { name: "Compass", icon: <Database className="w-4 h-4" /> },
      { name: "Postman", icon: <Terminal className="w-4 h-4" /> },
    ],
  },
  {
    category: "Soft Skills",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "Teamwork", icon: <Code2 className="w-4 h-4" /> },
      { name: "Communication", icon: <Code2 className="w-4 h-4" /> },
      { name: "Debugging", icon: <Code2 className="w-4 h-4" /> },
      { name: "Problem Solving", icon: <Code2 className="w-4 h-4" /> },
    ],
  },
];

const Skills = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-4 gradient-text">
          Technical Skills
        </h2>
      </ScrollAnimation>

      <ScrollAnimation>
        <p className="text-gray-400 mb-12 max-w-2xl">
          The core stack I use to build fast, maintainable, and responsive web applications.
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skillGroup) => (
          <ScrollAnimation key={skillGroup.category}>
            <div className="bg-gray-800/60 p-6 rounded-lg hover:bg-gray-800/75 transition-all border border-white/5">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-white/10 rounded-lg">
                  {skillGroup.icon}
                </div>
                <h3 className="text-lg font-semibold">{skillGroup.category}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {skillGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-gray-700/50 px-4 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all group"
                  >
                    <div className="text-gray-400 group-hover:text-white transition-colors">
                      {skill.icon}
                    </div>
                    <span className="text-gray-400 group-hover:text-white transition-colors text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Skills;
