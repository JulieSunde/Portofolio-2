
export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="bg-[#263D30] px-6 py-12 text-[#F7F6EF] md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs tracking-[0.2em] text-[#B9C6B0]">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="text-4xl font-medium md:text-5xl">
              Let&apos;s connect.
            </h2>

            <a
              href="mailto:julie.sunde@outlook.com"
              className="mt-5 inline-block border-b border-[#829477] pb-1 text-sm transition hover:text-[#B9C6B0]"
            >
              GET IN TOUCH ↗
            </a>
          </div>

          <div className="flex flex-col gap-4 text-sm text-[#B9C6B0]">
            <a
              href="https://github.com/JulieSunde"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/julie-sunde/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:julie.sunde@outlook.com"
              className="transition hover:text-white"
            >
              Email ↗
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-[#526B50] pt-6">
          <p className="text-xs text-[#B9C6B0]">
            Julie Sunde · Frontend Development · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
