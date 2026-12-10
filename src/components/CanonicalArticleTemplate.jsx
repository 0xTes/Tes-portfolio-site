import { Link } from "react-router-dom";

function formatDate(value) {
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) return null;

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(timestamp);
}

function ArticleBlock({ block }) {
  switch (block.type) {
    case "heading": {
      const Heading = block.level <= 2 ? "h2" : "h3";
      return <Heading key={block.id}>{block.text}</Heading>;
    }
    case "list": {
      const List = block.style === "ordered" ? "ol" : "ul";
      return (
        <List key={block.id}>
          {block.items.map((item, index) => <li key={`${block.id}-${index}`}>{item}</li>)}
        </List>
      );
    }
    case "quote":
      return <blockquote key={block.id}>{block.text}</blockquote>;
    case "image":
      return (
        <figure key={block.id}>
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "divider":
      return <hr key={block.id} />;
    case "embed":
      return (
        <p key={block.id}>
          <a href={block.url} target="_blank" rel="noopener noreferrer">
            {block.title || `View embedded content from ${block.provider}`}
          </a>
        </p>
      );
    case "code":
      return (
        <pre key={block.id}>
          <code className={`language-${block.language}`}>{block.code}</code>
        </pre>
      );
    case "callout":
      return (
        <aside key={block.id} className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
          {block.title && <h3>{block.title}</h3>}
          <p>{block.text}</p>
        </aside>
      );
    case "paragraph":
    default:
      return <p key={block.id}>{block.text}</p>;
  }
}

export default function CanonicalArticleTemplate({ article }) {
  const { identity, publication, author, taxonomy, media, content } = article;
  const date = formatDate(publication.publishedAt);

  return (
    <article className="section py-20 md:py-28">
      <header className="mx-auto min-w-0 max-w-3xl">
        <Link
          to="/blog"
          className="text-sm font-semibold text-teal-700 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          All insights
        </Link>
        {taxonomy.categories.length > 0 && (
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            {taxonomy.categories.join(" · ")}
          </p>
        )}
        <h1 className="mt-5 text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
          {identity.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          {identity.description}
        </p>
        <p className="mt-6 text-sm font-medium text-slate-600">
          {author.name}
          {date && <> <span aria-hidden="true">·</span> <time dateTime={publication.publishedAt}>{date}</time></>}
          {publication.readingTime !== null && <> <span aria-hidden="true">·</span> {publication.readingTime} min read</>}
        </p>
      </header>

      {media.featuredImage && (
        <figure className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[32px]">
          <img src={media.featuredImage} alt="" className="h-auto w-full" loading="eager" decoding="async" />
        </figure>
      )}

      <div className="article-copy mx-auto mt-16 max-w-[68ch] text-[1.0625rem] leading-8 text-slate-700 md:text-lg">
        {content.map((block) => <ArticleBlock key={block.id} block={block} />)}
      </div>
    </article>
  );
}
