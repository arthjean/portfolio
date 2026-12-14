import { siteConfig } from "@/lib/site.config";

/* What Arthur is open to right now, with a live dot. The ping is motion
   without information, so reduced motion keeps only the static dot. */
export function StatusLine() {
  return (
    <p className="text-fg-label mt-8 mb-4 flex items-center text-sm">
      <span aria-hidden="true" className="relative me-2 flex size-2">
        <span className="bg-available absolute inline-flex size-full rounded-full motion-safe:animate-ping" />
        <span className="bg-available relative inline-flex size-2 rounded-full" />
      </span>
      <span>
        Open to talking dev tools and agents.{" "}
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="hover:text-fg transition-colors duration-150 ease-out"
        >
          Get in touch
        </a>
      </span>
    </p>
  );
}
