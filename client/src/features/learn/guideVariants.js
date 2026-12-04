// Guides that come in age variants. The first option is the one shown in the
// Learn list; the others are reachable only through the in-guide age toggle.
export const VARIANT_GROUPS = [
  {
    question: 'Who is choking?',
    caption: 'The steps are different for babies.',
    options: [
      { slug: 'choking', label: 'Adult or child over 1' },
      { slug: 'choking-baby', label: 'Baby under 1' },
    ],
  },
];

// Slugs to hide from the Learn list (every non-primary variant).
export const HIDDEN_FROM_LEARN = new Set(
  VARIANT_GROUPS.flatMap((g) => g.options.slice(1).map((o) => o.slug))
);

// The variant group a slug belongs to, or null if it has no variants.
export function variantGroupFor(slug) {
  return VARIANT_GROUPS.find((g) => g.options.some((o) => o.slug === slug)) ?? null;
}
