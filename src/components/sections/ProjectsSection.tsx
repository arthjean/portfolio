import Image from "next/image";

import { ListRow, MarkTile, SectionHeading } from "@/components/ui/ListRow";
import { type Project, projects } from "@/lib/site.config";
import { cn } from "@/lib/utils";

/* The project's own icon when it has one, otherwise its printed wordmark or
   initial on a plain tile. */
function ProjectMark({ project }: { project: Project }) {
  const { logo, wordmark } = project;

  if (!logo || wordmark) {
    return (
      <MarkTile>
        <span className="text-fg font-mono text-sm font-medium">
          {wordmark ?? project.title.charAt(0)}
        </span>
      </MarkTile>
    );
  }

  return (
    <span className="flex size-9 items-center justify-center overflow-hidden rounded-[10px]">
      <Image
        src={logo.src}
        alt=""
        width={36}
        height={36}
        className={cn("size-9 object-contain", logo.darkSrc && "dark:hidden")}
      />
      {logo.darkSrc && (
        <Image
          src={logo.darkSrc}
          alt=""
          width={36}
          height={36}
          className="hidden size-9 object-contain dark:block"
        />
      )}
    </span>
  );
}

function Badge({ children }: { children: string }) {
  return (
    <span className="bg-control text-fg-icon shrink-0 rounded-full border border-black/5 px-2 text-xs dark:border-transparent">
      {children}
    </span>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <SectionHeading id="projects-heading">Projects</SectionHeading>

      <ul>
        {projects.map((project) => (
          <ListRow
            key={project.title}
            href={project.url}
            mark={<ProjectMark project={project} />}
            title={project.title}
            subtitle={project.tagline}
            trailing={<Badge>{project.badge}</Badge>}
          />
        ))}
      </ul>
    </section>
  );
}
