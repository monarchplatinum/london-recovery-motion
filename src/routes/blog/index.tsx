import { seoMeta, canonical } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageParts";
import { PostCard } from "@/components/sections/BlogParts";
import { ContactSection } from "@/components/sections/ContactSection";
import { breadcrumbSchema } from "@/components/layout/Breadcrumbs";
import { posts, postPath } from "@/content/posts";
import { absoluteUrl } from "@/config/site";

const path = "/blog";
const title = "Car Recovery Advice for London Drivers | MPG Recovery";
const description =
  "Plain advice from a London recovery firm: what to do when a car won't start, breaks down or needs moving, and when it is time to call for help.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: seoMeta({ title, description, path }),
    links: canonical(path),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "MPG Recovery advice",
          url: absoluteUrl(path),
          publisher: { "@id": absoluteUrl("/#organization") },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(postPath(p.slug)),
            datePublished: p.published,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema([{ name: "Advice", path }])),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <PageHero
        eyebrow="Advice"
        title="Advice for London Drivers"
        intro="What to check, what to avoid and when to call, written by the people who turn up when a car has stopped."
        crumbs={[{ label: "Advice" }]}
      />

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-5 sm:grid-cols-2">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
