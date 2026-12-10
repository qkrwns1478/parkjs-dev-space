import Button from "./Button";

export default function NotFoundView() {
  return (
    <section className="rise mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-fg sm:text-5xl">페이지를 찾을 수 없습니다</h1>
      <p className="mt-4 max-w-md leading-7 text-fg-muted">
        주소가 잘못되었거나 페이지가 삭제되었습니다.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/" variant="primary">
          홈으로
        </Button>
        <Button href="/projects">프로젝트 보기</Button>
      </div>
    </section>
  );
}
