"use client";
import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface ProjectImageProps {
  projectId: string;
  projectTitle: string;
  onClick: (imageUrl: string) => void;
  className?: string;
}

/** Project thumbnail. Opens the lightbox on click; renders nothing if the image is missing. */
export default function ProjectImage({ projectId, projectTitle, onClick, className = "" }: ProjectImageProps) {
  const [visible, setVisible] = useState(true);
  const imageUrl = `/images/projects/${projectId}.webp`;

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => onClick(imageUrl)}
      aria-label={`${projectTitle} 이미지 크게 보기`}
      className={twMerge(
        "group/img relative block aspect-video w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border border-line bg-surface-2 transition-colors hover:border-line-strong",
        className
      )}
    >
      <Image
        ref={(img) => {
          // Catches load errors that fired before hydration attached onError.
          if (img?.complete && img.naturalWidth === 0) setVisible(false);
        }}
        src={imageUrl}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        onError={() => setVisible(false)}
        className="object-cover"
      />
      <span
        aria-hidden
        className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-md bg-bg/80 text-fg-muted backdrop-blur-sm transition-colors group-hover/img:text-fg"
      >
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}
