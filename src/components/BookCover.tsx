/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, ShieldCheck, Cpu } from "lucide-react";

interface BookCoverProps {
  title: string;
  subtitle: string;
  author: string;
  imageSrc?: string;
  isInsideSpread?: boolean;
}

export default function BookCover({ title, subtitle, author, imageSrc, isInsideSpread = false }: BookCoverProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-between p-8 sm:p-12 md:p-16 select-none bg-[#0F172A] ${
        isInsideSpread ? "book-shadow-right border-l border-slate-900" : "rounded-2xl shadow-2xl border border-slate-900"
      }`}
      style={{ minHeight: isInsideSpread ? "100%" : "700px" }}
      id="ebook-cover-main"
    >
      {/* Background Graphic with dark overlay */}
      {imageSrc && (
        <div className="absolute inset-0 z-0">
          <img
            src={imageSrc}
            alt="Capa de fundo tÃ©cnica agÃªntica"
            className="w-full h-full object-cover opacity-35 filter brightness-110 saturate-120"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-slate-950/50" />
        </div>
      )}

      {/* Decorative Top Highlights */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-500 filter drop-shadow-[0_0_8px_rgba(37,99,235,0.5)]" />
          <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
            Protocolo de IA Segura
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-slate-800 bg-slate-900/60 backdrop-blur-xs font-mono text-[9px] text-blue-400">
          <Cpu className="w-3 h-3" />
          <span>v1.0.0</span>
        </div>
      </div>

      {/* Title & Subtitle Container with rich typography */}
      <div className="relative z-10 my-auto flex flex-col gap-6 max-w-xl text-center md:text-left mx-auto md:mx-0">
        <div className="space-y-2">
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-blue-400 uppercase block">
            Projeto DIO â€¢ eBook com IA Generativa
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white leading-tight italic">
            {title.split(" ").map((word, idx) => (
              <span key={idx} className={word === "Seguros" ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-normal not-italic" : ""}>
                {word}{" "}
              </span>
            ))}
          </h1>
        </div>

        <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed font-light border-l border-blue-500/30 pl-4 text-left">
          {subtitle}
        </p>
      </div>

      {/* Footer Branding & Author Credit */}
      <div className="relative z-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="block font-mono text-[10px] tracking-widest text-slate-500 uppercase mb-1">
            Autor Editorial
          </span>
          <span className="font-display font-medium text-base sm:text-lg text-white">
            {author}
          </span>
        </div>

        <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px] tracking-wider">
          <BookOpen className="w-4 h-4 text-blue-500/80" />
          <span>Sistemas agÃªnticos â€¢ LLMs â€¢ APIs â€¢ SeguranÃ§a</span>
        </div>
      </div>

      {/* Book Spine Simulation overlay if inside spread */}
      {isInsideSpread && (
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
