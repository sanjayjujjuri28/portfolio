"use client"

import { Link } from "react-scroll"

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/60 border-b border-zinc-800">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-xl font-bold text-white">
          Sanjay
        </h1>

        {/* Links */}
        <div className="flex gap-8 text-gray-300 font-medium">

          <Link
            to="about"
            smooth={true}
            spy={true}
            duration={500}
            offset={-80}
            activeClass="text-purple-400"
            className="cursor-pointer hover:text-purple-400 transition"
          >
            About
          </Link>

          <Link
            to="skills"
            smooth={true}
            spy={true}
            duration={500}
            offset={-80}
            activeClass="text-purple-400"
            className="cursor-pointer hover:text-purple-400 transition"
          >
            Skills
          </Link>

          <Link
            to="projects"
            smooth={true}
            spy={true}
            duration={500}
            offset={-80}
            activeClass="text-purple-400"
            className="cursor-pointer hover:text-purple-400 transition"
          >
            Projects
          </Link>

          <Link
            to="contact"
            smooth={true}
            spy={true}
            duration={500}
            offset={-80}
            activeClass="text-purple-400"
            className="cursor-pointer hover:text-purple-400 transition"
          >
            Contact
          </Link>

        </div>

      </div>

    </nav>
  )
}