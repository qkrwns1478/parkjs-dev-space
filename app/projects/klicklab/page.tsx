import {
  BackLink,
  Block,
  Bullets,
  CaseSteps,
  Code,
  DetailHeader,
  DetailShell,
  MetaGrid,
  Section,
  Stat,
  StatGrid,
} from "../../components/Detail";
import { TechTagList } from "../../components/TechTag";

export const metadata = { title: "KlickLab v1" };

export default function KlickLabDetail() {
  return (
    <DetailShell>
      <BackLink />
      <DetailHeader
        title="KlickLab v1"
        subtitle="클릭스트림 분석 플랫폼"
        period="2025.06 - 2025.07"
        summary="클릭스트림 기반 실시간 데이터 수집 및 분석 플랫폼 개발 - 이벤트 수집 SDK, 쿼리 병목 개선, 고가용 시스템 설계"
        links={[
          { href: "https://github.com/Eatventory/KlickLab", label: "깃허브 레포지토리" },
          { href: "https://www.youtube.com/watch?v=j3gBUdQbYz4", label: "시연 영상" },
        ]}
      />

      <div className="mt-10">
        <MetaGrid
          items={[
            {
              label: "역할",
              value: (
                <Bullets
                  items={[
                    "ClickHouse 쿼리 설계 및 실시간 집계 구조 구축",
                    "참여도 분석 대시보드 프론트엔드에서 비동기 렌더링 최적화",
                    "커스텀 그래프 툴팁/필터 구현",
                  ]}
                />
              ),
            },
            {
              label: "기술 스택",
              value: (
                <TechTagList
                  size="sm"
                  items={["React", "Zustand", "TailwindCSS", "Node.js", "ClickHouse", "Kafka", "AWS EC2"]}
                />
              ),
            },
          ]}
        />
      </div>

      <div className="mt-6">
        <StatGrid>
          <Stat value="10.67s → 60ms" label="주요 쿼리의 응답 시간 단축 (약 99.43% 개선)" />
          <Stat value="3,938 → 10,682" label="평균 RPS 증가 (약 2.7배)" />
          <Stat value="약 56%" label="인프라 비용 절감" />
        </StatGrid>
      </div>

      <Section index="01" title="프로젝트 개요">
        <Bullets
          items={[
            "사용자가 웹사이트에서 클릭, 페이지 이동, 폼 입력 등 행동을 수행할 때마다 이를 수집하고 분석 가능한 형태로 가공하여 시각화해주는 데이터 분석 플랫폼입니다.",
            "웹사이트 운영자들이 ‘전환율’, ‘유입 경로’, ‘이탈 지점’ 등을 빠르게 파악할 수 있도록 대시보드를 제공하며, 수집 → 분석 → 시각화 전 과정을 직접 설계 및 구현했습니다.",
            "처음 기획은 영수증과 냉장고 사진으로 식재료를 관리하고 레시피를 추천하는 앱이었지만, 남은 일정 안에 MVP를 완성하기 어렵다고 판단했습니다. 추천 기능에 사용하려던 클릭스트림 자체를 분석하는 플랫폼으로 주제를 전환하자고 제안했고, 일정과 기술적 위험을 근거로 팀원들을 설득해 전환했습니다.",
          ]}
        />
      </Section>

      <Section index="02" title="주요 기능과 문제 해결 흐름">
        <Block title="1. SDK 이벤트 수집 제외 기능">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    SDK가 페이지 내의 모든 클릭 이벤트를 수집하는 구조였기 때문에, 사용자 행동과 무관한 의미 없는 클릭
                    이벤트(예: 빈 영역 클릭, 그림자/오버레이 클릭 등)까지 필터링 없이 마구잡이로 수집되는 문제가
                    발생했습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <p>
                    의미 없는 요소에 대해 이벤트 수집을 차단할 수 있도록, <Code>kl-disabled</Code> 클래스를 포함한 DOM
                    요소 또는 부모 요소에서 발생한 이벤트는 수집하지 않도록 SDK 이벤트 리스너를 수정했습니다. 이벤트
                    타겟이 없는 경우를 대비한 방어 로직과, 상위 요소 하나에만 클래스를 부여해도 전체 하위 요소 이벤트가
                    차단되도록 DOM 트리 탐색 구조를 도입했습니다.
                  </p>
                ),
              },
              {
                kind: "result",
                content: (
                  <p>
                    시각적·기능적으로 의미 없는 클릭이 수집되지 않게 되어 지표의 정확도와 정합성이 향상되었고, 클릭
                    우선순위, 전환 분석 등에서 실제 사용자 행동만 기반으로 한 분석이 가능해졌습니다.
                  </p>
                ),
              },
            ]}
          />
        </Block>

        <Block title="2. 대시보드 쿼리 병목 개선 - 집계 테이블 및 Materialized View 구조 설계">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    가상의 쇼핑몰이 초당 1만 건의 이벤트를 전송한다는 목표로 부하 테스트를 진행하자, 데이터가 1,000만 건을
                    넘어서면서 필터링 API의 응답 시간이 10초 이상으로 늘어났고 타임아웃도 발생했습니다. 원인을 분석해 보니
                    일 단위, 시간 단위, 분 단위의 집계 테이블을 요청마다 조합하고 있었고, 오늘 데이터와 과거 데이터를 같은
                    경로로 조회하고 있었습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <p>
                    집계 상태를 병합하는 쿼리로 변경하고, 오늘 데이터와 과거 데이터의 조회 경로를 분리했습니다. 집계
                    테이블(<Code>flat_</Code>, <Code>agg_</Code>)에는 ReplacingMergeTree, AggregatingMergeTree 등 특성에 맞는 엔진과
                    TTL을 적용했고, 이벤트가 적재될 때마다 Materialized View(MV)로 자동 집계되도록 했습니다. API에는 응답
                    캐싱을 적용했습니다.
                  </p>
                ),
              },
              {
                kind: "result",
                content: (
                  <p>
                    주요 쿼리의 응답 시간이 최대 10.67초 → 최소 60ms로 단축(약 99.43% 개선)되었고, 분석 중 타임아웃 문제
                    없이 대시보드의 실시간 인터랙션 가능 수준까지 도달했습니다. API 측에서도 조회 경로를 정리함으로써
                    CPU 사용량과 I/O 부담이 감소했고, 데이터 증가량이 수천만 건으로
                    늘어났음에도 성능 저하 없이 분석 기능이 유지되었습니다.
                  </p>
                ),
              },
            ]}
          />
        </Block>

        <Block title="3. 읽기/쓰기 분리 구조 적용 - ClickHouse 기반 CQRS 설계">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    SDK에서 수집한 클릭 이벤트가 실시간으로 <Code>events</Code> 테이블에 INSERT되는 동시에, 대시보드
                    API에서 수많은 SELECT 쿼리가 실행되며 같은 ClickHouse 노드에 읽기/쓰기 부하가 집중되면서 일시적으로
                    메모리 부족(OOM) 현상이 발생하였고 데이터 수집 실패, 서버 중단, ClickHouse 노드 장애까지
                    이어졌습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <>
                    <p>읽기/쓰기 분리를 위한 CQRS 구조를 ClickHouse 레벨에서 직접 설계했습니다.</p>
                    <Bullets
                      items={[
                        "A 노드: Kafka를 통해 수집된 로그를 INSERT하는 쓰기 전용 노드(Producer)",
                        <>
                          B 노드: 집계 테이블(<Code>flat_</Code>, <Code>agg_</Code>)만 조회하는 읽기 전용 노드(Consumer)
                        </>,
                      ]}
                    />
                  </>
                ),
              },
              {
                kind: "result",
                content: (
                  <p>
                    이벤트 수집과 분석 요청이 완전히 물리적으로 분리되면서 OOM 현상이 재발하지 않았고, ClickHouse 장애나
                    로그 수집 중단 없이 수집과 분석이 안정적으로 병행 가능해졌습니다. 실시간 분석 요청이 많은 상황에서도
                    대시보드 응답 속도와 시스템 안정성이 유지되었습니다.
                  </p>
                ),
              },
            ]}
          />
        </Block>

        <Block title="4. RPS 급락 문제 해결 - Node.js GC 분산 구조 전환">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    초기에는 c6in.xlarge 고사양 인스턴스 17대를 구성해 로그 수집 서버를 운영했지만, Node.js의 단일
                    스레드 구조와 주기적인 Garbage Collection(GC)으로 인해 약 30초 주기로 Stop-the-World 현상이
                    발생했고, RPS가 순간적으로 급락하며 일부 요청이 504 Gateway Timeout으로 실패하는 문제가
                    지속되었습니다. 고사양 인스턴스를 추가할수록 비용이 급격히 상승하고, vCPU 총량 할당 한계에도
                    부딪혀 수직 확장 전략이 더 이상 유효하지 않았습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <p>
                    vCPU 1개짜리 t2.small 인스턴스 74대를 활용해 수평 확장 구조로 전환했습니다. 각 인스턴스는 독립적인
                    Node.js 프로세스를 실행하며, GC는 개별 인스턴스 수준에서만 발생하므로 Stop-the-World의 영향이 전체
                    트래픽에 파급되지 않도록 구조적으로 분산시켰습니다.
                  </p>
                ),
              },
              {
                kind: "result",
                content: (
                  <p>
                    GC에 의한 RPS 급락 현상이 사라졌고, 평균 RPS는 기존 3,938에서 10,682로 약 2.7배 증가했습니다. 동시에
                    인프라 비용은 약 56% 절감되었으며, 더 이상 수집 중단이나 타임아웃 없이 안정적인 고빈도 로그 수집이
                    가능해졌습니다.
                  </p>
                ),
              },
            ]}
          />
        </Block>

        <Block title="5. 전환 이벤트 정의 구조 개선 - 사용자 목적에 맞는 전환 지표 분석 지원">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    기존 전환 이벤트 로직은 <Code>{"event_name IN ('purchase', 'signup', 'conversion')"}</Code>처럼 쇼핑몰
                    운영자 관점에서 정해진 전환 이벤트 목록이 하드코딩된 구조였습니다. 하지만 사용자 맞춤 전환 조건을
                    반영할 수 없어 대시보드에서 제공하는 전환율 지표가 사용자의 실제 관심사와 불일치하는 문제가
                    발생했습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <p>
                    전환 정의 방식을 고정된 목록이 아닌 사용자 정의 기반으로 전환했습니다. 사용자는 클릭랩 대시보드에서
                    특정 이벤트명, 페이지 경로, 버튼 요소 등 원하는 조건을 직접 등록할 수 있도록 개선했고, SDK는 수집
                    시점에 이 설정값을 기반으로 해당 이벤트가 전환 조건에 해당하는지를 판별하게 했습니다.
                  </p>
                ),
              },
              {
                kind: "result",
                content: (
                  <p>
                    사용자는 이제 자신의 서비스 목적에 따라 다양한 행동을 전환으로 자유롭게 지정할 수 있게 되었고,
                    대시보드에서 제공하는 전환율과 퍼널 분석 지표가 실제 관심 있는 지점에 정확히 대응하게 되었습니다.
                  </p>
                ),
              },
            ]}
          />
        </Block>

        <Block title="6. 렌더링 최적화를 위한 API 요청 구조 개선">
          <CaseSteps
            steps={[
              {
                kind: "problem",
                content: (
                  <p>
                    대시보드 내 일부 컴포넌트가 실제로는 화면에 표시되지 않음에도 불구하고 관련 API가 모두 호출되어
                    불필요한 네트워크 요청이 다수 발생했고 전체 렌더링 시간이 길어지며 사용자 경험 저하로
                    이어졌습니다.
                  </p>
                ),
              },
              {
                kind: "solution",
                content: (
                  <p>
                    API 요청을 하위 탭별로 나누고 조건부 렌더링 로직을 적용해 보이지 않는 컴포넌트의 요청을 차단했습니다.
                    또한 요청을 병렬화하고, 같은 조건의 요청은 캐시를 사용하도록 해 중복 요청을 제거했습니다.
                  </p>
                ),
              },
              {
                kind: "result",
                content: (
                  <p>
                    초기 렌더링 시점의 API 요청 수가 감소하면서 로딩 시간이 단축되었고, 클라이언트 측 부하와 서버
                    요청량이 모두 감소했습니다. 반복되는 지표 조회에서도 불필요한 네트워크 요청 없이 지속적으로 빠른
                    응답을 유지할 수 있는 기반을 마련했습니다.
                  </p>
                ),
              },
            ]}
          />
        </Block>

        <Block title="7. CSV 내보내기 한글 깨짐 방지">
          <p className="leading-7 text-fg-muted">
            CSV 내보내기 파일을 Excel로 열어도 한글이 깨지지 않도록 BOM을 추가했습니다.
          </p>
        </Block>
      </Section>
    </DetailShell>
  );
}
