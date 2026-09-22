"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../../components/Button";
import { useSettingsStore } from "../../store/settingsStore";

const stacks = [
  "AWS",
  "Terraform",
  "GitHub Actions",
  "Docker",
  "ECS Fargate",
  "Kafka",
  "Prometheus",
  "Grafana",
  "Loki",
];

const contributions = {
  Kor: [
    {
      title: "인프라 IaC",
      label: "Terraform",
      items: [
        "전체 AWS 인프라를 8개 모듈로 코드화해 terraform apply 한 번으로 구축하고, destroy 이후에도 동일하게 재현할 수 있도록 구성했습니다.",
        "서비스 정의 Map과 반복문으로 App 서비스 9개의 Task Definition, ECS Service, CloudWatch Log Group, Service Discovery를 일괄 생성했습니다.",
        "Bid 서비스에 CPU Target Tracking과 경매 마감 시간대 Scheduled Scaling(cron)을 함께 적용했습니다.",
        "동일한 모듈에 환경별 변수만 주입해 dev/prod를 분리하고 Kafka 대수와 인스턴스 사양 등을 차등 구성했습니다.",
      ],
    },
    {
      title: "CI/CD 파이프라인",
      label: "GitHub Actions",
      items: [
        "빌드부터 ECR 이미지 Push, 운영 배포까지 이어지는 전체 배포 파이프라인을 구축했습니다.",
        "Fargate On-Demand vCPU 계정 한도를 넘지 않도록 10개 서비스를 4개 Wave로 나눠 순차 배포했습니다.",
        "latest 대신 Commit SHA로 이미지 태그를 고정하고, 배포마다 새 Task Definition Revision을 등록해 배포 커밋 추적과 즉시 롤백이 가능하도록 했습니다.",
        "Kafka 3대와 모니터링 EC2는 S3로 설정 파일을 전달한 뒤 SSM Run Command로 원격 배포하고, 인스턴스별 상태와 로그까지 확인하도록 자동화했습니다.",
      ],
    },
    {
      title: "로컬 실행 환경",
      label: "Docker Compose",
      items: [
        "Spring 서비스 10개를 포함한 총 22개 서비스를 하나의 Compose로 통합해 로컬에서도 운영과 동일한 구성을 재현했습니다.",
        "Kafka와 모니터링용 Compose는 실제 EC2 배포 구조에 맞춰 별도로 분리했습니다.",
      ],
    },
    {
      title: "모니터링",
      label: "Observability",
      items: [
        "Prometheus, Grafana, Loki 스택을 구축하고 Grafana Alerting을 Slack과 연동했습니다.",
        "Kafka JMX Exporter를 연동해 브로커 메트릭을 수집했습니다.",
        "Langfuse Headless Initialization을 구현해 컨테이너 기동 시 인증 헤더가 자동으로 재발급되도록 구성했습니다.",
      ],
    },
  ],
  Eng: [
    {
      title: "Infrastructure as Code",
      label: "Terraform",
      items: [
        "Codified the entire AWS infrastructure into eight modules, enabling one-command provisioning with terraform apply and identical reconstruction after destroy.",
        "Provisioned Task Definitions, ECS Services, CloudWatch Log Groups, and Service Discovery for nine apps through a service-definition map and iteration.",
        "Combined CPU target tracking with cron-based scheduled scaling for the Bid service during auction closing hours.",
        "Separated dev and prod by injecting environment-specific variables into the same modules, including Kafka node counts and instance sizes.",
      ],
    },
    {
      title: "CI/CD Pipeline",
      label: "GitHub Actions",
      items: [
        "Built the complete delivery pipeline from build and ECR image push through production deployment.",
        "Split 10 services into four sequential deployment waves to stay within the Fargate On-Demand vCPU account quota.",
        "Replaced latest tags with immutable commit SHA tags and registered a new Task Definition revision per deployment for traceability and immediate rollback.",
        "Automated three Kafka nodes and the monitoring EC2 through S3 configuration delivery, SSM Run Command, and per-instance status and log checks.",
      ],
    },
    {
      title: "Local Environment",
      label: "Docker Compose",
      items: [
        "Unified all 22 services, including 10 Spring services, in one Compose setup to reproduce the production topology locally.",
        "Separated Kafka and monitoring Compose files to mirror their actual EC2 deployment structure.",
      ],
    },
    {
      title: "Monitoring",
      label: "Observability",
      items: [
        "Built a Prometheus, Grafana, and Loki stack and connected Grafana Alerting to Slack.",
        "Integrated Kafka JMX Exporter to collect broker metrics.",
        "Implemented Langfuse Headless Initialization to automatically reissue authentication headers when containers start.",
      ],
    },
  ],
};

