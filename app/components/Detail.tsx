/**
 * Building blocks for project case-study pages (/projects/[slug]).
 * Usage: <DetailShell> → <BackLink/> <DetailHeader/> <MetaGrid/> <Section index="01">…</Section>
 */
import Link from "next/link";
import { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Award } from "lucide-react";
import { twMerge } from "tailwind-merge";

export function DetailShell({ children }: { children: ReactNode }) {
  return (
    <article className="rise mx-auto w-full max-w-5xl px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
      {children}
    </article>
  );
}

export function BackLink({ href = "/projects", label = "Projects" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      className="group -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm text-fg-subtle transition-colors hover:text-fg"
    >
      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
      {label}
    </Link>
  );
}

export interface ExternalLink {
  href: string;
  label: string;
}

export function AwardMark({ award }: { award: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-fg">
      <Award className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
      {award}
    </span>
  );
}

export function DetailHeader({
  title,
  subtitle,
  period,
  award,
  summary,
  links = [],
}: {
  title: string;
  subtitle?: string;
  period: string;
  award?: string;
  summary: ReactNode;
  links?: ExternalLink[];
}) {
  return (
    <header className="mt-6 border-b border-line pb-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-mono text-xs text-accent">{period}</p>
        {award && <AwardMark award={award} />}
      </div>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance text-fg sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-2 text-lg text-fg-muted">{subtitle}</p>}
      <p className="mt-6 max-w-3xl leading-7 text-pretty text-fg-muted">{summary}</p>
      {links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <ExternalAnchor {...l} />
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export function ExternalAnchor({ href, label, className = "" }: ExternalLink & { className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={twMerge(
        "group inline-flex min-h-10 items-center gap-1 rounded-md border border-line-strong px-3 text-sm text-fg transition-colors hover:border-accent hover:text-accent",
        className
      )}
    >
      {label}
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}

/** Key facts row (role, team, stack…). Values can be any node. */
export function MetaGrid({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.label} className="bg-surface p-5">
          <dt className="font-mono text-xs text-fg-subtle">{it.label}</dt>
          <dd className="mt-2 text-sm leading-6 text-fg">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Top-level section with a mono index (01, 02…). */
export function Section({
  index,
  title,
  lead,
  children,
}: {
  index: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mt-16 grid gap-6 md:grid-cols-[7rem_1fr] md:gap-8">
      <p aria-hidden className="font-mono text-sm text-fg-subtle md:pt-1.5">
        {index}
      </p>
      <div className="min-w-0">
        <h2 className="text-2xl font-semibold tracking-tight text-fg">{title}</h2>
        {lead && <p className="mt-3 leading-7 text-fg-muted">{lead}</p>}
        <div className="mt-6 space-y-10">{children}</div>
      </div>
    </section>
  );
}

/** Sub-topic inside a Section. */
export function Block({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div>
      {title && <h3 className="mb-3 text-lg font-semibold text-fg">{title}</h3>}
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function Bullets({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={twMerge("space-y-2.5", className)}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 leading-7 text-fg-muted">
          <span aria-hidden className="absolute top-[0.8em] left-0 h-px w-2.5 bg-fg-subtle" />
          {item}
        </li>
      ))}
    </ul>
  );
}

const stepStyles = {
  problem: { label: "Problem", dot: "bg-fg-subtle" },
  solution: { label: "Solution", dot: "bg-fg" },
  result: { label: "Result", dot: "bg-accent" },
} as const;

/**
 * Problem → Solution → Result timeline. Pass `label` to override the default
 * kind label (e.g. "문제 1").
 */
export function CaseSteps({
  steps,
}: {
  steps: { kind: keyof typeof stepStyles; label?: string; content: ReactNode }[];
}) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {steps.map((s, i) => (
        <li key={i} className="relative">
          <span
            aria-hidden
            className={`absolute top-1.5 -left-[1.6875rem] h-2 w-2 rounded-full ring-4 ring-bg ${stepStyles[s.kind].dot}`}
          />
          <p
            className={`font-mono text-xs ${s.kind === "result" ? "text-accent" : "text-fg-subtle"}`}
          >
            {s.label ?? stepStyles[s.kind].label}
          </p>
          <div className="mt-1.5 space-y-3 leading-7 text-fg-muted">{s.content}</div>
        </li>
      ))}
    </ol>
  );
}

/** Highlighted metric, e.g. <Stat value="99.4%" label="쿼리 응답 시간 단축" /> */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="font-mono text-2xl font-semibold text-accent">{value}</p>
      <p className="mt-1 text-sm text-fg-muted">{label}</p>
    </div>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">{children}</div>;
}

export function DataTable({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-surface">
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-4 py-3 font-mono text-xs font-medium whitespace-nowrap text-fg-subtle">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} className={`px-4 py-3 align-top leading-6 ${j === 0 ? "font-medium text-fg" : "text-fg-muted"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Inline code token inside prose. */
export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-fg">{children}</code>
  );
}
