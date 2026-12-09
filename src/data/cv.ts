import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import PDFDocument from 'pdfkit';
import { SITE, absoluteUrl } from '../consts';
import { sfeirArticleCount } from './articles';
import { CAREER_START_YEAR, certifications, education, formatPeriod, roles } from './career';
import { stageAppearances } from './talks';
import type { Lang } from './types';

/**
 * The downloadable CV, drawn with pdfkit at build time from the same data as
 * the career page (src/data/career.ts), so the two never drift apart.
 * Contact details are public profiles only: no phone number or personal email.
 */

export const cvLangs = ['fr', 'en'] as const;

export function cvPath(lang: Lang): string {
  return `/cv/erwan-le-tutour-cv-${lang}.pdf`;
}

const require = createRequire(import.meta.url);
const font = (file: string) => readFile(require.resolve(file));

const colors = { ink: '#1b1d21', soft: '#474c54', muted: '#6c726d', accent: '#1f5f4a', line: '#dcd5c7' };

const copy = {
  en: {
    headline: 'Java Backend Engineer · Quarkus Extension Creator & Maintainer · Technical Writer & Speaker',
    profile: 'Profile',
    profileBody: `Java backend engineer at SFEIR, building backend applications since ${CAREER_START_YEAR}. I work mostly with Java, Spring Boot and Quarkus, with a strong interest in architecture, testing and resilience. I created and maintain Quarkus Goblin, an official Quarkiverse extension that injects latency, exceptions, HTTP failures and dependency degradation in development mode, without touching application code or production builds. I write and speak to share what I learn along the way.`,
    experience: 'Experience',
    team: 'Team',
    stack: 'Stack',
    community: 'Open source & community',
    goblin: 'Quarkus Goblin: creator and maintainer of this chaos engineering extension for Quarkus, published in the Quarkiverse.',
    articles: (n: number) => `Technical writing: ${n}+ articles on sfeir.dev (Java, Spring Boot, Quarkus, design patterns, AI, computing history), some in English on Medium.`,
    talks: (events: string) => `Speaking: ${events}.`,
    skills: 'Skills',
    skillsBody: 'Java · Spring Boot · Quarkus · Fault Tolerance & chaos engineering · REST & API design · Design patterns · SQL · Unit, integration & non-regression testing · Model Context Protocol · Agile (Scrum, Kanban, SAFe)',
    languages: 'Languages',
    languagesBody: 'French (native) · English (full professional)',
    education: 'Education',
    certifications: 'Certifications',
    footer: 'Full and up-to-date version',
  },
  fr: {
    headline: 'Ingénieur backend Java · Créateur et mainteneur d’extension Quarkus · Auteur et speaker',
    profile: 'Profil',
    profileBody: `Ingénieur backend Java chez SFEIR, je développe des applications backend depuis ${CAREER_START_YEAR}. Je travaille surtout avec Java, Spring Boot et Quarkus, avec un intérêt marqué pour l’architecture, les tests et la résilience. J’ai créé et je maintiens Quarkus Goblin, une extension officielle du Quarkiverse qui injecte latence, exceptions, erreurs HTTP et dégradation de dépendances en mode développement, sans toucher au code applicatif ni au build de production. J’écris et je donne des conférences pour partager ce que j’apprends.`,
    experience: 'Expérience',
    team: 'Équipe',
    stack: 'Stack',
    community: 'Open source et communauté',
    goblin: 'Quarkus Goblin : créateur et mainteneur de cette extension de chaos engineering pour Quarkus, publiée dans le Quarkiverse.',
    articles: (n: number) => `Écriture technique : plus de ${n} articles sur sfeir.dev (Java, Spring Boot, Quarkus, design patterns, IA, histoire de l’informatique), certains en anglais sur Medium.`,
    talks: (events: string) => `Conférences : ${events}.`,
    skills: 'Compétences',
    skillsBody: 'Java · Spring Boot · Quarkus · Fault Tolerance et chaos engineering · REST et conception d’API · Design patterns · SQL · Tests unitaires, d’intégration et de non-régression · Model Context Protocol · Agilité (Scrum, Kanban, SAFe)',
    languages: 'Langues',
    languagesBody: 'Français (langue maternelle) · Anglais (professionnel complet)',
    education: 'Formation',
    certifications: 'Certifications',
    footer: 'Version complète et à jour',
  },
};

