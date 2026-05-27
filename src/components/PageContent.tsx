/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { eBookPage } from "../types";
import { ListChecks, AlertCircle, Info, BookMarked, Maximize2 } from "lucide-react";

interface PageContentProps {
  page: eBookPage;
  fontSize: "sm" | "base" | "lg" | "xl";
  isInsideSpread?: boolean;
  side?: "left" | "right";
  searchTerm?: string;
  onImageClick?: (src: string, alt: string) => void;
}

export default function PageContent({
  page,
  fontSize,
  isInsideSpread = false,
  side = "left",
  searchTerm = "",
  onImageClick
}: PageContentProps) {

  // Font sizes map with high comfort editorial scale (18px ideal default with 1.7 line height)
  const textSizeClassMap = {
    sm: "text-[14px] md:text-[16px] leading-[1.65] font-normal text-[#1E293B] antialiased",
    base: "text-[16px] md:text-[18px] leading-[1.7] font-normal text-[#1E293B] antialiased",
    lg: "text-[18px] md:text-[20px] leading-[1.75] font-normal text-[#1E293B] antialiased",
    xl: "text-[20px] md:text-[22px] leading-[1.8] font-normal text-[#1E293B] antialiased"
  };

  const pSizeClass = textSizeClassMap[fontSize];

  // Helper function to highlight search terminology
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, "gi");
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-amber-500 text-slate-950 px-0.5 rounded font-medium">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between p-6 sm:p-10 md:p-12 select-text bg-[#F4F7FB] text-[#1E293B] border-slate-300/50 overflow-y-auto ${
        isInsideSpread
          ? side === "left"
            ? "book-shadow-left border-r border-slate-300/50"
            : "book-shadow-right border-l border-slate-300/50"
          : "rounded-2xl border border-slate-300/50 shadow-2xl"
      }`}
      style={{ minHeight: isInsideSpread ? "100%" : "680px" }}
      id={`ebook-page-${page.pageNumber}`}
    >
      {/* Absolute background chapter watermarks */}
      {page.chapterNumber !== undefined && (
        <span className="absolute right-6 top-10 pointer-events-none font-sans font-black text-7xl sm:text-9xl text-slate-300/30 select-none">
          {String(page.chapterNumber).padStart(2, "0")}
        </span>
      )}

      {/* Page Editorial Header */}
      <div className="relative z-10 border-b border-slate-300/60 pb-4 mb-4 flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          {page.chapterTitle && (
            <span className="font-mono text-[9px] sm:text-[10px] tracking-widest text-[#2563EB] uppercase font-semibold">
              {highlightText(page.chapterTitle, searchTerm)}
            </span>
          )}
          <h2 className="font-sans text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-[#1E293B]">
            {highlightText(page.pageTitle, searchTerm)}
          </h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-full border border-[#2563EB]/15 bg-[#2563EB]/5 select-none text-[10px] text-[#2563EB] font-mono">
          <BookMarked className="w-3.5 h-3.5" />
          <span>PÃ¡g. {page.pageNumber}</span>
        </div>
      </div>

      {/* Objective Badge */}
      <div className="relative z-10 mb-4 px-3 sm:px-4 py-2.5 rounded-lg border border-slate-300/60 bg-white/50 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
        <p className="font-sans text-[12px] sm:text-xs md:text-sm text-[#64748B] leading-relaxed">
          <strong className="text-[#1E293B] uppercase font-mono tracking-wider text-[11px] mr-1.5">Foco Editorial:</strong>
          {highlightText(page.objective, searchTerm)}
        </p>
      </div>

      {/* Core Book Copy Content */}
      <div className="relative z-10 flex-1 flex flex-col gap-4 sm:gap-6 justify-start text-[#1E293B]">
        {page.paragraphs.map((p, pIndex) => (
          <p key={pIndex} className={`font-sans ${pSizeClass}`}>
            {highlightText(p, searchTerm)}
          </p>
        ))}

        {/* Bullet Lists */}
        {page.bullets && page.bullets.length > 0 && (
          <div className="my-2.5 p-4 sm:p-5 rounded-lg bg-white/50 border border-slate-300/60 workspace-bullet-block flex flex-col gap-3">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#2563EB] tracking-wider uppercase mb-1 font-semibold">
              <ListChecks className="w-4 h-4" />
              <span>Diretrizes e Conceitos</span>
            </div>
            <ul className="space-y-3">
              {page.bullets.map((bullet, bIndex) => (
                <li key={bIndex} className="font-sans text-[14px] sm:text-[15px] md:text-[17px] leading-[1.65] text-[#1E293B] flex items-start gap-2.5">
                  <span className="text-[#2563EB] font-mono text-xs mt-1 select-none shrink-0">â– </span>
                  <span className="leading-relaxed font-normal">{highlightText(bullet, searchTerm)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Highlight Cover Illustrations */}
        {page.image && (
          <div className="relative mt-4 group overflow-hidden rounded-xl border border-slate-300/60 bg-white/50">
            <div className="relative w-full aspect-video overflow-hidden bg-slate-100/30">
              <img
                src={page.image.src}
                alt={page.image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-40" />

              {/* Lightbox Trigger Overlay */}
              {onImageClick && (
                <button
                  onClick={() => onImageClick(page.image!.src, page.image!.alt)}
                  className="absolute bottom-3 right-3 p-2 rounded-lg bg-white/95 backdrop-blur-xs border border-slate-300/60 text-[#2563EB] hover:text-[#1d4ed8] hover:scale-105 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                  title="Ampliar IlustraÃ§Ã£o"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {page.image.caption && (
              <div className="p-2.5 sm:p-3 bg-white/60 border-t border-slate-300/60 text-center">
                <p className="font-sans text-[11px] sm:text-[12px] text-[#64748B] leading-normal italic">
                  ðŸ“¸ {highlightText(page.image.caption, searchTerm)}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Editorial Page Footer */}
      <div className="relative z-10 border-t border-slate-300/60 pt-3 mt-4 flex items-center justify-between text-[#64748B] text-[10.5px] font-mono">
        <span className="truncate max-w-[180px] sm:max-w-xs">{page.footerNote || "Agentes de IA Seguros na PrÃ¡tica"}</span>
        <span className="text-[#2563EB]/80 tracking-widest uppercase">Thiago Schoingele</span>
      </div>

      {/* Book Spine Shadow overlay */}
      {isInsideSpread && side === "left" && (
        <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-black/5 to-transparent pointer-events-none" />
      )}
      {isInsideSpread && side === "right" && (
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/5 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
