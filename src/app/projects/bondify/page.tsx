"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const features = [
  {
    number: "01",
    title: "User authentication",
    description:
      "Users can register and log in to access their personal account.",
  },
  {
    number: "02",
    title: "Social feed",
    description:
      "A dynamic feed displays posts retrieved from the Noroff Social API.",
  },
  {
    number: "03",
    title: "Search and filtering",
    description: "Users can search for posts and filter content by category.",
  },
  {
    number: "04",
    title: "Individual post pages",
    description:
      "Each post has its own page displaying the post content, author, reactions and comments.",
  },
  {
    number: "05",
    title: "Profile pages",
    description: "Users can access profile pages and view profile information.",
  },
  {
    number: "06",
    title: "API integration",
    description:
      "The application retrieves and displays data from the Noroff Social API.",
  },
];

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "Noroff Social API",
  "Git",
  "GitHub",
];

export default function BondifyPage() {
  const [copied, setCopied] = useState(false);

  const githubUrl =
    "https://github.com/JulieSunde/Bondify-Social-media-app/blob/master/README.md";

  const liveUrl = "https://css-framework-jnk.netlify.app";

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <main className="min-h-screen bg-[#F7F5ED] text-[#243B32]">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-20">
        <Link
          href="/"
          className="mb-16 inline-flex items-center gap-2 text-sm text-[#526B50] transition hover:text-[#243B32]"
        >
          <span aria-hidden="true">←</span>
          Back to portfolio
        </Link>

        <section className="mb-16 md:mb-24">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#71836A]">
            Project 01 / CSS Frameworks
          </p>

          <h1 className="mb-4 text-5xl font-semibold tracking-tight md:text-7xl">
            Bondify
          </h1>

          <p className="mb-8 font-serif text-2xl italic text-[#71836A] md:text-3xl">
            A social space to connect and share.
          </p>

          <p className="mb-8 max-w-2xl text-base leading-8 text-[#526B50] md:text-lg">
            Bondify is a social media application developed as part of my CSS
            Frameworks course. The project focuses on creating a responsive and
            user-friendly platform where users can connect, share content and
            explore posts through a social feed.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={copyPageLink}
              className="rounded-full border border-[#D9DDCE] px-6 py-3 text-sm transition hover:bg-[#E9E8D9]"
            >
              {copied ? "Link copied!" : "Copy page link"}
            </button>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#243B32] px-6 py-3 text-sm text-white transition hover:bg-[#526B50]"
              >
                View live project ↗
              </a>
            )}

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#526B50] underline underline-offset-4 transition hover:text-[#243B32]"
            >
              GitHub repository ↗
            </a>
          </div>
        </section>

        <section className="mb-20 md:mb-28">
          <div className="overflow-hidden rounded-2xl border border-[#D9DDCE] bg-[#E9E8D9] p-3 shadow-sm md:p-5">
            <Image
              src="/images/bondify-homepage.png"
              alt="Bondify homepage"
              width={1600}
              height={900}
              className="h-auto w-full rounded-xl"
              priority
            />
          </div>
          <p className="mt-4 text-center text-xs text-[#71836A]">
            Bondify – Social media feed
          </p>
        </section>

        <section className="mb-20 grid gap-8 border-t border-[#D9DDCE] pt-10 md:mb-28 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
              01 / Overview
            </p>
            <h2 className="font-serif text-3xl italic">The concept</h2>
          </div>

          <div className="max-w-2xl space-y-5 text-base leading-8 text-[#526B50]">
            <p>
              The goal of Bondify was to build a social media platform with a
              clear structure, consistent visual identity and responsive user
              interface.
            </p>

            <p>
              The application allows users to register, log in, explore posts,
              search for content and visit individual post and profile pages.
              The Noroff Social API is used to retrieve and display dynamic
              content.
            </p>

            <p>
              A key part of the project was using a CSS framework to create
              consistent styling and build an interface that works across
              different screen sizes.
            </p>
          </div>
        </section>

        <section className="mb-20 grid gap-8 border-t border-[#D9DDCE] pt-10 md:mb-28 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
              02 / Development
            </p>
            <h2 className="font-serif text-3xl italic">Technologies</h2>
          </div>

          <div className="max-w-2xl">
            <p className="mb-8 text-base leading-8 text-[#526B50]">
              The project was developed using modern frontend technologies, with
              Tailwind CSS helping to create a consistent and responsive design.
              JavaScript handles the application logic and communication with
              the API.
            </p>

            <div className="flex flex-wrap gap-3">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#D9DDCE] bg-[#E9E8D9] px-4 py-2 text-sm text-[#526B50]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-20 border-t border-[#D9DDCE] pt-10 md:mb-28">
          <div className="mb-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
              03 / Functionality
            </p>
            <h2 className="font-serif text-3xl italic">Key features</h2>
          </div>

          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number}>
                <p className="mb-4 text-sm text-[#71836A]">{feature.number}</p>
                <h3 className="mb-3 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm leading-7 text-[#526B50]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-20 grid gap-8 border-t border-[#D9DDCE] pt-10 md:mb-28 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
              04 / Refinement
            </p>
            <h2 className="font-serif text-3xl italic">Improvements made</h2>
          </div>

          <div className="max-w-2xl space-y-8 text-[#526B50]">
            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                Consistent styling
              </h3>
              <p className="text-sm leading-7">
                Improved the visual consistency of the application by using
                reusable utility classes, consistent spacing, colours and
                typography.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                API authentication
              </h3>
              <p className="text-sm leading-7">
                Refined the authentication and API request handling to ensure
                that protected content could be retrieved correctly after
                logging in.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                Improved post presentation
              </h3>
              <p className="text-sm leading-7">
                Updated the individual post page to display post information,
                images, reactions and comments in a clearer layout, including
                improved image sizing.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                Code quality
              </h3>
              <p className="text-sm leading-7">
                Used Prettier to format JavaScript and improve code readability
                and consistency.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-[#E9E8D9] px-7 py-12 text-center md:px-12 md:py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
            Explore the project
          </p>

          <h2 className="mb-4 font-serif text-3xl italic md:text-4xl">
            Take a closer look at Bondify.
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-sm leading-7 text-[#526B50]">
            Explore the project repository to see the code and development
            process behind the application.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#243B32] px-7 py-3 text-sm text-white transition hover:bg-[#526B50]"
              >
                View live project ↗
              </a>
            )}

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#71836A] px-7 py-3 text-sm text-[#243B32] transition hover:bg-[#F7F5ED]"
            >
              View GitHub ↗
            </a>
          </div>
          <Link
            href="/#work"
            className="mt-6 inline-flex items-center gap-2 text-sm text-[#526B50] transition hover:text-[#243B32]"
          >
            <span aria-hidden="true">←</span>
            Back to all projects
          </Link>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
