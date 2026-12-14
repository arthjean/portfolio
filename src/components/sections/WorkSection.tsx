import { Terminal } from "lucide-react";
import Image from "next/image";

import { ListRow, MarkTile, SectionHeading } from "@/components/ui/ListRow";
import { type Experience, experiences } from "@/lib/site.config";

function CompanyMark({ logo }: { logo: Experience["logo"] }) {
  return (
    <MarkTile round>
      {logo === "independent" ? (
        <Terminal size={16} strokeWidth={1.75} className="text-fg" />
      ) : logo === "strivex" ? (
        <Image
          src="/images/strivex.png"
          alt=""
          width={36}
          height={36}
          className="size-9"
        />
      ) : (
        <Image
          src="/images/avancial-logo.png"
          alt=""
          width={20}
          height={20}
          className="size-5 object-contain"
        />
      )}
    </MarkTile>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <SectionHeading id="work-heading">Work</SectionHeading>

      <ul>
        {experiences.flatMap((experience) =>
          experience.roles.map((role) => (
            <ListRow
              key={`${experience.company}-${role.title}`}
              href={experience.url}
              mark={<CompanyMark logo={experience.logo} />}
              title={experience.company}
              subtitle={role.title}
              trailing={
                <span className="text-fg-faint shrink-0 font-mono tabular-nums">
                  {role.years}
                </span>
              }
            />
          )),
        )}
      </ul>
    </section>
  );
}
