import { projectDestinations } from '@/data/journey';
import { ProjectDestination } from '../../ProjectDestination';
import { ProjectsLandscape } from './ProjectsLandscape';

export function ProjectsSection() {
  return (
    <section
      data-journey-scene="projects"
      id="my-work"
      className="journey-scene journey-scene--projects relative isolate flex min-h-[1250px] w-full flex-col gap-section px-page-margin"
      aria-labelledby="work-title"
    >
      <ProjectsLandscape />
      <div className="relative z-10 flex items-start gap-gutter-xl">
        <span aria-hidden="true" className="shrink-0 pt-0.5 font-display text-[28px] leading-none text-light-on-surface opacity-75">
          03
        </span>
        <div className="flex min-w-0 max-w-sm flex-col gap-gutter-xs">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-on-surface-variant">
            Selected Projects
          </span>
          <h2 id="work-title" data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-surface">
            Destinations in ink
          </h2>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-20">
        {projectDestinations.map((project, index) => (
          <ProjectDestination
            key={project.id}
            project={project}
            reverse={index === 1}
            className={index === 2 ? 'xl:ml-[10%]' : ''}
          />
        ))}
      </div>
    </section>
  );
}
