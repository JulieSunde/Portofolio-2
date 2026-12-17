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
      "Users can register and log in to access their account and use authenticated features.",
  },
  {
    number: "02",
    title: "Browse auction listings",
    description:
      "Users can explore available auction listings and view information about items for sale.",
  },
  {
    number: "03",
    title: "Individual listing pages",
    description:
      "Each listing presents information about the item, including its description, images and auction details.",
  },
  {
    number: "04",
    title: "Create listings",
    description:
      "Authenticated users can create their own auction listings by adding a title, description, end date and optional image.",
  },
  {
    number: "05",
    title: "User profiles",
    description:
      "Users can access their profile and manage or view the listings they have created.",
  },
  {
    number: "06",
    title: "API integration",
    description:
      "The application communicates with the Noroff Auction API to handle user authentication and listing data.",
  },
];

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "Noroff Auction API",
  "Git",
  "GitHub",
  "Netlify",
];

export default function AuctionHousePage() {
  const [copied, setCopied] = useState(false);

  const githubUrl =
    "https://github.com/JulieSunde/SemesterProject2-Auction/blob/master/README.md";

  const liveUrl = "https://auctionhouse-sem2.netlify.app/";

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
            Project 03 / Semester Project 2
          </p>

          <h1 className="mb-4 text-5xl font-semibold tracking-tight md:text-7xl">
            Auction House
          </h1>

          <p className="mb-8 font-serif text-2xl italic text-[#71836A] md:text-3xl">
            A marketplace where every bid matters.
          </p>

          <p className="mb-8 max-w-2xl text-base leading-8 text-[#526B50] md:text-lg">
            Auction House is an auction marketplace developed as part of
            Semester Project 2. The application allows users to create an
            account, explore auction listings and manage their own listings. The
            project focuses on API integration, authentication, form handling
            and creating a responsive user experience.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={copyPageLink}
              className="rounded-full border border-[#D9DDCE] px-6 py-3 text-sm transition hover:bg-[#E9E8D9]"
            >
              {copied ? "Link copied!" : "Copy page link"}
            </button>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#243B32] px-6 py-3 text-sm text-white transition hover:bg-[#526B50]"
            >
              View live project ↗
            </a>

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
              src="/images/auction-house-homepage.png"
              alt="Auction House marketplace homepage"
              width={1600}
              height={900}
              className="h-auto w-full rounded-xl"
              priority
            />
          </div>
          <p className="mt-4 text-center text-xs text-[#71836A]">
            Auction House – Marketplace homepage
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
              The goal of Auction House was to develop a functional online
              auction marketplace where users can explore items and create their
              own listings.
            </p>

            <p>
              The application connects to the Noroff Auction API to retrieve and
              manage data. Users can register, log in, view listings and access
              their personal profile.
            </p>

            <p>
              An important part of the project was implementing authentication
              and handling API requests correctly, while making sure the
              interface remains clear and easy to use.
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
              The project was built with HTML, CSS and JavaScript. The Noroff
              Auction API provides the data and authentication functionality,
              while Git and GitHub were used for version control and project
              development.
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
                Improved API key handling
              </h3>
              <p className="text-sm leading-7">
                Improved how the API key is created, stored and used across
                authentication and protected API requests. This makes the
                authentication flow more consistent throughout the application.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                Form validation
              </h3>
              <p className="text-sm leading-7">
                Improved listing form validation by checking required fields,
                ensuring that auction end dates are valid and in the future, and
                validating optional image URLs before submitting.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                Improved submission handling
              </h3>
              <p className="text-sm leading-7">
                Added submission feedback by disabling the create button while a
                listing is being submitted. The button is restored after the
                request finishes, helping prevent repeated submissions.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-[#243B32]">
                Code quality
              </h3>
              <p className="text-sm leading-7">
                Used Prettier to format project files and improve code
                readability and consistency across the application.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-[#E9E8D9] px-7 py-12 text-center md:px-12 md:py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
            Explore the project
          </p>

          <h2 className="mb-4 font-serif text-3xl italic md:text-4xl">
            Take a closer look at Auction House.
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-sm leading-7 text-[#526B50]">
            Visit the live marketplace or explore the GitHub repository to learn
            more about the code and development process behind the application.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#243B32] px-7 py-3 text-sm text-white transition hover:bg-[#526B50]"
            >
              View live project ↗
            </a>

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
