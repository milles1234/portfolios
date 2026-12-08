import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/space-grotesk";
import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolioData } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepanshu Yadav | Software, Full-Stack & AI Engineer",
  description:
    "Portfolio of Deepanshu Yadav — Full-Stack Web (Next.js, React, Node.js), Python & FastAPI Backend APIs, PostgreSQL & MongoDB, Docker/AWS, and AI/LLM Systems.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { profile } = await getPortfolioData();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-canvas text-ink selection:bg-accent/15 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus:ring-2 focus:ring-accent"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
            <Link
              href="/"
              className="font-display text-base font-medium tracking-tight text-ink transition-colors hover:text-accent"
            >
              {profile.name}
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 text-sm font-medium text-ink-secondary sm:flex"
            >
              <a href="#work" className="transition-colors hover:text-ink">
                Projects
              </a>
              <a href="#stack" className="transition-colors hover:text-ink">
                Skills
              </a>
              <a
                href="#experience"
                className="transition-colors hover:text-ink"
              >
                Experience
              </a>
              <a href="#contact" className="transition-colors hover:text-ink">
                Contact
              </a>
            </nav>

            <a
              href="#contact"
              className="inline-flex h-9 items-center rounded-lg bg-ink px-4 text-sm font-medium text-surface transition-[background-color,transform] duration-150 hover:bg-ink/88 active:scale-[0.98]"
            >
              Get in touch
            </a>
          </div>
        </header>

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-border-subtle bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              {profile.name} · {profile.role} · Product names and logos are
              trademarks of their respective owners.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                {profile.githubHandle}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-ink"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
