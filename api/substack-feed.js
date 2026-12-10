import process from "node:process";

const DEFAULT_SUBSTACK_FEED_URL = "https://teslimdigital.substack.com/feed";
const ALLOWED_FEED_HOST = "teslimdigital.substack.com";

function getFeedUrl() {
  const configuredUrl = process.env.SUBSTACK_RSS_URL || DEFAULT_SUBSTACK_FEED_URL;
  const url = new URL(configuredUrl);

  if (url.protocol !== "https:" || url.hostname !== ALLOWED_FEED_HOST || url.pathname !== "/feed") {
    throw new Error("The configured Substack RSS URL is invalid.");
  }

  return url.toString();
}

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  let feedUrl;

  try {
    feedUrl = getFeedUrl();
  } catch {
    response.setHeader("Cache-Control", "no-store");
    return response.status(500).json({ error: "The article feed is not configured correctly." });
  }

  try {
    const feedResponse = await fetch(feedUrl, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(8000),
    });

    if (!feedResponse.ok) {
      response.setHeader("Cache-Control", "no-store");
      return response.status(502).json({ error: "The article feed is temporarily unavailable." });
    }

    const xml = await feedResponse.text();

    response.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
    response.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=900");
    response.setHeader("X-Content-Type-Options", "nosniff");
    return response.status(200).send(xml);
  } catch {
    response.setHeader("Cache-Control", "no-store");
    return response.status(502).json({ error: "The article feed is temporarily unavailable." });
  }
}
