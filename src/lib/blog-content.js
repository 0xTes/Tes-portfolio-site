import { validateArticle } from "../domain/content/index.js";
import { createSubstackRssMapper } from "../mappers/substack-rss.mapper.js";
import { createSubstackRssProvider } from "../providers/substack-rss.provider.js";

export const BLOG_CONTENT_STATUS = Object.freeze({
  READY: "ready",
  EMPTY: "empty",
  UNAVAILABLE: "unavailable",
  INVALID: "invalid",
  NOT_FOUND: "not-found",
});

const RETRY_DELAY_MS = 1000;

function createResult(status, articles = []) {
  return Object.freeze({ status, articles: Object.freeze(articles) });
}

function createArticleResult(status, article = null) {
  return Object.freeze({ status, article });
}

function sortByPublicationDate(articles) {
  return [...articles].sort(
    (first, second) =>
      Date.parse(second.publication.publishedAt) -
      Date.parse(first.publication.publishedAt),
  );
}

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Coordinates the provider, mapper, and canonical validator for the Blog UI.
 * React receives only the resulting status and valid canonical Articles.
 *
 * @param {{
 *   provider: import("../domain/content/provider.interface.js").ContentProvider,
 *   mapper: import("../domain/content/mapper.interface.js").ContentMapper,
 *   validate?: typeof validateArticle
 * }} dependencies
 */
export function createBlogContentAccess({
  provider,
  mapper,
  validate = validateArticle,
}) {
  return Object.freeze({
    async getArticles() {
      let providerArticles;

      try {
        providerArticles = await provider.fetchArticles();
      } catch (error) {
        return createResult(
          error?.code === "invalid-feed" ? BLOG_CONTENT_STATUS.INVALID : BLOG_CONTENT_STATUS.UNAVAILABLE,
        );
      }

      if (!Array.isArray(providerArticles)) {
        return createResult(BLOG_CONTENT_STATUS.INVALID);
      }

      if (providerArticles.length === 0) {
        return createResult(BLOG_CONTENT_STATUS.EMPTY);
      }

      const articles = providerArticles.flatMap((providerArticle) => {
        try {
          const article = mapper.mapArticle(providerArticle);
          return validate(article).valid ? [article] : [];
        } catch {
          return [];
        }
      });

      return articles.length > 0
        ? createResult(BLOG_CONTENT_STATUS.READY, sortByPublicationDate(articles))
        : createResult(BLOG_CONTENT_STATUS.INVALID);
    },

    async getArticleBySlug(slug) {
      let providerArticle;

      try {
        providerArticle = await provider.fetchArticleBySlug(slug);
      } catch (error) {
        return createArticleResult(
          error?.code === "invalid-feed"
            ? BLOG_CONTENT_STATUS.INVALID
            : BLOG_CONTENT_STATUS.UNAVAILABLE,
        );
      }

      if (!providerArticle) {
        return createArticleResult(BLOG_CONTENT_STATUS.NOT_FOUND);
      }

      try {
        const article = mapper.mapArticle(providerArticle);

        return validate(article).valid
          ? createArticleResult(BLOG_CONTENT_STATUS.READY, article)
          : createArticleResult(BLOG_CONTENT_STATUS.INVALID);
      } catch {
        return createArticleResult(BLOG_CONTENT_STATUS.INVALID);
      }
    },
  });
}

const provider = createSubstackRssProvider();
const mapper = createSubstackRssMapper();
const blogContentAccess = createBlogContentAccess({ provider, mapper });

let articlesRequest;
const articleRequests = new Map();

async function fetchArticlesWithRetry() {
  const firstResult = await blogContentAccess.getArticles();

  if (firstResult.status !== BLOG_CONTENT_STATUS.UNAVAILABLE) {
    return firstResult;
  }

  await wait(RETRY_DELAY_MS);
  return blogContentAccess.getArticles();
}

/**
 * Gets the current blog listing data. The in-flight/result promise is shared
 * so development Strict Mode and route revisits do not refetch the RSS feed.
 * A transient failure is retried once after a short delay.
 */
export function getBlogArticles() {
  if (!articlesRequest) {
    articlesRequest = fetchArticlesWithRetry().then(
      (result) => {
        if (result.status === BLOG_CONTENT_STATUS.UNAVAILABLE) {
          articlesRequest = undefined;
        }

        return result;
      },
      (error) => {
        articlesRequest = undefined;
        throw error;
      },
    );
  }

  return articlesRequest;
}

/**
 * Gets a single canonical blog Article by slug.
 * The in-flight/result promise is shared per slug.
 */
export function getBlogArticleBySlug(slug) {
  if (!articleRequests.has(slug)) {
    const request = getBlogArticles().then((result) => {
      if (result.status !== BLOG_CONTENT_STATUS.READY) {
        return createArticleResult(result.status);
      }

      const article = result.articles.find((candidate) => candidate.identity.slug === slug);
      return article
        ? createArticleResult(BLOG_CONTENT_STATUS.READY, article)
        : createArticleResult(BLOG_CONTENT_STATUS.NOT_FOUND);
    });

    const trackedRequest = request.then(
      (result) => {
        if (result.status === BLOG_CONTENT_STATUS.UNAVAILABLE) {
          articleRequests.delete(slug);
        }

        return result;
      },
      (error) => {
        articleRequests.delete(slug);
        throw error;
      },
    );

    articleRequests.set(slug, trackedRequest);
  }

  return articleRequests.get(slug);
}
