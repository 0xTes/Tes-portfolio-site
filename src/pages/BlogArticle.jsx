import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import ArticleTemplate from "../components/ArticleTemplate";
import CanonicalArticleTemplate from "../components/CanonicalArticleTemplate";
import Newsletter from "../components/Newsletter";
import PageShell from "../components/PageShell";
import Seo from "../components/Seo";
import { articles } from "../content/articles";
import { BLOG_CONTENT_STATUS, getBlogArticleBySlug } from "../lib/blog-content";

const statusCopy = {
  [BLOG_CONTENT_STATUS.EMPTY]: {
    title: "No articles published yet",
    description: "Please check back soon for the latest Teslim Digital insights.",
  },
  [BLOG_CONTENT_STATUS.UNAVAILABLE]: {
    title: "This article is temporarily unavailable",
    description: "We could not load the latest articles right now. Please try again shortly.",
  },
  [BLOG_CONTENT_STATUS.INVALID]: {
    title: "This article is being prepared",
    description: "The published article could not be displayed yet. Please check back soon.",
  },
  [BLOG_CONTENT_STATUS.NOT_FOUND]: {
    title: "Article not found",
    description: "This article may have been moved or is no longer available.",
  },
};

export default function BlogArticle() {
  const { slug = "" } = useParams();
  const [result, setResult] = useState({ status: "loading", article: null });

  useEffect(() => {
    let active = true;
    setResult({ status: "loading", article: null });

    getBlogArticleBySlug(slug)
      .then((articleResult) => {
        if (!active) return;

        if (articleResult.status !== BLOG_CONTENT_STATUS.READY) {
          const legacyArticle = articles.find((candidate) => candidate.slug === slug);

          if (legacyArticle) {
            setResult({
              status: BLOG_CONTENT_STATUS.READY,
              article: legacyArticle,
              source: "legacy",
            });
            return;
          }
        }

        setResult(articleResult);
      })
      .catch(() => {
        if (active) {
          setResult({ status: BLOG_CONTENT_STATUS.UNAVAILABLE, article: null });
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (result.status === BLOG_CONTENT_STATUS.READY && result.article) {
    const article = result.article;
    const isLegacyArticle = result.source === "legacy";
    const title = isLegacyArticle ? article.title : article.identity.title;
    const description = isLegacyArticle ? article.description : article.identity.description;
    const articleSlug = isLegacyArticle ? article.slug : article.identity.slug;

    return (
      <>
        <Seo
          title={`${title} | Teslim Digital`}
          description={description}
          path={`/blog/${articleSlug}`}
          type="article"
        />
        <PageShell>
          {result.source === "legacy" ? (
            <ArticleTemplate article={article} />
          ) : (
            <CanonicalArticleTemplate article={article} />
          )}
          <Newsletter />
        </PageShell>
      </>
    );
  }

  const copy = statusCopy[result.status] || {
    title: "Loading article",
    description: "Finding the latest Teslim Digital insight.",
  };

  return (
    <>
      <Seo
        title={`${copy.title} | Teslim Digital`}
        description={copy.description}
        path={`/blog/${slug}`}
      />
      <PageShell>
        <section
          className="section py-20 md:py-28"
          aria-labelledby="article-status-heading"
          aria-live="polite"
          aria-busy={result.status === "loading"}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            Insights
          </p>
          <h1
            id="article-status-heading"
            className="mt-6 max-w-3xl text-4xl font-semibold leading-tight text-slate-900 md:text-6xl"
          >
            {copy.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            {copy.description}
          </p>
          <Link to="/blog" className="button-primary mt-8">
            View all articles
          </Link>
        </section>
        <Newsletter />
      </PageShell>
    </>
  );
}
