/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookMarked,
  Bookmark,
  HelpCircle,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Printer,
  Search,
  Star,
  Sparkles,
  Book,
  Terminal,
  RotateCcw
} from "lucide-react";

import { ebookPages, metadata } from "./data";
import { eBookPage } from "./types";

import BookCover from "./components/BookCover";
import PageContent from "./components/PageContent";
import ControlPanel from "./components/ControlPanel";
import FilmstripIndex from "./components/FilmstripIndex";
import ImageLightbox from "./components/ImageLightbox";

export default function App() {
  // Page configuration and bookmarking local states
  const [currentPage, setCurrentPage] = useState<number>(() => {
    const saved = localStorage.getItem("ebook_current_page");
    return saved ? parseInt(saved, 10) : 1;
  });

  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    const saved = localStorage.getItem("ebook_bookmarks");
    return saved ? JSON.parse(saved) : [];
  });

  const [layoutMode, setLayoutMode] = useState<"book" | "slide" | "continuous">(() => {
    const saved = localStorage.getItem("ebook_layout_mode");
    return (saved as any) || "book";
  });

  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg" | "xl">("base");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Custom Lightbox image modal state
  const [lightboxData, setLightboxData] = useState<{ src: string; alt: string } | null>(null);

  // Persistence hooks
  useEffect(() => {
    localStorage.setItem("ebook_current_page", currentPage.toString());
  }, [currentPage]);

  useEffect(() => {
    localStorage.setItem("ebook_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("ebook_layout_mode", layoutMode);
  }, [layoutMode]);

  // Window physical size listener to gracefully fallback in spread layouts
  useEffect(() => {
    const checkWidth = () => {
      setIsMobile(window.innerWidth < 1024); // Use 1024px break for side-by-side sheets
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  // Compute pages to display currently based on views configuration
  const getVisiblePages = (): number[] => {
    if (layoutMode === "continuous") {
      return ebookPages.map((p) => p.pageNumber);
    }

    // Single Slide view or Mobile screen force single page
    if (layoutMode === "slide" || isMobile) {
      return [currentPage];
    }

    // Double page "Book spread" on desktops
    if (currentPage === 1) {
      return [1]; // Cover always standalone
    }
    if (currentPage === 16) {
      return [16]; // Back credits page always standalone
    }

    // Otherwise group spreads nicely
    if (currentPage % 2 === 0) {
      return [currentPage, currentPage + 1];
    } else {
      return [currentPage - 1, currentPage];
    }
  };

  const visiblePages = getVisiblePages();

  // Navigation callbacks
  const handlePageChange = (pageNum: number) => {
    if (pageNum >= 1 && pageNum <= ebookPages.length) {
      setCurrentPage(pageNum);
    }
  };

  const handleNext = () => {
    if (layoutMode === "continuous") return;

    const increment = layoutMode === "book" && !isMobile && currentPage !== 1 ? 2 : 1;
    let target = currentPage + increment;

    // Safety clamp
    if (target > ebookPages.length) {
      target = ebookPages.length;
    }

    // In book spread, always target the even start of a spread or end boundaries
    if (layoutMode === "book" && !isMobile && target % 2 === 1 && target < ebookPages.length && target > 1) {
      target = target - 1; // align to left page
    }

    setCurrentPage(target);
  };

  const handlePrev = () => {
    if (layoutMode === "continuous") return;

    const decrement = layoutMode === "book" && !isMobile && currentPage !== 16 ? 2 : 1;
    let target = currentPage - decrement;

    if (target < 1) {
      target = 1;
    }

    // Align spread boundaries
    if (layoutMode === "book" && !isMobile && target % 2 === 1 && target < ebookPages.length && target > 1) {
      target = target - 1; // align to left page
    }

    setCurrentPage(target);
  };

  // Keyboard controls listener
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (layoutMode === "continuous") return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, [currentPage, layoutMode, isMobile]);

  // Bookmark toggle mechanism
  const handleToggleBookmark = () => {
    setBookmarks((prev) => {
      // Toggle for the main primary visible page
      const pageToToggle = visiblePages[0];
      if (prev.includes(pageToToggle)) {
        return prev.filter((p) => p !== pageToToggle);
      } else {
        return [...prev, pageToToggle].sort((a, b) => a - b);
      }
    });
  };

  // Browser print wrapper
  const handlePrint = () => {
    window.print();
  };

  // Custom text highlight search counts
  const getSearchMatches = () => {
    if (!searchTerm.trim()) return [];
    const matches: number[] = [];
    ebookPages.forEach((p) => {
      const allText = [
        p.pageTitle,
        p.objective,
        ...p.paragraphs,
        ...(p.bullets || []),
        p.chapterTitle || "",
        p.image?.caption || ""
      ].join(" ").toLowerCase();

      if (allText.includes(searchTerm.toLowerCase())) {
        matches.push(p.pageNumber);
      }
    });
    return matches;
  };

  const matchingPages = getSearchMatches();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300 relative overflow-x-hidden" id="ebook-app-root">

      {/* Dynamic Background Grid Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0 opacity-40" />

      {/* Primary Navigation Top bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-4 py-5 flex items-center justify-between border-b border-white/10 bg-slate-950/20 backdrop-blur-md no-print" id="main-header">
        <div className="flex items-center gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl border border-blue-500/20 bg-blue-500/5 text-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.1)]">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-white">
                Agentes de IA Seguros
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.2 rounded border border-slate-800 bg-slate-900 font-mono text-[8px] text-slate-500 font-semibold uppercase tracking-wider">
                EducaÃ§Ã£o TÃ©cnico-Visual
              </span>
            </div>
            <span className="font-mono text-[9px] sm:text-[10px] tracking-wide text-slate-400 font-light truncate max-w-[200px] sm:max-w-none">
              Thiago Schoingele â€¢ PortfÃ³lio de Engenharia Generativa
            </span>
          </div>
        </div>

        {/* Global stats / bookmarks counter */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Diagnostic status line */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/5 bg-slate-950 font-mono text-[10px] text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>SISTEMA INTEGRADO â€¢ 16 PÃG.</span>
          </div>

          {bookmarks.length > 0 && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 font-mono select-none">
              <Star className="w-3 h-3 fill-blue-400 text-blue-400" />
              <span>{bookmarks.length} Marcados</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Container / Viewport */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 py-6 flex-1 flex flex-col justify-center gap-6" id="ebook-viewer-pane">

        {/* Dynamic Alerts on Bookmark Search filter matches */}
        {searchTerm && (
          <div className="flex items-center justify-between p-3.5 bg-slate-900/60 border border-blue-500/15 text-blue-400 rounded-lg font-sans text-xs max-w-md mx-auto w-full no-print">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 shrink-0 text-blue-400" />
              <span>Termo correspondido em <strong>{matchingPages.length}</strong> pÃ¡ginas!</span>
            </div>

            {matchingPages.length > 0 && (
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-500 font-mono">Ir para:</span>
                <button
                  onClick={() => handlePageChange(matchingPages[0])}
                  className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-mono font-bold text-[9px] cursor-pointer hover:bg-blue-500 transition-colors"
                >
                  P{matchingPages[0]}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Control toolbar panel */}
        <ControlPanel
          layoutMode={layoutMode}
          onLayoutModeChange={(mode) => setLayoutMode(mode)}
          searchTerm={searchTerm}
          onSearchChange={(v) => setSearchTerm(v)}
          fontSize={fontSize}
          onFontSizeChange={(v) => setFontSize(v)}
          visiblePages={visiblePages}
          totalPages={ebookPages.length}
          onPrevPage={handlePrev}
          onNextPage={handleNext}
          isBookmarked={bookmarks.includes(visiblePages[0])}
          onToggleBookmark={handleToggleBookmark}
          onPrint={handlePrint}
        />

        {/* The viewport sheets container */}
        <div className="w-full flex-1 flex justify-center items-center min-h-[500px]">

          {/* Continuous scrolling layout (Stacks all 16 pages) */}
          {layoutMode === "continuous" ? (
            <div className="w-full max-w-4xl flex flex-col gap-8 py-8" id="ebook-continuous-container">
              <div className="p-4 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 backdrop-blur-xs text-center text-xs text-slate-400 no-print">
                VocÃª estÃ¡ no <strong>Modo de Leitura ContÃ­nua</strong>. Todas as 16 pÃ¡ginas estÃ£o renderizadas em formato vertical sequencial de rolagem livre. Ideal para ler corrido ou disparar a impressÃ£o PDF fÃ­sica.
              </div>

              {ebookPages.map((page) => {
                const isPageBookmarked = bookmarks.includes(page.pageNumber);

                return (
                  <div key={page.pageNumber} className="relative w-full print-page group">
                    {/* Floating Bookmark Label inside Continuous scroll */}
                    {isPageBookmarked && (
                      <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-2.5 py-1 rounded bg-blue-600 text-white text-[10px] font-mono font-black shadow-md no-print">
                        <Bookmark className="w-3.5 h-3.5 fill-white" />
                        <span>MARCADO</span>
                      </div>
                    )}

                    {page.type === "cover" ? (
                      <BookCover
                        title={metadata.title}
                        subtitle={metadata.subtitle}
                        author={metadata.author}
                        imageSrc={page.image?.src}
                      />
                    ) : (
                      <PageContent
                        page={page}
                        fontSize={fontSize}
                        searchTerm={searchTerm}
                        onImageClick={(src, alt) => setLightboxData({ src, alt })}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ) : (

            /* Slide of Spreads (Book Spread / Single Slide layout) */
            <div className="relative w-full max-w-6xl flex justify-center items-stretch md:gap-0 no-print">

              {/* Floating Side Left trigger arrow (Large screens) */}
              <button
                onClick={handlePrev}
                disabled={visiblePages[0] <= 1}
                className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 xl:-translate-x-14 z-30 p-3.5 rounded-full border border-white/5 bg-slate-950/80 hover:bg-slate-950 text-slate-400 hover:text-white hover:border-white/10 transition-all shadow-xl hidden lg:block cursor-pointer disabled:opacity-0 disabled:cursor-not-allowed`}
              >
                <ChevronLeft className="w-6 h-6 text-blue-500" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage + "-" + layoutMode} // trigger layout animations on index shifts
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                  className="w-full flex flex-col md:flex-row justify-center items-stretch"
                >
                  {visiblePages.map((pageNum, idx) => {
                    const page = ebookPages.find((p) => p.pageNumber === pageNum)!;
                    const isLeft = idx === 0 && visiblePages.length > 1;
                    const isRight = idx === 1;

                    return (
                      <div
                        key={pageNum}
                        className={`w-full ${
                          visiblePages.length > 1 ? "md:w-1/2" : "max-w-2xl"
                        } flex flex-col`}
                      >
                        {page.type === "cover" ? (
                          <BookCover
                            title={metadata.title}
                            subtitle={metadata.subtitle}
                            author={metadata.author}
                            imageSrc={page.image?.src}
                            isInsideSpread={visiblePages.length > 1}
                          />
                        ) : (
                          <PageContent
                            page={page}
                            fontSize={fontSize}
                            isInsideSpread={visiblePages.length > 1}
                            side={isLeft ? "left" : "right"}
                            searchTerm={searchTerm}
                            onImageClick={(src, alt) => setLightboxData({ src, alt })}
                          />
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Floating Side Right trigger arrow (Large screens) */}
              <button
                onClick={handleNext}
                disabled={visiblePages[visiblePages.length - 1] >= ebookPages.length}
                className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 xl:translate-x-14 z-30 p-3.5 rounded-full border border-white/5 bg-slate-950/80 hover:bg-slate-950 text-slate-400 hover:text-white hover:border-white/10 transition-all shadow-xl hidden lg:block cursor-pointer disabled:opacity-0 disabled:cursor-not-allowed`}
              >
                <ChevronRight className="w-6 h-6 text-blue-500" />
              </button>

            </div>
          )}

        </div>

        {/* Reader bottom index navigator (Filmstrip panel of thumbnails) */}
        <div className="no-print">
          <FilmstripIndex
            pages={ebookPages}
            currentPageNumber={currentPage}
            onPageChange={(pageNum) => handlePageChange(pageNum)}
            bookmarks={bookmarks}
            visiblePages={visiblePages}
          />
        </div>

        {/* Quick bookmarks panel if reader tagged pages */}
        {bookmarks.length > 0 && (
          <div className="no-print flex items-center justify-center flex-wrap gap-2 py-3 border-t border-slate-900/60 max-w-xl mx-auto w-full select-none">
            <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase mr-1">Seus Marcadores:</span>
            {bookmarks.map((pNum) => (
              <button
                key={pNum}
                onClick={() => handlePageChange(pNum)}
                className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-blue-500/20 text-[10px] text-blue-400 font-mono flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Bookmark className="w-3 h-3 fill-blue-500 text-blue-500" />
                <span>PÃ¡g. {pNum}</span>
              </button>
            ))}
            <button
              onClick={() => setBookmarks([])}
              className="px-2.5 py-1 rounded hover:bg-slate-900 text-[10px] text-slate-500 font-mono flex items-center gap-1 cursor-pointer transition-colors ml-auto hover:text-slate-300"
              title="Limpar todos os marcadores salvos"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Limpar</span>
            </button>
          </div>
        )}

      </main>

      {/* Primary footer metadata of editorial standards */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-slate-500 font-mono no-print select-none">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Terminal className="w-4 h-4 text-blue-500/70" />
          <span>Projeto DIO â€¢ eBook com IA Generativa</span>
        </div>

        <p className="text-center sm:text-right font-light">
          Idealizado e ConstruÃ­do por <strong className="text-slate-300 font-medium">Thiago Schoingele</strong>. ConteÃºdo estruturado para o Desafio de eBooks com IA Generativa.
        </p>
      </footer>

      {/* Absolute Image Lightbox viewing panel modal */}
      {lightboxData && (
        <ImageLightbox
          src={lightboxData.src}
          alt={lightboxData.alt}
          onClose={() => setLightboxData(null)}
        />
      )}

      {/* Dummy items of hidden elements used strictly inside print styling block */}
      <div className="hidden print:flex flex-col gap-12 p-8" id="ebook-print-appendix">
        {/* Print Title Banner */}
        <div className="text-center pb-8 border-b-2 border-slate-300 font-display">
          <h1 className="text-3xl font-bold text-black uppercase mb-2">Agentes de IA Seguros na PrÃ¡tica</h1>
          <p className="text-sm text-slate-600">eBook Completo em 16 PÃ¡ginas â€¢ Autor: Thiago Schoingele</p>
        </div>
      </div>

    </div>
  );
}
