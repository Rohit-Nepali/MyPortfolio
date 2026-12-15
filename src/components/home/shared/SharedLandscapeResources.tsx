import { LandscapeDefs } from './LandscapeDefs';

export function SharedLandscapeResources() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="journey-svg-resources"
      width="0"
      height="0"
    >
      <LandscapeDefs />
    </svg>
  );
}
