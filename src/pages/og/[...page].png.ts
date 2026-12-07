import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { SITE } from '../../consts';
import { ogCards, ogSlug, type OgCard } from '../../data/og';

export const getStaticPaths = (() =>
  [...ogCards].map(([path, card]) => ({ params: { page: ogSlug(path) }, props: { card } }))) satisfies GetStaticPaths;

const require = createRequire(import.meta.url);
const fontFile = (weight: number) =>
  readFile(require.resolve(`@fontsource/space-grotesk/files/space-grotesk-latin-${weight}-normal.woff`));
const fonts = Promise.all([fontFile(500), fontFile(700)]);

// Same palette as the light theme and the hand-made /og-image.svg.
const colors = { bg: '#f7f4ed', ink: '#1b1d21', soft: '#474c54', muted: '#6c726d', accent: '#1f5f4a', line: '#dcd5c7' };

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | false | undefined)[]): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.filter(Boolean) },
});

function card({ lang, eyebrow, title, subtitle, tags }: OgCard): Node {
  const titleSize = title.length > 48 ? 64 : title.length > 28 ? 76 : 96;
  return h(
    'div',
    { width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', padding: '56px 64px', background: colors.bg, color: colors.ink, fontFamily: 'Space Grotesk' },
    h(
      'div',
      { alignItems: 'center', gap: 14 },
      h('div', { width: 44, height: 44, borderRadius: 9, background: colors.ink, color: colors.bg, alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700 }, 'EL'),
      h('div', { fontSize: 18, fontWeight: 700, letterSpacing: 1.5 }, 'ERWAN LE TUTOUR'),
    ),
    h(
      'div',
      { flexDirection: 'column', flex: 1, minHeight: 0, justifyContent: 'center' },
      h('div', { fontSize: 22, fontWeight: 500, letterSpacing: 4, textTransform: 'uppercase', color: colors.accent, marginBottom: 18 }, eyebrow),
      h('div', { fontSize: titleSize, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05, maxWidth: 1000 }, title),
      subtitle && h('div', { fontSize: 26, lineHeight: 1.4, color: colors.soft, marginTop: 24, maxWidth: 980 }, subtitle.length > 170 ? `${subtitle.slice(0, 168).replace(/[\s,;:]+\S*$/, '')}…` : subtitle),
      tags && tags.length > 0 &&
        h('div', { gap: 10, marginTop: 26 }, ...tags.map((tag) => h('div', { fontSize: 18, padding: '6px 14px', border: `1.5px solid ${colors.line}`, borderRadius: 100, color: colors.soft }, tag))),
    ),
    h(
      'div',
      { justifyContent: 'space-between', borderTop: `1.5px solid ${colors.line}`, paddingTop: 22, fontSize: 18, color: colors.muted },
      h('div', {}, `${SITE.url.replace('https://', '')}${SITE.base}`),
      h('div', {}, SITE.tagline[lang]),
    ),
  );
}

export const GET: APIRoute = async ({ props }) => {
  const [regular, bold] = await fonts;
  const svg = await satori(card(props.card as OgCard) as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Space Grotesk', data: regular, weight: 500, style: 'normal' },
      { name: 'Space Grotesk', data: bold, weight: 700, style: 'normal' },
    ],
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
