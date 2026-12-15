import Image from 'next/image';
import type { ProjectDestination as ProjectDestinationType } from '@/types/journey';

type ProjectDestinationProps = {
  project: ProjectDestinationType;
  className: string;
  reverse?: boolean;
};

export function ProjectDestination({ project, className, reverse = false }: ProjectDestinationProps) {
  return (
    <article
      id={project.id}
      className={`project-card flex w-full max-w-4xl flex-col items-center gap-gutter-xl lg:flex-row ${
        reverse ? 'lg:flex-row-reverse lg:ml-auto' : ''
      } ${className}`}
    >
      <div className="project-illustration flex w-full min-w-0 items-center justify-center lg:w-1/2">
        <Image
          src={project.illustration}
          alt={project.illustrationAlt}
          width={project.illustrationWidth}
          height={project.illustrationHeight}
          className="h-auto w-full max-w-[380px]"
          sizes="(max-width: 767px) 90vw, 380px"
        />
      </div>
      <div className={`flex min-w-0 w-full flex-col gap-gutter-xs lg:w-1/2 ${reverse ? 'lg:text-right' : ''}`}>
        <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-on-surface-variant">
          {project.category}
        </span>
        <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">
          {project.name}
        </h3>
        <p data-design-text-token="body-md" className="font-label text-body-md text-light-on-surface-variant text-pretty">
          {project.description}
        </p>
        <ul className={`flex flex-wrap gap-1.5 pt-gutter-xs ${reverse ? 'lg:justify-end' : ''}`} aria-label={`${project.name} focus and technologies`}>
          <li className="rounded-sm border border-light-outline-variant px-2 py-0.5 font-label text-label-md uppercase text-light-on-surface">
            {project.focus}
          </li>
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-sm border border-light-outline-variant/70 px-2 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
