import { Link, useSearchParams } from 'react-router-dom';
import { getPosts } from '../base/posts';
import Seo from '../components/Seo';
import './PostsLibraryPage.css';

const posts = getPosts();
const topics = [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b));
const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

const PostsLibraryPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const requestedTopic = (searchParams.get('tag') || '').trim();
  const topic = topics.find((value) => value.toLowerCase() === requestedTopic.toLowerCase()) || requestedTopic;
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const filteredPosts = posts.filter((post) => {
    const matchesTopic = !topic || post.tags.includes(topic);
    const text = `${post.title} ${post.excerpt} ${post.content} ${post.tags.join(' ')}`.toLowerCase();
    return matchesTopic && terms.every((term) => text.includes(term));
  });
  const hasFilters = Boolean(query || topic);

  function updateFilter(name, value) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set(name, value);
      else next.delete(name);
      return next;
    }, { replace: name === 'q' });
  }

  function clearFilters() {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.delete('q');
      next.delete('tag');
      return next;
    });
  }

  return (
    <main className="posts-library">
      <Seo
        title="Posts Library | SystemPro Tech"
        description="Explore practical articles on AI agents, startup delivery, software architecture, and modernization. Search the library or browse by topic."
        canonical="https://www.system-pro.tech/posts"
      />
      <Link to="/" className="text-link">← Back to portfolio</Link>

      <header className="library-header">
        <p className="section-kicker">Engineering notes / Zoran Panev</p>
        <h1>Posts Library</h1>
        <p>Practical ideas for building, modernizing, and delivering software. Explore AI agents, architecture, and the business decisions behind the technology.</p>
      </header>

      <div className="library-filters" role="search" aria-label="Search and filter articles">
        <label htmlFor="post-search">
          Search articles
          <input
            id="post-search"
            type="search"
            value={query}
            onChange={(event) => updateFilter('q', event.target.value)}
            placeholder="Search titles, summaries, and article text…"
            aria-controls="library-results"
          />
        </label>
        <label htmlFor="post-topic">
          Topic
          <select
            id="post-topic"
            value={topic}
            onChange={(event) => updateFilter('tag', event.target.value)}
            aria-controls="library-results"
          >
            <option value="">All topics</option>
            {topic && !topics.includes(topic) && <option value={topic}>{topic} (unknown topic)</option>}
            {topics.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      </div>

      <div className="library-results-header">
        <p role="status" aria-live="polite" aria-atomic="true">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
          {hasFilters ? ` matching your filters · ${posts.length} total` : ' to explore'}
        </p>
        {hasFilters && <button type="button" className="library-clear" onClick={clearFilters}>Clear filters</button>}
      </div>

      <div id="library-results" className="library-grid">
        {filteredPosts.map((post) => (
          <article key={post.id} className="library-article">
            <Link
              to={`/posts/${post.slug}`}
              state={{ librarySearch: searchParams.toString() }}
              className="library-card"
            >
              <div className="library-card-meta">
                <span>{post.readingMinutes} min read</span>
                {post.publishedAt && <time dateTime={post.publishedAt}>{dateFormatter.format(new Date(`${post.publishedAt}T00:00:00Z`))}</time>}
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="library-tags" aria-label="Topics">
                {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <span className="library-read">Read article <span aria-hidden="true">→</span></span>
            </Link>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="library-empty">
          <h2>No articles match these filters</h2>
          <p>Try a broader search or choose another topic.</p>
          <button type="button" onClick={clearFilters}>Show all articles</button>
        </div>
      )}
    </main>
  );
};

export default PostsLibraryPage;
