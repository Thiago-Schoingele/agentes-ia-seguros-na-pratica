/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from "react";
import { eBookPage } from "../types";
import { ImageIcon, CheckCircle2, BookmarkIcon, Star } from "lucide-react";

interface FilmstripIndexProps {
  pages: eBookPage[];
  currentPageNumber: number;
  onPageChange: (pageNum: number) => void;
  bookmarks: number[];
  visiblePages: number[];
}

export default function FilmstripIndex({
  pages,
  currentPageNumber,
  onPageChange,
  bookmarks,
  visiblePages
}: FilmstripIndexProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll the filmstrip to keep the current page visible
  useEffect(() => {
    if (!containerRef.current) return;

    const activeElement = containerRef.current.querySelector(`[data-page-index="${currentPageNumber}"]`);
    if (activeElement) {
      const parentRect = containerRef.current.getBoundingClientRect();
      const childRect = activeElement.getBoundingClientRect();

      const scrollLeft = activeElement.isSameNode(containerRef.current.firstChild)
        ? 0
        : containerRef.current.scrollLeft + (childRect.left - parentRect.left) - (parentRect.width / 2) + (childRect.width / 2);

      containerRef.current.scrollTo({
        left: scrollLeft,
        behavior: "smooth"
      });
    }
  }, [currentPageNumber]);

  return (
    <div className="w-full flex flex-col gap-2 p-4 rounded-xl border border-slate-900 bg-slate-950/60 backdrop-blur-xs select-none">
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
          Filme de PÃ¡ginas & NavegaÃ§Ã£o Direta
        </span>
        <span className="font-mono text-[10px] text-blue-400 font-semibold uppercase">
          {currentPageNumber} de {pages.length} PÃ¡ginas
        </span>
      </div>

      <div
        ref={containerRef}
        className="w-full overflow-x-auto flex items-center gap-3 py-2 scroll-smooth"
        style={{ scrollbarWidth: "thin" }}
      >
        {pages.map((p) => {
          const isCurrent = visiblePages.includes(p.pageNumber);
          const hasImage = !!p.image;
          const isBookmarked = bookmarks.includes(p.pageNumber);
          const isCover = p.type === "cover";

          return (
            <button
              key={p.pageNumber}
              data-page-index={p.pageNumber}
              onClick={() => onPageChange(p.pageNumber)}
              className={`relative flex-none w-28 sm:w-36 h-20 sm:h-24 rounded-lg flex flex-col justify-between p-2.5 text-left border transition-all text-ellipsis cursor-pointer overflow-hidden ${
                isCurrent
                  ? "border-blue-500 bg-slate-900/90 shadow-[0_0_12px_rgba(37,99,235,0.15)] translate-y-[-2px]"
                  : "border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/60"
              }`}
            >
              {/* Cover background thumbnail effect */}
              {isCover && p.image?.src && (
                <div className="absolute inset-0 z-0">
                  <img
                     src={p.image.src}
                     alt=""
                     className="w-full h-full object-cover opacity-20"
                     referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/60" />
                </div>
              )}

              {/* Top Icons Strip inside Thumbnail */}
              <div className="relative z-10 w-full flex items-center justify-between">
                <span className={`font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                  isCurrent ? "bg-blue-500/20 text-blue-400" : "bg-slate-800 text-slate-400"
                }`}>
                  P{p.pageNumber}
                </span>

                <div className="flex items-center gap-1">
                  {isBookmarked && (
                    <BookmarkIcon className="w-3 h-3 text-blue-400 fill-blue-400" />
                  )}
                  {hasImage && (
                    <ImageIcon className="w-3 h-3 text-blue-400" title="ContÃ©m ilustraÃ§Ã£o gerada com IA" />
                  )}
                  {currentPageNumber > p.pageNumber && (
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  )}
                </div>
              </div>

              {/* Title & Type description info */}
              <div className="relative z-10 space-y-0.5">
                <span className="block font-mono text-[8px] tracking-wider text-slate-500 uppercase">
                  {p.type === "cover" ? "Capa" : p.type === "intro" ? "PrÃ³logo" : p.type === "credits" ? "CrÃ©ditos" : `CapÃ­tulo ${p.chapterNumber}`}
                </span>
                <span className="block font-sans text-[10px] text-slate-300 font-medium truncate w-full">
                  {p.type === "cover" ? "Capa" : p.pageTitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
