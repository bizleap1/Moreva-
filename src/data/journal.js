export const journalCategories = [
  { key: "Moringa", label: "Moringa" },
  { key: "Wellness", label: "Wellness" },
  { key: "Recipes", label: "Recipes" },
];

export const journalArticles = [
  {
    slug: "what-is-moringa-powder",
    category: "Moringa",
    title: "What is Moringa Powder?",
    excerpt:
      "Single-ingredient Moringa oleifera leaf, solar-dried on our Vidisha farm and milled fine for everyday kitchens.",
    readTime: "2 min read",
    image: {
      src: "/images/powder-bowl.webp",
      width: 860,
      height: 862,
      alt: "Bright green moringa powder in a wooden bowl with a fresh sprig beside it",
    },
    sections: [
      {
        heading: "One ingredient, nothing added",
        body: "MOREVA Moringa Powder is made solely from dried, milled Moringa oleifera leaves. Nothing else is added or blended.",
      },
      {
        heading: "Solar-dried on the farm",
        body: "Leaves are harvested and washed on our farm in Vidisha, Madhya Pradesh, then dried in a solar tunnel dryer where warm moving air carries moisture away.",
      },
      {
        heading: "Taste and texture",
        body: "The flavour is mild and earthy, a little like spinach, and the powder stirs easily into curd, chaas, dal, soups, smoothies, or dough.",
      },
    ],
  },
  {
    slug: "three-easy-ways-to-begin",
    category: "Wellness",
    title: "Three Easy Ways to Begin",
    excerpt:
      "Simple daily ways to include half a teaspoon of moringa powder or a tablet with meals.",
    readTime: "2 min read",
    image: {
      src: "/images/farm.webp",
      width: 1788,
      height: 1340,
      alt: "Founders walking between rows of moringa trees on the MOREVA farm",
    },
    sections: [
      {
        heading: "In warm water",
        body: "Stir half a teaspoon into 50 to 75 ml of lukewarm water.",
      },
      {
        heading: "In a smoothie",
        body: "Blend half a teaspoon into the smoothie you already like.",
      },
      {
        heading: "With a meal",
        body: "Mix a pinch or a small spoonful into rice, dal, curd, or chaas. If you prefer tablets, take one with water after meals, following the directions on your pack.",
      },
    ],
  },
  {
    slug: "moringa-paratha",
    category: "Recipes",
    title: "Tonight, Try It in a Paratha",
    excerpt: "Makes 4. One teaspoon of moringa powder is all it takes.",
    readTime: "3 min read",
    image: {
      src: "/images/dryer.webp",
      width: 1788,
      height: 1340,
      alt: "Fresh moringa leaves drying inside the MOREVA solar tunnel dryer",
    },
    sections: [
      {
        heading: "Ingredients",
        body: "1 cup atta, 1 teaspoon MOREVA Moringa Powder, salt to taste, ¼ teaspoon ajwain if you like it, water, and ghee or oil for cooking.",
      },
      {
        heading: "Method",
        body: "1. Mix the dry ingredients, then add water little by little and knead a soft dough. 2. Cover and rest for 15 minutes. 3. Divide into 4 and roll each one out. 4. Cook on a hot tawa until both sides have golden spots. Brush with ghee and serve with curd.",
      },
    ],
  },
];

export const getJournalArticle = (slug) =>
  journalArticles.find((a) => a.slug === slug);
