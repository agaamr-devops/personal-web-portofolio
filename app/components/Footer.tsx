"use client"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10 mt-32">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold mb-3">
            agaam<span className="text-purple-400">.dev</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            IT Operations • Web Support • Retail Tech  
            Passionate about systems, problem solving, and digital solutions.
          </p>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="font-semibold mb-3">Connect</p>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>
              <a href="https://github.com/" target="_blank" className="hover:text-white transition">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/agam-ramadhan-914561354 " target="_blank" className="hover:text-white transition">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:agaamramadhan12@gmail.com" className="hover:text-white transition">
                Email
              </a>
            </li>
          </ul>
        </motion.div>

        {/* CV Download */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="font-semibold mb-3">Resume</p>
          <a
            href="/cv-agam-ramadhan.pdf"
            download
            className="inline-block px-6 py-3 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-semibold transition"
          >
            Download CV
          </a>
        </motion.div>

      </div>

      {/* Bottom Bar */}
      <div className="text-center text-xs text-gray-500 py-6 border-t border-white/10">
        © {new Date().getFullYear()} Agam Ramadhan — Built with Next.js & Tailwind
      </div>
    </footer>
  )
}
