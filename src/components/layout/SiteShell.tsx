import type { ReactNode } from "react";

import { FooterSection } from "@/components/sections/FooterSection";

/* One column for every route: 460px with 80px of margin from the md
   breakpoint, 24px below it. An article widens to the reading measure so its
   code blocks have room; everything else keeps the home column. */
export function SiteShell({
  header,
  wide = false,
  children,
}: {
  header?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={
        wide
          ? "mx-auto w-full max-w-[calc(var(--measure)+3rem)] px-6 pt-6 md:max-w-[calc(var(--measure)+10rem)] md:px-20 md:pt-20"
          : "mx-auto w-full max-w-[calc(var(--column)+3rem)] px-6 pt-6 md:max-w-[calc(var(--column)+10rem)] md:px-20 md:pt-20"
      }
    >
      {header && (
        <header className="mt-10 mb-12 flex min-h-9 items-center justify-between gap-2">
          {header}
        </header>
      )}

      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>

      <FooterSection />
    </div>
  );
}
