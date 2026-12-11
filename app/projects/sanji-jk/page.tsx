import {
  BackLink,
  Block,
  Bullets,
  DetailHeader,
  DetailShell,
  MetaGrid,
  Section,
  Stat,
  StatGrid,
} from "../../components/Detail";
import Figure from "../../components/Figure";
import { TechTagList } from "../../components/TechTag";

export const metadata = { title: "산지직경" };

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

const contributions = [
  {
    title: "인프라 IaC",
    label: "Terraform",
    items: [
      "전체 AWS 인프라를 8개 모듈로 코드화해 terraform apply 한 번으로 구축하고, destroy 이후에도 동일하게 재현할 수 있도록 구성했습니다.",
      "서비스 정의 Map과 반복문으로 App 서비스 9개의 Task Definition, ECS Service, CloudWatch Log Group, Service Discovery를 일괄 생성했습니다.",
      "Bid 서비스를 별도의 ECS 서비스로 분리해 CPU Target Tracking으로 2개에서 6개까지 독립적으로 확장되도록 하고, 경매 마감 시간대 Scheduled Scaling(cron)을 함께 적용했습니다.",
      "동일한 모듈에 환경별 변수만 주입해 dev/prod를 분리하고 Kafka 대수와 인스턴스 사양 등을 차등 구성했습니다.",
      "Terraform을 다시 적용할 때 CI/CD가 바꾼 배포 버전이나 자동 확장된 태스크 수를 이전 값으로 덮어쓰지 않도록, ECS 서비스에서 해당 항목을 관리 대상에서 제외했습니다.",
      "재구축 절차와 state 복구 절차를 운영 문서와 스크립트로 정리했습니다.",
    ],
  },
  {
    title: "CI/CD 파이프라인",
    label: "GitHub Actions",
    items: [
      "빌드부터 ECR 이미지 Push, 운영 배포까지 이어지는 전체 배포 파이프라인을 구축했습니다.",
      "10개 서비스를 동시에 롤링 배포하면 계정의 Fargate 한도인 30 vCPU를 초과하는 문제를, 의존성과 기동 특성에 따라 4단계로 나눈 순차 배포로 해결해 배포 중 최대 사용량을 약 27.5 vCPU로 제한했습니다. 한 단계의 모든 서비스가 안정화된 뒤에 다음 단계를 시작합니다.",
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
];

export default function SanjiJKDetail() {
  return (
    <DetailShell>
      <BackLink />
      <DetailHeader
        title="산지직경"
        subtitle="실시간 B2B 농수산물 경매 플랫폼"
        period="2026.06 ~ 2026.07"
        award="내일배움캠프 최종프로젝트 대상"
        summary="실시간 경매 트래픽과 서비스별 운영 특성을 고려해 AWS 인프라와 배포 환경을 설계했습니다. 반복 가능한 IaC, 계정 한도를 고려한 단계적 배포, 커밋 단위 추적과 롤백, 통합 모니터링을 중심으로 운영 기반을 구축했습니다."
        links={[{ href: "https://github.com/BankRupang/san-ji-jik-kyeng", label: "GitHub 저장소" }]}
      />

      <div className="mt-10">
        <MetaGrid
          items={[
            { label: "담당", value: "DevOps · AWS 인프라 및 배포 환경 설계" },
            { label: "기술 스택", value: <TechTagList size="sm" items={stacks} /> },
          ]}
        />
      </div>

      <div className="mt-6">
        <StatGrid>
          <Stat value="8개" label="Terraform 모듈로 전체 AWS 인프라 코드화" />
          <Stat value="4단계" label="10개 서비스 순차 배포, 최대 약 27.5 vCPU" />
          <Stat value="22개" label="Docker Compose로 통합한 서비스" />
        </StatGrid>
      </div>

      <Section index="01" title="프로젝트 개요">
        <Bullets
          items={[
            "10개의 Spring 서비스를 중심으로 Kafka, Redis, 모니터링 도구를 포함한 22개 컨테이너가 동작하는 실시간 B2B 농수산물 경매 플랫폼입니다.",
            "CCU 1만~2만, 단일 경매 500~1,000 TPS를 기준으로 인프라를 설계하고 개발·운영 환경을 분리했습니다.",
          ]}
        />
      </Section>

      <Section
        index="02"
        title="개인 기여"
        lead="인프라를 반복 가능하게 만들고 배포와 운영 과정의 수동 작업 및 위험 요소를 줄이는 역할을 담당했습니다."
      >
        {contributions.map((c) => (
          <Block
            key={c.label}
            title={
              <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {c.title}
                <span className="font-mono text-xs font-normal text-fg-subtle">{c.label}</span>
              </span>
            }
          >
            <Bullets items={c.items} />
          </Block>
        ))}
      </Section>

      <Section index="03" title="아키텍처">
        <Block title="로컬 아키텍처">
          <Figure
            src="/images/sanji-jk/dev.webp"
            alt="산지직경 로컬 개발 아키텍처"
            caption="22개 서비스를 통합한 Docker Compose 기반 로컬 개발 환경"
          />
        </Block>
        <Block title="운영 아키텍처">
          <Figure
            src="/images/sanji-jk/prod.webp"
            alt="산지직경 AWS 운영 아키텍처"
            caption="ECS Fargate 애플리케이션과 EC2 기반 Kafka·모니터링을 분리한 AWS 운영 환경"
          />
        </Block>
      </Section>
    </DetailShell>
  );
}
