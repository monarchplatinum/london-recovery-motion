import { Link } from "@tanstack/react-router";
import { formatPostDate, postPath, posts, type Post } from "@/content/posts";

/** "By MPG Recovery · 7 October 2026", shown at the top of each post. */
export function PostByline({ post }: { post: Post }) {
  return (
    <p className="text-sm text-muted-foreground">
      By MPG Recovery &middot;{" "}
      <time dateTime={post.published}>{formatPostDate(post.published)}</time>
      {post.updated ? (
        <>
          {" "}
          &middot; Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
        </>
      ) : null}
    </p>
  );
}

export function PostCard({ post, heading: Heading = "h2" }: { post: Post; heading?: "h2" | "h3" }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-background">
      <Link to={postPath(post.slug)} className="block">
        <img
          src={post.image.src}
          alt={post.image.alt}
          width={post.image.width}
          height={post.image.height}
          loading="lazy"
          decoding="async"
          className="aspect-16/9 w-full object-cover"
        />
        <div className="p-5">
          <p className="text-xs text-muted-foreground">
            <time dateTime={post.published}>{formatPostDate(post.published)}</time>
          </p>
          <Heading className="mt-2 text-balance font-display text-xl font-extrabold text-foreground group-hover:text-primary">
            {post.title}
          </Heading>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}

/** Other posts under an article. Renders nothing while there is only one. */
export function MorePosts({ current }: { current: string }) {
  const others = posts.filter((p) => p.slug !== current).slice(0, 3);
  return (
    <section className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {others.length ? (
          <>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">More advice</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {others.map((p) => (
                <PostCard key={p.slug} post={p} heading="h3" />
              ))}
            </div>
          </>
        ) : null}
        <p className={others.length ? "mt-8" : ""}>
          <Link to="/blog" className="font-semibold text-primary underline underline-offset-2">
            All advice from MPG Recovery
          </Link>
        </p>
      </div>
    </section>
  );
}
