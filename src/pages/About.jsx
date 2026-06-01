import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import profileImg from "@/assets/profile/profile.jpg";
import { CONTACT_INFO } from "@/config/contact";

const About = () => {
  const achievements = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Full Stack",
      description: "Builds React, Node.js, Express, and MongoDB apps",
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Product Focus",
      description: "Creates AI tools, dashboards, and client-facing platforms",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "CS Graduate",
      description: "Computer Science background with practical engineering mindset",
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "20+ Projects",
      description: "Completed full-stack web applications",
    },
  ];

  const interests = [
    "Web Development",
    "AI Products",
    "UI Systems",
    "API Design",
    "Artificial Intelligence",
    "Performance",
  ];

  return (
    <div className="min-h-screen pt-20 px-4 max-w-4xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.h2 className="text-4xl font-bold mb-8 gradient-text">
          About Me
        </motion.h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-8">
        <ScrollAnimation>
          <div className="aspect-square overflow-hidden rounded-2xl">
            <img
              src={profileImg}
              alt="Muzammil Rahman"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </ScrollAnimation>

        <ScrollAnimation className="space-y-6">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              I'm Muzammil Rahman, a Computer Science graduate and full-stack
              MERN developer focused on building modern web applications that
              feel fast, clear, and production ready.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My work centers on turning ideas into useful digital products,
              from AI SaaS dashboards and interview prep tools to e-commerce and
              admin interfaces. I care about clean architecture, responsive UI,
              and code that is easy to maintain.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I specialize in React, Node.js, Express, MongoDB, and Tailwind,
              and I enjoy shaping interfaces that are both practical and
              visually intentional.
            </p>
          </div>

          <ScrollAnimation>
            <div className="pt-4">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">
                Quick Facts
              </h3>
              <ul className="list-none space-y-3">
                {[
                  CONTACT_INFO.location,
                  "Computer Science graduate",
                  "MERN stack and AI-focused builder",
                ].map((fact) => (
                  <motion.li
                    key={fact}
                    className="flex items-center space-x-2 text-gray-300"
                  >
                    <span className="w-2 h-2 bg-white rounded-full" />
                    <span>{fact}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollAnimation>

          <ScrollAnimation>
            <div className="flex justify-start space-x-4">
              <a
                href="/cv.pdf"
                download
                className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-white/90 transition-colors"
              >
                Download CV
              </a>
              <Link
                to="/skills"
                className="px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
              >
                My Skills
              </Link>
            </div>
          </ScrollAnimation>
        </ScrollAnimation>
      </div>

      <ScrollAnimation>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Achievements
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <ScrollAnimation key={achievement.title}>
                <div className="bg-gray-800/60 p-6 rounded-xl">
                  <div className="text-white mb-4">{achievement.icon}</div>
                  <h4 className="text-xl font-semibold mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-gray-400">{achievement.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </ScrollAnimation>

      <ScrollAnimation>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Areas of Interest
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {interests.map((interest) => (
              <ScrollAnimation key={interest}>
                <div className="bg-gray-800/60 p-4 rounded-xl flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-300">{interest}</span>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default About;
