import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { parsePost } from '../src/base/postContent.js';

const origin = 'https://www.system-pro.tech';
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const contentDirectory = new URL('../src/content/posts/', import.meta.url);
let count = 0;
const posts = [];

function pageMetadata({ title, description, canonical, type = 'website' }) {
  const fields = [
    [/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)} | SystemPro Tech</title>`],
    [/(<meta name="description" content=")[^"]*/, `$1${escapeHtml(description)}`],
    [/(<link rel="canonical" href=")[^"]*/, `$1${canonical}`],
    [/(<meta property="og:title" content=")[^"]*/, `$1${escapeHtml(title)}`],
    [/(<meta property="og:description" content=")[^"]*/, `$1${escapeHtml(description)}`],
    [/(<meta property="og:url" content=")[^"]*/, `$1${canonical}`],
    [/(<meta property="og:type" content=")[^"]*/, `$1${type}`],
    [/(<meta name="twitter:title" content=")[^"]*/, `$1${escapeHtml(title)}`],
    [/(<meta name="twitter:description" content=")[^"]*/, `$1${escapeHtml(description)}`],
  ];
  return fields.reduce((html, [pattern, replacement]) => (
    html.replace(pattern, (...args) => replacement.replace('$1', args[1] || ''))
  ), template);
}

for (const file of await readdir(contentDirectory)) {
  if (!file.endsWith('.md')) continue;
  const post = parsePost(await readFile(new URL(file, contentDirectory), 'utf8'), file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) throw new Error(`Invalid post slug: ${post.slug}`);
  posts.push(post);
  const canonical = `${origin}/posts/${post.slug}`;
  let html = pageMetadata({ title: post.title, description: post.excerpt, canonical, type: 'article' });
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: canonical,
    mainEntityOfPage: canonical,
    image: `${origin}/social-preview.jpg`,
    author: { '@type': 'Person', name: 'Zoran Panev', url: `${origin}/founder` },
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
  };
  html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(article).replace(/</g, '\\u003c')}</script>\n</head>`);
  const directory = new URL(`../dist/posts/${post.slug}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
  count += 1;
}

const librarySchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Posts Library',
  url: `${origin}/posts`,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: posts.sort((a, b) => a.order - b.order).map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.title,
      url: `${origin}/posts/${post.slug}`,
    })),
  },
};
const libraryHtml = pageMetadata({
  title: 'Posts Library',
  description: 'Explore practical articles on AI agents, startup delivery, software architecture, and modernization. Search the library or browse by topic.',
  canonical: `${origin}/posts`,
}).replace('</head>', `  <script type="application/ld+json">${JSON.stringify(librarySchema).replace(/</g, '\\u003c')}</script>\n</head>`);
await writeFile(new URL('../dist/posts/index.html', import.meta.url), libraryHtml);

console.log(`Generated HTML metadata for the posts library and ${count} article routes.`);