export default function SanjiJKDetail() {
  const { language } = useSettingsStore();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => setIsHydrated(true), []);

  if (!isHydrated) return null;

  const isKor = language === "Kor";
  const contributionList = contributions[isKor ? "Kor" : "Eng"];

  return (
    <div className="p-6">
      <section className="mx-auto max-w-6xl space-y-10 py-10">
        <div>
          <Button href="/projects">
            ← {isKor ? "프로젝트 목록으로 돌아가기" : "Back to Projects"}
          </Button>
        </div>

        <header className="space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-200">
                {isKor ? "산지직경" : "Sanji Jikgyeong"}
              </h2>
            </div>
            <div className="flex flex-col-reverse gap-2 text-sm sm:items-end">
              <a
                href="https://github.com/BankRupang/san-ji-jik-kyeng"
                className="text-slate-200 underline underline-offset-4 transition-colors hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                {isKor ? "GitHub 저장소" : "GitHub Repository"} ↗
              </a>
              <code className="text-slate-400">2026.06 ~ 2026.07</code>
            </div>
          </div>
          <p className="max-w-4xl leading-7 text-slate-300">
            {isKor
              ? "실시간 경매 트래픽과 서비스별 운영 특성을 고려해 AWS 인프라와 배포 환경을 설계했습니다. 반복 가능한 IaC, 계정 한도를 고려한 단계적 배포, 커밋 단위 추적과 롤백, 통합 모니터링을 중심으로 운영 기반을 구축했습니다."
              : "Designed the AWS infrastructure and delivery environment around real-time auction traffic and service-specific operational needs, focusing on reproducible IaC, quota-aware staged deployments, commit-level traceability and rollback, and unified observability."}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs tracking-widest text-slate-500 uppercase">
              {isKor ? "담당" : "Role"}
            </p>
            <p className="text-sm text-slate-300">
              {isKor ? "DevOps · AWS 인프라 및 배포 환경 설계" : "DevOps · AWS Infrastructure & Delivery"}
            </p>
          </div>
          <div>
            <p className="mb-2 text-xs tracking-widest text-slate-500 uppercase">
              {isKor ? "기술 스택" : "Tech Stack"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {stacks.map((tech) => (
                <span key={tech} className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-xs text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-slate-200">
            ▶ {isKor ? "프로젝트 개요" : "Project Overview"}
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300 marker:text-slate-500">
            <li>
              {isKor
                ? "10개의 Spring 서비스를 중심으로 Kafka, Redis, 모니터링 도구를 포함한 22개 컨테이너가 동작하는 실시간 B2B 농수산물 경매 플랫폼입니다."
                : "A real-time B2B agricultural and seafood auction platform running 22 containers, centered on 10 Spring services with Kafka, Redis, and monitoring tools."}
            </li>
            <li>
              {isKor
                ? "CCU 1만~2만, 단일 경매 500~1,000 TPS를 기준으로 인프라를 설계하고 개발·운영 환경을 분리했습니다."
                : "Infrastructure was designed for 10,000–20,000 CCU and 500–1,000 TPS per auction, with isolated development and production environments."}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-slate-200">
            ▶ {isKor ? "개인 기여" : "My Contributions"}
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            {isKor
              ? "인프라를 반복 가능하게 만들고 배포와 운영 과정의 수동 작업 및 위험 요소를 줄이는 역할을 담당했습니다."
              : "Focused on making infrastructure reproducible and reducing manual work and operational risk throughout delivery."}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {contributionList.map((contribution, index) => (
              <article key={contribution.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-500">0{index + 1}</span>
                    <h4 className="mt-1 text-lg font-semibold text-slate-200">{contribution.title}</h4>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                    {contribution.label}
                  </span>
                </div>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300 marker:text-slate-500">
                  {contribution.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <Architecture
          title={isKor ? "로컬 아키텍처" : "Local Architecture"}
          description={isKor ? "22개 서비스를 통합한 Docker Compose 기반 로컬 개발 환경" : "Docker Compose-based local environment integrating all 22 services"}
          src="/images/sanji-jk/dev.webp"
          alt={isKor ? "산지직경 로컬 개발 아키텍처" : "Sanji Jikgyeong local architecture"}
        />
        <Architecture
          title={isKor ? "운영 아키텍처" : "Production Architecture"}
          description={isKor ? "ECS Fargate 애플리케이션과 EC2 기반 Kafka·모니터링을 분리한 AWS 운영 환경" : "AWS production environment separating ECS Fargate applications from EC2-based Kafka and monitoring"}
          src="/images/sanji-jk/prod.webp"
          alt={isKor ? "산지직경 AWS 운영 아키텍처" : "Sanji Jikgyeong AWS production architecture"}
        />
      </section>
    </div>
  );
}

function Architecture({ title, description, src, alt }: { title: string; description: string; src: string; alt: string }) {
  return (
    <div>
      <h3 className="text-xl font-semibold text-slate-200">▶ {title}</h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes="(max-width: 1152px) 100vw, 1152px"
        className="mt-4 h-auto w-full rounded-lg border border-white/10"
      />
    </div>
  );
}
