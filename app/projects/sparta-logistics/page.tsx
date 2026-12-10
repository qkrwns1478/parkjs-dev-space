import {
  BackLink,
  Block,
  Bullets,
  CaseSteps,
  Code,
  DataTable,
  DetailHeader,
  DetailShell,
  MetaGrid,
  Section,
} from "../../components/Detail";
import Figure from "../../components/Figure";
import { TechTagList } from "../../components/TechTag";

export const metadata = { title: "스파르타 로지스틱스" };

const IMG = "/images/sparta-logistics";

const stack = ["Spring Boot 3", "Kafka", "Redis", "PostgreSQL", "JPA", "Feign Client", "Docker"];

const kafkaReasons = [
  {
    title: "파티션 키 기반 순서 보장",
    body: (
      <>
        <Code>orderId</Code>를 파티션 키로 사용해 동일 주문 이벤트가 같은 파티션으로 라우팅되도록 했습니다.
      </>
    ),
  },
  {
    title: "멀티 컨슈머 팬아웃",
    body: (
      <>
        <Code>delivery.created</Code> 이벤트 하나를 OrderService와 SlackService가 각자 독립적으로 소비하는 구조가 필요했습니다.
      </>
    ),
  },
  {
    title: "Outbox 패턴 연계",
    body: "로그 기반 영속성과 at-least-once 보장이 폴링 릴레이 방식과 자연스럽게 결합됩니다.",
  },
];

