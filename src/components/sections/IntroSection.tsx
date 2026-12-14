import { Mail } from "lucide-react";
import Image from "next/image";

import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/lib/site.config";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

const para = "text-fg-body mt-4 w-11/12 leading-[25px] text-pretty";

const socials = [
  { href: siteConfig.links.x, label: "X", Icon: XIcon },
  { href: siteConfig.links.github, label: "GitHub", Icon: GithubIcon },
  { href: siteConfig.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
] as const;

const iconLink =
  "text-fg-icon hover:bg-surface-hover rounded-[13px] p-3 transition-colors duration-150 ease-out";

export function IntroSection() {
  return (
    <section aria-labelledby="intro-heading" className="flex flex-col">
      <div className="flex flex-col lowercase">
        <Image
          src="/images/arthur-jean-portrait.jpg"
          alt={siteConfig.profileImageAlt}
          width={96}
          height={96}
          priority
          className="mt-10 mb-8 size-24 rounded-full object-cover outline-1 -outline-offset-1 outline-[color:var(--image-outline)]"
        />

        <h1 id="intro-heading" className="text-fg mt-[6px]">
          <span className="font-semibold">{siteConfig.name}</span> is a software
          engineer from France.
        </h1>

        <p className={`${para} mt-8`}>
          I started my career at{" "}
          <a
            href="https://www.avancial.com/"
            className="prose-link"
            {...newTab}
          >
            Avancial
            <NewTabHint />
          </a>
          , SNCF Group&apos;s tech subsidiary, as the only developer on a team
          of testers. My job was to build the software they needed, so they
          could own their tools instead of renting them.
        </p>

        <p className={para}>
          It was a deeply rewarding experience, technically and humanly.
          Learning the trade alongside testers changed the way I think about
          systems.
        </p>

        <p className={para}>
          In 2024, I founded StriveX, my own freelance business, and built
          software for clients until 2026.
        </p>

        <p className={para}>
          After StriveX, I went independent to focus on creating my own
          software. My main project is{" "}
          <a href="https://paneflow.dev" className="prose-link" {...newTab}>
            Paneflow
            <NewTabHint />
          </a>
          , a modern multiplexer, built for you and your agents, on Mac,
          Windows, and Linux. Like almost everything I make, it&apos;s open
          source.
        </p>

        <p className={para}>
          I build things for developers, always starting from something I need,
          because others will need it too, I guess.
        </p>

        <p className={para}>
          In my free time, I take care of my two wonderful twin girls and spend
          time with my family.
        </p>
      </div>

      <ul className="mt-6 -ml-2 flex items-center">
        {socials.map(({ href, label, Icon }) => (
          <li key={label}>
            <a href={href} className={`${iconLink} flex`} {...newTab}>
              {/* Filled brand glyphs read heavier than an outline: 16px matches
                  the visual weight of the 18px outlined mail icon. */}
              <span className="flex size-[18px] items-center justify-center">
                <Icon size={16} />
              </span>
              <span className="sr-only">
                {label}
                <NewTabHint />
              </span>
            </a>
          </li>
        ))}
        <li>
          <a
            href={`mailto:${siteConfig.links.email}`}
            className={`${iconLink} flex`}
          >
            <Mail
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-[18px]"
            />
            <span className="sr-only">Email</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
