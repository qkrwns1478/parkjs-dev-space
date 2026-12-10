import { FaGithub } from "react-icons/fa";
import { PenLine, Mail } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { href: site.github, label: "GitHub", Icon: FaGithub },
  { href: site.blog, label: "Blog", Icon: PenLine },
  { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-fg-subtle">
          © {new Date().getFullYear()} ParkJS
        </p>
        <ul className="flex items-center gap-1">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-md text-fg-subtle transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