export default function SpartaLogisticsDetail() {
  return (
    <DetailShell>
      <BackLink />
      <DetailHeader
        title="스파르타 로지스틱스"
        subtitle="MSA 기반 B2B 물류 플랫폼"
        period="2026.05 – 2026.06"
        summary="MSA 기반 물류 플랫폼의 주문 도메인 담당으로서 Kafka Saga 패턴으로 5개 서비스 간 분산 트랜잭션을 처리하고, Redis 분산 락과 Outbox 패턴으로 동시성 안전성 및 이벤트 신뢰성을 확보했습니다."
        links={[{ href: "https://github.com/swissmissed2/sparta-logistics", label: "깃허브 레포지토리" }]}
      />

      <div className="mt-10">
        <MetaGrid
          items={[
            {
              label: "기간",
              value: (
                <>
                  2026.05.14 – 2026.06.01 <span className="text-fg-subtle">(19일)</span>
                </>
              ),
            },
            { label: "팀 구성", value: "6명" },
            { label: "역할", value: "Order 서비스 전담: ERD 설계, API 구현, Saga 설계, 동시성 전략" },
            { label: "기술 스택", value: <TechTagList items={stack} /> },
          ]}
        />
      </div>

      <Section index="01" title="프로젝트 개요">
        <Bullets
          items={[
            "7개 마이크로서비스(User / Hub / Company / Product / Order / Delivery / Slack)로 구성된 B2B 물류 플랫폼으로, 서비스별 독립 DB와 Kafka 비동기 통신으로 설계되었습니다.",
            <>
              Order 서비스를 담당하여 주문 CRUD API, 상태 머신(<Code>PENDING</Code> → <Code>ACCEPTED</Code> →{" "}
              <Code>IN_DELIVERY</Code> → <Code>COMPLETED</Code> / <Code>CANCELLED</Code>), 주문 시점 상품 스냅샷 저장, 허브 재고
              로컬 스냅샷 관리를 구현했습니다.
            </>,
          ]}
        />
      </Section>

      <Section index="02" title="설계 프로세스 및 AI 활용">
        <Block title="1. 구현 전 SA 문서로 팀 계약 수립">
          <Bullets
            items={[
              "구현 시작 전에 서비스 전체를 아우르는 SA 문서를 팀 공통 기준으로 먼저 작성했습니다. 포트, ERD, API 명세(필드별 유효성 규칙 포함), DB 컬럼 명세, ENUM 값 목록, 권한 매트릭스, Mermaid 시퀀스 다이어그램을 단일 문서에 담아 팀원 각자가 참조할 수 있는 계약서 역할을 했습니다.",
              "설계 과정에서 배민, 컬리 등 테크기업 기술 블로그를 참고해 Saga 패턴 적용 사례와 분산 트랜잭션 전략을 검토하고, 프로젝트 규모에 맞게 선별해 적용했습니다.",
              "API 계약 불일치로 인한 통합 실패는 발생하지 않았고, 구현 중 발생하는 판단은 log 문서로 남기는 체계(SA → log → 코드)로 연결됐습니다. Kafka 선택, Saga 패턴 분리, 동시성 전략 각 결정의 근거가 코드와 함께 추적 가능한 형태로 남아 있습니다.",
            ]}
          />
        </Block>
        <Block title="2. 스크럼 진행과 Saga 설계 문서를 통한 합의">
          <Bullets
            items={[
              "프로젝트 초기에 서비스 사이의 트랜잭션 처리 방식을 정하지 못해 개발 방향의 결정이 늦어지자, 스크럼 진행을 자원해서 맡아 매일 회의에서 결정해야 할 사항을 정리하고 논의를 진행했습니다.",
              "팀이 함께 사용하는 Saga 설계 문서에 단계별 이벤트와 결정이 필요한 사항을 기록하고, 담당자 간 합의가 필요한 사항은 선택지와 각각의 비용을 함께 적어 해당 서비스의 담당자와 결정했습니다.",
            ]}
          />
        </Block>
        <Block title="3. AI 워크플로우 구조화">
          <Bullets
            items={[
              "작업 범위 이탈과 변경 리스크를 방지하기 위해 AI에게 구현 전 계획 문서를 먼저 작성하게 한 뒤 직접 승인하거나 수정했습니다. SA 문서의 추상적 명세(예: '서비스 간 통신은 메시징 기반 구조 고려')가 구체적 구현 계획으로 변환되는 과정을 이 방식으로 제어했습니다.",
              "AI 역할을 분리해 작업을 구조화했습니다. 조사 및 설계는 Claude, 코드 리뷰는 Gemini로 담당을 나눠 각 AI의 출력이 서로 독립적인 관점을 유지하도록 했습니다.",
              "프롬프트 및 로깅 훅을 구축해 AI 에이전트의 작업 내역을 추적 가능하게 했습니다. 30개 이상의 설계 문서가 프로젝트와 함께 축적됐고, 멘토 리뷰와 코드리뷰에서 '설계 의사결정 문서가 훌륭하다'는 피드백을 받았습니다.",
            ]}
          />
        </Block>
      </Section>

      <Section index="03" title="시스템 아키텍처">
        <Figure
          src={`${IMG}/architecture.webp`}
          alt="User, Hub, Company, Product, Order, Delivery, Slack 서비스와 Kafka로 구성된 MSA 시스템 아키텍처"
        />
      </Section>

      <Section
        index="04"
        title="Saga 흐름 설계"
        lead="주문 생성과 주문 취소, 두 흐름의 특성이 완전히 달랐기 때문에 하나의 패턴으로 통일하는 것은 맞지 않다고 판단했습니다."
      >
        <DataTable
          columns={["패턴", "적용 흐름", "흐름 특성", "선택 이유"]}
          rows={[
            [
              "Choreography",
              "주문 생성",
              "각 서비스가 이벤트를 수신하면 독립적으로 반응",
              "결합도 최소화, 중앙 조율자 불필요",
            ],
            [
              "Orchestration",
              "주문 취소",
              "보상 순서 명확, 재시도 로직을 한 곳에서 관리",
              "실패 재시도의 단일 책임 확보",
            ],
          ]}
        />

        <Block title="1. 주문 생성: Choreography Saga (이벤트 체이닝)">
          <Bullets
            items={[
              "각 서비스가 이벤트를 수신하면 독립적으로 반응하는 구조로, 중앙 조율자 없이 4개 서비스를 거쳐 주문이 완성됩니다.",
            ]}
          />
          <Figure
            src={`${IMG}/choreo_saga.webp`}
            alt="주문 생성 Choreography Saga에서 서비스들이 이벤트를 주고받는 흐름도"
          />
          <Bullets
            items={[
              <>
                보상 트랜잭션: <Code>stock.reservation.failed</Code> / <Code>delivery.creation.failed</Code> 수신 시 주문을 즉시{" "}
                <Code>CANCELLED</Code>로 전이하고 HubService 재고 예약을 복구합니다.
              </>,
            ]}
          />
        </Block>

        <Block title="2. 주문 취소: Orchestration Saga (중앙 조율 구조)">
          <Bullets
            items={[
              <>
                보상 순서가 명확하고 실패 재시도 로직을 한 곳에서 관리해야 했기 때문에, 취소 흐름에는 Orchestration 패턴을
                적용했습니다. <Code>CancelOrderOrchestrator</Code>가 각 서비스에 커맨드를 순차적으로 발행합니다.
              </>,
            ]}
          />
          <Figure
            src={`${IMG}/orches_saga.webp`}
            alt="주문 취소 Orchestration Saga에서 오케스트레이터가 각 서비스에 커맨드를 발행하는 흐름도"
          />
          <Bullets
            items={[
              <>
                배송 취소 거부 시 이전 상태(<Code>PENDING</Code> / <Code>ACCEPTED</Code>)로 복구, 재고 복구 실패 시 최대 3회 재시도,{" "}
                <Code>CANCELLING</Code> 30분 고착 감지를 위한 <Code>CancellingSagaTimeoutChecker</Code>를 구현했습니다.
              </>,
            ]}
          />
        </Block>
      </Section>

      <Section index="05" title="기술적 도전과 해결">
        <Block title="1. Redis 분산 락 + 상태 키로 분산 동시성 제어">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                label: "문제 1",
                content: (
                  <>
                    <p>
                      동일한 주문에 대해 주문 승인(Kafka Consumer)과 주문 취소(REST API)가 동시에 진입하면 상태 값이
                      충돌했습니다.
                    </p>
                    <Figure
                      src={`${IMG}/key_seq_1.webp`}
                      alt="문제 1: 주문 승인과 주문 취소가 동시에 진입해 상태가 충돌하는 시퀀스 다이어그램"
                    />
                  </>
                ),
              },
              {
                kind: "solution",
                label: "해결 1",
                content: (
                  <>
                    <p>
                      Redis 분산 락(<Code>SET NX EX 30</Code>)을 도입해 임계 구간에 하나의 요청만 진입하도록 직렬화하여 동시
                      진입으로 인한 상태 충돌을 해소했습니다.
                    </p>
                    <Bullets
                      items={[
                        "TTL 30초는 Saga 전체 왕복(수백 ms~수 초)에 네트워크 지연과 Consumer 일시 부하를 감안한 보수적 상한이며, TTL이 만료되어도 낙관적 락이 최후 방어선으로 정합성을 보장합니다.",
                      ]}
                    />
                    <Figure
                      src={`${IMG}/key_seq_2.webp`}
                      alt="해결 1: Redis 분산 락으로 하나의 요청만 임계 구간에 진입하는 시퀀스 다이어그램"
                    />
                  </>
                ),
              },
              {
                kind: "problem",
                label: "문제 2",
                content: (
                  <>
                    <p>
                      분산 락은 Saga 종료가 아닌 임계 구간 탈출 시점에 해제되므로, 락 해제 후 커밋 완료 사이의 구간은 보호되지
                      않았습니다.
                    </p>
                    <Figure
                      src={`${IMG}/key_seq_3.webp`}
                      alt="문제 2: 락 해제 후 커밋 완료 사이 구간이 보호되지 않는 시퀀스 다이어그램"
                    />
                  </>
                ),
              },
              {
                kind: "solution",
                label: "해결 2",
                content: (
                  <>
                    <p>
                      분산 락과 Redis 상태 키(<Code>CANCELLING</Code> / <Code>PROCESSING</Code>)를 함께 사용해, 락 해제 이후
                      구간도 상태 키로 사전 차단하고 JPA <Code>@Version</Code> 낙관적 락으로 DB 레벨 최후 방어선을 추가했습니다.
                    </p>
                    <Figure
                      src={`${IMG}/key_seq_4.webp`}
                      alt="해결 2: 분산 락, Redis 상태 키, 낙관적 락을 함께 사용하는 시퀀스 다이어그램"
                    />
                  </>
                ),
              },
              {
                kind: "problem",
                label: "문제 3",
                content: (
                  <p>
                    주문 취소는 HTTP 응답 이후에도 배송 취소와 재고 복구가 비동기로 진행됩니다. 처음에는 취소 API가 응답을
                    반환할 때 취소 진행 상태를 해제했는데, 이후에 도착한 이벤트가 취소 중인 주문을 다시 확정하려는 경합이
                    발생했습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                label: "해결 3",
                content: <p>취소 진행 상태의 해제 시점을 Saga가 완료되거나 실패에서 복구된 시점으로 변경했습니다.</p>,
              },
            ]}
          />
          <Figure
            src={`${IMG}/redis_code.webp`}
            alt="Redis 분산 락 구현 코드 스니펫"
            maxWidth={800}
            width={800}
            height={600}
          />
        </Block>

        <Block title="2. 배송이 여러 건으로 나뉘는 주문의 확정 조건">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    하나의 주문이 출발 허브에 따라 여러 배송으로 나뉘면서 주문 서비스가 배송 생성 이벤트를 여러 번 받게
                    되었습니다. 첫 번째 이벤트만 받고 주문을 확정하면 나머지 배송의 생성이 실패해도 주문이 확정된 상태로
                    남습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <>
                    <p>
                      Saga 설계 문서에 선택지 세 가지와 각각의 비용을 정리해 배송 담당 팀원과 논의했고, 배송 생성 이벤트에
                      전체 배송 수를 포함하기로 결정했습니다.
                    </p>
                    <p>
                      주문 서비스에는 주문과 배송의 매핑 테이블을 추가해 중복 이벤트를 무시하고, 필요한 배송이 모두
                      생성되었을 때만 주문을 확정하도록 구현했습니다.
                    </p>
                  </>
                ),
              },
            ]}
          />
        </Block>

        <Block title="3. Outbox 패턴으로 이벤트 유실 방지">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    DB 커밋 후 <Code>kafkaTemplate.send()</Code>가 실패하면 주문이 <Code>PENDING</Code>으로 고착되는 문제가
                    있었습니다. DB 커밋과 Kafka 발행이 원자적으로 묶이지 않는 구조가 원인이었습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <p>
                    <Code>p_order</Code>와 <Code>p_outbox</Code>를 같은 트랜잭션에 저장하고, <Code>@Scheduled</Code> 릴레이가
                    1초 주기로 <Code>PENDING</Code> 이벤트를 폴링해 Kafka에 발행합니다. Kafka 장애 시 <Code>PENDING</Code>{" "}
                    레코드가 남아 복구 후 재발행(at-least-once)이 보장됩니다.
                  </p>
                ),
              },
            ]}
          />
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs text-accent">Decision</p>
            <p className="mt-2 leading-7 text-fg-muted">
              <strong className="font-semibold text-fg">
                Debezium CDC 대신 <Code>@Scheduled</Code> 폴링을 선택한 이유:
              </strong>{" "}
              Debezium은 WAL 실시간 스트리밍으로 폴링 지연이 없고 at-least-once 보장이 더 견고하지만, 별도의 Kafka Connect
              클러스터, <Code>wal_level=logical</Code> 설정, 커넥터 배포 및 모니터링 인프라가 필요합니다. 운영 복잡도 대비 Saga
              이벤트 체이닝 수준에서 허용 가능한 지연 범위 내에 있다고 판단했으며, 폴링 주기는{" "}
              <Code>outbox.relay.fixed-delay-ms</Code> 프로퍼티로 조정 가능하도록 설계했습니다.
            </p>
          </div>
          <Bullets
            items={[
              <>
                <Code>@PreDestroy</Code> + <Code>AtomicBoolean</Code> 플래그로 컨텍스트 종료 시 <Code>DROP TABLE</Code> 레이스
                컨디션을 차단했고, Outbox 공통 모듈을 common 모듈로 추출해 다른 서비스도 재사용할 수 있도록 설계했습니다.
              </>,
            ]}
          />
          <Figure
            src={`${IMG}/outbox.webp`}
            alt="p_order와 p_outbox를 같은 트랜잭션에 저장하고 릴레이가 Kafka로 발행하는 Outbox 패턴 다이어그램"
          />
        </Block>

        <Block title="4. Kafka를 선택한 이유 (vs RabbitMQ)">
          <ul className="grid gap-3 md:grid-cols-3">
            {kafkaReasons.map((r) => (
              <li key={r.title} className="rounded-xl border border-line bg-surface p-5">
                <h4 className="font-semibold text-fg">{r.title}</h4>
                <p className="mt-2 text-sm leading-6 text-fg-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="5. EmbeddedKafka 기반 통합 테스트">
          <Bullets
            items={[
              <>
                Choreography Saga 3건 + Orchestration Saga 7건, 총 10개 시나리오를 <Code>@EmbeddedKafka</Code>로
                검증했습니다. 실제 Kafka 브로커 없이 Consumer 레이어부터 DB 상태 전이까지 자동화 검증이 가능합니다.
              </>,
            ]}
          />
          <DataTable
            columns={["분류", "시나리오"]}
            rows={[
              [
                "Choreography (3건)",
                <Bullets
                  key="choreo"
                  items={[
                    <>
                      정상 주문 생성 → <Code>ACCEPTED</Code> 전이
                    </>,
                    <>
                      재고 예약 실패 → 주문 <Code>CANCELLED</Code> 보상
                    </>,
                    <>
                      배송 생성 실패 → 주문 <Code>CANCELLED</Code> 보상
                    </>,
                  ]}
                />,
              ],
              [
                "Orchestration (7건)",
                <Bullets
                  key="orches"
                  items={[
                    "정상 취소 완료",
                    "배송 취소 거부 → 이전 상태 복구",
                    "재고 복구 실패 1회 재시도 성공",
                    "재고 복구 실패 최대 재시도 초과",
                    <>
                      <Code>CANCELLING</Code> 중 <Code>delivery.created</Code> 수신 무시
                    </>,
                    <>
                      <Code>CANCELLING</Code> 중 <Code>stock.reservation.failed</Code> 수신 무시
                    </>,
                    <>
                      <Code>CANCELLING</Code> 중복 취소 요청 차단
                    </>,
                  ]}
                />,
              ],
            ]}
          />
          <Bullets
            items={[
              <>
                Config Server 비활성 환경의 <Code>optional:configserver:</Code> 처리 문제와 <Code>@WebMvcTest</Code> +{" "}
                <Code>@MockitoBean</Code> 조합으로 컨트롤러 단위 테스트 격리를 해결했습니다.
              </>,
            ]}
          />
        </Block>
      </Section>

      <Section index="06" title="이벤트 토픽 명세">
        <DataTable
          columns={["토픽", "Producer", "Consumer", "역할"]}
          rows={[
            [<Code key="t">order.created</Code>, "OrderService", "HubService", "재고 예약 트리거"],
            [<Code key="t">stock.reserved</Code>, "HubService", "DeliveryService", "배송 생성 트리거"],
            [<Code key="t">stock.reservation.failed</Code>, "HubService", "OrderService", <>주문 <Code>CANCELLED</Code> 보상</>],
            [
              <Code key="t">delivery.created</Code>,
              "DeliveryService",
              "OrderService, SlackService",
              <>
                <Code>ACCEPTED</Code> 전이(전체 배송 생성 시) + AI 납기 산출
              </>,
            ],
            [<Code key="t">delivery.creation.failed</Code>, "DeliveryService", "OrderService", <>주문 <Code>CANCELLED</Code> 보상</>],
            [<Code key="t">ai.deadline.calculated</Code>, "SlackService", "DeliveryService", "납기일 저장"],
            [<Code key="t">delivery.started</Code>, "DeliveryService", "HubService", "실제 재고 차감"],
            [<Code key="t">cancel.delivery.command</Code>, "Orchestrator", "DeliveryService", "취소 오케스트레이션 커맨드"],
            [<Code key="t">delivery.cancelled.ack</Code>, "DeliveryService", "Orchestrator", "배송 취소 확인"],
            [<Code key="t">delivery.cancellation.failed</Code>, "DeliveryService", "Orchestrator", "배송 취소 거부 → 이전 상태 복구"],
            [<Code key="t">restore.stock.command</Code>, "Orchestrator", "HubService", "재고 복구 커맨드 (최대 3회 재시도)"],
            [
              <Code key="t">stock.restored.ack</Code>,
              "HubService",
              "Orchestrator",
              <>
                재고 복구 확인 → <Code>CANCELLED</Code> 확정
              </>,
            ],
            [<Code key="t">stock.restoration.failed</Code>, "HubService", "Orchestrator", "재고 복구 실패 → 재시도"],
          ]}
        />
      </Section>

      <Section index="07" title="설계 결정 기록">
        <DataTable
          columns={["결정", "비교 후보", "선택 이유"]}
          rows={[
            ["메시징: Kafka", "RabbitMQ", "파티션 키 순서 보장 + 멀티 컨슈머 팬아웃 + Outbox 릴레이 연계"],
            ["생성 Saga: Choreography", "Orchestration", "서비스 간 결합도 최소화, 중앙 조율자 불필요"],
            ["취소 Saga: Orchestration", "Choreography", "보상 순서 명확, 실패 재시도 단일 책임 확보"],
            ["동시성: Redis 분산 락", "DB 비관적 락", "서비스 분산 환경에서 DB 락은 서비스 간 경계를 넘지 못함"],
          ]}
        />
      </Section>

      <Section index="08" title="설계 한계 및 개선 방향">
        <DataTable
          columns={["항목", "현재", "개선 방향"]}
          rows={[
            [
              "이벤트 중복 처리",
              <>
                <Code>eventId</Code> 기반 dedup 테이블(주문·허브 재고 컨슈머)과 상태 가드
              </>,
              "나머지 컨슈머에도 dedup 적용",
            ],
            [
              "CANCELLING 고착 알림",
              <>
                <Code>log.warn</Code>만 기록
              </>,
              "Slack 알림 또는 Dead Letter Topic 연동",
            ],
            ["Outbox FAILED 알림", "로그만 기록", "Slack 알림 또는 DLT 연동"],
            ["Redis 장애 대응", "없음", "Circuit Breaker 또는 Redisson Watch-dog"],
          ]}
        />
      </Section>
    </DetailShell>
  );
}
