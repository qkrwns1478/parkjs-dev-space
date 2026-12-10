export interface Project {
  id: string;
  active?: boolean;
  category: string[];
  period: string;
  stack?: string[];
  github?: string;
  link?: string;
  video?: string;
  details?: string;
  title: string;
  desc?: string;
  award?: string;
  summary: string;
  asis?: string[];
  challenge?: string[];
  tobe?: string[];
  role?: string[];
}

export const projects: Project[] = [
  {
    id: 'klicklab-v2',
    active: true,
    category: ['Backend', 'AI'],
    period: '2026.11 – 2026.12',
    stack: ['Spring Boot', 'PostgreSQL', 'Python', 'FastAPI', 'MCP', 'React', 'TypeScript', 'OpenAI', 'Ollama', 'Langfuse', 'GitHub Actions'],
    github: 'https://github.com/qkrwns1478/KlickLab/tree/release/2.1.0',
    details: '/projects/klicklab-v2',
    title: 'KlickLab v2',
    desc: 'AI 데이터 분석 기능을 추가한 클릭스트림 분석 플랫폼',
    summary: '운영자의 자연어 질문을 SQL로 조회·검증하고, 실행된 SQL에만 근거를 둔 분석 결과를 돌려주는 AI 분석 에이전트와 외부 AI 클라이언트용 MCP 서버',
    asis: [
      'LLM이 조회하지 않은 수치로 결론을 내면 운영자가 틀린 분석을 근거로 판단할 위험',
      '질문 분류 정확도를 58.3% → 83.3%로 올려도 원인 분석 통과율은 평균 66.7%에 정체',
      'SQL 안에서 RLS 기준값을 바꾸면 다른 테넌트 데이터 33,714행이 조회되는 우회 경로'
    ],
    challenge: [
      '주장마다 근거 SQL 실행 단계 ID를 받아 서버에서 검증, 근거 없는 주장은 최대 2회 재요청 후 제외',
      '원인 분석 질문에만 관점 전환 절차와 이른 제출 되돌림 적용, 공급자별 입력 토큰 상한 분리',
      '추측 불가능한 테넌트 토큰 기반 RLS + sqlglot 정적 검증 + 실행 시간·실행 계획 비용 검사',
      '분석 에이전트와 같은 안전 경로를 거치는 MCP 서버(탐색 Tool 3개, 정형 지표 Tool 7개) 구현'
    ],
    tobe: [
      '원인 분석 통과율 3회 모두 83.3% 달성 (지연·토큰 약 2배 증가를 확인해 원인 분석 질문에만 적용)',
      '안전성 평가 22문항을 guard·DB 계층·에이전트 전체에서 모두 차단',
      'MCP 정형 지표 Tool 회귀 테스트 38개가 대시보드 API 응답과 모두 일치',
      '외부 LLM 한도 초과 시 로컬 모델 폴백으로 실행 완주율 37/44 → 44/44'
    ],
    role: [
      '6명 팀 프로젝트를 포크해 백엔드를 Node.js에서 Spring Boot·PostgreSQL로 전환하고 Python 에이전트 서버 추가',
      '기획·화면·API·에이전트 서버·MCP 서버·평가·릴리스 전체 담당',
      '조회·비교 44문항, 원인 분석 12문항, 안전성 22문항 평가셋 구축 및 GitHub Actions 회귀 평가 분리'
    ]
  },
  {
    id: 'price-adjust-planner',
    active: true,
    category: ['Backend', 'AI'],
    period: '2026.11',
    stack: ['Python', 'FastAPI', 'LangGraph', 'OpenAI', 'SQLite'],
    github: 'https://github.com/qkrwns1478/price-adjust-planner',
    title: '단가조정 플래너',
    desc: 'LLM Agent 기반 납품단가 조정 협의 플래너',
    summary: 'LLM이 세운 Tool 호출 계획을 코드로 검증하는 납품단가 조정 협의 에이전트',
    challenge: [
      'LLM이 세운 Tool 호출 계획을 코드로 검증해 불필요한 호출은 빼고 누락된 근거 조회는 추가',
      'Planner와 Worker를 분리해 Worker가 검색어를 수정하도록 구성'
    ],
    tobe: [
      '품목명 불일치로 판단하지 못하던 요청을 판정까지 연결',
      '비교 실행으로 정상 경로의 동작이 바뀌지 않았음을 확인'
    ],
    role: ['에이전트 설계, Tool 구현, 비교 실행 검증까지 1인 개발']
  },
  {
    id: 'sanji-jk',
    active: true,
    category: ['DevOps'],
    period: '2026.06 – 2026.07',
    stack: ['AWS', 'Terraform', 'GitHub Actions', 'Docker', 'Redis', 'Kafka', 'Prometheus', 'Grafana', 'Loki'],
    github: 'https://github.com/BankRupang/san-ji-jik-kyeng',
    details: '/projects/sanji-jk',
    title: '산지직경',
    desc: '실시간 B2B 농수산물 경매 플랫폼',
    award: '내일배움캠프 최종프로젝트 대상',
    summary: '실시간 경매 트래픽과 서비스별 운영 특성을 고려한 AWS 인프라 및 배포 환경 설계',
    asis: [
      '수동 AWS 리소스 관리에 따른 dev/prod 환경 설정 차이 및 재구축 누락 가능성',
      'ECS 10개 서비스 동시 롤링 배포 시 계정의 Fargate 한도 30 vCPU 초과',
      'latest 이미지 태그 사용으로 인한 배포 버전 추적 및 즉시 롤백의 어려움',
      'Kafka·모니터링 EC2 수동 배포에 따른 서버별 운영 부담'
    ],
    challenge: [
      'Terraform 8개 모듈 분리 및 서비스 정의 Map 기반 App 9개 ECS 리소스 일괄 생성',
      '환경별 변수 주입으로 dev/prod Kafka 대수 및 인스턴스 사양 분리',
      '의존성과 기동 특성에 따라 ECS 10개 서비스를 4단계로 나눈 순차 배포',
      'Commit SHA 기반 Docker 이미지 태그 및 Task Definition Revision 관리',
      'S3 + SSM Run Command 기반 Kafka 3대·모니터링 EC2 원격 배포 자동화'
    ],
    tobe: [
      'terraform apply 한 번으로 구축·destroy 이후 재현 가능한 IaC 환경 확보',
      '배포 중 최대 약 27.5 vCPU로 제한해 계정 한도 안에서 10개 ECS 서비스를 배포하는 CI/CD 파이프라인 구축',
      '이미지·Task Definition 단위의 배포 커밋 추적 및 즉시 롤백 구조 확보',
      'SSH 없이 SSM으로 관리하는 EC2 배포·운영 자동화'
    ],
    role: [
      'CCU 1만~2만·단일 경매 500~1,000 TPS 기준 AWS 인프라 및 배포 환경 설계',
      'Bid 서비스 CPU Target Tracking + 마감 시간대 Scheduled Scaling 적용',
      'Prometheus·Grafana·Loki 및 Kafka JMX Exporter 구성, Grafana Alerting-Slack 연동',
      'Spring 서비스 10개를 포함한 22개 서비스 Docker Compose 통합'
    ]
  },
  {
    id: 'sparta-logistics',
    active: true,
    category: ['Backend'],
    period: '2026.05 – 2026.06',
    stack: ['Java', 'Springboot', 'PostgreSQL', 'Kafka', 'Redis'],
    github: 'https://github.com/swissmissed2/sparta-logistics',
    details: '/projects/sparta-logistics',
    "title": "스파르타 로지스틱스",
    "desc": "MSA 기반 B2B 물류 플랫폼",
    "summary": "분산 환경에서도 데이터 정합성이 보장되는 이벤트 드리븐 아키텍처 설계",
    "asis": [
      "DB 커밋 후 Kafka 발행 실패 시 이벤트 유실 → 주문 PENDING 고착",
      "Kafka Consumer와 취소 REST API 동시 접근으로 주문 상태 불일치 (레이스 컨디션)",
      "Saga 도중 외부 서비스 실패 시 주문 CANCELLING 상태 무기한 고착"
    ],
    "challenge": [
      "Outbox 패턴 도입: p_order·p_outbox 동일 트랜잭션 저장 + @Scheduled 릴레이 폴링 발행",
      "Redis 분산 락(SET NX EX) + CANCELLING/PROCESSING 상태 키 + @Version 낙관적 락 3중 방어",
      "단계별 보상 트랜잭션 구현(이전 상태 복구 및 재시도) + CancellingSagaTimeoutChecker로 고착 감지"
    ],
    "tobe": [
      "Kafka 장애 복구 후 PENDING 이벤트 자동 재발행, at-least-once 이벤트 발행 보장",
      "Consumer↔HTTP 임계 구간 직렬화 및 Saga 중복 처리 방지",
      "실패 시나리오별 독립 복구 경로 확보, 고착 조기 감지"
    ],
    "role": [
      "Order 서비스 ERD 설계, REST API 구현, Saga 흐름 설계, 동시성 전략 수립",
      "Choreography Saga(주문 생성) 5단계 이벤트 체이닝 및 보상 트랜잭션",
      "Orchestration Saga(주문 취소) CancelOrderOrchestrator 설계 및 구현",
      "Redis 분산 락 + 상태 키 동시성 제어 구현",
    ]
  },
  {
    id: 'boj-banner-maker',
    active: false,
    category: ['Frontend', 'Backend'],
    period: '2026.03',
    stack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS'],
    github: 'https://github.com/qkrwns1478/boj-banner-maker',
    link: 'https://boj-banner-maker.vercel.app/',
    title: '백준 문제 배너 생성기',
    desc: '백준(BOJ) 문제 배너 이미지 생성 서비스',
    summary: 'Solved.ac API를 활용하여 백준 알고리즘 문제 정보를 바탕으로 동적 배너 이미지를 생성하는 웹 애플리케이션',
    role: [
      'Next.js API Routes를 활용한 동적 배너 이미지 생성 로직 구현',
      'Solved.ac API 연동 및 문제 데이터 파싱'
    ]
  },
  {
    id: 'alicelingo',
    active: true,
    category: ['Frontend', 'Backend'],
    period: '2026.02 – 2026.03',
    stack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'Supabase', 'OpenAI'],
    github: 'https://github.com/qkrwns1478/alicelingo',
    link: 'https://alicelingo.vercel.app',
    title: 'AliceLingo',
    desc: 'AI 기반 어학 학습 플랫폼',
    summary: 'Groq API와 Supabase를 활용한 맞춤형 어학 학습 및 AI 평가 서비스',
    role: [
      'Next.js 및 Supabase를 활용한 풀스택 로직 및 사용자 인증 구현',
      'Groq API를 연동한 실시간 음성 인식 및 AI 채점 파이프라인 구축',
      'Levenshtein 알고리즘을 활용한 독자적인 발음/문법 피드백 시스템 개발'
    ]
  },
  {
    id: 'namu-clone',
    active: false,
    category: ['Frontend'],
    period: '2026.02 – 2026.02',
    stack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'Prisma'],
    github: 'https://github.com/qkrwns1478/namu-clone',
    title: '나무위키 클론',
    desc: '위키 서비스 클론 프로젝트',
    summary: 'Next.js와 Prisma를 활용하여 나무위키의 문서 열람, 편집, 역사 등의 핵심 기능을 구현한 클론 프로젝트',
    role: [
      '프론트엔드 및 백엔드 전반 로직 구현',
      '마크다운 및 위키 문법 파싱/렌더링 로직 개발',
      'Prisma를 활용한 데이터베이스 구조 설계 및 API 구현'
    ]
  },
  {
    id: 'shopping-mall-front',
    active: false,
    category: ['Frontend'],
    period: '2025.11 – 2025.12',
    stack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'Framer'],
    github: 'https://github.com/qkrwns1478/shopping-mall-front',
    title: '쇼핑몰 웹사이트 (프론트엔드)',
    desc: '이커머스 프론트엔드 웹 애플리케이션',
    summary: 'Next.js와 React 기반으로 구축된 쇼핑몰 프론트엔드 프로젝트로, 상품 탐색부터 결제까지의 사용자 경험(UX)을 고려한 UI 구현',
    role: [
      'Next.js를 활용한 쇼핑몰 프론트엔드 전반 로직 구현',
      'Framer Motion 및 Dnd-kit을 이용한 동적 UI 및 인터랙션 적용',
      'React Hook Form을 활용한 효율적인 폼 상태 관리 및 유효성 검증'
    ]
  },
  {
    id: 'shopping-mall-back',
    active: false,
    category: ['Backend'],
    period: '2025.11 – 2025.12',
    stack: ['Java', 'Spring', 'Springboot', 'MySQL'],
    github: 'https://github.com/qkrwns1478/shopping-mall-back',
    title: '쇼핑몰 API 서버 (백엔드)',
    desc: '이커머스 백엔드 REST API 서버',
    summary: 'Spring Boot 기반의 쇼핑몰 백엔드 프로젝트로, 회원 인증, 상품 관리, 주문 처리 등의 핵심 비즈니스 로직과 API 설계',
    role: [
      'Spring Boot 및 Spring Data JPA를 활용한 안정적인 백엔드 아키텍처 구축',
      'Spring Security를 적용한 사용자 인증 및 권한 관리 구조 설계',
      '이메일 인증(Spring Mail) 구현 및 Swagger(Springdoc)를 활용한 API 문서화'
    ]
  },
  {
    id: 'eip-practice',
    active: true,
    category: ['Frontend'],
    period: '2025.10 – 2025.12',
    stack: ['Vue.js', 'Vite', 'JavaScript'],
    github: 'https://github.com/qkrwns1478/eip-practice',
    title: 'EIP Practice',
    desc: '정보처리기사 실기 퀴즈 앱',
    summary: '정보처리기사 실기 대비 랜덤 퀴즈 애플리케이션',
    role: ['Vue.js 학습 및 적용']
  },
  {
    id: 'my-activity-graph',
    active: false,
    category: ['Frontend'],
    period: '2025.08',
    stack: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Vercel'],
    github: 'https://github.com/qkrwns1478/my-activity-graph',
    link: 'https://activity-graph-generator.vercel.app/',
    title: 'Activity Graph Generator',
    desc: '동적 깃허브 스타일 활동 그래프 생성기',
    summary: '일일 활동 데이터를 시각화하여 프로필 README를 꾸밀 수 있는 동적 SVG 그래프 생성 도구',
    role: ['프론트엔드 및 백엔드 개발', 'SVG 생성 로직 및 동적 테마/애니메이션 구현'],
  },
  {
    id: 'my-portfolio',
    active: false,
    category: ['Frontend'],
    period: '2025.08 – 2025.09',
    stack: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Zustand', 'Vercel'],
    github: 'https://github.com/qkrwns1478/my-portfolio',
    title: `ParkJS' DEV SPACE`,
    desc: '개인 포트폴리오 웹사이트',
    summary: '기술 스택, 경험, 그리고 진행했던 프로젝트들을 소개합니다.',
    challenge: ['Vercel 배포 후 이미지 최초 로딩 시 3초 정도의 지연이 발생하는 이슈'],
    tobe: ['useEffect를 사용하여 컴포넌트가 마운트될 때 필요한 모든 이미지를 미리 로드하여 렌더링 지연 문제를 해결'],
    role: ['전체 프로젝트 기획 및 개발', 'UI/UX 디자인 및 인터랙션 구현', '다국어 지원 및 상태 관리'],
  },
  {
    id: 'klicklab',
    active: true,
    category: ['Frontend', 'Backend'],
    period: '2025.06 – 2025.07',
    stack: ['React', 'Zustand', 'TailwindCSS', 'Node.js', 'ClickHouse', 'Kafka', 'AWS EC2'],
    github: 'https://github.com/Eatventory/KlickLab',
    video: 'https://www.youtube.com/watch?v=j3gBUdQbYz4',
    details: '/projects/klicklab',
    title: 'KlickLab v1',
    desc: '클릭스트림 분석 플랫폼',
    summary: 'SDK 한 줄로 사용자 행동을 수집하고, 실시간 시각화 및 전환율 분석까지 제공하는 데이터 분석 플랫폼',
    asis: ['일·시·분 집계 테이블을 요청마다 조합하고 오늘과 과거 데이터를 같은 경로로 조회해 응답이 10초 이상 걸림', '쓰기/읽기 작업이 동시에 이뤄지며 병목 현상이 발생함.'],
    challenge: ['ClickHouse 기반의 컬럼형 DB 도입으로 조회 성능 개선', '시간 단위 Materialized View 설계 및 집계 테이블 구성', '집계 상태 병합 쿼리 적용 및 오늘·과거 데이터 조회 경로 분리', '읽기/쓰기 DB를 물리적으로 분리하는 CQRS 패턴 적용', '그래프 조건부 렌더링 최적화 및 필터링 로직 구현'],
    tobe: ['1천만 건 기준 응답 속도 99.43% 단축', 'RPS 3,900 → 10,600 이상으로 증가 (GC 분산 전략)', '1인 쇼핑몰 유저를 위한 인사이트 대시보드 완성'],
    role: ['ClickHouse 쿼리 설계 및 실시간 집계 구조 구축', '참여도 분석 대시보드 프론트엔드에서 비동기 렌더링 최적화', '커스텀 그래프 툴팁/필터 구현'],
  },
  {
    id: 'pintos',
    active: false,
    category: ['OS'],
    period: '2025.05 – 2025.06',
    stack: ['C', 'QEMU', 'GDB', 'Makefile'],
    github: 'https://github.com/qkrwns1478/pintos-kaist',
    title: 'KAIST PintOS',
    desc: '운영체제 프로젝트',
    summary: '운영체제 핵심 구조를 직접 구현하며 시스템 수준의 동시성, 인터페이스, 메모리 모델 등을 설계하고 검증한 팀 프로젝트',
    challenge: ['Thread: Priority Donation Chain 구현 및 동기화 구조 설계', 'System Call: 사용자 ↔ 커널 인터페이스 직접 구현', 'Virtual Memory: Lazy Loading, Stack Growth 등 가상 메모리 설계'],
    tobe: ['수만 라인 규모 커널 분석 및 구조 기반 협업 경험', 'Race Condition, 페이지 폴트 등 OS 내부 개념 체득'],
    role: ['스케줄러, 시스템 콜, 가상 메모리 전반 구현 및 테스트 주도 개발', '동기화 문제 해결 및 인터페이스 안정성 설계'],
  },
  {
    id: 'fortune-cookie',
    active: true,
    category: ['Frontend'],
    period: '2025.03',
    stack: ['TailwindCSS', 'JavaScript', 'Python', 'Flask', 'Jinja', 'MongoDB'],
    github: 'https://github.com/qkrwns1478/digital-fortune-cookie',
    title: '디지털 포춘 쿠키',
    desc: '일일 운세 확인 플랫폼',
    summary: '운세를 랜덤으로 제공하는 디지털 포춘 쿠키 웹 애플리케이션',
    asis: ['포춘쿠키 열기 버튼을 빠르게 연속 클릭하면 ajax 요청이 중복 발생하며 동시성 문제가 발생함.', '하루에 한 번만 열 수 있는 제약이 무력화될 수 있었음.'],
    challenge: ['하루 한 번만 포춘쿠키 열 수 있도록 MongoDB Atomic Update 적용', '행운 점수에 가중치 기반 확률 알고리즘 도입', '운세 메시지를 이벤트/결과/조언 요소로 분해하여 조합', 'JWT 기반 로그인 인증 및 토큰 무효화 처리', 'MongoDB 정렬 알고리즘 기반 행운 점수 랭킹 시스템 구현'],
    tobe: ['사용자 맞춤 운세 생성 알고리즘 완성', '버튼 연타 시 ajax 중복 요청으로 발생하는 동시성 문제를, 최초 클릭 시 버튼 비활성화 방식으로 해결', '보안성과 UX를 모두 고려한 간결한 운세 체험 서비스 제공'],
    role: ['프론트엔드 개발 및 포춘쿠키 대시보드 UI/UX 구현', 'Flask 백엔드 서버 연동 및 AWS 서버 배포'],
  },
  {
    id: 'stm32-fan',
    active: true,
    category: ['Embedded'],
    period: '2024.03 – 2024.06',
    stack: ['STM32F', 'Embedded C'],
    video: 'https://www.youtube.com/watch?v=8qhFRJbyApA',
    title: 'STM32 선풍기 제어 시스템',
    desc: '전공 프로젝트',
    summary: '인터럽트 기반 사용자 입력을 처리하고 PWM 제어를 안정화한 MCU 임베디드 제어 프로젝트',
    asis: ['인터럽트 기반 처리 중 변수 값 불일치', 'PWM 제어 구조 부재로 인한 실시간 반응 실패'],
    challenge: ['하드웨어 레지스터 직접 제어를 통해 GPIO, PWM 설정', 'volatile 키워드를 활용한 인터럽트/루프 간 동기화 보장'],
    tobe: ['버튼 입력에 따라 즉각적으로 선풍기 강도 변경', 'MCU 수준에서 동작하는 안정적인 제어 로직 구현'],
    role: ['MCU 코드 작성, 회로 설계, 디버깅', '인터럽트 동기화 및 실시간 반응 로직 구현'],
  },
  {
    id: 'kiosk-version',
    active: true,
    category: ['Frontend', 'Backend'],
    period: '2024.01 – 2024.02',
    stack: ['jQuery', 'JavaScript', 'PHP', 'Spring Boot', 'Kotlin', 'MariaDB'],
    details: '/projects/kiosk-backoffice',
    title: '키오스크 버전 관리',
    desc: '모키(MOKI) 현장실습 과제 프로젝트',
    summary: '매장 키오스크가 사업자번호로 메인 버전 APK를 받아 가는 업데이트 서버와, 키오스크 타입·버전·사업자 매핑을 관리하는 관리자 웹',
    asis: [
      '기존 키오스크 업데이트 서버가 Thymeleaf 화면 기반으로 구성되어 있음',
      '사업자번호와 키오스크 타입의 연결 정보를 관리할 화면이 없음',
      '로그인 오류·비밀번호 변경 페이지가 내용 없는 임시 페이지로 남아 있음'
    ],
    challenge: [
      '기존 서버 코드를 REST API로 재구성하고 화면 반환 로직을 ViewController로 분리',
      '키오스크 타입별로 여러 버전을 보관하고 그중 하나를 메인 버전으로 지정하는 구조',
      'APK 업로드 시 파일 저장·릴리즈 노트 작성·DB 갱신을 CompletableFuture로 병렬 실행하고, 모두 끝난 뒤 응답',
      '로그인 10회 실패 시 임시 비밀번호를 생성해 지정된 이메일로 발송',
      '관리자 웹에서 REST API 13개를 AJAX로 연동'
    ],
    tobe: [
      '키오스크는 로그인 없이 사업자번호만으로 최신 버전 정보 조회와 APK 다운로드',
      '관리자는 브라우저에서 키오스크 타입·버전·릴리즈 노트·사업자 매핑을 모두 관리'
    ],
    role: [
      '업데이트 서버(3인 팀) 관리자 웹 프론트엔드 담당, 웹 화면 코드의 72% 작성',
      '키오스크 버전 관리 페이지의 조회·업로드·메인 버전 변경·타입 생성 모달과 업로드 진행률 표시 구현',
      '비즈니스 정보 관리 페이지 신규 구현, 로그인 오류·비밀번호 변경 페이지 재작성',
      '다운로드 센터 관리자 페이지 (PHP, jQuery)'
    ],
  }
];
