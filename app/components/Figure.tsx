"use client";
import Image from "next/image";
import { useCallback, useState } from "react";
import { Maximize2 } from "lucide-react";
import ImageModal from "./ImageModal";

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Narrow images (e.g. code snippets) shouldn't stretch to full width. */
  maxWidth?: number;
}

/** Zoomable figure for diagrams and screenshots. */
export default function Figure({ src, alt, caption, width = 1600, height = 900, maxWidth }: FigureProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <figure style={maxWidth ? { maxWidth } : undefined}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${alt} 크게 보기`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1024px) 100vw, 860px"
          className="h-auto w-full"
        />
        <span
          aria-hidden
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-md bg-bg/80 text-fg-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>
      {caption && <figcaption className="mt-2.5 text-sm text-fg-subtle">{caption}</figcaption>}
      <ImageModal src={open ? src : null} alt={alt} onClose={close} />
    </figure>
  );
}