export async function renderCv(lang: Lang): Promise<Buffer> {
  const t = copy[lang];
  const sep = lang === 'en' ? ': ' : ' : ';
  const [regular, medium, bold, serifItalic] = await Promise.all([
    font('@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff'),
    font('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff'),
    font('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff'),
    font('@fontsource/source-serif-4/files/source-serif-4-latin-400-italic.woff'),
  ]);

  const margin = 48;
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: margin, bottom: margin + 14, left: margin, right: margin },
    info: {
      Title: `${SITE.name} — CV`,
      Author: SITE.name,
      Subject: t.headline,
    },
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

  const width = doc.page.width - margin * 2;
  const bottom = () => doc.page.height - doc.page.margins.bottom;
  const ensure = (height: number) => {
    if (doc.y + height > bottom()) doc.addPage();
  };

  const section = (title: string) => {
    ensure(60);
    doc.moveDown(0.9);
    doc.font('medium').fontSize(8).fillColor(colors.accent).text(title.toUpperCase(), margin, doc.y, { characterSpacing: 1.6 });
    const y = doc.y + 3;
    doc.moveTo(margin, y).lineTo(margin + width, y).lineWidth(0.6).strokeColor(colors.line).stroke();
    doc.y = y + 7;
  };

  const bullet = (text: string, size = 9.2) => {
    const x = margin + 10;
    const y = doc.y;
    doc.font('regular').fontSize(size).fillColor(colors.accent).text('•', margin + 1, y, { lineBreak: false });
    doc.fillColor(colors.soft).text(text, x, y, { width: width - 10, lineGap: 1.2 });
    doc.moveDown(0.15);
  };

  // Header ------------------------------------------------------------------
  doc.font('bold').fontSize(26).fillColor(colors.ink).text('Erwan ', margin, margin, { continued: true });
  doc.font('serif-italic').fillColor(colors.accent).text('Le Tutour');
  doc.moveDown(0.15);
  doc.font('medium').fontSize(10).fillColor(colors.soft).text(t.headline, { width });
  doc.moveDown(0.35);

  const site = absoluteUrl(`/${lang}/`);
  const contacts = [
    { label: site.replace('https://', ''), link: site },
    { label: 'linkedin.com/in/erwan-le-tutour', link: 'https://www.linkedin.com/in/erwan-le-tutour/' },
    { label: 'github.com/ErwanLT', link: 'https://github.com/ErwanLT' },
  ];
  doc.font('regular').fontSize(8.6);
  contacts.forEach((contact, index) => {
    const last = index === contacts.length - 1;
    doc.fillColor(colors.accent).text(contact.label, { link: contact.link, continued: !last, underline: false });
    if (!last) doc.fillColor(colors.muted).text('   ·   ', { continued: true, link: undefined });
  });

  // Profile -----------------------------------------------------------------
  section(t.profile);
  doc.font('regular').fontSize(9.4).fillColor(colors.soft).text(t.profileBody, margin, doc.y, { width, lineGap: 1.6 });

  // Experience --------------------------------------------------------------
  section(t.experience);
  roles.forEach((role, index) => {
    ensure(70);
    if (index > 0) doc.moveDown(0.55);
    const top = doc.y;
    const period = formatPeriod(role.start, role.end, lang);
    doc.font('regular').fontSize(8.4);
    const periodWidth = doc.widthOfString(period);
    doc.fillColor(colors.muted).text(period, margin + width - periodWidth, top + 1.5, { lineBreak: false });

    doc.font('bold').fontSize(10.6).fillColor(colors.ink).text(role.title[lang], margin, top, { width: width - periodWidth - 12 });
    doc.font('medium').fontSize(9.2).fillColor(colors.accent).text(role.client ? `${role.employer} · ${role.client}` : role.employer);
    doc.moveDown(0.2);
    doc.font('regular').fontSize(9.2).fillColor(colors.soft).text(role.context[lang], { width, lineGap: 1.2 });
    doc.moveDown(0.2);
    role.highlights[lang].forEach((item) => bullet(item));
    const meta = [
      role.team ? `${t.team}${sep}${role.team[lang]}` : null,
      role.stack ? `${t.stack}${sep}${role.stack.join(', ')}` : null,
    ].filter(Boolean);
    if (meta.length) {
      doc.font('regular').fontSize(8.2).fillColor(colors.muted).text(meta.join('   ·   '), margin, doc.y, { width });
    }
  });

  // Community ---------------------------------------------------------------
  section(t.community);
  bullet(t.goblin);
  bullet(t.articles(sfeirArticleCount()));
  bullet(t.talks(stageAppearances.map((appearance) => appearance.event).join(', ')));

  // Skills, languages --------------------------------------------------------
  section(t.skills);
  doc.font('regular').fontSize(9.2).fillColor(colors.soft).text(t.skillsBody, margin, doc.y, { width, lineGap: 1.4 });

  section(t.languages);
  doc.font('regular').fontSize(9.2).fillColor(colors.soft).text(t.languagesBody, margin, doc.y, { width });

  // Education, certifications -------------------------------------------------
  section(t.education);
  education.forEach((item) => {
    const y = doc.y;
    doc.font('medium').fontSize(8.6).fillColor(colors.accent).text(item.year, margin, y, { width: 70 });
    doc.font('regular').fontSize(9.2).fillColor(colors.soft).text(item.label[lang], margin + 78, y, { width: width - 78, lineGap: 1.2 });
    doc.moveDown(0.25);
  });

  section(t.certifications);
  certifications.forEach((group, index) => {
    if (index > 0) doc.moveDown(0.4);
    doc.font('bold').fontSize(9.4).fillColor(colors.ink).text(group.issuer, margin, doc.y, { width });
    doc.moveDown(0.15);
    group.items.forEach((item) => {
      const x = margin + 10;
      const y = doc.y;
      doc.font('regular').fontSize(9.2).fillColor(colors.accent).text('•', margin + 1, y, { lineBreak: false });
      if (item.url) {
        doc.fillColor(colors.accent).text(item.name, x, y, { width: width - 10, lineGap: 1.2, link: item.url, underline: false });
      } else {
        doc.fillColor(colors.soft).text(item.name, x, y, { width: width - 10, lineGap: 1.2 });
      }
      doc.moveDown(0.15);
    });
  });

  // Footer on every page: link back to the always-current career page ----------
  const careerUrl = absoluteUrl(lang === 'en' ? '/en/career/' : '/fr/parcours/');
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const y = doc.page.height - margin + 4;
    doc.font('regular').fontSize(7.6).fillColor(colors.muted);
    const label = `${t.footer}${sep}`;
    // Draw inside the bottom margin without triggering an automatic page break.
    doc.page.margins.bottom = 0;
    doc.text(label, margin, y, { continued: true, lineBreak: false });
    doc.fillColor(colors.accent).text(careerUrl.replace('https://', ''), { link: careerUrl, continued: true, lineBreak: false });
    doc.fillColor(colors.muted).text(`   ${i + 1}/${range.count}`, { lineBreak: false });
  }

  doc.end();
  return done;
}
