import Image from "next/image";
import Link from "next/link";
import { PACKS, rupees } from "@/data/products";
import AddToCart from "./AddToCart";

export function Packs({ product, eager = false }) {
  return (
    <div className={`packs packs-${product.packs.length}`}>
      {product.packs.map((name, i) => (
        <Image
          key={i}
          src={PACKS[name].src}
          width={PACKS[name].width}
          height={PACKS[name].height}
          sizes="(max-width: 559px) 118px, (max-width: 999px) 45vw, 320px"
          alt={product.packs.indexOf(name) === i ? PACKS[name].alt : ""}
          priority={eager}
          loading={eager ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product: p }) {
  return (
    <article className="card">
      <Link
        href={`/products/${p.handle}`}
        prefetch
        className="card-tile"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Packs product={p} />
      </Link>
      <div className="card-body">
        <div className="card-head">
          <h3>
            <Link href={`/products/${p.handle}`} prefetch>
              {p.name}
            </Link>
          </h3>
          <p className="card-size">{p.size}</p>
        </div>
        <p className="card-line">{p.line}</p>
      </div>
      <div className="card-buy">
        <strong>{rupees(p.price)}</strong>
        <AddToCart product={p} showIcon />
      </div>
    </article>
  );
}
