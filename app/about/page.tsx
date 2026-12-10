import type { Metadata } from "next";
import { FileText } from "lucide-react";
import Button from "../components/Button";
import { TechTagList } from "../components/TechTag";
import { Bullets, MetaGrid, Section } from "../components/Detail";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const timeline = [
  {
    kind: "Education",
    period: "2025.03 - 2025.07",
    title: "크래프톤 정글 8기 수료",
    details: [
      "OS(PintOS), 네트워크, 자료구조, 알고리즘 등 CS 기반 집중 교육",
      "실전 프로젝트를 통해 백엔드/풀스택 실무 경험",
    ],
  },
  {
    kind: "Experience",
    period: "2024.01 - 2024.02",
    title: "moki | 키오스크 버전 관리 웹 백오피스 개발 (현장실습)",
    details: [
      "전국 사업지 단말기별 APK 버전 현황 조회 / 배포 기능 구현",
      "관리자 권한, 업데이트 로그 추적 등 백오피스 실무 경험",
    ],
  },
  {
    kind: "Education",
    period: "2019.03 - 2025.08",
    title: "경북대학교 전자공학부 학사",
    details: ["임베디드 시스템, MCU 제어 등 하드웨어 기반 실험 수행"],
  },
];

const techStack = [
  { label: "Languages", items: ["C", "C++", "Python", "JavaScript", "TypeScript", "Java", "Ruby", "PHP"] },
  {
    label: "Frontend",
    items: ["React", "Vite", "Next.js", "Vue.js", "jQuery", "Zustand", "Bootstrap", "TailwindCSS"],
  },
  {
    label: "Backend & Database",
    items: [
      "Node.js",
      "Express",
      "Spring Boot",
      "Flask",
      "Jinja",
      "Kafka",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "ClickHouse",
    ],
  },
  { label: "DevOps", items: ["AWS EC2", "Vercel", "Gradle"] },
];

const values = [
  {
    title: "시스템을 이해하며 개발하는 사람",
    body: "단순 구현을 넘어, 데이터 흐름과 병목을 이해하고 최적화하는 데에 관심이 많습니다.",
  },
  {
    title: "실행력 있는 문제 해결자",
    body: "아무도 맡지 않으려는 어려운 문제일수록 직접 해결하려고 합니다. 빠르게 실험하고 고치며 정답을 찾아가는 과정이 즐겁습니다.",
  },
  {
    title: "성장에 진심인 동료",
    body: "협업은 내 성장의 가속기라고 생각합니다. 코드 리뷰, 역할 분담, 팀 기획까지 모두 적극적으로 참여해왔습니다.",
  },
];

const linkClass =
  "rounded-sm underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export default function About() {
  return (
    <div className="rise mx-auto w-full max-w-6xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
      <header className="max-w-3xl">
        <p className="font-mono text-xs text-accent">About</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance text-fg sm:text-5xl">
          문제를 구조화하고, 끝까지 해결하는 개발자
        </h1>
        <div className="mt-8 space-y-4 leading-7 text-pretty text-fg-muted">
          <p>
            저는 반도체에 관심이 있어 전자공학을 전공으로 선택했지만, 1학년 때 처음 접한 C언어 프로그래밍 수업을
            계기로 제 진로가 바뀌기 시작했습니다. 문제를 코드로 해결해나가는 과정이 너무 재미있었고, 이후에는
            임베디드 실험, 백오피스 개발, 실시간 대시보드 프로젝트까지 다양한 환경에서 개발을 경험하며 점점 더
            개발자의 길을 확신하게 되었습니다.
          </p>
          <p>
            CS 기초를 탄탄히 다지기 위해 크래프톤 정글에서 운영체제, 알고리즘, 네트워크 등 전산학 기반을 집중적으로
            학습했고, 지금은 기술을 넘어 문제를 해결하는 구조를 설계하는 개발자를 목표로 성장하고 있습니다.
          </p>
        </div>
      </header>

      <Section index="01" title="Profile">
        <MetaGrid
          items={[
            { label: "이름", value: "박준식" },
            { label: "MBTI", value: "ISFJ" },
            { label: "생년월일", value: <span className="font-mono">2000.02.15</span> },
            { label: "거주지", value: "대구광역시 북구" },
            {
              label: "이메일",
              value: (
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              ),
            },
            {
              label: "링크",
              value: (
                <span className="flex flex-wrap gap-x-5 gap-y-1">
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    GitHub
                  </a>
                  <a href={site.blog} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Blog
                  </a>
                </span>
              ),
            },
          ]}
        />
        <div className="flex flex-wrap gap-3">
          <Button href={site.resume} external variant="primary">
            <FileText className="h-4 w-4" aria-hidden />
            이력서 PDF
          </Button>
          <Button href={site.portfolio} external>
            <FileText className="h-4 w-4" aria-hidden />
            포트폴리오 PDF
          </Button>
        </div>
      </Section>

      <Section index="02" title="Education & Experience">
        <ol>
          {timeline.map((t) => (
            <li key={t.title} className="group grid md:grid-cols-[10rem_1fr] md:gap-4">
              <p className="pl-6 font-mono text-xs text-accent md:pt-1.5 md:pl-0">{t.period}</p>
              <div className="relative border-l border-line pt-2 pb-10 pl-6 group-last:pb-0 md:pt-0 md:pl-8">
                <span
                  aria-hidden
                  className="absolute top-2 -left-[4.5px] h-2 w-2 rounded-full bg-fg-subtle ring-4 ring-bg md:top-2.5"
                />
                <p className="font-mono text-xs text-fg-subtle">{t.kind}</p>
                <h3 className="mt-1 text-lg font-semibold text-fg">{t.title}</h3>
                <Bullets items={t.details} className="mt-3" />
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section index="03" title="Tech Stack">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {techStack.map((g) => (
            <div key={g.label}>
              <h3 className="mb-3 font-mono text-xs text-fg-subtle">{g.label}</h3>
              <TechTagList items={g.items} size="md" />
            </div>
          ))}
        </div>
      </Section>

      <Section index="04" title="이런 개발자가 되고 싶어요">
        <ul className="grid gap-3 lg:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.title} className="rounded-xl border border-line bg-surface p-6">
              <p className="font-mono text-xs text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-lg font-semibold text-balance text-fg">{v.title}</h3>
              <p className="mt-3 leading-7 text-pretty text-fg-muted">{v.body}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
