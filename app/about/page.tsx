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
    period: "2026.07 - 진행 중",
    title: "SSAFY 16기 Java 전공",
    details: ["AI 모델의 원리와 구조, 학습 방법, AI를 활용한 서비스 개발 등 AI 분야 전반에 대한 이해를 쌓고 있습니다."],
  },
  {
    kind: "Education",
    period: "2026.04 - 2026.07",
    title: "내일배움캠프 Java 단기심화과정 7기 수료",
    details: [
      "MSA 구조와 데이터 흐름을 설계하고, 서비스를 배포하면서 대용량 트래픽과 장애 같은 운영 문제를 해결했습니다.",
    ],
  },
  {
    kind: "Education",
    period: "2025.03 - 2025.07",
    title: "크래프톤 정글 8기 수료",
    details: [
      "자료구조와 알고리즘, 운영체제, 네트워크, 시스템 프로그래밍을 C와 Python으로 직접 구현하며 컴퓨터가 동작하는 원리를 학습했습니다.",
    ],
  },
  {
    kind: "Education",
    period: "2019.03 - 2025.08",
    title: "경북대학교 전자공학부 학사",
    details: [
      "학점 3.58 / 4.3",
      "마이크로프로세서 설계실험: STM32 기반 PWM 속도 제어 선풍기를 C로 개발해 A+ 평가를 받았습니다.",
    ],
  },
  {
    kind: "Experience",
    period: "2024.01 - 2024.02",
    title: "모키(moki) 현장실습 인턴",
    details: [
      "실제 상용 키오스크 단말기와 연동되는 버전 관리 백오피스 웹 애플리케이션의 프론트엔드와 백엔드를 모두 맡아 개발했습니다.",
      "웹 개발 경험이 거의 없는 상태에서 필요한 기술을 익혀 적용하고, 기능마다 팀장님께 확인받아 4주 안에 완성했습니다.",
    ],
  },
  {
    kind: "Military",
    period: "2020.12 - 2022.06",
    title: "카투사 병장 만기전역",
    details: [],
  },
];

const techStack = [
  { label: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "C"] },
  { label: "Backend", items: ["Spring Boot", "JPA", "FastAPI", "Node.js", "Express"] },
  { label: "Frontend", items: ["React"] },
  { label: "AI", items: ["OpenAI", "Ollama", "LangGraph", "MCP", "Langfuse"] },
  { label: "Data", items: ["PostgreSQL", "ClickHouse", "Redis", "Kafka"] },
  {
    label: "Infra & Observability",
    items: ["AWS", "Docker", "Terraform", "GitHub Actions", "Prometheus", "Grafana", "Loki"],
  },
];

const aiWorkflow = [
  {
    title: "Multi-Agent Workflow",
    body: "계획, 구현, 코드 리뷰, 테스트, 문서화를 독립된 AI Agent에 나누어 맡기고, 한 단계의 결과물을 다른 Agent가 검증합니다.",
  },
  {
    title: "Review & Test Loop",
    body: "git diff 기반 코드 리뷰와 테스트 Agent의 검증 결과를 구현 Agent가 반영하고, 그 내용을 작업 로그에 기록합니다.",
  },
  {
    title: "Quality Gate",
    body: "구현 후 문서와 작업 로그가 갱신되지 않으면 Task를 완료할 수 없도록 Hook을 구성해, 코드와 문서가 어긋나지 않게 유지합니다.",
  },
  {
    title: "Human-in-the-loop",
    body: "브랜치 생성, 커밋, Issue와 PR 생성 같은 실제 Git 작업은 직접 수행해 저장소에 반영되는 최종 변경을 통제합니다.",
  },
];

const values = [
  {
    title: "실패 경로부터 정하는 개발자",
    body: "분산 환경에서는 이벤트가 중복되거나 늦게 도착하고, 중간 단계가 실패하는 일이 반드시 생깁니다. 구현에 앞서 실패한 단계마다 데이터를 어떤 상태로 남길지 먼저 정하고, 그 기준을 통합 테스트로 검증합니다.",
  },
  {
    title: "운영까지 설계하는 개발자",
    body: "코드가 정상이어도 자원 한도나 시간대 설정 때문에 서비스가 동작하지 않을 수 있습니다. 배포 순서와 버전 추적, 재구축 절차까지 직접 설계하고 문서로 남기는 것을 개발의 일부로 여깁니다.",
  },
  {
    title: "수치로 판단하는 개발자",
    body: "개선 작업에서는 지표를 먼저 정하고, 효과와 함께 지연이나 비용 같은 부작용까지 측정한 뒤 적용 여부를 결정합니다. AI 도구가 만든 결과도 테스트와 평가셋으로 직접 검증합니다.",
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
          실패하는 경우와 운영 환경까지 확인하는 백엔드 개발자
        </h1>
        <div className="mt-8 space-y-4 leading-7 text-pretty text-fg-muted">
          <p>
            저는 기능이 동작하는 데서 멈추지 않고, 실패하는 경우와 운영 환경까지 확인하는 백엔드 개발자입니다. 분산
            환경에서 이벤트가 중복되거나 늦게 도착하고 중간 단계가 실패하는 상황을 전제로, 구현에 앞서 실패한 단계마다
            데이터를 어떤 상태로 남길지 먼저 정하고 그 기준을 통합 테스트로 검증해 왔습니다.
          </p>
          <p>
            개선 작업에서는 지표를 먼저 정하고, 바꾼 뒤에는 효과와 함께 지연이나 비용 같은 부작용까지 측정한 뒤 적용
            여부를 결정합니다. 기대와 다른 수치가 나오면 원인을 끝까지 추적하고, AI 도구가 만든 결과도 테스트와 평가셋으로
            직접 검증합니다.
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
                {t.details.length > 0 && <Bullets items={t.details} className="mt-3" />}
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

      <Section
        index="04"
        title="AI-Assisted Development"
        lead="AI에게 맡기되, 결과는 직접 검증하고 기록으로 남깁니다."
      >
        <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {aiWorkflow.map((w) => (
            <div key={w.title} className="bg-surface p-6">
              <dt className="font-mono text-xs text-accent">{w.title}</dt>
              <dd className="mt-3 leading-7 text-pretty text-fg-muted">{w.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section index="05" title="이런 개발자가 되고 싶어요">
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
