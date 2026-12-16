import Link from "next/link";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const projects = [
  {
    number: "01",
    category: "CSS FRAMEWORKS",
    title: "Bondify",
    description:
      "A social media platform designed to bring people and conversations together.",
    href: "/projects/bondify",
    image: "/images/bondify-homepage.png",
    color: "bg-[#DCE5D5]",
  },
  {
    number: "02",
    category: "JAVASCRIPT FRAMEWORKS",
    title: "Blend Shop",
    description:
      "An online shopping experience built with React, Next.js and TypeScript.",
    href: "/projects/blend-shop",
    image: "/images/blend-shop-homepage.png",
    color: "bg-[#E8E8D8]",
  },
  {
    number: "03",
    category: "SEMESTER PROJECT 2",
    title: "Auction House",
    description:
      "Explore auction listings, create your own listings and take part in an online marketplace.",
    href: "/projects/auction-house",
    image: "/images/auction-house-homepage.png",
    color: "bg-[#D8E1D5]",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F6EF] text-[#263D30]">
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-32">
        <p className="mb-8 text-xs font-semibold tracking-[0.25em] text-[#71836B]">
          FRONTEND DEVELOPMENT · PORTFOLIO 2026
        </p>

        <h1 className="max-w-5xl text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
          Creating digital
          <br />
          experiences with
          <br />
          <span className="font-serif italic text-[#829477]">purpose.</span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#D9DDD2] pt-6 md:flex-row md:items-end">
          <p className="max-w-md text-lg leading-relaxed text-[#687466]">
            Hi, I&apos;m Julie. I&apos;m a frontend development student
            exploring the space between thoughtful design and functional
            technology.
          </p>

          <a
            href="#work"
            className="w-fit border-b border-[#829477] pb-1 text-sm font-semibold transition hover:text-[#829477]"
          >
            EXPLORE MY WORK ↓
          </a>
        </div>
      </section>

      <section id="work" className="bg-[#EDEFE6] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#71836B]">
                A SELECTION OF MY WORK
              </p>
              <h2 className="text-4xl font-medium tracking-tight md:text-6xl">
                Selected projects<span className="text-[#829477]">.</span>
              </h2>
            </div>
            <span className="hidden text-sm text-[#71836B] md:block">
              2025 — 2026
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.number}
                className={`group ${index === 2 ? "md:col-span-2" : ""}`}
              >
                <Link href={project.href} className="block">
                  <div
                    className={`${project.color} relative grid min-h-64 grid-cols-[13fr_7fr] overflow-hidden transition duration-300 group-hover:brightness-[0.97] md:min-h-80`}
                  >
                    <div className="relative min-h-64 p-3 md:min-h-80 md:p-5">
                      <div className="relative h-full min-h-56 w-full overflow-hidden rounded-sm">
                        <Image
                          src={project.image}
                          alt={`${project.title} project screenshot`}
                          fill
                          sizes="(max-width: 768px) 60vw, 30vw"
                          className="object-contain transition duration-500"
                        />
                      </div>
                    </div>

                    <div className="relative flex flex-col justify-between p-4 md:p-8">
                      <span className="text-sm text-[#526B50]">
                        / {project.number}
                      </span>

                      <span className="text-2xl font-medium tracking-tight md:text-4xl">
                        {project.title}
                      </span>

                      <span className="text-2xl transition-transform group-hover:translate-x-2">
                        ↗
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start">
                    <div>
                      <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#829477]">
                        {project.category}
                      </p>
                      <p className="max-w-md text-sm leading-relaxed text-[#687466]">
                        {project.description}
                      </p>
                    </div>
                    <span className="text-xs text-[#71836B]">
                      VIEW PROJECT ↗
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
      >
        <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[#71836B]">
          A LITTLE ABOUT ME
        </p>

        <h2 className="max-w-3xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
          Curious by nature. Creative by choice.
        </h2>

        <p className="mt-8 max-w-xl leading-relaxed text-[#687466]">
          I'm a front-end development student with a passion for creating
          digital experiences that are both visually appealing and easy to use.
          I enjoy turning ideas into functional websites, exploring new
          technologies and finding thoughtful ways to solve problems through
          design and development.
        </p>

        <p className="mt-4 max-w-xl leading-relaxed text-[#687466]">
          Throughout my studies, I've developed experience with HTML, CSS,
          JavaScript, React, Next.js and TypeScript. I'm always curious to learn
          more, improve my skills and explore new ways to combine creativity
          with technology.
        </p>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
          <a
            href="https://github.com/JulieSunde"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#829477] pb-1 transition hover:text-[#829477]"
          >
            GITHUB ↗
          </a>

          <a
            href="https://www.linkedin.com/in/julie-sunde/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#829477] pb-1 transition hover:text-[#829477]"
          >
            LINKEDIN ↗
          </a>

          <a
            href="mailto:julie.sunde@outlook.com"
            className="border-b border-[#829477] pb-1 transition hover:text-[#829477]"
          >
            EMAIL ↗
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
