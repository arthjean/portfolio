import { FileText } from "lucide-react";

import { ListRow, MarkTile } from "@/components/ui/ListRow";
import { formatPostDate, type Post } from "@/lib/blog";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <ListRow
          key={post.slug}
          href={`/blog/${post.slug}`}
          mark={
            <MarkTile>
              <FileText size={16} strokeWidth={1.5} className="text-fg-faint" />
            </MarkTile>
          }
          title={post.meta.title}
          subtitle={`${post.readingTimeMinutes} min read`}
          trailing={
            <time
              dateTime={post.meta.publishedAt}
              className="shrink-0 tabular-nums"
            >
              {formatPostDate(post.meta.publishedAt)}
            </time>
          }
        />
      ))}
    </ul>
  );
}
