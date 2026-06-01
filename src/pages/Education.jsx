import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Award } from 'lucide-react'
import { ScrollAnimation } from '@/components/ScrollAnimation'

const educationCards = [
  {
    title: 'Computer Science Graduate',
    subtitle: 'Formal education details can be added here',
    description:
      'This portfolio is now aligned to Muzammil Rahman. Add your institution, degree, year, and verified academic documents when you are ready to publish them.',
    chips: ['Computer Science', 'Web Development', 'Problem Solving'],
  },
  {
    title: 'Practical Learning',
    subtitle: 'Built through real projects',
    description:
      'The portfolio highlights hands-on learning through React, Node.js, Express, MongoDB, and product-focused UI work instead of the previous owner’s records.',
    chips: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
]

const Education = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <GraduationCap className="w-8 h-8" />
          <h2 className="text-4xl font-bold gradient-text">Education</h2>
        </motion.div>
      </ScrollAnimation>

      <div className="grid gap-6 md:grid-cols-2">
        {educationCards.map((card) => (
          <ScrollAnimation key={card.title}>
            <div className="bg-gray-800/60 p-6 rounded-xl border border-white/5 h-full">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-3 rounded-xl bg-white/10">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{card.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{card.subtitle}</p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed mb-5">{card.description}</p>

              <div className="flex flex-wrap gap-2">
                {card.chips.map((chip) => (
                  <span key={chip} className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>

      <ScrollAnimation>
        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6 flex items-start gap-3">
          <Award className="w-6 h-6 text-gray-300 mt-1" />
          <div>
            <h3 className="text-lg font-semibold mb-2">Ready for verified documents</h3>
            <p className="text-gray-400">
              Add your final transcript, result sheet, or degree files here once you want the site to show exact academic records.
            </p>
          </div>
        </div>
      </ScrollAnimation>
    </div>
  )
}

export default Education