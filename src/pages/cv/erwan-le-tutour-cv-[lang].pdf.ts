import type { APIRoute, GetStaticPaths } from 'astro';
import { cvLangs, renderCv } from '../../data/cv';
import type { Lang } from '../../data/types';

export const getStaticPaths = (() => cvLangs.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const pdf = await renderCv(params.lang as Lang);
  return new Response(new Uint8Array(pdf), { headers: { 'Content-Type': 'application/pdf' } });
};
