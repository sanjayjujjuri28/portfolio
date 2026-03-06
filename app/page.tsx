"use client"

import Navbar from "../components/Navbar"
import Skills from "../components/Skills"
import Projects from "../components/Projects"
import Github from "../components/Github"
import CodingProfiles from "../components/CodingProfiles"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import ParticlesBackground from "../components/ParticlesBackground"

import { motion } from "framer-motion"
import Image from "next/image"
import { TypeAnimation } from "react-type-animation"
import { Link } from "react-scroll"

import { Github as GithubIcon, Linkedin } from "lucide-react"

export default function Home() {
  return (
    <>
      <Navbar />
      <ParticlesBackground />

      <main
        id="about"
        className="min-h-screen text-white flex items-center justify-center pt-24"
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/profile.jpg"
              alt="Sanjay"
              width={350}
              height={450}
              className="rounded-2xl border border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.5)] hover:shadow-[0_0_60px_rgba(168,85,247,0.8)] transition"
            />
          </motion.div>

          {/* Hero Text */}
          <div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
            >
              Sanjay Jujjuri
            </motion.h1>

            {/* Typing Animation */}
            <TypeAnimation
              sequence={[
                "AI / ML Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Competitive Programmer",
                2000,
              ]}
              speed={40}
              repeat={Infinity}
              className="text-xl text-gray-300 mb-4"
            />

            {/* Description */}
            <p className="text-gray-400 mb-8 max-w-xl leading-relaxed">
              CSE (AIML) student at Parul University passionate about AI,
              backend development and problem solving through competitive
              programming.
            </p>

            {/* Buttons */}
            <div className="flex gap-6 flex-wrap mb-4">

              <Link to="projects" smooth duration={500}>
                <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:scale-105 transition">
                  View Projects
                </button>
              </Link>

              <Link to="contact" smooth duration={500}>
                <button className="px-8 py-3 border border-white hover:bg-white hover:text-black rounded-lg transition">
                  Contact
                </button>
              </Link>

              <a
                href="/resume.pdf"
                target="_blank"
                className="px-8 py-3 border border-purple-500 text-purple-400 rounded-lg hover:bg-purple-500 hover:text-white transition"
              >
                📄 Resume
              </a>

            </div>

            {/* Social Icons */}
            <div className="flex gap-6 mt-4 text-gray-400 items-center">

              <a
                href="https://github.com/sanjayjujjuri28"
                target="_blank"
                className="hover:text-purple-400 hover:scale-110 transition"
              >
                <GithubIcon size={26} />
              </a>

              <a
                href="https://www.linkedin.com/in/sanjay-jujjuri-8357a2361/"
                target="_blank"
                className="hover:text-purple-400 hover:scale-110 transition"
              >
                <Linkedin size={26} />
              </a>

            </div>

          </div>
        </div>
      </main>

      <Skills />
      <Projects />
      <Github />
      <CodingProfiles />
      <Contact />
      <Footer />

    </>
  )
}