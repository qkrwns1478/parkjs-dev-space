"use client";
import { useCallback, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import type { Project } from "@/data/projects";
import Button from "../components/Button";
import { TechTagList } from "../components/TechTag";
import { AwardMark, Bullets, ExternalAnchor } from "../components/Detail";
import ImageModal from "../components/ImageModal";
import ProjectImage from "../components/ProjectImage";

type SortOrder = "latest" | "oldest";

function periodValue(period: string): number | null {
  const match = period.match(/(\d{4})\.(\d{2})/);
  return match ? Number(match[1]) * 12 + Number(match[2]) : null;
}

const fieldClass =
  "h-11 rounded-lg border border-line-strong bg-surface text-sm text-fg transition-colors hover:border-fg-subtle focus-visible:border-accent";

export default function ProjectArchive({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOrder>("latest");
  const [modal, setModal] = useState<{ src: string; alt: string } | null>(null);
  const closeModal = useCallback(() => setModal(null), []);

  const categories = useMemo(
    () => [...new Set(projects.flatMap((p) => p.category))].sort(),
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => {
        if (category && !p.category.includes(category)) return false;
        if (!q) return true;
        return [p.title, p.desc, p.summary, ...(p.stack ?? [])].some((v) => v?.toLowerCase().includes(q));
      })
      .sort((a, b) => {
        const x = periodValue(a.period);
        const y = periodValue(b.period);
        if (x === null || y === null) return 0;
        return sort === "latest" ? y - x : x - y;
      });
  }, [projects, category, query, sort]);

  const reset = () => {
    setCategory(null);
    setQuery("");
  };

  const chipClass = (active: boolean) =>
    `inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-4 text-sm transition-colors ${
      active
        ? "border-accent bg-accent-soft text-accent"
        : "border-line-strong text-fg-muted hover:border-fg-subtle hover:text-fg"
    }`;

  return (
    <div className="rise mx-auto w-full max-w-6xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
      <header className="flex items-baseline gap-3">
        <h1 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl">Projects</h1>
        <p aria-live="polite" className="font-mono text-sm text-fg-subtle">
          {filtered.length === projects.length ? projects.length : `${filtered.length} / ${projects.length}`}
        </p>
      </header>

      <div className="-mx-5 mt-8 border-b border-line bg-bg px-5 py-3 sm:-mx-8 sm:px-8 md:sticky md:top-14 md:z-30">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="카테고리" className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={category === null}
              onClick={() => setCategory(null)}
              className={chipClass(category === null)}
            >
              전체
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(category === c ? null : c)}
                className={chipClass(category === c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="relative min-w-0 flex-1 lg:w-72 lg:flex-none">
              <label htmlFor="project-search" className="sr-only">
                프로젝트 검색
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-fg-subtle"
                aria-hidden
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="이름, 기술 스택 검색"
                className={`${fieldClass} w-full pr-3 pl-9 placeholder:text-fg-subtle`}
              />
            </div>
            <div>
              <label htmlFor="project-sort" className="sr-only">
                정렬
              </label>
              <select
                id="project-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOrder)}
                className={`${fieldClass} cursor-pointer px-3`}
              >
                <option value="latest">최신순</option>
                <option value="oldest">오래된순</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-line-strong px-6 py-16 text-center">
          <p className="text-lg font-semibold text-fg">결과 없음</p>
          <Button onClick={reset} className="mt-6">
            필터 초기화
          </Button>
        </div>
      ) : (
        <ul className="mt-10 space-y-6">
          {filtered.map((p) => (
            <li key={p.id}>
              <ProjectCard
                project={p}
                onZoom={(src) => setModal({ src, alt: `${p.title} 이미지` })}
              />
            </li>
          ))}
        </ul>
      )}

      <ImageModal src={modal?.src ?? null} alt={modal?.alt} onClose={closeModal} />
    </div>
  );
}

function ProjectCard({ project: p, onZoom }: { project: Project; onZoom: (src: string) => void }) {
  const cols = [
    { label: "AS-IS", items: p.asis, tone: "text-fg-subtle" },
    { label: "Challenge", items: p.challenge, tone: "text-fg-subtle" },
    { label: "TO-BE", items: p.tobe, tone: "text-accent" },
  ].filter((c): c is { label: string; items: string[]; tone: string } => !!c.items?.length);
  const hasDetail = cols.length > 0 || !!p.role?.length;

  const links = [
    p.github && { href: p.github, label: "GitHub" },
    p.link && { href: p.link, label: "링크" },
    p.video && { href: p.video, label: "발표영상" },
  ].filter((l): l is { href: string; label: string } => !!l);

  return (
    <article className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-mono text-xs text-fg-subtle">
              <span className="text-accent">{p.period}</span>
              <span aria-hidden> · </span>
              {p.category.join(" / ")}
            </p>
            {p.award && <AwardMark award={p.award} />}
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance text-fg">{p.title}</h2>
          {p.desc && <p className="mt-1 text-fg-muted">{p.desc}</p>}
          <p className="mt-4 leading-7 text-pretty text-fg-muted">{p.summary}</p>

          {p.stack && p.stack.length > 0 && (
            <div className="mt-5">
              <TechTagList items={p.stack} />
            </div>
          )}

          {(p.details || links.length > 0) && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.details && (
                <li>
                  <Button href={p.details} variant="primary">
                    케이스 스터디
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </li>
              )}
              {links.map((l) => (
                <li key={l.href}>
                  <ExternalAnchor {...l} className="min-h-11" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <ProjectImage
          projectId={p.id}
          projectTitle={p.title}
          onClick={onZoom}
          className="order-first md:order-last md:w-1/3 md:self-start"
        />
      </div>

      {hasDetail && (
        <details className="group mt-6 border-t border-line pt-2">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-md text-sm text-fg-muted transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
            자세히
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="mt-4 space-y-8">
            {cols.length > 0 && (
              <div className="grid gap-8 md:auto-cols-fr md:grid-flow-col">
                {cols.map((c) => (
                  <section key={c.label} className="min-w-0">
                    <h3 className={`mb-3 font-mono text-xs ${c.tone}`}>{c.label}</h3>
                    <Bullets items={c.items} className="text-sm" />
                  </section>
                ))}
              </div>
            )}
            {p.role && p.role.length > 0 && (
              <section>
                <h3 className="mb-3 font-mono text-xs text-fg-subtle">What I did</h3>
                <Bullets items={p.role} className="text-sm" />
              </section>
            )}
          </div>
        </details>
      )}
    </article>
  );
}
