"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "../../components/Button";

export default function SpartaLogisticsDetail() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return null;
  }


  return (
    <div className="p-6">
      <section className="max-w-6xl mx-auto space-y-10 py-10">
        <div>
          <Button href="/projects">← 프로젝트 목록으로 돌아가기</Button>
        </div>
        <div className="flex justify-between items-start sm:items-center">
          <h2 className="text-4xl font-bold text-slate-200">스파르타 로지스틱스</h2>
          <div className="flex flex-col-reverse sm:flex-row gap-4 text-sm">
            <a
              href="https://github.com/qkrwns1478/sparta-logistics"
              className="text-slate-200 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              깃허브 레포지토리 ↗
            </a>
            <span className="text-slate-400">
              <code>2026.05 – 2026.06</code>
            </span>
          </div>
        </div>

        <p className="text-slate-300">
          MSA 기반 물류 플랫폼의 주문 도메인 담당으로서 Kafka Saga 패턴으로 5개 서비스 간 분산 트랜잭션을 처리하고, Redis 분산 락과 Outbox 패턴으로 동시성 안전성 및 이벤트 신뢰성을 확보했습니다.
        </p>

        <div className="space-y-8">
          {/* 프로젝트 메타 정보 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-5 rounded-xl border border-white/10 bg-white/[0.03]">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">기간</p>
              <p className="text-slate-300 text-sm">
                2026.05.14 – 2026.06.01 <span className="text-slate-500">(19일)</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">팀 구성</p>
              <p className="text-slate-300 text-sm">6명</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">역할</p>
              <p className="text-slate-300 text-sm">
                Order 서비스 전담: ERD 설계, API 구현, Saga 설계, 동시성 전략
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">
                기술 스택
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Spring Boot 3", "Kafka", "Redis", "PostgreSQL", "JPA", "Feign Client", "Docker"].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-0.5 rounded border border-white/15 bg-white/5 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 프로젝트 개요 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">▶ 프로젝트 개요</h3>
            <ul className="list-disc pl-6 text-slate-300 mt-2 space-y-1">
              <li>
                7개 마이크로서비스(User / Hub / Company / Product / Order / Delivery / Slack)로 구성된 B2B 물류 플랫폼으로, 서비스별 독립 DB와 Kafka 비동기 통신으로 설계되었습니다.
              </li>
              <li>
                Order 서비스를 담당하여 주문 CRUD API, 상태 머신(PENDING → ACCEPTED → IN_DELIVERY → COMPLETED / CANCELLED), 주문 시점 상품 스냅샷 저장, 허브 재고 로컬 스냅샷 관리를 구현했습니다.
              </li>
            </ul>
          </div>

          {/* 설계 프로세스 및 AI 활용 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">
              ▶ 설계 프로세스 및 AI 활용
            </h3>
            <div className="space-y-5 mt-4">
              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  1. 구현 전 SA 문서로 팀 계약 수립
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    구현 시작 전에 서비스 전체를 아우르는 SA 문서를 팀 공통 기준으로 먼저 작성했습니다. 포트, ERD, API 명세(필드별 유효성 규칙 포함), DB 컬럼 명세, ENUM 값 목록, 권한 매트릭스, Mermaid 시퀀스 다이어그램을 단일 문서에 담아 팀원 각자가 참조할 수 있는 계약서 역할을 했습니다.
                  </li>
                  <li>
                    설계 과정에서 배민, 컬리 등 테크기업 기술 블로그를 참고해 Saga 패턴 적용 사례와 분산 트랜잭션 전략을 검토하고, 프로젝트 규모에 맞게 선별해 적용했습니다.
                  </li>
                  <li>
                    API 계약 불일치로 인한 통합 실패는 발생하지 않았고, 구현 중 발생하는 판단은 log 문서로 남기는 체계(SA → log → 코드)로 연결됐습니다. Kafka 선택, Saga 패턴 분리, 동시성 전략 각 결정의 근거가 코드와 함께 추적 가능한 형태로 남아 있습니다.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  2. AI 워크플로우 구조화
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    {"작업 범위 이탈과 변경 리스크를 방지하기 위해 AI에게 구현 전 계획 문서를 먼저 작성하게 한 뒤 직접 승인하거나 수정했습니다. SA 문서의 추상적 명세(예: '서비스 간 통신은 메시징 기반 구조 고려')가 구체적 구현 계획으로 변환되는 과정을 이 방식으로 제어했습니다."}
                  </li>
                  <li>
                    AI 역할을 분리해 작업을 구조화했습니다. 조사 및 설계는 Claude, 코드 리뷰는 Gemini로 담당을 나눠 각 AI의 출력이 서로 독립적인 관점을 유지하도록 했습니다.
                  </li>
                  <li>
                    {"프롬프트 및 로깅 훅을 구축해 AI 에이전트의 작업 내역을 추적 가능하게 했습니다. 30개 이상의 설계 문서가 프로젝트와 함께 축적됐고, 멘토 리뷰와 코드리뷰에서 '설계 의사결정 문서가 훌륭하다'는 피드백을 받았습니다."}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 시스템 아키텍처 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">
              ▶ 시스템 아키텍처
            </h3>
            <div className="mt-4">
              <Image
                src="/images/sparta-logistics/architecture.webp"
                alt="MSA System Architecture"
                width={0}
                height={0}
                sizes="100vw"
                className="rounded-lg border border-white/10 w-full h-auto"
              />
            </div>
          </div>

          {/* Saga 흐름 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">▶ Saga 흐름 설계</h3>
            <div className="space-y-5 mt-4">
              <p className="text-slate-300">
                주문 생성과 주문 취소, 두 흐름의 특성이 완전히 달랐기 때문에 하나의 패턴으로 통일하는 것은 맞지 않다고 판단했습니다.
              </p>

              {/* Saga 패턴 선택 비교 테이블 */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-slate-300 border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400">
                      <th className="text-left py-2 pr-6 font-medium">패턴</th>
                      <th className="text-left py-2 pr-6 font-medium">적용 흐름</th>
                      <th className="text-left py-2 pr-6 font-medium">흐름 특성</th>
                      <th className="text-left py-2 font-medium">선택 이유</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {([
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
                        ]
                    ).map(([pattern, flow, characteristic, reason], i) => (
                      <tr key={i}>
                        <td className="py-2 pr-6 font-mono text-xs text-slate-200">{pattern}</td>
                        <td className="py-2 pr-6">{flow}</td>
                        <td className="py-2 pr-6 text-slate-400">{characteristic}</td>
                        <td className="py-2">{reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  1.{" "}
                  주문 생성: Choreography Saga (이벤트 체이닝)
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    각 서비스가 이벤트를 수신하면 독립적으로 반응하는 구조로, 중앙 조율자 없이 4개 서비스를 거쳐 주문이 완성됩니다.
                    <Image
                      src="/images/sparta-logistics/choreo_saga.webp"
                      alt="Choreography Saga Flow"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                    />
                  </li>
                  <li>
                    보상 트랜잭션: stock.reservation.failed / delivery.creation.failed 수신 시 주문을 즉시 CANCELLED로 전이하고 HubService 재고 예약을 복구합니다.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  2.{" "}
                  주문 취소: Orchestration Saga (중앙 조율 구조)
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    보상 순서가 명확하고 실패 재시도 로직을 한 곳에서 관리해야 했기 때문에, 취소 흐름에는 Orchestration 패턴을 적용했습니다. CancelOrderOrchestrator가 각 서비스에 커맨드를 순차적으로 발행합니다.
                    <Image
                      src="/images/sparta-logistics/orches_saga.webp"
                      alt="Orchestration Saga Flow"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                    />
                  </li>
                  <li>
                    배송 취소 거부 시 이전 상태(PENDING / ACCEPTED)로 복구, 재고 복구 실패 시 최대 3회 재시도, CANCELLING 30분 고착 감지를 위한 CancellingSagaTimeoutChecker를 구현했습니다.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 기술적 도전 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">
              ▶ 기술적 도전과 해결
            </h3>
            <div className="space-y-5 mt-4">
              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  1.{" "}
                  Redis 분산 락 + 상태 키로 분산 동시성 제어
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-3 mt-1">
                  <li>
                    <span className="text-slate-400 font-medium">{"문제 1. "}</span>
                    동일한 주문에 대해 주문 승인(Kafka Consumer)과 주문 취소(REST API)가 동시에 진입하면 상태 값이 충돌했습니다.
                    <Image
                      src="/images/sparta-logistics/key_seq_1.webp"
                      alt="Challenge No.2 Problem 1 Sequence Diagram"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                    />
                  </li>
                  <li>
                    <span className="text-slate-400 font-medium">{"해결 1. "}</span>
                    Redis 분산 락(SET NX EX 30)을 도입해 임계 구간에 하나의 요청만 진입하도록 직렬화하여 동시 진입으로 인한 상태 충돌을 해소했습니다.
                    <ul className="list-[circle] pl-6 text-slate-300 space-y-3 mt-1">
                      <li>
                        TTL 30초는 Saga 전체 왕복(수백 ms~수 초)에 네트워크 지연과 Consumer 일시 부하를 감안한 보수적 상한이며, TTL이 만료되어도 낙관적 락이 최후 방어선으로 정합성을 보장합니다.
                      </li>
                    </ul>
                    <Image
                      src="/images/sparta-logistics/key_seq_2.webp"
                      alt="Challenge No.2 Solution 1 Sequence Diagram"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                    />
                  </li>
                  <li>
                    <span className="text-slate-400 font-medium">{"문제 2. "}</span>
                    분산 락은 Saga 종료가 아닌 임계 구간 탈출 시점에 해제되므로, 락 해제 후 커밋 완료 사이의 구간은 보호되지 않았습니다.
                    <Image
                      src="/images/sparta-logistics/key_seq_3.webp"
                      alt="Challenge No.2 Problem 2 Sequence Diagram"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                    />
                  </li>
                  <li>
                    <span className="text-slate-400 font-medium">{"해결 2. "}</span>
                    분산 락과 Redis 상태 키(CANCELLING / PROCESSING)를 함께 사용해, 락 해제 이후 구간도 상태 키로 사전 차단하고 JPA @Version 낙관적 락으로 DB 레벨 최후 방어선을 추가했습니다.
                    <Image
                      src="/images/sparta-logistics/key_seq_4.webp"
                      alt="Challenge No.2 Solution 2 Sequence Diagram"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                    />
                  </li>
                </ul>
                <div className="flex max-w justify-center">
                  <Image
                    src="/images/sparta-logistics/redis_code.webp"
                    alt="Distributed Lock Code Snippet"
                    width={800}
                    height={600}
                    className="mt-2 rounded-lg border border-white/10 max-w-full h-auto"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  2. Outbox 패턴으로 이벤트 유실 방지
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    DB 커밋 후 kafkaTemplate.send()가 실패하면 주문이 PENDING으로 고착되는 문제가 있었습니다. DB 커밋과 Kafka 발행이 원자적으로 묶이지 않는 구조가 원인이었습니다.
                  </li>
                  <li>
                    p_order와 p_outbox를 같은 트랜잭션에 저장하고, @Scheduled 릴레이가 1초 주기로 PENDING 이벤트를 폴링해 Kafka에 발행합니다. Kafka 장애 시 PENDING 레코드가 남아 복구 후 재발행(at-least-once)이 보장됩니다.
                  </li>
                  <li>
                    Debezium CDC 대신 @Scheduled 폴링을 선택한 이유: Debezium은 WAL 실시간 스트리밍으로 폴링 지연이 없고 at-least-once 보장이 더 견고하지만, 별도의 Kafka Connect 클러스터, wal_level=logical 설정, 커넥터 배포 및 모니터링 인프라가 필요합니다. 운영 복잡도 대비 Saga 이벤트 체이닝 수준에서 허용 가능한 지연 범위 내에 있다고 판단했으며, 폴링 주기는 outbox.relay.fixed-delay-ms 프로퍼티로 조정 가능하도록 설계했습니다.
                  </li>
                  <li>
                    @PreDestroy + AtomicBoolean 플래그로 컨텍스트 종료 시 DROP TABLE 레이스 컨디션을 차단했고, Outbox 공통 모듈을 common 모듈로 추출해 다른 서비스도 재사용할 수 있도록 설계했습니다.
                  </li>
                </ul>
                <Image
                  src="/images/sparta-logistics/outbox.webp"
                  alt="Outbox Diagram"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="mt-2 rounded-lg border border-white/10 w-full h-auto"
                />
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  3. Kafka를 선택한 이유 (vs RabbitMQ)
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    파티션 키 기반 순서 보장: orderId를 파티션 키로 사용해 동일 주문 이벤트가 같은 파티션으로 라우팅되도록 했습니다.
                  </li>
                  <li>
                    멀티 컨슈머 팬아웃: delivery.created 이벤트 하나를 OrderService와 SlackService가 각자 독립적으로 소비하는 구조가 필요했습니다.
                  </li>
                  <li>
                    Outbox 패턴 연계: 로그 기반 영속성과 at-least-once 보장이 폴링 릴레이 방식과 자연스럽게 결합됩니다.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-200">
                  4. EmbeddedKafka 기반 통합 테스트
                </h4>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-1">
                  <li>
                    Choreography Saga 3건 + Orchestration Saga 7건, 총 10개 시나리오를 @EmbeddedKafka로 검증했습니다. 실제 Kafka 브로커 없이 Consumer 레이어부터 DB 상태 전이까지 자동화 검증이 가능합니다.
                  </li>
                </ul>
                <div className="overflow-x-auto mt-3">
                  <table className="w-full text-sm text-slate-300 border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="text-left py-2 pr-6 font-medium whitespace-nowrap">
                          분류
                        </th>
                        <th className="text-left py-2 font-medium">시나리오</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {([
                            [
                              "Choreography (3건)",
                              "정상 주문 생성 → ACCEPTED 전이 / 재고 예약 실패 → 주문 CANCELLED 보상 / 배송 생성 실패 → 주문 CANCELLED 보상",
                            ],
                            [
                              "Orchestration (7건)",
                              "정상 취소 완료 / 배송 취소 거부 → 이전 상태 복구 / 재고 복구 실패 1회 재시도 성공 / 재고 복구 실패 최대 재시도 초과 / CANCELLING 중 delivery.created 수신 무시 / CANCELLING 중 stock.reservation.failed 수신 무시 / CANCELLING 중복 취소 요청 차단",
                            ],
                          ]
                      ).map(([category, scenarios], i) => (
                        <tr key={i}>
                          <td className="py-2 pr-6 font-mono text-xs text-slate-200 whitespace-nowrap align-top">
                            {category}
                          </td>
                          <td className="py-2 text-xs text-slate-300">{scenarios}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <ul className="list-disc pl-6 text-slate-300 space-y-1 mt-2">
                  <li>
                    Config Server 비활성 환경의 optional:configserver: 처리 문제와 @WebMvcTest + @MockitoBean 조합으로 컨트롤러 단위 테스트 격리를 해결했습니다.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 이벤트 토픽 명세 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">
              ▶ 이벤트 토픽 명세
            </h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-slate-300 border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="text-left py-2 pr-4 font-medium">토픽</th>
                    <th className="text-left py-2 pr-4 font-medium">Producer</th>
                    <th className="text-left py-2 pr-4 font-medium">Consumer</th>
                    <th className="text-left py-2 font-medium">역할</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {([
                        ["order.created", "OrderService", "HubService", "재고 예약 트리거"],
                        ["stock.reserved", "HubService", "DeliveryService", "배송 생성 트리거"],
                        ["stock.reservation.failed", "HubService", "OrderService", "주문 CANCELLED 보상"],
                        [
                          "delivery.created",
                          "DeliveryService",
                          "OrderService, SlackService",
                          "ACCEPTED 전이 + AI 납기 산출",
                        ],
                        ["delivery.creation.failed", "DeliveryService", "OrderService", "주문 CANCELLED 보상"],
                        ["ai.deadline.calculated", "SlackService", "DeliveryService", "납기일 저장"],
                        ["delivery.started", "DeliveryService", "HubService", "실제 재고 차감"],
                        ["cancel.delivery.command", "Orchestrator", "DeliveryService", "취소 오케스트레이션 커맨드"],
                        ["delivery.cancelled.ack", "DeliveryService", "Orchestrator", "배송 취소 확인"],
                        [
                          "delivery.cancellation.failed",
                          "DeliveryService",
                          "Orchestrator",
                          "배송 취소 거부 → 이전 상태 복구",
                        ],
                        ["restore.stock.command", "Orchestrator", "HubService", "재고 복구 커맨드 (최대 3회 재시도)"],
                        ["stock.restored.ack", "HubService", "Orchestrator", "재고 복구 확인 → CANCELLED 확정"],
                        ["stock.restoration.failed", "HubService", "Orchestrator", "재고 복구 실패 → 재시도"],
                      ]
                  ).map(([topic, producer, consumer, role], i) => (
                    <tr key={i}>
                      <td className="py-2 pr-4 font-mono text-xs text-slate-200 whitespace-nowrap">{topic}</td>
                      <td className="py-2 pr-4 text-slate-400 text-xs whitespace-nowrap">{producer}</td>
                      <td className="py-2 pr-4 text-slate-400 text-xs">{consumer}</td>
                      <td className="py-2 text-xs">{role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 설계 결정 기록 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">
              ▶ 설계 결정 기록
            </h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-slate-300 border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="text-left py-2 pr-6 font-medium">결정</th>
                    <th className="text-left py-2 pr-6 font-medium">비교 후보</th>
                    <th className="text-left py-2 font-medium">선택 이유</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {([
                        ["메시징: Kafka", "RabbitMQ", "파티션 키 순서 보장 + 멀티 컨슈머 팬아웃 + Outbox 릴레이 연계"],
                        ["생성 Saga: Choreography", "Orchestration", "서비스 간 결합도 최소화, 중앙 조율자 불필요"],
                        ["취소 Saga: Orchestration", "Choreography", "보상 순서 명확, 실패 재시도 단일 책임 확보"],
                        [
                          "동시성: Redis 분산 락",
                          "DB 비관적 락",
                          "서비스 분산 환경에서 DB 락은 서비스 간 경계를 넘지 못함",
                        ],
                      ]
                  ).map(([decision, alt, reason], i) => (
                    <tr key={i}>
                      <td className="py-2 pr-6 font-mono text-xs text-slate-200 whitespace-nowrap">{decision}</td>
                      <td className="py-2 pr-6 text-slate-400 text-xs whitespace-nowrap">{alt}</td>
                      <td className="py-2 text-xs">{reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 설계 한계 및 개선 방향 */}
          <div>
            <h3 className="text-xl font-semibold text-slate-200">
              ▶ 설계 한계 및 개선 방향
            </h3>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-slate-300 border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="text-left py-2 pr-6 font-medium">항목</th>
                    <th className="text-left py-2 pr-6 font-medium">현재</th>
                    <th className="text-left py-2 font-medium">개선 방향</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {([
                        ["이벤트 중복 처리", "상태 가드(상태 전이)로만 대응", "eventId 기반 dedup 테이블 추가"],
                        ["CANCELLING 고착 알림", "log.warn만 기록", "Slack 알림 또는 Dead Letter Topic 연동"],
                        ["Outbox FAILED 알림", "로그만 기록", "Slack 알림 또는 DLT 연동"],
                        ["Redis 장애 대응", "없음", "Circuit Breaker 또는 Redisson Watch-dog"],
                        ["at-least-once 중복 발행", "컨슈머 상태 가드", "진정한 멱등성은 dedup 테이블 필요"],
                      ]
                  ).map(([item, current, improve], i) => (
                    <tr key={i}>
                      <td className="py-2 pr-6 text-slate-200 font-mono text-xs">{item}</td>
                      <td className="py-2 pr-6">{current}</td>
                      <td className="py-2">{improve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
