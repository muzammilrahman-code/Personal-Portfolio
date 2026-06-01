import { motion } from "framer-motion";
import { Briefcase, MapPin, Building2, ArrowRight } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";

const experiences = [
  {
    title: "Software Developer Intern",
    company: "Soneri Bank Limited",
    location: "Onsite",
    period: "Ongoing",
    type: "Interface design",
    description: [
      "Developed SYBASE UTILITY, a critical windows application .NET using AI for data management, currently LIVE IN PRODUCTION. Features include Excel upload & display with action buttons (archive, truncate, upload to DB). Streamlined data handling for Soneri Bank operations.",
      "Implemented Bill scanning feature for auto-populating account/consumer numbers, improving branch efficiency. Resolved bugs.",
      "Designed UI for Soneri credit card T-PIN generation."
    ],
  },
  {
    title: "Frontend Web Developer Intern",
    company: "Elevvo",
    location: "Remote",
    period: "1 Month",
    type: "Interface design",
    description: [
      "Designs responsive layouts that keep hierarchy and readability clear across screen sizes.",
      "Balances visual polish with practical implementation in React and Tailwind CSS."
    ],
  },
  {
    title: "Full Stack Project Builder",
    company: "Personal portfolio and web apps",
    location: "Remote",
    period: "Ongoing",
    type: "Hands-on building",
    description: [
      "Builds polished MERN applications with a focus on structure, responsiveness, and maintainable code.",
      "Uses each project to refine UI behavior, component reuse, and API integration patterns."
    ],
  },
  {
    title: "AI Product Developer",
    company: "SaaS and workflow tools",
    location: "Remote",
    period: "Ongoing",
    type: "Product work",
    description: [
      "Creates AI-driven demos and utility apps that solve focused workflow problems.",
      "Emphasizes clean interaction design so the product feels straightforward to use."
    ],
  },
];


const Experience = () => {
  return (
    <div className="min-h-screen pt-16 sm:pt-20 px-4 max-w-5xl mx-auto pb-16 sm:pb-20">
      <ScrollAnimation>
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 gradient-text flex items-center gap-3">
          <Briefcase className="w-7 h-7 sm:w-8 sm:h-8" />
          Experience
        </h2>
      </ScrollAnimation>

      <div className="space-y-8 sm:space-y-12">
        {experiences.map((exp) => (
          <ScrollAnimation key={exp.title}>
            <div className="group relative bg-gray-800/60 rounded-xl sm:rounded-2xl overflow-hidden hover:bg-gray-800/75 transition-all border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-[1fr,300px]">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-white/10 rounded-lg sm:rounded-xl group-hover:bg-white/20 transition-colors">
                      <Building2 className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-gray-400 text-base sm:text-lg">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                    <span>•</span>
                    <span>{exp.period}</span>
                  </div>

                  <ul className="space-y-3 sm:space-y-4">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
                      >
                        <ArrowRight className="w-5 h-5 mt-0.5 text-gray-400 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative hidden md:flex items-center justify-center bg-white/5">
                  <div className="p-8 text-center">
                    <Briefcase className="w-12 h-12 mx-auto mb-4 text-white" />
                    <p className="text-gray-300 text-sm uppercase tracking-[0.3em]">{exp.type}</p>
                    <p className="mt-2 text-lg font-semibold">{exp.company}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Experience;