export default function CodingProfiles() {
  return (
    <section
      id="coding"
      className="py-16 bg-black text-white text-center"
    >
      {/* Section Title */}
      <h2 className="text-4xl font-bold mb-12">
        Coding Profiles
      </h2>

      {/* Cards */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {/* LeetCode */}
        <a
          href="https://leetcode.com/"
          target="_blank"
          className="bg-zinc-900 p-8 rounded-xl border border-zinc-800 hover:border-purple-500 hover:scale-105 transition duration-300"
        >
          <h3 className="text-2xl font-semibold mb-2">
            LeetCode
          </h3>
          <p className="text-gray-400">
            DSA Practice
          </p>
        </a>

        {/* GeeksForGeeks */}
        <a
          href="https://www.geeksforgeeks.org/"
          target="_blank"
          className="bg-zinc-900 p-8 rounded-xl border border-zinc-800 hover:border-purple-500 hover:scale-105 transition duration-300"
        >
          <h3 className="text-2xl font-semibold mb-2">
            GeeksForGeeks
          </h3>
          <p className="text-gray-400">
            Problem Solving
          </p>
        </a>

        {/* Codeforces */}
        <a
          href="https://codeforces.com/"
          target="_blank"
          className="bg-zinc-900 p-8 rounded-xl border border-zinc-800 hover:border-purple-500 hover:scale-105 transition duration-300"
        >
          <h3 className="text-2xl font-semibold mb-2">
            Codeforces
          </h3>
          <p className="text-gray-400">
            Competitive Programming
          </p>
        </a>

      </div>
    </section>
  )
}