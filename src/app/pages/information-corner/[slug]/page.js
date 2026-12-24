import Link from "next/link";
import { notFound } from "next/navigation";
import { getJournalArticle, journalArticles } from "@/data/journal";

export const dynamicParams = false;
export const generateStaticParams = () =>
  journalArticles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }) {
  const article = getJournalArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/pages/information-corner/${article.slug}` },
  };
}

export default async function JournalArticlePage({ params }) {
  const article = getJournalArticle((await params).slug);
  if (!article) notFound();

  return (
    <article className="wrap inner-page narrow">
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/pages/information-corner">Journal</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{article.title}</span>
      </nav>

      <header className="article-head">
        <p className="article-kicker">
          {article.category} · {article.readTime}
        </p>
        <h1>{article.title}</h1>
        <p className="lead">{article.excerpt}</p>
      </header>

      <figure className="article-hero-img">
        <img
          src={article.image.src}
          width={article.image.width}
          height={article.image.height}
          alt={article.image.alt}
        />
      </figure>

      <div className="prose article-body">
        {article.sections.map((sec) => (
          <section key={sec.heading}>
            <h2>{sec.heading}</h2>
            <p>{sec.body}</p>
          </section>
        ))}
      </div>

      <div className="article-actions">
        <Link href="/pages/information-corner" className="text-link">
          ← Back to Journal
        </Link>
        <Link href="/collections/products" className="button inner-primary-btn">
          Explore Products
        </Link>
      </div>
    </article>
  );
}
