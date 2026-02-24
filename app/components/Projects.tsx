"use client"

import { motion } from "framer-motion"

const projects = [
  {
    title: "Company Profile Website — JannahTech",
    description:
      "Designed and developed a modern company profile website for Jaringan Amanah Technology, optimized for branding, SEO, and performance.",
    tech: ["Next.js", "Tailwind", "SEO", "UI/UX"],
  },
  {
    title: "Retail POS System Support & Monitoring",
    description:
      "Maintained and supported Point of Sales (POS) systems, handled troubleshooting, system monitoring, and retail tech optimization.",
    tech: ["POS Systems", "IT Support", "MySQL", "System Monitoring"],
  },
  {
    title: "Internal IT Support Ticket System",
    description:
      "Built an internal IT ticketing system to manage technical issues, improve workflow efficiency, and track problem resolution.",
    tech: ["Laravel", "PHP", "MySQL", "Admin Dashboard"],
  },
  {
    title: "Website Management — Company Profiles",
    description:
      "Managed, updated, and maintained company profile websites, ensuring uptime, content updates, and performance optimization.",
    tech: ["Website Management", "CMS", "Hosting", "Maintenance"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-purple-400 mb-2">Portfolio</p>
          <h2 className="text-4xl font-bold">Selected Projects</h2>
          <p className="text-gray-400 mt-2 max-w-lg">
            A selection of real-world projects related to IT support, web development, 
            retail systems, and company profile management.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold mb-3 group-hover:text-purple-400 transition">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1 bg-white/10 rounded-full text-gray-300"
                  >
                    {tech}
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
