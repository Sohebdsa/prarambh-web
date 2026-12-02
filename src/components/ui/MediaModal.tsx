"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScroll";

export type Media = { kind: "youtube"; id: string; title: string } | { kind: "video"; src: string; title: string };

/** Full-screen player for the real Prarambh films (YouTube embed or S3-hosted MP4). */
export function MediaModal({ media, onClose }: { media: Media | null; onClose: () => void }) {
  const lenis = useLenis();
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!media) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [media, lenis]);

  return (
    <AnimatePresence>
      {media && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/95 px-[max(1rem,env(safe-area-inset-left,0px))] pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))] md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={media.title}
        >
          <motion.div
            className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl"
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            {media.kind === "youtube" ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0`}
                title={media.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <video className="h-full w-full" src={media.src} controls autoPlay playsInline />
            )}
          </motion.div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            autoFocus
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20"
          >
            <X strokeWidth={1.5} className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
