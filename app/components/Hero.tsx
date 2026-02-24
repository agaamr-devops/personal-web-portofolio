"use client"

import { motion, useMotionValue, useTransform } from "framer-motion"
import Image from "next/image"

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-50, 50], [8, -8])
  const rotateY = useTransform(mouseX, [-50, 50], [-8, 8])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    mouseX.set(x)
    mouseY.set(y)
  }

  return (
    <section id="home" className="pt-36 pb-28 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center min-h-[65vh]">

        {/* TEXT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I’m <span className="text-purple-400">Agam Ramadhan</span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-lg">
            IT Support, Web Developer, & System Enthusiast passionate about building modern, scalable, and user-friendly digital solutions.
          </p>

          <div className="mt-8 flex gap-4">
            <a href="#projects" className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition">
              View Projects
            </a>

            <a href="#contact" className="px-6 py-3 border border-white/20 hover:bg-white/10 rounded-lg font-medium transition">
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="flex items-center justify-center relative"
          >
            {/* Soft Aura Background */}
            <div className="absolute w-[380px] h-[380px] bg-purple-500/25 blur-[120px] rounded-full"></div>

            {/* Image */}
            <div className="relative w-full max-w-md aspect-[4/3] overflow-hidden">
              <Image
                src="/profile.png"
                alt="Agam Ramadhan"
                fill
                className="object-cover object-[50%_3%] scale-150 drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
                priority
              />
            </div>
          </motion.div>




      </div>
    </section>
  )
}
