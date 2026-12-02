import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioFooter } from "@/components/layout";
import { caseStudies } from "@/data/case-studies";
import { allProjects, getProjectBySlug } from "@/data/projects";

export const dynamicParams = false;

const prose = "max-w-[820px] text-[17px] leading-8 text-neutral-400";

export function generateStaticParams() {
  return allProjects.filter(project => project.slug in caseStudies).map(project => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return { title: project.name, description: project.description };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  const record = caseStudies[params.slug];
  if (!project || !record) notFound();

  const source = project.links.find(link => link.kind === "source")?.href;
  const demo = "demoUrl" in project ? project.demoUrl : undefined;
  const spec = record.spec;
  const contextBody = spec || record.harness ? <div className="max-w-[820px] space-y-4 text-[17px] leading-8 text-neutral-400">
    {spec && <>
      <p>The spec ends with a written execution instruction. Among its constraints:</p>
      <ul className="list-disc space-y-3 pl-5">{spec.guardrails.map(rule => <li key={rule}>{rule}</li>)}</ul>
    </>}
    {record.harness && <p>{record.harness}</p>}
  </div> : null;
  const sections = [
    { title: "Understand · Think · Identify", body: <p className={prose}>{record.problem}</p> },
    {
      title: "Decide",
      body: <div className="project-list">{record.decisions.map(item => <div className="experience-row" key={item.title}>
        <h3>{item.title}</h3>
        <div className="text-sm leading-7 text-neutral-400"><p>{item.decision}</p><p className="mt-2 font-mono text-xs text-neutral-500">Evidence: {item.evidence}</p></div>
      </div>)}</div>,
    },
    {
      title: spec ? "Articulate · Build" : "Build",
      body: <div className={`${prose} space-y-4`}>
        {spec && <p>Written spec: <span className="font-mono text-sm text-neutral-300">{spec.file}</span>, {spec.lines.toLocaleString("en-US")} lines with scope and acceptance criteria, a testing strategy, and the risks that could invalidate the result.</p>}
        <p>Built with {project.technologies.join(", ")}.</p>
      </div>,
    },
    ...(contextBody ? [{ title: "Provide context · Engineer the harness", body: contextBody }] : []),
    { title: "Verify · Secure", body: <p className={prose}>{record.verification}</p> },
    ...(record.operations ? [{ title: "Own", body: <p className={prose}>{record.operations}</p> }] : []),
    ...(record.limits?.length ? [{
      title: "Refine · Learn",
      body: <div className={prose}><p>What I know is still unfinished:</p><ul className="mt-3 list-disc space-y-3 pl-5">{record.limits.map(limit => <li key={limit}>{limit}</li>)}</ul></div>,
    }] : []),
  ];

  return <main id="main" className="wrap reference-page mx-auto max-w-[1060px] px-6 sm:px-10">
    <header className="pt-10 sm:pt-12">
      <Link href="/#projects" className="quiet-link text-sm text-neutral-500">← Back to projects</Link>
      <h1 className="mt-9 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">{project.name}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-400">{project.description}</p>
      {record.plainWords && <div className="mt-8 max-w-[760px] border-l pl-5" style={{ borderColor: "var(--line-color)" }}>
        <p className="text-xs uppercase tracking-[.14em] text-neutral-500">In plain words</p>
        <p className="mt-2 text-[17px] leading-8 text-foreground">{record.plainWords}</p>
      </div>}
      <p className="mt-6 max-w-2xl text-sm leading-6 text-neutral-500">The sections below follow my 15-step engineering sequence. <Link href="/#how-i-work" className="quiet-link">How I work</Link></p>
      <div className="mt-7 flex gap-7 text-sm">
        {source && <a className="quiet-link" href={source} target="_blank" rel="noreferrer">Source on GitHub ↗</a>}
        {demo && <a className="quiet-link" href={demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
      </div>
    </header>
    {sections.map((section, index) => <section className="reference-section" key={section.title}>
      <div className="section-title"><span>{String(index + 1).padStart(2, "0")}</span><h2>{section.title}</h2></div>
      {section.body}
    </section>)}
    <PortfolioFooter />
  </main>;
}
