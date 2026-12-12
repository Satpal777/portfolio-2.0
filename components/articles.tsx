import Image from 'next/image';
import { blog } from '@/data/links';
import { ArrowUpRight, Calendar } from 'lucide-react';
import articlesData from '@/data/articles.json';

interface Article {
    title: string;
    url: string;
    publishedAt: string;
    excerpt?: string;
    coverImage?: string;
}

const FEED_URL = process.env.RSS_FEED_URL || 'https://blogs.satpal.cloud/rss.xml';

function decodeEntities(s: string): string {
    return s
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&apos;/g, "'");
}

function parseRss(xml: string): Article[] {
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

    return items
        .map((item) => {
            const pick = (tag: string) => {
                const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
                return (m?.[1] ?? '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
            };

            const content = pick('content:encoded') || pick('description');
            const coverImage =
                item.match(/<enclosure[^>]+url="([^"]+)"/)?.[1] ||
                content.match(/<img[^>]+src="([^"]+)"/)?.[1];
            const text = decodeEntities(
                content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
            );

            return {
                title: decodeEntities(pick('title')),
                url: decodeEntities(pick('link')),
                publishedAt: pick('pubDate'),
                excerpt: text ? `${text.slice(0, 200)}` : undefined,
                coverImage: coverImage?.startsWith('https://cdn.hashnode.com/uploads/') ? decodeEntities(coverImage) : undefined,
            };
        })
        .filter((a) => a.title && /^https?:\/\//i.test(a.url));
}

// Fetched at build time and revalidated daily, so the homepage always shows
// the latest posts in prerendered (indexable) HTML. Falls back to the
// bundled snapshot if the feed is unreachable.
async function getArticles(): Promise<Article[]> {
    try {
        const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(5000), next: { revalidate: 86400 } });
        if (res.ok) {
            const fresh = parseRss(await res.text());
            if (fresh.length > 0) return fresh.slice(0, 5);
        }
    } catch {
        // fall through to the bundled snapshot
    }
    return articlesData.articles;
}

export async function Articles() {
    const articles = await getArticles();

    return (
        <section id="articles" className="section">
            <h2 className="section-title">Articles</h2>
            {!articles.length && <p className="text-sm text-muted">Check out my latest articles on my blog.</p>}
            <div className="divide-y">
                {articles.map((article) => (
                    <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer"
                        className="group flex flex-col gap-4 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-start">
                        {article.coverImage && (
                            <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border bg-surface sm:w-40">
                                <Image src={article.coverImage} alt="" fill sizes="(min-width: 640px) 160px, 95vw" className="object-cover" />
                            </div>
                        )}
                        <div className="min-w-0 flex-1">
                            <h3 className="mb-2 flex items-start justify-between gap-2 text-lg transition-colors group-hover:text-accent">
                                {article.title}
                                <ArrowUpRight className="mt-1 size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                            </h3>
                            {article.excerpt && <p className="mb-2 line-clamp-2 text-sm text-muted">{article.excerpt}</p>}
                            {Number.isFinite(Date.parse(article.publishedAt)) && (
                                <time dateTime={new Date(article.publishedAt).toISOString()} className="flex items-center gap-1.5 text-xs text-muted">
                                    <Calendar className="size-3.5" />
                                    {new Date(article.publishedAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric',
                                        timeZone: 'UTC',
                                    })}
                                </time>
                            )}
                        </div>
                    </a>
                ))}
            </div>
            <div className="mt-6 text-center">
                <a href={blog} target="_blank" rel="noopener noreferrer" className="action">
                    View all articles <ArrowUpRight className="size-4" />
                </a>
            </div>
        </section>
    );
}
