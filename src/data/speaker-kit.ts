import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SITE, absoluteUrl } from '../consts';
import { sfeirArticleCount } from './articles';
import { formatDate, projectPath, talkPath } from './i18n';
import { createPdf, pdfColors as colors } from './pdf';
import { profiles } from './profiles';
import { projects } from './projects';
import { talks } from './talks';
import type { Lang, Talk } from './types';

/**
 * The speaker kits (FR and EN), drawn at build time from the talks, projects
 * and profiles data, so a new event or a new talk shows up without redoing a
 * PDF by hand. Served at /speaker-kit-fr.pdf and /speaker-kit-en.pdf.
 */

export const speakerKitLangs = ['fr', 'en'] as const;

export function speakerKitPath(lang: Lang): string {
  return `/speaker-kit-${lang}.pdf`;
}

const RECORDING_HOSTS = /youtube\.com|youtu\.be|vimeo\.com/;

const copy = {
  en: {
    kit: 'Speaker kit',
    headline: 'Java Backend Engineer · Open Source Maintainer · Technical Writer · Speaker',
    shortBio: 'Short bio',
    shortBioHint: 'Ready to paste into your programme.',
    shortBioBody: (articles: number) =>
      `Erwan Le Tutour is a Java backend engineer at SFEIR, working mostly with Spring Boot and Quarkus. He created and maintains Quarkus Goblin, a Quarkiverse extension for chaos engineering, and has written ${articles}+ technical articles on sfeir.dev about architecture, resilience and the history of computing.`,
    longBio: 'Long bio',
    longBioBody: [
      'Erwan Le Tutour is a Java backend engineer at SFEIR. He works on the Java ecosystem, mainly Spring Boot and Quarkus, and cares about software architecture, resilience and development practices.',
      'He created and maintains Quarkus Goblin, an open-source extension published in the Quarkiverse that injects latency, exceptions, HTTP failures and dependency degradation in development mode, so that developers can prove their resilience mechanisms actually work. He shares what he learns through technical articles, open-source projects and conference talks.',
    ],
    topics: 'Favourite topics',
    topicList: ['Java', 'Quarkus', 'Spring Boot', 'Architecture', 'Chaos engineering', 'Open source'],
    portrait: 'Portrait',
    talks: 'Talks',
    talksIntro: 'Talks already on stage and new topics for your programme.',
    status: {
      delivered: 'Already delivered · available for new events',
      accepted: 'Accepted',
      proposed: 'New talk proposal',
    },
    languages: 'Languages',
    duration: 'Duration',
    audience: 'Audience',
    events: 'Events',
    upcoming: 'upcoming',
    recordings: 'Recordings',
    links: 'Links',
    talkPage: 'Talk page',
    slides: 'Slides (PDF)',
    projects: 'Selected projects',
    contact: 'Contact',
    contactBody: 'For a talk proposal, a technical collaboration or a chat about Java and open source, LinkedIn is the fastest way to reach me.',
    linkedin: 'LinkedIn — get in touch',
    online: 'Elsewhere online',
    footer: 'Always up to date',
  },
  fr: {
    kit: 'Speaker kit',
    headline: 'Ingénieur backend Java · Mainteneur open source · Auteur technique · Conférencier',
    shortBio: 'Bio courte',
    shortBioHint: 'Prête à copier dans votre programme.',
    shortBioBody: (articles: number) =>
      `Erwan Le Tutour est ingénieur backend Java chez SFEIR, où il travaille surtout avec Spring Boot et Quarkus. Il a créé et maintient Quarkus Goblin, une extension de chaos engineering publiée dans le Quarkiverse, et a écrit plus de ${articles} articles techniques sur sfeir.dev, sur l’architecture, la résilience et l’histoire de l’informatique.`,
    longBio: 'Bio longue',
    longBioBody: [
      'Ingénieur backend Java chez SFEIR, Erwan Le Tutour travaille sur l’écosystème Java, notamment Spring Boot et Quarkus. Il s’intéresse à l’architecture logicielle, à la résilience et aux pratiques de développement.',
      'Il a créé et maintient Quarkus Goblin, une extension open source publiée dans le Quarkiverse, qui injecte latence, exceptions, erreurs HTTP et dégradation de dépendances en mode développement, pour que les développeurs puissent vérifier que leurs mécanismes de résilience tiennent vraiment. Il partage ses découvertes à travers des articles techniques, des projets open source et des conférences.',
    ],
    topics: 'Domaines de prédilection',
    topicList: ['Java', 'Quarkus', 'Spring Boot', 'Architecture', 'Chaos engineering', 'Open source'],
    portrait: 'Portrait',
    talks: 'Conférences',
    talksIntro: 'Talks déjà joués et nouveaux sujets pour votre programme.',
    status: {
      delivered: 'Déjà présenté · disponible pour de nouveaux événements',
      accepted: 'Accepté',
      proposed: 'Nouvelle proposition',
    },
    languages: 'Langues',
    duration: 'Durée',
    audience: 'Public',
    events: 'Événements',
    upcoming: 'à venir',
    recordings: 'Captations',
    links: 'Liens',
    talkPage: 'Page du talk',
    slides: 'Slides (PDF)',
    projects: 'Projets sélectionnés',
    contact: 'Contact',
    contactBody: 'Pour une proposition de conférence, une collaboration technique ou un échange autour de Java et de l’open source, LinkedIn est le moyen le plus rapide de me joindre.',
    linkedin: 'LinkedIn — prise de contact',
    online: 'Ailleurs en ligne',
    footer: 'Toujours à jour',
  },
};

