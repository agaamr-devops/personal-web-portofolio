"use client"

import { motion } from "framer-motion"

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-purple-400 mb-2">Contact</p>
          <h2 className="text-4xl font-bold">Let’s Work Together</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            I’m open to opportunities in IT Operations, IT Support, Web Support, and Retail Tech.  
            Feel free to reach out if you’d like to collaborate or hire me.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Email */}
          <motion.a
            href="mailto:agaamramadhan12@gmail.com"
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition text-left"
          >
            <p className="text-sm text-gray-400 mb-2">Email</p>
            <h3 className="text-lg font-semibold text-purple-300">
              agaamramadhan12@gmail.com
            </h3>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/6285861016269"
            target="_blank"
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition text-left"
          >
            <p className="text-sm text-gray-400 mb-2">WhatsApp</p>
            <h3 className="text-lg font-semibold text-green-400">
              +62 858-6101-6269
            </h3>
          </motion.a>

          {/* Location */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition text-left"
          >
            <p className="text-sm text-gray-400 mb-2">Location</p>
            <h3 className="text-lg font-semibold text-blue-400">
              Bandung, Indonesia
            </h3>
          </motion.div>

        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <a
            href="mailto:agaamramadhan12@gmail.com"
            className="inline-block px-8 py-4 bg-purple-500 hover:bg-purple-600 rounded-xl font-semibold transition"
          >
            Hire Me 🚀
          </a>
        </motion.div>

      </div>
    </section>
  )
}
