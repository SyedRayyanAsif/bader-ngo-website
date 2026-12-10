import { marked } from 'marked';

// Every file in src/content/blog named <slug>.<lang>.md is a post (lang is en or tr).
const files = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true });

function parse(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw.trim());
  const meta = {};
  const body = m ? m[2] : raw;
  if (m) {
    m[1].split(/\r?\n/).forEach((line) => {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    });
  }
  return { meta, body };
}

const ALL = Object.entries(files).map(([path, raw]) => {
  const [, slug, lang] = /([^/]+)\.(en|tr)\.md$/.exec(path) || [];
  const { meta, body } = parse(raw);
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug, lang, title: meta.title || slug, date: meta.date || '1970-01-01', excerpt: meta.excerpt || '',
    image: meta.image || '', draft: meta.draft === 'true', minutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(body),
  };
}).filter((p) => p.slug);

const today = () => new Date().toISOString().slice(0, 10);

/** Published posts for a language, newest first. Drafts and future-dated posts stay hidden until their date. */
export function getPosts(lang) {
  return ALL.filter((p) => p.lang === lang && !p.draft && p.date <= today()).sort((a, b) => b.date.localeCompare(a.date));
}
export function getPost(lang, slug) {
  return getPosts(lang).find((p) => p.slug === slug) || null;
}
export function hasPost(lang, slug) {
  return !!getPost(lang, slug);
}
