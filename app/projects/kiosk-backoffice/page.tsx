import {
  BackLink,
  Block,
  Bullets,
  Code,
  DataTable,
  DetailHeader,
  DetailShell,
  MetaGrid,
  Section,
} from "../../components/Detail";
import { TechTagList } from "../../components/TechTag";

export const metadata = { title: "키오스크 버전 관리" };

export default function KioskBackofficeDetail() {
  return (
    <DetailShell>
      <BackLink />
      <DetailHeader
        title="키오스크 버전 관리"
        subtitle="모키(MOKI) 현장실습 과제 프로젝트"
        period="2024.01 - 2024.02"
        summary="매장 키오스크는 사업자번호로 자신의 키오스크 타입을 찾고, 업데이트 서버는 그 타입의 메인 버전 APK를 내려 줍니다. 3명이 진행한 업데이트 서버에서 관리자가 사용하는 웹 화면을 맡았고, 별도로 다운로드 센터에 게시되는 앱 목록을 관리하는 관리자 페이지를 만들었습니다."
      />

      <div className="mt-10">
        <MetaGrid
          items={[
            {
              label: "담당",
              value: "업데이트 서버: 관리자 웹 프론트엔드 (커밋 5개, 웹 화면 코드의 72%) · 다운로드 센터 관리자 페이지",
            },
            { label: "기술 스택", value: <TechTagList size="sm" items={["jQuery", "JavaScript", "PHP", "Spring Boot", "Kotlin", "MariaDB"]} /> },
          ]}
        />
      </div>

      <Section index="01" title="프로젝트 소개">
        <Block title="개요">
          <p className="leading-7 text-fg-muted">
            모키 키오스크 앱(APK)의 배포 버전을 관리하는 업데이트 서버입니다. 기존 키오스크 업데이트 서버 코드를 REST
            API 형태로 다시 구성했고, 관리자가 브라우저에서 버전을 관리하는 웹 페이지를 함께 제공합니다. 매장
            키오스크는 사업자번호를 기준으로 사용할 키오스크 타입이 정해져 있고, 서버는 타입마다 여러 버전의 APK를
            보관하면서 그중 하나를 메인 버전으로 지정합니다. 키오스크가 사업자번호로 요청하면 해당 타입의 메인 버전
            정보와 APK 파일을 내려 줍니다.
          </p>
        </Block>
        <Block title="주요 기능">
          <Bullets
            items={[
              "키오스크 업데이트 API: 키오스크가 로그인 없이 사업자번호로 최신 APK 정보를 조회하고 파일을 내려받습니다.",
              "키오스크 타입·버전 관리: 관리자가 타입을 생성·삭제하고, 새 버전을 등록하며, 메인 버전과 릴리즈 노트를 변경합니다.",
              "비즈니스 정보 관리: 사업자번호와 키오스크 타입의 연결 정보를 등록·수정·삭제합니다.",
              "관리자 인증: Spring Security 폼 로그인을 사용하고, 10회 실패하면 임시 비밀번호를 이메일로 발송합니다.",
            ]}
          />
        </Block>
        <Block title="동작 구조">
          <Bullets
            items={[
              "키오스크 타입과 메인 버전, 사업자번호 매핑 정보는 MariaDB에 저장합니다.",
              "APK 파일과 릴리즈 노트는 서버 작업 디렉터리 아래 apk/{kioskType}/{version}/app.apk 형태로 저장합니다.",
              "APK를 업로드하면 파일 저장, 릴리즈 노트 작성, DB 갱신을 CompletableFuture로 병렬 실행하고, 세 작업이 모두 끝난 뒤에 응답합니다.",
              "업로드할 수 있는 파일의 최대 크기는 100MB입니다.",
            ]}
          />
        </Block>
        <Block title="팀 구성">
          <DataTable
            columns={["담당", "커밋", "Kotlin 코드", "웹 화면 코드"]}
            rows={[
              ["백엔드, 배포", "41개 (57%)", "88%", "27%"],
              ["백엔드", "26개 (36%)", "12%", "1%"],
              ["관리자 웹 프론트엔드 (본인)", "5개 (7%)", "1% 미만", "72%"],
            ]}
          />
        </Block>
        <Block title="기술 스택">
          <DataTable
            columns={["구분", "내용"]}
            rows={[
              ["언어 / 프레임워크", "Kotlin 1.6, Spring Boot 2.6 (Web, Data JPA, Security, Mail), Java 17"],
              ["데이터베이스", "MariaDB"],
              ["프론트엔드", "HTML, CSS, JavaScript (jQuery 3.6, AJAX)"],
              ["빌드 / 배포", "Gradle (Kotlin DSL), WAR 패키징"],
            ]}
          />
        </Block>
      </Section>

      <Section index="02" title="키오스크 버전 관리 페이지">
        <Block title="목록과 검색">
          <Bullets
            items={[
              <>
                <Code>GET /api/kiosk/info</Code>로 전체 키오스크 정보를 불러와 타입, 패키지명, 릴리즈 노트, 현재
                버전, 업데이트 날짜를 카드 목록으로 보여 줍니다.
              </>,
              "검색 모드를 패키지명이나 타입으로 바꾸면 드롭다운 옵션을 그 기준으로 다시 채우고, 고른 항목만 걸러 보여 줍니다.",
              "왼쪽 사이드바로 버전 관리 페이지와 비즈니스 정보 페이지를 오갑니다.",
            ]}
          />
        </Block>
        <Block title="카드별 동작">
          <Bullets
            items={[
              "조회: 메인 버전과 등록된 모든 버전을 보여 주고, 버전별 다운로드와 릴리즈 노트 수정, 메인이 아닌 버전의 삭제를 제공합니다. 릴리즈 노트는 내용이 바뀌지 않았거나 비어 있으면 저장하지 않고, 확인 창에서 취소하면 원래 값으로 되돌립니다.",
              "업로드: 타입과 패키지명은 카드의 값으로 고정합니다. .apk가 아닌 파일은 선택할 수 없고, 현재 버전과 같은 버전명을 입력하면 업로드를 막습니다. xhr.upload.onprogress로 업로드 진행률(%)을 오버레이에 표시합니다.",
              "수정: 현재 메인 버전을 맨 위에 둔 드롭다운에서 버전을 고르면 그 버전의 릴리즈 노트를 보여 주고, 메인 버전을 변경합니다.",
              "삭제: 등록된 사업자번호도 함께 삭제된다는 확인 창을 띄운 뒤 키오스크 타입을 삭제합니다.",
            ]}
          />
        </Block>
        <Block title="키오스크 타입 생성">
          <p className="leading-7 text-fg-muted">
            화면 하단의 추가하기 버튼으로 타입, 패키지명, APK 파일, 릴리즈 노트, 버전을 입력받아 새 타입을 만들고,
            업로드와 같은 방식으로 진행률을 표시합니다.
          </p>
        </Block>
      </Section>

      <Section index="03" title="비즈니스 정보 관리 페이지">
        <Bullets
          items={[
            "사업자번호마다 어떤 키오스크 타입을 쓰는지 연결하는 화면을 새로 만들었습니다.",
            "사업자번호와 타입으로 검색하고, 타입 검색 옵션은 중복을 제거합니다.",
            "사업자번호 오름차순·내림차순, 최신순·오래된순 네 가지 정렬을 라디오 버튼으로 바로 바꿉니다.",
            "등록할 때 타입은 키오스크 목록에서 받아 온 드롭다운으로 고르고, 사업자번호는 숫자 10자리만 받으며 이미 등록된 번호는 막습니다.",
            "수정할 때는 사업자번호를 그대로 두고 키오스크 타입만 바꿉니다.",
            "메인 페이지와 같은 디자인을 유지하고, 너비 1080px 이하 화면에도 대응합니다.",
          ]}
        />
      </Section>

      <Section index="04" title="로그인 오류·비밀번호 변경 페이지">
        <Bullets
          items={[
            "내용이 비어 있던 임시 페이지 두 개를 로그인 페이지와 같은 디자인으로 다시 작성했습니다.",
            "비밀번호 변경: 새 비밀번호와 확인 값이 비어 있거나 서로 다르면 요청을 보내지 않고, 변경에 성공하면 로그인 화면으로 이동합니다.",
            "로그인 오류: 반복해서 로그인에 실패하면 임시 비밀번호가 이메일로 발송되었다는 안내와 로그인 화면으로 돌아가는 버튼을 보여 줍니다.",
          ]}
        />
      </Section>

      <Section index="05" title="백엔드 수정">
        <Bullets
          items={[
            <>
              <Code>ViewController</Code>에 <Code>GET /business</Code> 라우트를 추가해 비즈니스 정보 페이지를
              반환하도록 했습니다.
            </>,
            <>
              <Code>BusinessInfoService</Code>에서 존재하지 않는 키오스크 타입 예외가 발생할 때 입력된 타입 이름을
              메시지에 포함하도록 수정했습니다.
            </>,
          ]}
        />
      </Section>

      <Section index="06" title="다운로드 센터 관리자 페이지">
        <Block title="구조">
          <p className="leading-7 text-fg-muted">
            프레임워크와 DB 없이 PHP로 구성했습니다. 앱 목록은 <Code>download/json/data.json</Code>에 저장하고,
            업로드된 APK와 로고 이미지는 <Code>download/files/</Code>에 저장합니다.
          </p>
        </Block>
        <Block title="API">
          <DataTable
            columns={["API", "역할"]}
            rows={[
              [<Code key="a">login.php</Code>, "로그인"],
              [<Code key="a">get_json.php</Code>, "앱 목록 조회"],
              [<Code key="a">upload.php</Code>, "새 앱 업로드 (같은 type이나 name이 있으면 실패)"],
              [<Code key="a">modify.php</Code>, "앱 이름과 APK 파일 교체"],
              [<Code key="a">delete.php</Code>, "앱 삭제, 연결된 APK와 로고 파일도 함께 삭제"],
            ]}
          />
        </Block>
        <Block title="관리자 화면">
          <p className="leading-7 text-fg-muted">
            앱마다 로고, 이름, 날짜와 수정·다운로드·삭제 버튼을 표시합니다. 업로드할 때는 로고 미리보기, APK
            드래그 앤 드롭, 업로드 진행률 표시를 지원합니다.
          </p>
        </Block>
      </Section>
    </DetailShell>
  );
}
