import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { codeRequestHref, projects } from "@/data/content";
import BrowserFrame from "@/components/BrowserFrame";
import StackList from "@/components/StackList";
import ImageCarousel from "@/components/ImageCarousel";
import Honesty from "@/components/Honesty";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileIcon, GitHubIcon } from "@/components/Icons";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

const liveHost = (url: string) => new URL(url).host.replace(/^www\./, "");

export default function ProjectPage({ params }: Params) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { caseStudy } = project;

  return (
    <article className="pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-paper-muted transition-colors hover:text-paper"
        >
          <ArrowLeft /> All work
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="animate-fade-up lg:col-span-8">
            <p className="eyebrow">{project.kind}</p>
            <h1 className="mt-3 font-display text-[clamp(2.75rem,8vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-paper">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-paper-muted">{project.summary}</p>
          </div>

          <dl className="grid animate-fade-up grid-cols-2 gap-6 self-end text-sm [animation-delay:120ms] lg:col-span-4 lg:grid-cols-1">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd className="mt-2 text-paper">{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">Timeline</dt>
              <dd className="mt-2 text-paper">{project.period}</dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-3">
                <StackList items={project.stack} />
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:180ms]">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit {liveHost(project.live)} <ArrowUpRight className="nudge-ur h-4 w-4" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <GitHubIcon /> View repository
            </a>
          )}
          {project.codeOnRequest && (
            <a href={codeRequestHref(project.title)} className="btn-ghost">
              <GitHubIcon /> Code available on request
            </a>
          )}
        </div>

        {project.images.length > 1 ? (
          // A slideshow like the infographic's: arrows sit outside the frame (hence the side padding), dots and a
          // counter underneath, and a click opens the screenshot full screen.
          <div className="mt-16 animate-fade-up [animation-delay:240ms] sm:px-14">
            <ImageCarousel
              title={`${project.title} screenshots`}
              noun="screenshots"
              slides={project.images}
              width={project.images[0].width}
              height={project.images[0].height}
              sizes="(min-width: 1280px) 1100px, (min-width: 640px) calc(100vw - 10rem), 100vw"
            />
          </div>
        ) : (
          project.images[0] && (
            <div className="mt-16 animate-fade-up [animation-delay:240ms]">
              <BrowserFrame image={project.images[0]} priority sizes="(min-width: 1024px) 1200px, 100vw" />
            </div>
          )
        )}

        {project.pipeline && (
          <Reveal as="section" aria-labelledby="pipeline-heading" className="mt-20">
            <h2 id="pipeline-heading" className="eyebrow">
              How the system fits together
            </h2>
            <ol className="mt-5 grid gap-3 lg:grid-cols-5 lg:gap-0">
              {project.pipeline.map((stage, i) => (
                <li key={stage.step} className="relative flex lg:pr-8 lg:last:pr-0">
                  <div className="flex-1 border-t-2 border-paper pt-3 lg:pr-2">
                    <p className="font-mono text-xs text-accent-fg">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-1.5 font-medium text-paper">{stage.step}</p>
                    <p className="mt-1 text-sm leading-relaxed text-paper-muted">{stage.detail}</p>
                  </div>
                  {i < project.pipeline!.length - 1 && (
                    <ArrowRight
                      className="absolute right-1.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-secondary lg:block"
                    />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        )}

        <div className="mt-24 grid gap-16 lg:grid-cols-12">
          {/* With an honesty box, only that box stays pinned while you read (the whole sidebar would be taller than
              a laptop screen); otherwise the highlights stay pinned. */}
          <aside className="lg:col-span-4">
            <div className={project.honesty ? "" : "lg:sticky lg:top-28"}>
              <p className="eyebrow">Highlights</p>
              <ul className="mt-6 space-y-4">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-paper-muted">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-secondary" />
                    {h}
                  </li>
                ))}
              </ul>
              {project.facts && (
                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {project.facts.map((f) => (
                    <div key={f.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-xs text-paper-dim">{f.label}</dt>
                      <dd className="figures font-display text-xl font-bold text-paper">
                        <CountUp value={f.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            {project.honesty && <Honesty items={project.honesty} className="mt-8 lg:sticky lg:top-28" />}
          </aside>

          <div className="space-y-16 lg:col-span-7 lg:col-start-6">
            <Reveal as="section" aria-labelledby="problem-heading">
              <h2 id="problem-heading" className="font-display text-2xl font-semibold tracking-tight text-paper">
                The problem
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-paper-muted">{caseStudy.problem}</p>
            </Reveal>

            {caseStudy.sections.map((section, i) => (
              <Reveal as="section" key={section.title} aria-labelledby={`section-${i}`}>
                <h2
                  id={`section-${i}`}
                  className="flex items-baseline gap-3 font-display text-2xl font-semibold tracking-tight text-paper"
                >
                  <span className="font-mono text-xs text-accent-fg">{String(i + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                {section.body && <p className="mt-4 leading-relaxed text-paper-muted">{section.body}</p>}
                {section.points && (
                  <ul className="mt-5 space-y-3">
                    {section.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-relaxed text-paper-muted">
                        <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-paper/30" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            {caseStudy.sampleOutput && (
              <Reveal as="section" aria-labelledby="output-heading">
                <h2 id="output-heading" className="font-display text-2xl font-semibold tracking-tight text-paper">
                  {caseStudy.sampleOutput.title ?? "Sample output"}
                </h2>
                <div className="mt-5 overflow-x-auto border-y border-line">
                  <table className="w-full min-w-[30rem] text-left font-mono text-sm">
                    <caption className="border-b border-line px-4 py-3 text-left text-xs text-paper-dim">
                      {caseStudy.sampleOutput.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-line text-xs text-paper-dim">
                        {caseStudy.sampleOutput.columns.map((c) => (
                          <th key={c} scope="col" className="px-4 py-2.5 font-normal">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {caseStudy.sampleOutput.rows.map((row, r) => {
                        const highlighted = r === caseStudy.sampleOutput!.highlightRow;
                        return (
                          <tr
                            key={row[0]}
                            className={`border-b border-line last:border-0 ${
                              highlighted ? "bg-secondary/[0.12] font-semibold text-paper" : "text-paper-muted"
                            }`}
                          >
                            {row.map((cell, j) => (
                              <td key={j} className="px-4 py-2.5">
                                {cell}
                                {highlighted && j === 0 && (
                                  <span className="ml-2 font-sans text-xs font-normal text-secondary">my best model</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            )}

            {project.paper && (
              <Reveal as="section" aria-labelledby="paper-heading" className="border-y border-line py-8">
                <p className="eyebrow">Research paper</p>
                <h2
                  id="paper-heading"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-paper"
                >
                  {project.paper.title}
                </h2>
                <p className="mt-4 leading-relaxed text-paper-muted">{project.paper.summary}</p>
                <p className="mt-3 text-sm text-paper-dim">{project.paper.meta.join(" · ")}</p>
                <a
                  href={project.paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  <FileIcon /> Read Research Paper <ArrowUpRight className="nudge-ur h-4 w-4" />
                </a>
              </Reveal>
            )}

            {caseStudy.notes && (
              <Reveal as="aside" className="border-l-2 border-secondary py-1 pl-5 text-sm leading-relaxed text-paper-muted">
                <span className="font-medium text-paper">Note: </span>
                {caseStudy.notes}
              </Reveal>
            )}
          </div>
        </div>

        <nav aria-label="Next project" className="mt-28 border-t-2 border-paper pt-6">
          <Link href={`/projects/${next.slug}`} className="group block">
            <p className="eyebrow">Next project</p>
            <p className="mt-4 flex items-center gap-4 font-display text-4xl font-bold tracking-tightest text-paper transition-colors group-hover:text-accent-fg sm:text-6xl">
              {next.title}
              <ArrowRight className="nudge-r h-7 w-7 shrink-0" />
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
