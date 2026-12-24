import ProductCard from "./ProductCard";

export default function ProductCollection({
  id = "shop",
  heading = "Shop MOREVA",
  singles = [],
  bundles = [],
}) {
  return (
    <section className="wrap section shop-section" id={id}>
      <header className="sec-head">
        <h2>{heading}</h2>
      </header>

      {singles.length > 0 && (
        <div className="cards">
          {singles.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      )}

      {bundles.length > 0 && (
        <>
          <h3 className="sub-heading">Bundles</h3>
          <div className="cards">
            {bundles.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
