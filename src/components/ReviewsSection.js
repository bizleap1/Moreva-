import { reviews as defaultReviews } from "@/data/reviews";

function StarIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m12 2.5 2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.06 1.11-6.46-4.7-4.58 6.49-.94L12 2.5Z" />
    </svg>
  );
}

export default function ReviewsSection({ data = defaultReviews }) {
  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  return (
    <section className="forest reviews-section" aria-labelledby="reviews-heading">
      <div className="wrap section">
        <header className="sec-head reviews-head">
          <h2 id="reviews-heading">Trusted by Our Community</h2>
        </header>

        <div className="split reviews-layout">
          <div className="score">
            <strong>{data.rating.toFixed(1)}</strong>
            <div className="reviews-stars" aria-label={`${data.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p>out of 5, from {data.total} verified customers</p>
          </div>

          <div className="quotes" role="region" aria-label="Customer reviews">
            {data.items.map((item) => (
              <blockquote key={item.id}>
                <p>{item.quote}</p>
                <cite>
                  {item.author}
                  {item.product ? `, ${item.product}` : ""}
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
