import { parsePost } from './postContent';

const markdownFiles = import.meta.glob('../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const posts = Object.entries(markdownFiles)
  .map(([path, source]) => parsePost(source, path))
  .sort((firstPost, secondPost) => firstPost.order - secondPost.order);

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}

export function getPosts() {
  return posts;
}
