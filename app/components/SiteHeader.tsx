"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText } from "lucide-react";
import { navItems, site } from "@/data/site";

export default function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight whitespace-nowrap text-fg transition-colors hover:text-accent"
        >
          {site.wordmark}
          <span className="text-accent">_</span>
        </Link>

        <nav aria-label="주요 메뉴" className="flex items-center gap-0.5 sm:gap-1">
          {navItems.slice(1).map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2 py-2 text-sm whitespace-nowrap transition-colors sm:px-3 ${
                  active ? "text-fg" : "text-fg-subtle hover:text-fg"
                }`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`mx-auto mt-0.5 block h-px bg-accent transition-all duration-200 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="이력서 PDF"
            className="ml-1 inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-md border whitespace-nowrap sm:ml-2 border-line-strong px-2 text-sm text-fg transition-colors hover:border-accent sm:px-3 hover:text-accent"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
