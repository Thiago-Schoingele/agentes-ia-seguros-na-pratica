/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ImageAsset {
  src: string;
  alt: string;
  prompt: string;
  caption?: string;
  position?: "top" | "center" | "bottom" | "side";
}

export type PageType = "cover" | "intro" | "content" | "credits" | "conclusion";

export interface eBookPage {
  pageNumber: number;
  type: PageType;
  chapterNumber?: number;
  chapterTitle?: string;
  pageTitle: string;
  objective: string;
  paragraphs: string[];
  bullets?: string[];
  image?: ImageAsset;
  footerNote?: string;
}

export interface eBookMetadata {
  title: string;
  subtitle: string;
  author: string;
  theme: string;
  totalPages: number;
}
