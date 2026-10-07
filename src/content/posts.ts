import carWontStartImg from "@/assets/night-dusk-wide.webp";

/**
 * Blog posts, newest first. Each post is its own route under
 * src/routes/blog/; this list feeds the /blog index, the "more advice"
 * links under each post and the sitemap.
 *
 * Facts in posts follow the same rule as the rest of the site: only what is
 * in CLAUDE.md's verified list. No prices, no blanket response times.
 */
export type Post = {
  slug: string;
  /** Card and breadcrumb title. */
  title: string;
  /** One or two sentences for the /blog card. */
  excerpt: string;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  updated?: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const posts: Post[] = [
  {
    slug: "car-wont-start",
    title: "Car Won't Start? What to Check Before You Call for Help",
    excerpt:
      "Clicking, slow cranking or nothing at all: what each sign usually points to, the checks you can make safely, and when a jump start will not help.",
    published: "2026-10-07",
    image: {
      src: carWontStartImg,
      alt: "A white saloon strapped onto the MPG Recovery tilt-and-slide truck at dusk",
      width: 1242,
      height: 900,
    },
  },
];

export function postPath(slug: string) {
  return `/blog/${slug}`;
}

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown post: ${slug}`);
  return post;
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  });
}
