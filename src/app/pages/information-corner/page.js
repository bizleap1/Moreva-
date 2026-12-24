import JournalClient from "@/components/JournalClient";
import Recipe from "@/components/Recipe";
import { journalArticles, journalCategories } from "@/data/journal";

export const metadata = {
  title: "The Moreva Journal",
  description: "Verified guides, everyday wellness notes, and recipes with MOREVA moringa.",
  alternates: { canonical: "/pages/information-corner" },
};

export default function Journal() {
  return (
    <div className="wrap inner-page">
      <header className="inner-head">
        <h1>The Moreva Journal</h1>
        <p className="lead">
          Verified notes on moringa, everyday routines, and simple kitchen recipes.
        </p>
      </header>

      <JournalClient articles={journalArticles} categories={journalCategories} />

      <section className="journal-recipe-wrap" aria-label="Featured recipe">
        <Recipe />
      </section>
    </div>
  );
}
