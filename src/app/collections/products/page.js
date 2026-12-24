import ShopCatalog from "@/components/ShopCatalog";
import TrustStrip from "@/components/TrustStrip";
import { products } from "@/data/products";

export const metadata = {
  title: "Shop MOREVA",
  description: "Nature, made part of your everyday. Moringa leaf powder, tablets and bundles from MOREVA's own farm.",
  alternates: { canonical: "/collections/products" },
};

export default function Shop() {
  return (
    <>
      <section className="wrap shop-page">
        <header className="shop-page-head">
          <h1>Shop MOREVA</h1>
          <p className="lead">Nature, made part of your everyday.</p>
        </header>
        <ShopCatalog products={products} />
      </section>
      <TrustStrip />
    </>
  );
}
