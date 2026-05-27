/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  BookOpen,
  Tv,
  ListCollapse,
  Search,
  Type,
  Bookmark,
  Printer,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  X
} from "lucide-react";

interface ControlPanelProps {
  layoutMode: "book" | "slide" | "continuous";
  onLayoutModeChange: (mode: "book" | "slide" | "continuous") => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  fontSize: "sm" | "base" | "lg" | "xl";
  onFontSizeChange: (size: "sm" | "base" | "lg" | "xl") => void;
  visiblePages: number[];
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onPrint: () => void;
}

export default function ControlPanel({
  layoutMode,
  onLayoutModeChange,
  searchTerm,
  onSearchChange,
  fontSize,
  onFontSizeChange,
  visiblePages,
  totalPages,
  onPrevPage,
  onNextPage,
  isBookmarked,
  onToggleBookmark,
  onPrint
}: ControlPanelProps) {
  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-xl border border-slate-900 bg-slate-950/80 backdrop-blur-xs no-print select-none">

      {/* Search Bar section */}
      <div className="w-full md:w-auto flex items-center gap-2 max-w-xs relative bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 focus-within:border-blue-500 transition-colors">
        <Search className="w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Pesquisar termo..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-transparent text-xs text-white placeholder-slate-500 outline-none w-full font-sans"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange("")}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Center Layout Selector buttons */}
      <div className="flex items-center gap-1 p-1 rounded-lg border border-slate-900 bg-slate-950">
        <button
          onClick={() => onLayoutModeChange("book")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-[10px] tracking-wider uppercase font-semibold transition-all ${
            layoutMode === "book"
              ? "bg-blue-500/10 text-blue-400 shadow-[0_0_8px_rgba(37,99,235,0.15)]"
              : "text-slate-500 hover:text-slate-300 hover:bg-slate-900"
          }`}
          title="Modo Livro (Duas PÃ¡ginas)"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Modo Livro</span>
        </button>

        <button
          onClick={() => onLayoutModeChange("slide")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-[10px] tracking-wider uppercase font-semibold transition-all ${
            layoutMode === "slide"
              ? "bg-blue-500/10 text-blue-400 shadow-[0_0_8px_rgba(37,99,235,0.15)]"
              : "text-slate-500 hover:text-slate-300 hover:bg-slate-900"
          }`}
          title="Modo ApresentaÃ§Ã£o (PÃ¡gina Ãšnica)"
        >
          <Tv className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Modo Slide</span>
        </button>

        <button
          onClick={() => onLayoutModeChange("continuous")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-[10px] tracking-wider uppercase font-semibold transition-all ${
            layoutMode === "continuous"
              ? "bg-blue-500/10 text-blue-400 shadow-[0_0_8px_rgba(37,99,235,0.15)]"
              : "text-slate-500 hover:text-slate-300 hover:bg-slate-900"
          }`}
          title="Modo ContÃ­nuo (Mural RolÃ¡vel)"
        >
          <ListCollapse className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">ContÃ­nuo</span>
        </button>
      </div>

      {/* Adjust Font, Bookmarking and Print Options */}
      <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">

        {/* Font size picker */}
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <Type className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
          <div className="flex items-center gap-1 font-mono text-[9px] font-bold">
            {(["sm", "base", "lg", "xl"] as const).map((size) => (
              <button
                key={size}
                onClick={() => onFontSizeChange(size)}
                className={`w-6 h-6 rounded flex items-center justify-center uppercase transition-all ${
                  fontSize === size
                    ? "bg-blue-600 text-white font-black shadow-md"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                {size === "base" ? "md" : size}
              </button>
            ))}
          </div>
        </div>

        {/* Action icons like Bookmark and Print */}
        <div className="flex items-center gap-2 border-l border-slate-900 pl-4">
          {/* Bookmark Trigger */}
          <button
            onClick={onToggleBookmark}
            className={`p-2.5 rounded-md border transition-all ${
              isBookmarked
                ? "border-blue-500/20 bg-blue-500/10 text-blue-400"
                : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
            title={isBookmarked ? "Remover Marcador" : "Adicionar aos Marcadores"}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-blue-500 text-blue-500" : ""}`} />
          </button>

          {/* Quick PDF Compilation */}
          <button
            onClick={onPrint}
            className="p-2.5 rounded-md border border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200 hover:text-white transition-all flex items-center gap-1.5"
            title="Imprimir eBook ou Exportar como PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="font-mono text-[9px] uppercase tracking-wider hidden sm:inline">PDF</span>
          </button>
        </div>

        {/* Slide-navigation buttons for Book & Slide Modes */}
        {layoutMode !== "continuous" && (
          <div className="flex items-center gap-1 border-l border-slate-900 pl-4">
            <button
              onClick={onPrevPage}
              disabled={visiblePages[0] <= 1}
              className={`p-2 rounded-md border border-slate-800 bg-slate-900 text-slate-400 transition-all ${
                visiblePages[0] <= 1
                  ? "opacity-35 cursor-not-allowed"
                  : "hover:border-slate-700 hover:text-slate-100"
              }`}
              title="PÃ¡gina Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onNextPage}
              disabled={visiblePages[visiblePages.length - 1] >= totalPages}
              className={`p-2 rounded-md border border-slate-800 bg-slate-900 text-slate-400 transition-all ${
                visiblePages[visiblePages.length - 1] >= totalPages
                  ? "opacity-35 cursor-not-allowed"
                  : "hover:border-slate-700 hover:text-slate-100"
              }`}
              title="PrÃ³xima PÃ¡gina"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
