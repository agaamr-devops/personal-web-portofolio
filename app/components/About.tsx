"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-purple-400 mb-2">About Me</p>

          <h2 className="text-4xl font-bold mb-6">
            IT Operations, Web Support & Data-Driven Problem Solver
          </h2>

          <p className="text-gray-400 leading-relaxed mb-4">
            I am a Bachelor’s graduate in Information Technology with hands-on experience in IT operations,
            retail technology (POS systems), website management, and data accuracy. I have supported business
            operations by maintaining systems, managing digital workflows, and ensuring reliable technical performance.
          </p>

          <p className="text-gray-400 leading-relaxed mb-4">
            My experience includes monitoring and maintaining IT systems, supporting POS retail environments,
            building and managing company profile websites, implementing workflow tools such as Jira, Trello, and Monday,
            and handling multiple IT support projects simultaneously with strong time management.
          </p>

          <p className="text-gray-400 leading-relaxed mb-6">
            In addition to technical skills, I bring strong communication, analytical thinking, client relationship management,
            and sales support capabilities — including lead follow-up, upselling, and customer retention.
          </p>

          <div className="flex flex-wrap gap-3 text-sm text-gray-300">
            <span className="px-4 py-2 bg-white/10 rounded-lg">IT Operations</span>
            <span className="px-4 py-2 bg-white/10 rounded-lg">POS & Retail Tech</span>
            <span className="px-4 py-2 bg-white/10 rounded-lg">Web & Laravel</span>
            <span className="px-4 py-2 bg-white/10 rounded-lg">Data Management</span>
            <span className="px-4 py-2 bg-white/10 rounded-lg">Sales Support</span>
          </div>
        </motion.div>

        {/* Visual / Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 flex flex-col items-center justify-center text-gray-400 text-center p-6">
            <p className="text-lg font-medium mb-2">Agam Ramadhan</p>
            <p className="text-sm">IT Operations • Web Support • Retail Tech</p>
            <p className="text-xs mt-3 text-gray-500">Profile photo can be added here</p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
