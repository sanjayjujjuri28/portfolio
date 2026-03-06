export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 bg-zinc-950 text-white text-center"
    >
      <h2 className="text-3xl font-bold mb-8">
        Contact
      </h2>

      <div className="space-y-3 text-lg">

        <p>
          Email:
          <span className="ml-2 text-gray-300">
            sanjayjujjuri9@gmail.com
          </span>
        </p>

        <p>
          GitHub:
          <a
            href="https://github.com/sanjayjujjuri28"
            target="_blank"
            className="text-purple-400 ml-2 hover:underline"
          >
            github.com/sanjayjujjuri28
          </a>
        </p>

        <p>
          LinkedIn:
          <a
            href="https://www.linkedin.com/in/sanjay-jujjuri-8357a2361/"
            target="_blank"
            className="text-purple-400 ml-2 hover:underline"
          >
            linkedin.com/in/sanjay-jujjuri
          </a>
        </p>

      </div>
    </section>
  )
}