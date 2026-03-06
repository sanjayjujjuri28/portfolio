"use client"

import { FaJava, FaPython, FaGitAlt, FaReact } from "react-icons/fa"
import { SiC, SiFlask, SiMysql, SiTensorflow } from "react-icons/si"

export default function Skills() {
  const skills = [
    { name: "Java", icon: <FaJava size={40} /> },
    { name: "Python", icon: <FaPython size={40} /> },
    { name: "C", icon: <SiC size={40} /> },
    { name: "React", icon: <FaReact size={40} /> },
    { name: "Git", icon: <FaGitAlt size={40} /> },
    { name: "Flask", icon: <SiFlask size={40} /> },
    { name: "MySQL", icon: <SiMysql size={40} /> },
    { name: "Machine Learning", icon: <SiTensorflow size={40} /> },
  ]

  return (
    <section id="skills" className="py-24 bg-black text-white">

      <h2 className="text-4xl font-bold text-center mb-16">
        Tech Stack
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto">

        {skills.map((skill, index) => (

          <div
            key={index}
            className="flex flex-col items-center bg-zinc-900 p-8 rounded-xl hover:scale-110 hover:bg-purple-800 transition duration-300"
          >

            {skill.icon}

            <p className="mt-4 text-lg">
              {skill.name}
            </p>

          </div>

        ))}

      </div>

    </section>
  )
}