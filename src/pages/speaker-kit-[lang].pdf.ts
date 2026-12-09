import type { APIRoute, GetStaticPaths } from 'astro';
import { renderSpeakerKit, speakerKitLangs } from '../data/speaker-kit';
import type { Lang } from '../data/types';

export const getStaticPaths = (() => speakerKitLangs.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const pdf = await renderSpeakerKit(params.lang as Lang);
  return new Response(new Uint8Array(pdf), { headers: { 'Content-Type': 'application/pdf' } });
};
