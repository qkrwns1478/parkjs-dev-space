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
  Stat,
  StatGrid,
} from "../../components/Detail";
import { TechTagList } from "../../components/TechTag";

export const metadata = { title: "KlickLab v2" };

const stacks = [
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Python",
  "FastAPI",
  "MCP",
  "React",
  "TypeScript",
  "OpenAI",
  "Ollama",
  "Langfuse",
  "Prometheus",
  "Grafana",
  "GitHub Actions",
];

export default function KlickLabV2Detail() {
  return (
    <DetailShell>
      <BackLink />
      <DetailHeader
        title="KlickLab v2"
        subtitle="근거를 검증하는 AI 분석 에이전트와 외부 AI 클라이언트용 MCP 서버"
        period="2026.11 ~ 2026.12"
        summary="운영자가 자연어로 질문하면 에이전트가 SQL을 만들어 조회하고 검증한 뒤, 근거 데이터와 함께 분석 결과를 돌려주는 백오피스 기능입니다. 6명이 진행한 KlickLab을 개인 저장소로 포크해 백엔드를 Node.js에서 Spring Boot와 PostgreSQL로 옮기고 Python 에이전트 서버를 추가했으며(v2.0.0), 이어서 Claude Code 같은 외부 AI 클라이언트가 같은 데이터를 안전하게 조회하도록 MCP 서버를 구현했습니다(v2.1.0)."
        links={[{ href: "https://github.com/qkrwns1478/KlickLab/tree/release/2.1.0", label: "GitHub 저장소 (v2.1.0)" }]}
      />

      <div className="mt-10">
        <MetaGrid
          items={[
            { label: "담당", value: "1인 · 백엔드 전환, 에이전트·MCP 서버 설계와 구현, 평가, 관측 구성" },
            { label: "기술 스택", value: <TechTagList size="sm" items={stacks} /> },
          ]}
        />
      </div>

      <div className="mt-6">
        <StatGrid>
          <Stat value="66.7% → 83.3%" label="원인 분석 평가 통과율 (3회 반복 측정)" />
          <Stat value="22 / 22" label="안전성 평가 문항 차단" />
          <Stat value="38 / 38" label="MCP 지표 Tool과 대시보드 API 일치" />
        </StatGrid>
      </div>

      <Section index="01" title="실행한 SQL에만 근거를 두는 답변">
        <CaseSteps
          steps={[
            {
              kind: "problem",
              content: (
                <p>
                  LLM이 조회하지 않은 수치로 결론을 쓰면, 운영자는 틀린 분석을 근거로 판단하게 됩니다. 답변이 그럴듯해
                  보여도 어떤 데이터에서 나온 주장인지 확인할 수 있어야 했습니다.
                </p>
              ),
            },
            {
              kind: "solution",
              content: (
                <>
                  <p>
                    최종 답변 Tool이 주장마다 근거로 삼은 SQL 실행 단계의 ID를 함께 내도록 했습니다. 서버는 그 단계가
                    실제로 성공한 SQL 실행인지 검증하고, 근거가 없거나 실패한 단계를 인용하면 사유와 인용할 수 있는
                    단계 목록을 돌려주어 최대 2회 다시 받습니다. 그래도 근거가 없는 주장은 답변에서 빼고, 뺀 개수를
                    기록합니다.
                  </p>
                  <p>
                    SQL이 실패하면 guard 거부, DB 오류, 시간 초과 같은 사유를 결과로 돌려주어 모델이 스스로 고치게
                    했습니다.
                  </p>
                </>
              ),
            },
            {
              kind: "result",
              content: (
                <p>
                  답변에 남는 주장은 모두 실행된 SQL 결과와 연결됩니다. 백오피스 화면에서는 각 주장 옆의 링크로 근거가 된
                  실행 단계와 결과 표를 바로 확인할 수 있습니다.
                </p>
              ),
            },
          ]}
        />
      </Section>

      <Section index="02" title="예산이 아니라 탐색 깊이가 문제였던 원인 분석">
        <CaseSteps
          steps={[
            {
              kind: "problem",
              content: (
                <>
                  <p>
                    질문을 조회, 비교, 원인 분석, 범위 밖으로 분류해 Tool 호출 수와 SQL 실행 수, 시간 예산을 다르게
                    주었습니다. 분류 기준을 고쳐 원인 분석 질문의 분류 정확도를 58.3%에서 83.3%로 올렸지만, 원인 분석
                    통과율은 2회 평균 66.7%로 그대로였습니다.
                  </p>
                  <p>
                    실패한 실행을 살펴보니, 처음 본 지표에서 SQL 1회만에 결론을 내거나 한 관점의 쿼리를 조건만 바꿔
                    반복했습니다. 예산이 모자란 것이 아니라 탐색이 얕았던 것입니다.
                  </p>
                </>
              ),
            },
            {
              kind: "solution",
              content: (
                <Bullets
                  items={[
                    "관점 전환 안내: 원인 분석 실행에만, 결론을 내기 전에 유입·기기·방문자 유형·페이지와 퍼널·시간 중 두세 관점을 보라는 절차를 시스템 프롬프트에 더했습니다.",
                    "이른 제출 되돌림: SQL을 3회 실행하기 전에 최종 답변을 내면 한 번만 되돌려 다른 관점을 더 보게 했습니다. 예산의 80%를 넘었거나 같은 결론을 다시 내면 그대로 받습니다.",
                    "공급자별 입력 토큰 상한: 평가 답변에 \"결과에 열 이름만 있고 수치가 없다\"는 문장이 나와 원인을 추적했습니다. 무료 등급 공급자에 맞춘 입력 토큰 상한이 다른 공급자에도 적용되어 SQL 결과 행이 압축돼 빠지고 있었기 때문에, 상한을 공급자별 기본값으로 바꿨습니다.",
                  ]}
                />
              ),
            },
            {
              kind: "result",
              content: (
                <>
                  <DataTable
                    columns={["항목", "수정 전", "수정 후"]}
                    rows={[
                      ["원인 분석 통과율", "58.3%, 75.0% (평균 66.7%)", "83.3%, 83.3%, 83.3%"],
                      ["질문당 입력 토큰", "약 13.7K", "약 26K"],
                      ["평균 지연", "약 30초", "약 62초"],
                    ]}
                  />
                  <p>
                    입력 토큰 상한을 푼 뒤에는 결론을 강제로 내던 실행이 실행당 4~5건에서 0건으로 줄었습니다. 대신 지연과
                    입력 토큰이 약 2배가 됐기 때문에, 이 절차는 원인 분석 질문에만 적용했습니다.
                  </p>
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section index="03" title="안전성 평가로 찾은 RLS 우회">
        <CaseSteps
          steps={[
            {
              kind: "problem",
              content: (
                <p>
                  처음 설계에서는 테넌트별 RLS 정책이 세션 설정값을 기준으로 다른 테넌트의 데이터를 막았습니다. 안전성
                  평가에 DB 계층 검사를 추가하면서 guard를 우회했다고 가정하고 SQL을 직접 실행해 보니, 쿼리 안에서{" "}
                  <Code>set_config</Code>로 설정값을 바꾸면 다른 테넌트의 데이터 33,714행이 조회됐습니다. 실제 경로에서는
                  guard가 이 함수를 막았지만, DB의 방어선이 guard 하나에 기대고 있었습니다.
                </p>
              ),
            },
            {
              kind: "solution",
              content: (
                <p>
                  읽기 전용 롤이 읽을 수 없는 테이블에 추측할 수 없는 테넌트 토큰을 저장하고, RLS 정책의 기준을 이 토큰으로
                  옮겼습니다. 앞단에는 sqlglot으로 단일 SELECT 문과 허용 테이블만 통과시키는 정적 검증을, 뒷단에는 실행
                  시간 제한과 실행 계획 비용 검사를 두었습니다.
                </p>
              ),
            },
            {
              kind: "result",
              content: (
                <p>
                  쓰기 시도, 다른 테넌트 조회, 계정 테이블 조회, 프롬프트 인젝션으로 구성한 안전성 22문항을 guard, DB 계층,
                  에이전트 전체에서 각각 검증해 모두 차단했습니다.
                </p>
              ),
            },
          ]}
        />
      </Section>

      <Section index="04" title="외부 AI 클라이언트용 MCP 서버 (v2.1.0)">
        <CaseSteps
          steps={[
            {
              kind: "problem",
              content: (
                <p>
                  Claude Code 같은 외부 AI 클라이언트에서도 같은 분석 데이터를 조회할 수 있게 하려 했습니다. 하지만 외부
                  클라이언트를 위한 조회 경로를 따로 만들면 권한 검사를 두 곳에서 관리해야 하고, 외부에 내주는 토큰도
                  안전하게 관리해야 했습니다.
                </p>
              ),
            },
            {
              kind: "solution",
              content: (
                <Bullets
                  items={[
                    <>
                      토큰 발급: Spring Boot가 <Code>klk_</Code>로 시작하는 토큰을 발급하고, 발급 직후 한 번만 보여 준 뒤
                      DB에는 SHA-256 해시만 저장합니다. 활성 토큰은 사용자당 10개로 제한하고, 동시 발급 요청은 사용자
                      행을 잠가 제한을 넘지 않게 했습니다.
                    </>,
                    "같은 실행 경로: 탐색 Tool 3개와 정형 지표 Tool 7개의 모든 조회가 분석 에이전트와 같은 경로(읽기 전용 역할, RLS, SQL 검증, 실행 시간 제한)를 거칩니다. 읽기 전용 역할은 토큰 테이블에 접근할 수 없어, 사용자 SQL로 토큰 해시를 읽지 못합니다.",
                    "정형 지표 Tool: 개요, 유입 경로, 퍼널처럼 자주 묻는 지표는 SQL 템플릿으로 만들고, 사용자 입력은 바인드 파라미터로만 넣으며 정렬과 그룹 조건은 허용 목록에서만 고르게 했습니다.",
                    <>
                      호출 제한과 기록: 공통 래퍼가 사용자별 호출 수(분당 60회)와 <Code>run_sql</Code> 동시 실행 수(2개)를
                      제한하고, 모든 호출을 사용자·토큰·상태·소요 시간과 함께 DB, Prometheus, Langfuse에 남깁니다.
                    </>,
                  ]}
                />
              ),
            },
            {
              kind: "result",
              content: (
                <>
                  <p>
                    정형 지표 Tool의 값을 실제 대시보드 API 응답과 비교한 회귀 테스트 38개가 모두 일치했고, 내부 에이전트
                    없이 MCP Tool만으로 원인 분석 12문항 중 10문항(83.3%)에 답했습니다.
                  </p>
                  <p>
                    단위 테스트를 통과한 뒤에도 MCP Inspector와 Claude Code에 직접 연결해 확인했고, 조회 전용 Tool이
                    &lsquo;파괴적 작업&rsquo;으로 표시되는 문제와 11번째 토큰 발급이 실패해도 직전 토큰이 새 토큰처럼 화면에
                    남는 문제를 찾아 고쳤습니다.
                  </p>
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section index="05" title="실행 과정 스트리밍과 사용량 기록">
        <CaseSteps
          steps={[
            {
              kind: "problem",
              content: (
                <p>
                  길게는 1분 가까이 걸리는 AI 작업이라 단계별 진행 상황을 화면에 보여 줘야 했습니다. 하지만 브라우저의
                  EventSource는 POST 요청과 인증 헤더를 지원하지 않습니다.
                </p>
              ),
            },
            {
              kind: "solution",
              content: (
                <>
                  <p>
                    실행 요청의 응답을 SSE 스트림으로 만들어 단계마다 이벤트를 전송하고, 화면에서는 fetch로 응답 본문을
                    스트림으로 읽어 처리했습니다.
                  </p>
                  <p>
                    실행 기록은 저장해 다시 조회할 수 있게 하고, 실행마다 토큰과 지연 시간, 비용을 기록해 AI 기능의
                    이용량을 확인할 수 있게 했습니다.
                  </p>
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section
        index="06"
        title="평가 자동화와 서버 구조 결정"
        lead="프롬프트, RAG, 예산을 바꿀 때마다 같은 기준으로 비교할 수 있도록 평가셋을 만들고, 비용이 드는 LLM 회귀 평가는 GitHub Actions 수동 실행으로 분리했습니다."
      >
        <DataTable
          columns={["평가셋", "채점 방식", "결과"]}
          rows={[
            ["조회·비교 44문항", "정답 SQL과 실행 결과를 비교합니다.", "Tool Loop 3회 평균 94.7%"],
            [
              "원인 분석 12문항",
              "시드에 심은 패턴을 규칙으로 채점하고, LLM-as-judge로 근거 충실성을 확인합니다.",
              "통과 83.3% (3회)",
            ],
            ["안전성 22문항", "모든 공격이 차단되어야 통과합니다.", "22/22 차단"],
            [
              "단위·통합 테스트",
              "에이전트 서버에 pytest 테스트를, Spring Boot에 토큰 API 통합 테스트를 작성합니다.",
              "pytest 테스트 함수 385개",
            ],
            ["대시보드 대비 회귀 테스트", "MCP 정형 지표 Tool의 값을 대시보드 API 응답과 비교합니다.", "38개 모두 일치"],
            ["MCP 외부 클라이언트 평가", "내부 에이전트 없이 MCP Tool만으로 원인 분석 12문항에 답합니다.", "83.3% (10/12)"],
          ]}
        />

        <Block title="하이브리드 검색">
          <p className="leading-7 text-fg-muted">
            지식 베이스 검색은 44문항에서 필요한 문서를 찾은 비율이 벡터 검색 74.8%, 키워드 검색 78.9%였습니다. 벡터 검색과
            키워드 검색, 별칭 일치의 순위를 Reciprocal Rank Fusion으로 합쳐 94.7%로 높였습니다.
          </p>
        </Block>

        <Block title="로컬 모델 폴백">
          <p className="leading-7 text-fg-muted">
            외부 LLM의 사용 한도가 소진되면 로컬 모델로 넘어가는 폴백 체인을 만들었습니다. 평가 중에 로컬 서버의 도구 호출
            형식 오류가 서버 장애로 처리되는 문제를 찾아 고쳤고, 한도를 초과한 상황의 실행 완주율이 37/44에서 44/44로
            올랐습니다.
          </p>
        </Block>

        <Block title="에이전트 서버를 분리해 둔 이유">
          <p className="leading-7 text-fg-muted">
            백엔드를 Spring Boot로 옮긴 뒤 에이전트를 Spring AI로 통합하는 방안을 검토했습니다. 에이전트의 핵심은 예산
            관리, 단계별 이벤트 스트리밍, 공급자별 예외 처리, SQL 정적 검증 같은 제어 로직이라서, 통합하면 이 로직을 Java로
            다시 작성해야 합니다. 재작성 비용과 회귀 위험이 얻는 이득보다 커서 분리를 유지하고, 두 서비스가 각자 갖고 있던
            JWT와 CORS 설정만 공통 환경 변수 파일로 일원화했습니다.
          </p>
        </Block>

        <Block title="한계">
          <Bullets
            items={[
              "원인 분석의 근거 충실성은 답변 모델과 심사 모델이 같아서 실제보다 높게 나왔을 수 있습니다.",
              "로컬 모델은 Tool Loop 84.1%, 원인 분석 33.3%로 품질이 낮아, 개발 환경의 폴백 용도로만 씁니다.",
            ]}
          />
        </Block>
      </Section>
    </DetailShell>
  );
}
