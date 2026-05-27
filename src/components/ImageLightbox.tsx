/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Copy, Check, Sparkles, Terminal } from "lucide-react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

export default function ImageLightbox({ src, alt, onClose }: ImageLightboxProps) {
  const [copied, setCopied] = React.useState(false);

  // Attempt to isolate which specific prompt corresponds to the opened image src
  // We can guess or assign based on the file name
  let promptText = "";
  let tag = "";
  if (src.includes("ebook-cover")) {
    tag = "Capa Editorial";
    promptText = "Professional tech book cover graphic of abstract digital nodes and secure flowing connection lines, sleek tech aesthetic, deep elegant obsidian black and royal blue glowing accents, minimalist high-end UI elements, 3D render, dark background, ratio 3:4";
  } else if (src.includes("agent-concept")) {
    tag = "Conceito de Agente (PÃ¡g. 4)";
    promptText = "Sleek computer interface showing a user request flowing into a central AI agent core, which splits into multiple branch routes to take autonomous decisions and execute tools, neon blue and violet lines, minimalist clean schematic, dark background, 4:3";
  } else if (src.includes("integration-flow")) {
    tag = "OrquestraÃ§Ã£o Integrada (PÃ¡g. 8)";
    promptText = "Abstract dynamic ecosystem of connected modules: LLM engine, external API gates, and automation pipeline webhooks integrated in perfect harmony, technical futuristic glowing node layout, charcoal gray and bright blue theme, 4:3";
  } else if (src.includes("security-layers")) {
    tag = "Camadas de Defesa (PÃ¡g. 11)";
    promptText = "Visual diagram of architectural security boundaries, defensive glowing glass layers filtering user inputs and protecting a central API database from bad requests, cyber defense green and dark gray theme, futuristic tech, 4:3";
  }

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 select-none animate-fadeIn no-print">
      {/* Absolute Close trigger */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <div className="relative z-10 w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">

        {/* Visual Box Panel */}
        <div className="flex-1 bg-black flex items-center justify-center min-h-[300px] md:min-h-[500px]">
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-[70vh] md:max-h-[85vh] object-contain cursor-default"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Technical Data Sidebar */}
        <div className="w-full md:w-80 p-6 border-t md:border-t-0 md:border-l border-slate-800 flex flex-col justify-between gap-6 bg-slate-930">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono text-amber-500 font-bold uppercase tracking-wider">
                {tag || "GeraÃ§Ã£o Digital"}
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full border border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-display text-base font-semibold text-white leading-tight">
              {alt}
            </h3>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Metadados da GeraÃ§Ã£o por IA</span>
              </div>
              <p className="font-sans text-xs text-slate-300 leading-relaxed font-light">
                As imagens foram criadas com ferramenta de imagem generativa do Google AI Studio, a partir dos prompts documentados neste projeto.
              </p>
            </div>

            {promptText && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between font-mono text-[9px] tracking-wider text-slate-500 uppercase">
                  <span>Prompt de Entrada Utilizado</span>
                  <button
                    onClick={handleCopyPrompt}
                    className="flex items-center gap-1.5 text-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar Prompt</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg max-h-36 overflow-y-auto">
                  <p className="font-mono text-[10px] text-amber-400/85 leading-relaxed break-words whitespace-pre-wrap">
                    {promptText}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-900/60 pt-4 flex items-center justify-between font-mono text-[9px] text-slate-500">
            <span>FORMATO 4:3 ISOMÃ‰TRICO</span>
            <div className="flex items-center gap-1 text-amber-500">
              <Terminal className="w-3 h-3" />
              <span>SECURITY_CORE_SYS</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
