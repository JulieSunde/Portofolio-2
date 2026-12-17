"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const features = [
  {
    number: "01",
    title: "Product discovery",
    description:
      "Browse products, search the catalogue and sort items by price, rating or name.",
  },
  {
    number: "02",
    title: "Product details",
    description:
      "Explore individual products, including descriptions, pricing, discounts and customer reviews.",
  },
  {
    number: "03",
    title: "Shopping cart",
    description:
      "Add products, adjust quantities, remove items and view the total price and savings.",
  },
  {
    number: "04",
    title: "Persistent cart",
    description:
      "Cart contents are saved in local storage, so they remain available when returning to the site.",
  },
  {
    number: "05",
    title: "Checkout experience",
    description:
      "Complete a simple checkout flow and receive confirmation when the order is submitted.",
  },
  {
    number: "06",
    title: "Responsive design",
    description:
      "Navigate the shop across different screen sizes, with responsive layouts and mobile-friendly navigation.",
  },
];

export default function BlendShopPage() {
  const [copied, setCopied] = useState(false);

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F5ED] text-[#243B32]">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-6 py-8 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#526B50] transition hover:text-[#243B32]"
        >
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
        <section className="pb-12 pt-20 md:pt-28">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#71836A]">
            Project 02 / JavaScript Frameworks
          </p>

          <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
            Blend Shop
            <span className="block font-serif italic text-[#71836A]">
              A modern online shopping experience.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#526B50]">
            Blend Shop is a responsive e-commerce application built with Next.js
            and React. The project focuses on creating a smooth shopping
            experience, from discovering products to completing checkout.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              onClick={copyPageLink}
              className="border-b border-[#526B50] pb-1 text-sm transition hover:text-[#71836A]"
            >
              {copied ? "Link copied!" : "Copy page link ↗"}
            </button>

            <a
              href="https://juliesunde-jsframework.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#526B50] pb-1 text-sm transition hover:text-[#71836A]"
            >
              View live project ↗
            </a>

            <a
              href="https://github.com/NoroffFEU/jsfw-2025-v1-u-js-frameworks-ca/blob/master/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#526B50] pb-1 text-sm transition hover:text-[#71836A]"
            >
              GitHub README ↗
            </a>
          </div>
        </section>

        <section className="pb-16 md:pb-20">
          <div className="overflow-hidden rounded-2xl border border-[#D9DDCE] bg-[#E9E8D9] p-3 shadow-sm md:p-5">
            <Image
              src="/images/blend-shop-homepage.png"
              alt="Blend shop homepage"
              width={1600}
              height={900}
              className="h-auto w-full rounded-xl"
            />
          </div>

          <p className="mt-3 text-xs text-[#71836A]">
            Blend Shop — Online store interface.
          </p>
        </section>

        <section className="border-t border-[#D9DDCE] py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
                01 / Overview
              </p>
              <h2 className="mt-4 text-3xl font-medium">The concept</h2>
            </div>

            <div className="max-w-2xl">
              <p className="text-lg leading-relaxed text-[#526B50]">
                The goal of Blend Shop was to develop a functional online shop
                that makes browsing and purchasing products straightforward.
                Products are retrieved from the Noroff Online Shop API and
                presented in a clear, accessible interface.
              </p>

              <p className="mt-5 leading-relaxed text-[#526B50]">
                The application brings together product browsing, filtering,
                individual product pages and shopping cart functionality.
                Particular attention was given to responsive layouts and a
                consistent experience throughout the shopping journey.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-[#D9DDCE] py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
                02 / Development
              </p>
              <h2 className="mt-4 text-3xl font-medium">Technologies</h2>
            </div>

            <div className="max-w-2xl">
              <p className="leading-relaxed text-[#526B50]">
                The project was developed using a modern React-based technology
                stack. These tools made it possible to build reusable
                components, manage application state and create a responsive
                user interface.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Next.js",
                  "React",
                  "TypeScript",
                  "Tailwind CSS",
                  "React Hooks",
                  "Next/Image",
                  "Next/Link",
                  "Local Storage",
                  "Noroff Online Shop API",
                ].map((technology) => (
                  <span
                    key={technology}
                    className="border border-[#C9D1BE] px-4 py-2 text-sm text-[#526B50]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#D9DDCE] py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
                03 / Functionality
              </p>
              <h2 className="mt-4 text-3xl font-medium">Key features</h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              {features.map((feature) => (
                <article
                  key={feature.number}
                  className="border-t border-[#A8B69A] pt-5"
                >
                  <span className="text-sm text-[#71836A]">
                    {feature.number}
                  </span>
                  <h3 className="mt-3 text-xl font-medium">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526B50]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#D9DDCE] py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
                04 / Refinement
              </p>
              <h2 className="mt-4 text-3xl font-medium">Improvements made</h2>
            </div>

            <div className="max-w-2xl space-y-6">
              <div>
                <h3 className="text-lg font-medium">
                  Consistent product cards
                </h3>
                <p className="mt-2 leading-relaxed text-[#526B50]">
                  Product cards were refined to create more consistent heights
                  and alignment. Product titles and tags now have reserved
                  space, while prices remain aligned at the bottom of each card.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium">
                  More compact product pages
                </h3>
                <p className="mt-2 leading-relaxed text-[#526B50]">
                  Product images and spacing were adjusted to create a more
                  balanced layout. The aim was to make important information and
                  the Add to Cart button easier to reach without unnecessary
                  scrolling.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium">Code consistency</h3>
                <p className="mt-2 leading-relaxed text-[#526B50]">
                  Prettier was used to format the codebase consistently,
                  improving readability and making the project easier to
                  maintain.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#D9DDCE] py-16 md:py-20">
          <div className="bg-[#E9E8D9] px-7 py-10 md:px-12 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71836A]">
              Explore the project
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium md:text-4xl">
              Interested in seeing Blend Shop in action?
            </h2>

            <div className="mt-8 flex flex-wrap gap-6">
              <a
                href="https://juliesunde-jsframework.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#243B32] pb-1 text-sm font-medium transition hover:text-[#71836A]"
              >
                Visit live website ↗
              </a>

              <a
                href="https://github.com/NoroffFEU/jsfw-2025-v1-u-js-frameworks-ca/blob/master/README.md"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#243B32] pb-1 text-sm font-medium transition hover:text-[#71836A]"
              >
                Read the GitHub README ↗
              </a>
            </div>
            <Link
              href="/#work"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#526B50] transition hover:text-[#243B32]"
            >
              <span aria-hidden="true">←</span>
              Back to all projects
            </Link>
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
