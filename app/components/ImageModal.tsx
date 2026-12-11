"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ImageModalProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

export default function ImageModal({ src, alt = "", onClose }: ImageModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(src);
  if (src && src !== shown) setShown(src);
  const closing = !src && shown !== null;
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!src) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [src, onClose]);

  if (!mounted || !shown) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt || "이미지 크게 보기"}
      onClick={onClose}
      onAnimationEnd={(e) => {
        if (closing && e.target === e.currentTarget) setShown(null);
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-10 ${
        closing
          ? "pointer-events-none animate-[modal-fade-out_150ms_ease-out_both]"
          : "animate-[modal-fade-in_150ms_ease-out_both]"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative ${
          closing
            ? "animate-[modal-zoom-out_150ms_var(--ease-out-quart)_both]"
            : "animate-[modal-zoom-in_200ms_var(--ease-out-quart)_both]"
        }`}
      >
        <Image
          src={shown}
          alt={alt}
          width={0}
          height={0}
          sizes="90vw"
          style={{ width: "auto", height: "auto", maxWidth: "92vw", maxHeight: "86vh" }}
          className="rounded-lg border border-line object-contain"
          unoptimized
        />
      </div>
      <button
        ref={closeRef}
        onClick={onClose}
        aria-label="닫기"
        className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-surface-2 text-fg transition-colors hover:bg-line-strong"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
    </div>,
    document.body
  );
}
