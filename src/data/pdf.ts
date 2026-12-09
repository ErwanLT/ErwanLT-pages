import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import PDFDocument from 'pdfkit';
import type { Lang } from './types';

/**
 * Shared pdfkit setup for the PDFs drawn at build time (CV, speaker kits):
 * the site's fonts and colours, and text that survives copy-paste.
 */

const require = createRequire(import.meta.url);
const font = (file: string) => readFile(require.resolve(file));

export const pdfColors = { ink: '#1b1d21', soft: '#474c54', muted: '#6c726d', accent: '#1f5f4a', line: '#dcd5c7', panel: '#f4f1ea' };

export interface PdfInfo {
  title: string;
  author: string;
  subject: string;
}

export async function createPdf(info: PdfInfo, lang: Lang, margin = 48) {
  const [regular, medium, bold, serifItalic] = await Promise.all([
    font('@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff'),
    font('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff'),
    font('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff'),
    font('@fontsource/source-serif-4/files/source-serif-4-latin-400-italic.woff'),
  ]);

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: margin, bottom: margin + 14, left: margin, right: margin },
    info: { Title: info.title, Author: info.author, Subject: info.subject },
    lang: lang === 'en' ? 'en-GB' : 'fr-FR',
    displayTitle: true,
    bufferPages: true,
  });
  // No ligatures: pdfkit does not map ligature glyphs back to text, so "fi"
  // and "ff" would vanish when the PDF is copied or parsed by an ATS.
  const pdf = doc as unknown as { _initOptions: (...args: unknown[]) => Record<string, unknown> };
  const initOptions = pdf._initOptions.bind(doc);
  pdf._initOptions = (...args) => ({ ...initOptions(...args), features: { liga: false, clig: false } });

  doc.registerFont('regular', regular);
  doc.registerFont('medium', medium);
  doc.registerFont('bold', bold);
  doc.registerFont('serif-italic', serifItalic);

  const chunks: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

  return { doc, done };
}