/** Talk abstracts use `backticks` for code; the PDF shows them as plain text. */
const plain = (text: string) => text.replace(/`([^`]+)`/g, '$1');

export async function renderSpeakerKit(lang: Lang): Promise<Buffer> {
  const t = copy[lang];
  const sep = lang === 'en' ? ': ' : ' : ';
  const margin = 52;
  const { doc, done } = await createPdf({ title: `${SITE.name} — ${t.kit}`, author: SITE.name, subject: t.headline }, lang, margin);
  const avatar = await readFile(join(process.cwd(), 'public', 'avatar.jpeg'));
  const speakingUrl = absoluteUrl(lang === 'en' ? '/en/speaking/' : '/fr/conferences/');
  const today = new Date().toISOString().slice(0, 10);

  const width = doc.page.width - margin * 2;
  const bottom = () => doc.page.height - doc.page.margins.bottom;
  const ensure = (height: number) => {
    if (doc.y + height > bottom()) doc.addPage();
  };

  const label = (text: string, color = colors.accent) => {
    doc.font('medium').fontSize(7.8).fillColor(color).text(text.toUpperCase(), margin, doc.y, { characterSpacing: 1.4, width });
  };

  const section = (title: string, intro?: string) => {
    // Room for the heading and the first entry: never leave a heading alone at the bottom of a page.
    ensure(170);
    doc.moveDown(1.2);
    doc.font('bold').fontSize(17).fillColor(colors.ink).text(title, margin, doc.y, { width });
    if (intro) doc.font('regular').fontSize(8.8).fillColor(colors.muted).text(intro, { width });
    const y = doc.y + 5;
    doc.moveTo(margin, y).lineTo(margin + width, y).lineWidth(0.6).strokeColor(colors.line).stroke();
    doc.y = y + 10;
  };

  const paragraph = (text: string, size = 9.6) => {
    doc.font('regular').fontSize(size).fillColor(colors.soft).text(text, margin, doc.y, { width, lineGap: 1.8 });
    doc.moveDown(0.5);
  };

  /** "Label: a · b · c" with optional links on the items. */
  const linkLine = (title: string, items: { label: string; url?: string }[], size = 8.8) => {
    if (items.length === 0) return;
    doc.font('medium').fontSize(size).fillColor(colors.ink).text(`${title}${sep}`, margin, doc.y, { continued: true, width });
    items.forEach((item, index) => {
      const last = index === items.length - 1;
      doc.font('regular').fillColor(item.url ? colors.accent : colors.soft).text(item.label, { link: item.url ?? null, continued: !last, underline: false });
      if (!last) doc.fillColor(colors.muted).text(' · ', { link: null, continued: true });
    });
    doc.moveDown(0.25);
  };

  // Cover ----------------------------------------------------------------------
  const avatarSize = 108;
  doc.rect(margin, margin, 44, 3).fill(colors.accent);
  doc.image(avatar, margin + width - avatarSize, margin + 22, { width: avatarSize, height: avatarSize });
  doc.y = margin + 30;
  label(`${t.kit} · ${today.slice(0, 4)}`);
  doc.moveDown(0.4);
  doc.font('bold').fontSize(34).fillColor(colors.ink).text('Erwan', margin, doc.y, { width: width - avatarSize - 20 });
  doc.font('serif-italic').fontSize(34).fillColor(colors.accent).text('Le Tutour', { width: width - avatarSize - 20 });
  doc.moveDown(0.3);
  doc.font('medium').fontSize(10.5).fillColor(colors.soft).text(t.headline, margin, doc.y, { width: width - avatarSize - 20, lineGap: 2 });
  doc.y = Math.max(doc.y, margin + 22 + avatarSize) + 22;

  // Short bio, in a panel: the paragraph organisers copy most often.
  const bioText = t.shortBioBody(sfeirArticleCount());
  doc.font('regular').fontSize(9.8);
  const bioHeight = doc.heightOfString(bioText, { width: width - 32, lineGap: 1.8 }) + 46;
  const panelTop = doc.y;
  doc.rect(margin, panelTop, width, bioHeight).fill(colors.panel);
  doc.rect(margin, panelTop, 3, bioHeight).fill(colors.accent);
  doc.y = panelTop + 14;
  doc.font('medium').fontSize(7.8).fillColor(colors.accent).text(t.shortBio.toUpperCase(), margin + 16, doc.y, { characterSpacing: 1.4, continued: true });
  doc.font('regular').fontSize(7.8).fillColor(colors.muted).text(`   ${t.shortBioHint}`, { characterSpacing: 0 });
  doc.moveDown(0.5);
  doc.font('regular').fontSize(9.8).fillColor(colors.ink).text(bioText, margin + 16, doc.y, { width: width - 32, lineGap: 1.8 });
  doc.y = panelTop + bioHeight + 18;

  label(t.longBio);
  doc.moveDown(0.4);
  t.longBioBody.forEach((text) => paragraph(text));

  doc.moveDown(0.4);
  label(t.topics);
  doc.moveDown(0.5);
  // Topic chips on one or two rows.
  let x = margin;
  let y = doc.y;
  doc.font('medium').fontSize(8.4);
  t.topicList.forEach((topic) => {
    const w = doc.widthOfString(topic) + 18;
    if (x + w > margin + width) {
      x = margin;
      y += 24;
    }
    doc.roundedRect(x, y, w, 18, 9).lineWidth(0.6).strokeColor(colors.line).stroke();
    doc.fillColor(colors.ink).text(topic, x + 9, y + 5, { lineBreak: false });
    x += w + 6;
  });
  doc.y = y + 32;
  linkLine(t.portrait, [{ label: absoluteUrl('/avatar.jpeg').replace('https://', ''), url: absoluteUrl('/avatar.jpeg') }]);

  // Talks ------------------------------------------------------------------------
  doc.addPage();
  doc.y = margin;
  section(t.talks, t.talksIntro);
  // Talks already on stage first.
  const ordered = [...talks].sort((a, b) => Number(b.status === 'delivered') - Number(a.status === 'delivered'));
  ordered.forEach((talk: Talk, index) => {
    ensure(150);
    if (index > 0) doc.moveDown(1);
    doc.font('bold').fontSize(12.5).fillColor(colors.ink).text(talk.title[lang], margin, doc.y, { width });
    doc.moveDown(0.15);
    label(t.status[talk.status]);
    doc.moveDown(0.4);
    paragraph(plain(talk.abstract[lang]), 9.4);

    const meta = [
      `${t.languages}${sep}${talk.languages[lang].join(', ')}`,
      talk.duration ? `${t.duration}${sep}${talk.duration}` : null,
    ].filter(Boolean);
    doc.font('regular').fontSize(8.6).fillColor(colors.muted).text(meta.join('   ·   '), margin, doc.y, { width });
    if (talk.audience) doc.text(`${t.audience}${sep}${talk.audience[lang]}`, { width });
    doc.text(talk.topics.join(' · '), { width });
    doc.moveDown(0.35);

    const references = [...(talk.references ?? [])].sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
    linkLine(
      t.events,
      references.map((ref) => ({
        label: ref.date ? `${ref.label}, ${formatDate(ref.date, lang)}${ref.date > today ? ` (${t.upcoming})` : ''}` : ref.label,
      })),
    );
    linkLine(
      t.recordings,
      references.filter((ref) => ref.url && RECORDING_HOSTS.test(ref.url)).map((ref) => ({ label: ref.label, url: ref.url })),
    );
    linkLine(t.links, [
      { label: t.talkPage, url: absoluteUrl(talkPath(lang, talk.id)) },
      ...(talk.slidesUrl ? [{ label: t.slides, url: talk.slidesUrl }] : []),
      ...(talk.links ?? []).map((link) => ({ label: link.label[lang], url: link.url })),
    ]);
  });

  // Projects -------------------------------------------------------------------
  section(t.projects);
  [...projects]
    .sort((a, b) => a.order - b.order)
    .forEach((project, index) => {
      ensure(80);
      if (index > 0) doc.moveDown(0.7);
      doc.font('bold').fontSize(11).fillColor(colors.ink).text(project.name, margin, doc.y, { width });
      label(project.role[lang]);
      doc.moveDown(0.3);
      paragraph(project.summary[lang], 9.2);
      linkLine(t.links, [
        { label: 'GitHub', url: project.repository },
        ...(project.documentation ? [{ label: 'Documentation', url: project.documentation }] : []),
        { label: lang === 'en' ? 'Project page' : 'Page du projet', url: absoluteUrl(projectPath(lang, project.slug)) },
      ]);
    });

  // Contact --------------------------------------------------------------------
  section(t.contact);
  paragraph(t.contactBody, 10);
  const linkedin = profiles.find((profile) => profile.name === 'LinkedIn');
  if (linkedin) {
    doc.font('bold').fontSize(11).fillColor(colors.accent).text(t.linkedin, margin, doc.y, { link: linkedin.url, underline: false });
    doc.moveDown(0.6);
  }
  linkLine(t.online, [
    { label: lang === 'en' ? 'Website' : 'Site', url: absoluteUrl(`/${lang}/`) },
    ...profiles.filter((profile) => profile.name !== 'LinkedIn').map((profile) => ({ label: profile.name, url: profile.url })),
  ]);

  // Footer on every page ---------------------------------------------------------
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const footerY = doc.page.height - margin + 6;
    doc.page.margins.bottom = 0;
    doc.font('medium').fontSize(7.4).fillColor(colors.muted).text(`ERWAN LE TUTOUR · ${t.kit.toUpperCase()}`, margin, footerY, { characterSpacing: 1, lineBreak: false });
    doc.font('regular').fontSize(7.4);
    const right = `${t.footer}${sep}${speakingUrl.replace('https://', '')}   ${i + 1}/${range.count}`;
    const rightX = margin + width - doc.widthOfString(right);
    doc.fillColor(colors.muted).text(`${t.footer}${sep}`, rightX, footerY, { continued: true, lineBreak: false });
    doc.fillColor(colors.accent).text(speakingUrl.replace('https://', ''), { link: speakingUrl, continued: true, lineBreak: false });
    doc.fillColor(colors.muted).text(`   ${i + 1}/${range.count}`, { link: null, lineBreak: false });
  }

  doc.end();
  return done;
}
