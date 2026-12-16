
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-12">
      <Link href="/" className="text-lg font-bold tracking-tight">
        JULIE SUNDE<span className="text-[#829477]">.</span>
      </Link>

      <nav className="flex gap-6 text-sm">
        <Link
          href="/#work"
          className="transition hover:text-[#829477]"
        >
          Work
        </Link>

        <Link
          href="/#about"
          className="transition hover:text-[#829477]"
        >
          About
        </Link>

        <Link
          href="/#contact"
          className="transition hover:text-[#829477]"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
