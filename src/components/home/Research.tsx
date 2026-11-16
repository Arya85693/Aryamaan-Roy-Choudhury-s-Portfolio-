import Link from "next/link";
import { bigMatchPaper, infographic, profile, researchCourse, researchPaper } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import StackList from "@/components/StackList";
import ImageCarousel from "@/components/ImageCarousel";
import VarianceRatioChart from "@/components/VarianceRatioChart";
import { FactGrid } from "@/components/home/Work";
import { ArrowRight, ArrowUp, ArrowUpRight, FileIcon } from "@/components/Icons";

// Two stacked cards, so neither piece hides behind a tab or a slide: the big-match working paper first (the more
// technical piece), then the ENGW3302 infographic and the paper it adapts. Five tags each; the Skills section has
// the full list.
const infographicSkills = ["Scientific Communication", "Data Visualization", "Technical Writing", "Research Synthesis", "Datawrapper"];

const card = "scroll-mt-24 py-14 first:pt-0 last:pb-0 sm:py-20";

function BigMatchCard() {
  const paper = bigMatchPaper;
  return (
    <Reveal as="article" id={paper.id} aria-labelledby={`${paper.id}-title`} className={card}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:self-start">
          <VarianceRatioChart rows={paper.varianceRatios} />
          <FactGrid facts={paper.facts} className="mt-10 hidden lg:grid" />
        </div>

        <div className="flex flex-col lg:col-span-6 lg:col-start-7">
          <p className="text-sm text-paper-dim">{paper.category}</p>
          <h3
            id={`${paper.id}-title`}
            className="mt-2 font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl"
          >
            {paper.title}
          </h3>
          <p className="mt-2 text-lg text-paper">{paper.subtitle}</p>

          <figure className="mt-5 border-l-2 border-accent pl-4">
            <figcaption className="eyebrow">My research question</figcaption>
            <blockquote className="mt-2 font-display text-xl font-medium leading-snug text-paper">
              {paper.researchQuestion}
            </blockquote>
          </figure>

          <p className="mt-5 text-[0.95rem] leading-relaxed text-paper-muted">{paper.description}</p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-paper-muted">
            <span className="font-medium text-paper">What my research found: </span>
            {paper.finding}
          </p>

          <FactGrid facts={paper.facts} valueWidth="w-[6rem]" className="mt-8 grid lg:hidden" />

          <div className="mt-6">
            <StackList items={paper.skills} label="Skills" />
          </div>

          <div className="mt-8 border-t border-line pt-6 lg:mt-auto">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="text-sm text-paper-muted">Independent working paper</p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-paper">
                  {paper.fullTitle}
                </p>
                <p className="mt-1.5 text-sm text-paper-muted">
                  Written by <span className="text-paper">{profile.name}</span>
                  <span className="text-paper-dim"> · {paper.meta.join(" · ")}</span>
                </p>
              </div>
              <a
                href={paper.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 self-start lg:self-auto"
              >
                <FileIcon /> Read Research Paper <ArrowUpRight className="nudge-ur h-4 w-4" />
              </a>
            </div>
            <Link
              href="/projects/matchup-dna"
              className="mt-4 inline-flex items-center gap-2 text-sm text-paper-muted transition-colors hover:text-paper"
            >
              Built on the Matchup DNA forecasting model <ArrowRight className="nudge-r h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function InfographicCard() {
  return (
    <Reveal as="article" id={infographic.id} aria-labelledby={`${infographic.id}-title`} className={card}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="mx-auto w-full max-w-[24rem] sm:px-12 lg:col-span-5 lg:max-w-none lg:px-12">
          <ImageCarousel
            title={infographic.title}
            slides={infographic.slides}
            width={infographic.width}
            height={infographic.height}
          />
        </div>

        <div className="flex flex-col lg:col-span-6 lg:col-start-7">
          <p className="text-sm text-paper-dim">
            {infographic.category} · {researchCourse.split(" · ")[0]}
          </p>
          <h3
            id={`${infographic.id}-title`}
            className="mt-2 font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl"
          >
            {infographic.title}
          </h3>

          <figure className="mt-5 border-l-2 border-accent pl-4">
            <figcaption className="eyebrow">My research question</figcaption>
            <blockquote className="mt-2 font-display text-xl font-medium leading-snug text-paper">
              {researchPaper.researchQuestion}
            </blockquote>
          </figure>

          <p className="mt-5 text-[0.95rem] leading-relaxed text-paper-muted">{infographic.description}</p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-paper-muted">
            <span className="font-medium text-paper">What my research found: </span>
            {researchPaper.finding}
          </p>

          <div className="mt-6">
            <StackList items={infographicSkills} label="Skills" />
          </div>

          {/* The source paper. */}
          <div className="mt-8 border-t border-line pt-6">
            <p className="flex items-center gap-2 text-xs text-paper-dim">
              <ArrowUp className="h-3.5 w-3.5 text-secondary" />
              From academic research to public communication
            </p>
            <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="text-sm text-paper-muted">Based on my research paper</p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-paper">{researchPaper.title}</p>
                <p className="mt-1.5 text-sm text-paper-muted">
                  Written by <span className="text-paper">{profile.name}</span>
                  <span className="text-paper-dim"> · {researchPaper.meta.join(" · ")}</span>
                </p>
              </div>
              <a
                href={researchPaper.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 self-start lg:self-auto"
              >
                <FileIcon /> Read Research Paper <ArrowUpRight className="nudge-ur h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          id="research-heading"
          title="Research & Technical Communication"
          intro={`An independent working paper built on Matchup DNA, and coursework from ${researchCourse} that adapts research on wearable sports technology for athletes and coaches.`}
        />

        <div className="divide-y divide-line">
          <BigMatchCard />
          <InfographicCard />
        </div>
      </div>
    </section>
  );
}
