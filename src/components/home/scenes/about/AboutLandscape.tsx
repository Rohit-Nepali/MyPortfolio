export function AboutProjectsDistantRidgeLandscape() {
  return (
    <g id="scene-about-projects-distant-ridge">
      <path d="M -40 1210 L 120 1175 L 280 1198 L 470 1135 L 690 1188 L 910 1122 L 1160 1168 L 1350 1110 L 1480 1145 L 1480 1390 L -40 1390 Z" fill="url(#evo-far-mountain)" filter="url(#evo-brush)" />
    </g>
  );
}

export function AboutProjectsRidgeLandscape() {
  return (
    <g id="scene-about-projects-ridge">
      <path d="M 1480 1160 C 1280 1180 1120 1270 1040 1430 C 960 1590 1140 1720 1480 1770 Z" fill="url(#evo-near-terrain)" filter="url(#evo-brush)" />
      <path d="M 1340 1272 L 1220 1310 L 1140 1345" fill="none" stroke="#51483F" strokeWidth="1.2" strokeOpacity="0.45" strokeLinecap="round" filter="url(#evo-fine-brush)" />
    </g>
  );
}

function TrailPinesLandscape() {
  return (
    <g id="unit-pine-trail" data-parallax-speed="0.02">
      {/* <path d="M 1480 1245 L 1310 1275 L 1220 1310 L 1140 1345 L 995 1455 L 1065 1595 L 1270 1670 L 1480 1715 Z" fill="url(#evo-near-terrain)" filter="url(#evo-brush)" /> */}
      <path d="M 1214 1318 Q 1222 1312 1224 1296 C 1226 1276 1220 1258 1224 1240" fill="none" stroke="#383832" strokeWidth="2.8" strokeLinecap="round" opacity="0.82" />
      <path d="M 1224 1308 Q 1232 1312 1238 1316" fill="none" stroke="#383832" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
      <ellipse cx="1225" cy="1236" rx="28" ry="10" fill="#555B50" opacity="0.82" filter="url(#evo-fine-brush)" />
      <ellipse cx="1202" cy="1256" rx="20" ry="8" fill="#555B50" opacity="0.72" filter="url(#evo-fine-brush)" />
      <ellipse cx="1244" cy="1264" rx="16" ry="6.5" fill="#383832" opacity="0.58" filter="url(#evo-fine-brush)" />
    </g>
  );
}

export function AboutLandscape() {
  return (
    <svg
      id="about-landscape"
      data-landscape-art
      viewBox="0 0 1440 850"
      preserveAspectRatio="none"
      className="section-landscape"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="1440" height="850" fill="url(#evo-paper-ground)" />
      <rect x="0" y="0" width="1440" height="850" fill="transparent" filter="url(#evo-washi-grain)" />
      <g transform="translate(0 -950)">
<g id="layer-about-distant-ridge" data-motion-role="distant-parallax" data-parallax-speed="0.06">
        <AboutProjectsDistantRidgeLandscape />
      </g>
      <g id="layer-about-mid-ridges" data-parallax-speed="0.12">
        <AboutProjectsRidgeLandscape />
        <TrailPinesLandscape />
      </g>
      </g>
    </svg>
  );
}
