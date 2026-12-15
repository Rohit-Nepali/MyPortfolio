import { SharedLandscapeResources } from './shared/SharedLandscapeResources';
import { AboutSection } from './scenes/about/AboutSection';
import { ContactSection } from './scenes/contact/ContactSection';
import { HomeSection } from './scenes/home/HomeSection';
import { ProjectsSection } from './scenes/projects/ProjectsSection';

export function JourneyCanvas() {
  return (
    <div className="journey-canvas relative isolate w-full overflow-hidden bg-light-surface">
      <SharedLandscapeResources />
      <HomeSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
