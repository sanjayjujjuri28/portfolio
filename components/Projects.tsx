"use client"

import { motion } from "framer-motion"

export default function Projects() {

  const projects = [
    {
      title: "AI Resume Analyzer",
      description: "Analyzes resumes and suggests improvements using AI."
    },
    {
      title: "AI Career Assistant",
      description: "Helps users choose career paths using AI recommendations."
    },
    {
      title: "Insurance Risk Predictor",
      description: "AI model that predicts insurance risk based on user data."
    }
  ]

  return (
    <section id="projects" className="py-24 bg-black text-white">

      <h2 className="text-4xl font-bold text-center mb-16">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">

        {projects.map((project, index) => (

          <motion.div
            key={index}

            whileHover={{
              y: -10,
              scale: 1.03
            }}

            transition={{ duration: 0.3 }}

            className="bg-zinc-900 p-8 rounded-xl shadow-lg border border-zinc-800 hover:border-purple-500/50 hover:shadow-purple-500/20"
          >

            <h3 className="text-2xl font-semibold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400 mb-6">
              {project.description}
            </p>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-5 py-2 rounded-lg hover:opacity-90">
              View Project
            </button>

          </motion.div>

        ))}

      </div>

    </section>
  )
}