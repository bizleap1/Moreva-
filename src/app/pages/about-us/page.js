import Link from "next/link";
import { site } from "@/data/site";

export const metadata = {
  title: "Our Story",
  description:
    "Rooted in Nature. Driven by Purpose. The mother-daughter founders behind MOREVA in Vidisha, Madhya Pradesh.",
  alternates: { canonical: "/pages/about-us" },
};

const journey = [
  {
    step: "01",
    title: "Own-Farm Cultivation",
    text: "All moringa is grown on our family farm in Vidisha, Madhya Pradesh.",
  },
  {
    step: "02",
    title: "Harvest & Washing",
    text: "Fresh leaves are picked and washed right where they grow.",
  },
  {
    step: "03",
    title: "Solar Tunnel Drying",
    text: "Warm moving air inside our solar tunnel gently removes moisture.",
  },
  {
    step: "04",
    title: "In-House Milling & Packing",
    text: "Every pouch and bottle is milled, pressed, and packed in our own unit.",
  },
];

export default function About() {
  return (
    <>
      <section className="wrap inner-page">
        <header className="inner-head">
          <h1>Rooted in Nature. Driven by Purpose.</h1>
          <p className="lead">
            MOREVA is a mother-and-daughter partnership
            {site.founders && ` between ${site.founders}`}, by {site.company}.
          </p>
        </header>

        <div className="story-page-intro">
          <div className="story-page-copy prose">
            <h2>Two generations on one farm</h2>
            <p>
              We oversee every stage ourselves—from the moringa trees in Vidisha to
              sorting, milling, pressing tablets, and sealing every pack in our own unit.
            </p>
            <h2>Our inspiration</h2>
            <p>
              Our mentor, Mr. Rameshchandra L. Joshi (M.Sc. Experimental Biology, 1971),
              served in the Public Health Department until 2006 before turning to medicinal
              plants and guiding our approach to honest cultivation.
            </p>
            <div className="story-page-cta">
              <Link className="button inner-primary-btn" href="/collections/products">
                Explore Products
              </Link>
            </div>
          </div>

          <figure className="story-page-portrait">
            <img
              src="/images/founders.webp"
              alt="The mother and daughter who run MOREVA on their moringa farm"
              width="1148"
              height="862"
            />
          </figure>
        </div>
      </section>

      <section className="pale story-journey-band">
        <div className="wrap section">
          <header className="sec-head">
            <h2>Farm to Product</h2>
          </header>
          <ol className="story-journey-grid">
            {journey.map((item) => (
              <li key={item.step}>
                <span className="story-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section">
        <div className="story-page-gallery">
          <figure>
            <img
              src="/images/farm.webp"
              alt="Rows of moringa trees on the MOREVA farm in Vidisha"
              width="1788"
              height="1340"
              loading="lazy"
            />
            <figcaption>Our moringa farm in Vidisha, Madhya Pradesh.</figcaption>
          </figure>
          <figure>
            <img
              src="/images/dryer.webp"
              alt="Moringa leaves spread across the MOREVA solar tunnel dryer"
              width="1788"
              height="1340"
              loading="lazy"
            />
            <figcaption>Solar tunnel drying on the farm.</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
