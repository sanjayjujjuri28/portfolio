export default function Github() {
  return (
    <section
      id="contact"
      className="py-24 bg-black text-white text-center"
    >

      <h2 className="text-4xl font-bold mb-16">
        GitHub Activity
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">

        {/* GitHub Stats */}
        <div className="bg-zinc-900 p-6 rounded-xl flex justify-center">
          <img
            src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=sanjayjujjuri28&theme=radical"
            alt="GitHub Stats"
            width="350"
          />
        </div>

        {/* GitHub Streak */}
        <div className="bg-zinc-900 p-6 rounded-xl flex justify-center">
          <img
            src="https://streak-stats.demolab.com?user=sanjayjujjuri28&theme=radical&hide_border=true"
            alt="GitHub Streak"
            width="350"
          />
        </div>

      </div>

    </section>
  );
}