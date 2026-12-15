export function ProjectsWaterLandscape() {
  return (
    <g id="scene-projects-water">
      <path d="M -40 2020 L 180 2048 L 410 2095 L 680 2060 L 940 2110 L 1220 2075 L 1480 2095 L 1480 2880 L -40 2880 Z" fill="url(#evo-far-mountain)" opacity="0.45" filter="url(#evo-brush)" />
    </g>
  );
}

export function ProjectsMistLandscape() {
  return (
    <g id="scene-projects-mist">
      <path d="M 80 1802 C 240 1778 380 1762 540 1770 C 690 1778 780 1796 930 1790 C 1090 1784 1210 1768 1380 1792 C 1240 1826 1100 1848 940 1846 C 800 1844 710 1826 560 1824 C 410 1822 240 1828 80 1802 Z" fill="url(#evo-mist-veil)" opacity="0.78" filter="url(#evo-mist-blur)" />
    </g>
  );
}


export function ProjectsToContactMistLandscape() {
  return (
    <g id="scene-contact-mist">
      <path d="M 60 2962 C 220 2940 370 2924 530 2932 C 680 2940 770 2958 920 2952 C 1080 2946 1200 2930 1380 2954 C 1230 2988 1090 3008 930 3006 C 790 3004 700 2988 550 2986 C 400 2984 230 2990 60 2962 Z" fill="url(#evo-mist-veil)" opacity="0.82" filter="url(#evo-mist-blur)" />
    </g>
  );
}export function ProjectsLandscape() {
  return (
    <svg
      id="projects-landscape"
      data-landscape-art
      viewBox="0 0 1440 1250"
      preserveAspectRatio="none"
      className="section-landscape"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="1440" height="1250" fill="url(#evo-paper-ground)" />
      <rect x="0" y="0" width="1440" height="1250" fill="transparent" filter="url(#evo-washi-grain)" />
      <g transform="translate(0 -1800)">
<g id="layer-projects-anchored-terrain" data-motion-role="anchored-terrain">
        <ProjectsWaterLandscape />
      </g>
      <g id="layer-projects-mist" data-parallax-speed="0.16">
        <ProjectsMistLandscape />
      </g>
      <g id="layer-projects-to-contact-mist" data-parallax-speed="0.16">
        <ProjectsToContactMistLandscape />
      </g>
      </g>
    </svg>
  );
}
