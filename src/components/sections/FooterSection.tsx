import Link from "next/link";

import { siteConfig } from "@/lib/site.config";

const legalLinks = [
  { href: "/mentions-legales", label: "Legal" },
  { href: "/confidentialite", label: "Privacy" },
  { href: "/cgu", label: "Terms" },
];

export function FooterSection() {
  /* The copyright year follows the last content update, not the clock: the
     render stays pure and the notice dates what was actually published. */
  const year = siteConfig.lastModified.slice(0, 4);

  return (
    <footer className="text-fg-label mt-20 mb-40 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm lowercase">
      <p>
        © {year} {siteConfig.name}.
      </p>
      <nav aria-label="Legal">
        <ul className="flex gap-4">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="hover:text-fg transition-colors duration-150 ease-out"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
