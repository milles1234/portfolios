import Image from "next/image";
import { CopyEmailButton } from "@/components/copy-email-button";
import { TechChip } from "@/components/tech-chip";
import { WorkShowcase } from "@/components/work-showcase";
import { getPortfolioData } from "@/lib/portfolio";

export default async function HomePage() {
  const data = await getPortfolioData();
  const {
    profile,
    disciplines,
    projects,
    inProgressProject,
    stackGroups,
    experience,
    education,
  } = data;

  return (
    <div>
      <section className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-6 pb-10 pt-12 sm:px-8 sm:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="hero-enter space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1 text-sm font-medium text-ink-secondary">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-600"
                  aria-hidden="true"
                />
                <span>{profile.availability}</span>
              </div>

              <h1 className="font-display text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.35rem]">
                {profile.headline}
              </h1>

              <p className="max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                {profile.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-surface transition-[opacity,transform] duration-150 hover:opacity-92 active:scale-[0.98]"
                >
                  Explore projects
                </a>
                <a
                  href="#stack"
                  className="inline-flex h-11 items-center rounded-lg border border-border-strong bg-surface px-5 text-sm font-medium text-ink transition-[background-color,border-color,transform] duration-150 hover:bg-raised active:scale-[0.98]"
                >
                  View full stack
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="soft-vignette relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/hero-crystal.jpg"
                  alt="Transparent architectural crystal lattice transforming into green moss and flora against a bright silver-grey backdrop"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {disciplines.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border-subtle bg-surface px-4 py-3.5"
              >
                <dt className="text-xs font-medium text-accent">
                  {item.label}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {item.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <WorkShowcase
            projects={projects}
            inProgressProject={inProgressProject}
          />
        </div>
      </section>

      <section
        id="stack"
        className="border-t border-border-subtle bg-surface py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-7">
              <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Complete technical skillset
              </h2>
              <p className="max-w-[60ch] text-base leading-relaxed text-ink-secondary">
                Every discipline across frontend interfaces, Python and Node.js
                APIs, databases, cloud DevOps, and applied AI
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="soft-vignette relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/prism-botanical.jpg"
                  alt="Iridescent cyan glass prism transitioning into green moss and white flowers on a cool light backdrop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {stackGroups.map((group, index) => {
              const spanClass =
                index < 3 ? "lg:col-span-2" : "lg:col-span-3";

              return (
                <div
                  key={group.area}
                  className={`rounded-2xl border border-border-subtle bg-canvas p-6 ${spanClass}`}
                >
                  <h3 className="font-display text-lg font-medium text-ink">
                    {group.area}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {group.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <TechChip key={tool.name} tool={tool} tone="surface" />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="border-t border-border-subtle bg-canvas py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Experience and education
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink-secondary">
              Production web development paired with a Computer Science and
              Artificial Intelligence engineering degree
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {experience.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="grid gap-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[0_1px_2px_rgba(11,12,14,0.04)] sm:grid-cols-12 sm:items-start sm:p-8"
              >
                <div className="text-sm text-ink-muted sm:col-span-4">
                  <p className="font-display text-lg font-medium text-ink">
                    {item.company}
                  </p>
                  <p className="mt-1 font-medium text-ink-secondary">
                    {item.role}
                  </p>
                  <p className="mt-1 text-xs tabular-nums">{item.period}</p>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:col-span-8">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="grid gap-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[0_1px_2px_rgba(11,12,14,0.04)] sm:grid-cols-12 sm:items-center sm:p-8">
              <div className="text-sm text-ink-muted sm:col-span-4">
                <p className="font-display text-lg font-medium text-ink">
                  {education.institution}
                </p>
                <p className="mt-1 text-xs tabular-nums">{education.period}</p>
              </div>
              <div className="flex flex-col justify-between gap-2 sm:col-span-8 sm:flex-row sm:items-center">
                <p className="text-sm font-medium text-ink">
                  {education.degree}
                </p>
                <span className="w-fit rounded-md bg-accent-soft px-3 py-1 text-xs font-medium text-accent tabular-nums">
                  {education.grade}
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-border-subtle bg-canvas pb-20 pt-10 sm:pb-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[0_1px_2px_rgba(11,12,14,0.04)] sm:p-10 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                Start a conversation
              </h2>
              <p className="max-w-[54ch] text-base leading-relaxed text-ink-secondary">
                Available for Software Engineer, Full-Stack Developer, and AI
                Engineer roles across backend, frontend, and applied AI teams
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton email={profile.email} />
              <a
                href={profile.phoneHref}
                className="inline-flex h-11 items-center rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-raised active:scale-[0.98] tabular-nums"
              >
                {profile.phone}
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-surface transition-[opacity,transform] duration-150 hover:opacity-92 active:scale-[0.98]"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
