import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/* One entry of a home list: a 36px mark, then a text column ruled underneath.
   The whole row is the link and takes a soft fill on hover; the rule hides
   under the fill so the hovered row reads as one shape. Without an `href`
   (an unreleased project) the row is plain text and takes no hover. */
export function ListRow({
  href,
  mark,
  title,
  subtitle,
  trailing,
}: {
  href?: string | null;
  mark: ReactNode;
  title: string;
  subtitle: ReactNode;
  trailing?: ReactNode;
}) {
  const content = (
    <>
      <span aria-hidden="true" className="mt-[2px] flex size-9 shrink-0">
        {mark}
      </span>

      <span className="border-rule text-fg flex min-w-0 flex-auto flex-col border-b pb-4 text-sm group-last:border-transparent group-has-[a:hover]:border-transparent">
        <span>{title}</span>
        <span className="text-fg-muted flex items-center justify-between gap-x-2">
          <span className="text-pretty">{subtitle}</span>
          {trailing}
        </span>
      </span>
    </>
  );

  const className = "-mx-4 flex gap-x-4 rounded-[12px] px-4 pt-4";
  const linkClassName = cn(className, "hover:bg-surface-hover");

  return (
    <li className="group">
      {!href ? (
        <div className={className}>{content}</div>
      ) : /^https?:/.test(href) ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {content}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={href} className={linkClassName}>
          {content}
        </Link>
      )}
    </li>
  );
}

/* The fill and lift behind a mark that has no background of its own. */
export function MarkTile({
  round = false,
  className,
  children,
}: {
  round?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "bg-control shadow-tile flex size-9 items-center justify-center overflow-hidden",
        round ? "rounded-full" : "rounded-[10px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <h2 id={id} className="text-fg-label mt-10 mb-2 text-sm lowercase">
      {children}
    </h2>
  );
}
