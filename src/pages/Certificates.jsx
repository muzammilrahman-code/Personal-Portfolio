import { motion } from "framer-motion";
import { Award, Calendar } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";

const certificates = [
  {
    title: "Verified certificates pending",
    issuer: "Add your documents here",
    date: "Ready for updates",
    description:
      "This section has been cleared of the previous owner’s certificates. Add your own verified learning records, course completions, and badges when you are ready to publish them.",
    skills: ["Certificates", "Learning", "Credentials"],
  },
  {
    title: "Suggested additions",
    issuer: "Optional",
    date: "Editable",
    description:
      "Common additions for this portfolio are TypeScript, cloud, Docker, JavaScript, or other job-relevant certifications once they are available.",
    skills: ["TypeScript", "Cloud", "Docker"],
  },
];

const Certificates = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Award className="w-8 h-8" />
          <h2 className="text-4xl font-bold gradient-text">Certificates</h2>
        </motion.div>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <ScrollAnimation key={cert.title}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gray-800/60 p-6 rounded-lg hover:bg-gray-800/75 transition-all group border border-white/5"
            >
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <div className="text-gray-400 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-lg">{cert.issuer}</span>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{cert.date}</span>
                  </div>
                </div>
                <p className="text-gray-300 line-clamp-3">{cert.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-sm bg-white/10 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Certificates;