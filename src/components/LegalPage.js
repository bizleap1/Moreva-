import Link from "next/link";
import { site } from "@/data/site";

export default function LegalPage({ title, summary, sections = [] }) {
  return (
    <article className="wrap inner-page narrow">
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>

      <header className="inner-head">
        <h1>{title}</h1>
        {summary && <p className="lead">{summary}</p>}
      </header>

      <div className="prose legal-body">
        {sections.map((sec) => (
          <section key={sec.heading}>
            <h2>{sec.heading}</h2>
            <p>{sec.body}</p>
          </section>
        ))}

        <section>
          <h2>Business &amp; Contact Information</h2>
          <p>
            {site.company}
            <br />
            {site.address}
            <br />
            Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone:{" "}
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            FSSAI Lic. No. {site.fssai}
          </p>
        </section>
      </div>
    </article>
  );
}
