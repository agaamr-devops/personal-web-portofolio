"use client"

import { motion } from "framer-motion"

const skillGroups = [
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "Next.js"],
  },
  {
    title: "IT Support & Systems",
    skills: ["Troubleshooting", "System Maintenance", "Network Basics", "POS Systems"],
  },
  {
    title: "Databases & Backend",
    skills: ["MySQL", "SQLite", "API Integration"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Hosting", "cPanel", "XAMPP", "VS Code"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-purple-400 mb-2">Skills</p>
          <h2 className="text-4xl font-bold">Technical Expertise</h2>
          <p className="text-gray-400 mt-2 max-w-lg">
            A snapshot of the technologies, systems, and tools I use in web development and IT support.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold mb-4 text-purple-300">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-1 text-sm bg-white/10 rounded-full text-gray-300 hover:bg-purple-500/20 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
