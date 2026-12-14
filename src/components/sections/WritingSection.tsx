import { PostList } from "@/components/blog/PostList";
import { SectionHeading } from "@/components/ui/ListRow";
import type { Post } from "@/lib/blog";

export function WritingSection({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <section id="writing" aria-labelledby="writing-heading">
      <SectionHeading id="writing-heading">Writing</SectionHeading>

      <p className="text-fg-muted mt-4 mb-4 w-11/12 leading-[25px] lowercase">
        Technical notes on developer tools, coding agents, and the systems
        behind them.
      </p>

      <PostList posts={posts} />
    </section>
  );
}
