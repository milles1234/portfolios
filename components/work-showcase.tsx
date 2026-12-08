"use client";

import { useState } from "react";
import { TechChip } from "@/components/tech-chip";
import type {
  InProgressProject,
  Project,
  ProjectCategory,
} from "@/lib/portfolio";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = [
  "All",
  "AI & Observability",
  "Full-Stack AI",
  "Full-Stack Web",
];

interface WorkShowcaseProps {
  projects: Project[];
  inProgressProject: InProgressProject;
}

export function WorkShowcase({
  projects,
  inProgressProject,
}: WorkShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const featuredProject = visibleProjects.find((p) => p.featured);
  const secondaryProjects = visibleProjects.filter(
    (p) => p.slug !== featuredProject?.slug
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Selected projects
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-ink-secondary">
            Real systems built across LLM observability, computer vision APIs,
            and full-stack TypeScript web platforms
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by domain"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`h-9 rounded-lg border px-3.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] ${
                  isSelected
                    ? "border-accent bg-accent text-surface"
                    : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {featuredProject && (
        <article className="grid gap-8 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[0_1px_2px_rgba(11,12,14,0.04)] sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
              <span className="rounded-md bg-accent-soft px-2.5 py-1 text-accent">
                Featured system
              </span>
              <span className="text-ink-muted">{featuredProject.category}</span>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
                {featuredProject.title}
              </h3>
              <p className="max-w-[56ch] text-base leading-relaxed text-ink-secondary">
                {featuredProject.summary}
              </p>
              <p className="max-w-[56ch] text-sm leading-relaxed text-ink">
                {featuredProject.outcome}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {featuredProject.stack.map((tool) => (
                <TechChip key={tool.name} tool={tool} tone="canvas" />
              ))}
            </ul>
          </div>

          {featuredProject.pipelineSteps && (
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border-subtle bg-canvas p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-xs font-medium text-ink-muted">
                  <span>Trace run #418 · OpenTelemetry + SQLite</span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    Judge diagnosed
                  </span>
                </div>

                <div className="mt-3 divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface">
                  {featuredProject.pipelineSteps.map((row) => (
                    <div
                      key={row.step}
                      className="grid grid-cols-12 items-center gap-2 px-3.5 py-2.5 text-xs"
                    >
                      <span className="col-span-5 font-medium text-ink">
                        {row.step}
                      </span>
                      <span className="col-span-2 text-right text-ink-muted tabular-nums">
                        {row.latency}
                      </span>
                      <span className="col-span-2 text-right text-ink-muted tabular-nums">
                        {row.tokens}
                      </span>
                      <span
                        className={`col-span-3 text-right font-medium ${
                          row.status === "Flagged"
                            ? "text-red-600"
                            : "text-emerald-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
                  Root cause: step 3 schema mismatch caught via Pydantic
                  validation; confidence dropped below threshold before judge
                  classification.
                </div>
              </div>
            </div>
          )}
        </article>
      )}

      {secondaryProjects.length > 0 && (
        <div
          className={`grid gap-6 ${
            secondaryProjects.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"
          }`}
        >
          {secondaryProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 shadow-[0_1px_2px_rgba(11,12,14,0.04)] transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-border-strong"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-medium tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <span className="shrink-0 rounded-md bg-canvas px-2.5 py-1 text-xs font-medium text-ink-muted">
                    {project.category}
                  </span>
                </div>

                {project.slug === "rust-detector" ? (
                  <div className="rounded-xl border border-border-subtle bg-canvas p-3.5 text-xs">
                    <div className="flex items-center justify-between text-ink-muted">
                      <span>POST /api/detect · ONNX Runtime</span>
                      <span className="font-medium text-ink tabular-nums">
                        YOLO inference
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      <div className="rounded-md border border-border-subtle bg-surface p-2">
                        <p className="text-[11px] text-ink-muted">Backend</p>
                        <p className="mt-0.5 font-medium text-ink">FastAPI</p>
                      </div>
                      <div className="rounded-md border border-border-subtle bg-surface p-2">
                        <p className="text-[11px] text-ink-muted">Auth</p>
                        <p className="mt-0.5 font-medium text-ink">Clerk</p>
                      </div>
                      <div className="rounded-md border border-border-subtle bg-surface p-2">
                        <p className="text-[11px] text-ink-muted">Runtime</p>
                        <p className="mt-0.5 font-medium text-ink">Docker</p>
                      </div>
                    </div>
                    <div className="mt-2.5 space-y-1.5 rounded-lg border border-border-subtle bg-surface p-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-ink">
                          Real-time annotated image response
                        </span>
                        <span className="text-emerald-700">REST API</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-ink-muted">
                        <span>Modular React upload interface</span>
                        <span>Containerized</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-border-subtle bg-canvas p-3.5 text-xs">
                    <div className="flex items-center justify-between text-ink-muted">
                      <span>Scrum workspace · PostgreSQL + Redux</span>
                      <span className="font-medium text-accent tabular-nums">
                        -30% nav time
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      <div className="rounded-md border border-border-subtle bg-surface p-2">
                        <p className="text-[11px] text-ink-muted">Backlog</p>
                        <p className="mt-0.5 font-medium text-ink tabular-nums">
                          12 tasks
                        </p>
                      </div>
                      <div className="rounded-md border border-border-subtle bg-surface p-2">
                        <p className="text-[11px] text-ink-muted">In sprint</p>
                        <p className="mt-0.5 font-medium text-ink tabular-nums">
                          6 active
                        </p>
                      </div>
                      <div className="rounded-md border border-border-subtle bg-surface p-2">
                        <p className="text-[11px] text-ink-muted">API</p>
                        <p className="mt-0.5 font-medium text-ink">
                          Express REST
                        </p>
                      </div>
                    </div>
                    <div className="mt-2.5 space-y-1.5 rounded-lg border border-border-subtle bg-surface p-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-ink">
                          SSR route shell + Redux store
                        </span>
                        <span className="text-emerald-700">Synced</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-ink-muted">
                        <span>PostgreSQL task endpoints</span>
                        <span className="tabular-nums">JWT protected</span>
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>
                <p className="text-sm leading-relaxed text-ink">
                  {project.outcome}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-border-subtle pt-4">
                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.stack.map((tool) => (
                    <TechChip key={tool.name} tool={tool} tone="canvas" />
                  ))}
                </ul>

                {project.repoUrl && (
                  <div className="text-sm font-medium">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-accent underline-offset-4 hover:underline"
                    >
                      View repository on GitHub
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <article className="grid gap-8 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[0_1px_2px_rgba(11,12,14,0.04)] sm:p-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
            <span className="rounded-md bg-accent-soft px-2.5 py-1 text-accent">
              {inProgressProject.status}
            </span>
            <span className="text-ink-muted">{inProgressProject.category}</span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
              {inProgressProject.title}
            </h3>
            <p className="max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              {inProgressProject.summary}
            </p>
          </div>

          <div className="space-y-3">
            {inProgressProject.builtPhases.map((item) => (
              <div
                key={item.phase}
                className="rounded-xl border border-border-subtle bg-canvas p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-sm font-medium text-ink">
                    {item.phase}
                  </p>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                      item.state === "Built"
                        ? "bg-emerald-500/10 text-emerald-700"
                        : "bg-accent-soft text-accent"
                    }`}
                  >
                    {item.state}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {inProgressProject.stack.map((tool) => (
              <TechChip key={tool.name} tool={tool} tone="canvas" />
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-border-subtle bg-canvas p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-xs font-medium text-ink-muted">
              <span>Current graph architecture</span>
              <span className="text-accent">Active build</span>
            </div>

            <ol className="mt-3 space-y-2.5">
              {inProgressProject.architectureFlow.map((stage, index) => (
                <li
                  key={stage.node}
                  className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-xs"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-canvas font-medium text-ink tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{stage.node}</p>
                    <p className="mt-0.5 text-ink-muted">{stage.role}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>
    </div>
  );
}
