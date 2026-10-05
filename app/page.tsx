export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="flex min-h-screen items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-sky-300">
            Software Engineering • Cloud • Systems
          </p>

          <h1 className="text-5xl font-bold md:text-7xl">
            Kebron Manyazwal
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Software engineering student focused on building secure,
            scalable, reliable, and high-performance systems across
            full-stack development, cloud infrastructure, distributed
            systems, and software engineering.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gray-600 px-6 py-3 font-medium transition hover:border-sky-300 hover:text-sky-300"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* PERSONALITY / HOOK */}
      <section className="px-6 py-16">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-8 md:p-12">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-sky-300">
              A little about how I think
            </p>

            <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
              I like solving problems that make you stare at the screen,
              question your life choices,
              <span className="text-sky-300">
                {" "}
                and then feel amazing when it finally works.
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
              Whether I’m debugging a stubborn backend issue, improving
              reliability, learning a new system, or designing something from
              scratch, I enjoy turning complex problems into simple, useful
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT + TECHNICAL FOCUS */}
      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-16 md:grid-cols-[1.1fr_1fr]">

            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-sky-300">
                About Me
              </p>

              <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
                Building software that is secure, scalable, and built to last.
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-gray-400">
                I’m a software engineering student with hands-on experience
                building full-stack applications, cloud systems, APIs,
                databases, and software testing workflows.
              </p>

              <p className="mt-4 max-w-xl text-base leading-8 text-gray-400">
                I’m especially drawn to engineering problems involving
                performance, reliability, infrastructure, security, and system
                design.
              </p>

              <p className="mt-4 max-w-xl text-base leading-8 text-gray-400">
                I’m exploring opportunities across cloud infrastructure,
                backend systems, distributed computing, platform engineering,
                fintech, healthcare technology, and other technically demanding
                environments.
              </p>
            </div>

            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-sky-300">
                Technical Focus
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Cloud Infrastructure",
                  "Backend Engineering",
                  "Distributed Systems",
                  "Software Testing",
                  "Full-Stack Development",
                  "System Reliability",
                  "APIs & Databases",
                  "Performance Engineering",
                ].map((item) => (
                  <div
                    key={item}
                    className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.05]"
                  >
                    <div className="mb-3 h-1 w-8 rounded-full bg-sky-300/70 transition-all duration-300 group-hover:w-14" />

                    <p className="font-medium text-gray-200">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}