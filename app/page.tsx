import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Button from "./components/Button";
import TechTag, { TechTagList } from "./components/TechTag";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";

const techStacks = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Springboot",
  "Java",
  "Python",
  "PostgreSQL",
  "MongoDB",
];

const featuredIds = ["alicelingo", "klicklab", "fortune-cookie", "kiosk-version"];

const facts = [
  { label: "학력", value: "경북대학교 전자공학부" },
  { label: "교육", value: "크래프톤 정글 8기" },
];

const links = [
  {
    href: site.github,
    title: "GitHub",
    desc: "프로젝트 소스코드와 구현 방식",
    icon: <FaGithub className="h-5 w-5" aria-hidden />,
  },
  {
    href: site.blog,
    title: "Tech Blog",
    desc: "문제 해결 과정과 학습 기록",
    icon: <Image src="/munsik.ico" alt="" width={20} height={20} className="rounded-sm" />,
  },
];

function hasImage(id: string) {
  return fs.existsSync(path.join(process.cwd(), "public", "images", "projects", `${id}.webp`));
}

function FeaturedCard({ project, wide }: { project: Project; wide: boolean }) {
  const { id, title, desc, summary, period, stack = [], details } = project;
  const image = hasImage(id);

  return (
    <Link
      href={details ?? "/projects"}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-150 hover:border-line-strong"
    >
      <div className="relative h-48 overflow-hidden border-b border-line bg-surface-2 sm:h-56">
        {image && (
          <Image
            src={`/images/projects/${id}.webp`}
            alt={`${title} 프로젝트 화면`}
            fill
            sizes={wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <p className="font-mono text-xs text-accent">{period}</p>
        <div>
          <h3 className="text-lg font-semibold text-fg">{title}</h3>
          {desc && <p className="mt-0.5 text-sm text-fg-muted">{desc}</p>}
        </div>
        <p className="text-sm leading-6 text-fg-muted text-pretty">{summary}</p>
        <div className="mt-auto pt-2">
          <TechTagList items={stack.slice(0, 4)} />
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const featured = featuredIds
    .map((id) => projects.find((p) => p.id === id && p.active))
    .filter((p): p is Project => Boolean(p));

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* Hero */}
      <section className="rise grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-accent">Full-stack Developer</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-fg text-balance sm:text-5xl">
            안녕하세요, 박준식입니다
          </h1>
          <p className="mt-6 leading-7 text-fg-muted text-pretty sm:text-lg sm:leading-8">
            창의적인 시도와 실전 중심 프로젝트를 즐기는 풀스택 개발자입니다. 기술의 본질을 이해하고, 사용자 경험을
            설계하는 데 집중합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/projects" variant="primary">
              Projects
            </Button>
            <Button href="/about" variant="secondary">
              About
            </Button>
          </div>
        </div>

        <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:w-72 lg:grid-cols-1">
          {facts.map((f) => (
            <div key={f.label} className="bg-surface px-5 py-4">
              <dt className="font-mono text-xs text-fg-subtle">{f.label}</dt>
              <dd className="mt-1 text-sm font-medium text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Featured projects */}
      <section className="mt-8 sm:mt-12" aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-2xl font-semibold text-fg">
            주요 프로젝트
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
          >
            전체 보기
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-6 grid gap-5 lg:grid-cols-3">
          {featured.map((project, i) => {
            const wide = i === 0 || i === featured.length - 1;
            return (
              <li key={project.id} className={wide ? "lg:col-span-2" : ""}>
                <FeaturedCard project={project} wide={wide} />
              </li>
            );
          })}
        </ul>
      </section>

      {/* Tech stack */}
      <section className="mt-20" aria-labelledby="tech-heading">
        <h2 id="tech-heading" className="text-2xl font-semibold text-fg">
          주요 기술 스택
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {techStacks.map((t) => (
            <li key={t}>
              <TechTag name={t} size="md" />
            </li>
          ))}
        </ul>
      </section>

      {/* Links */}
      <section className="mt-20 pb-20" aria-labelledby="links-heading">
        <h2 id="links-heading" className="text-2xl font-semibold text-fg">
          더 알아보기
        </h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.title}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 cursor-pointer items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-fg">
                  {l.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-fg">{l.title}</span>
                  <span className="block text-sm text-fg-muted">{l.desc}</span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-fg-subtle transition-colors duration-150 group-hover:text-fg"
                  aria-hidden
                />
                <span className="sr-only">(새 탭에서 열기)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
