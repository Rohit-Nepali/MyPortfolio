export function HomePinesLandscape() {
  return (
    <g id="unit-pine-beginning" data-parallax-speed="0.22">
      <path d="M 165 628 C 192 602 248 594 298 606 C 348 618 380 626 405 634 L 155 636 Z" fill="#51483F" opacity="0.76" filter="url(#evo-fine-brush)" />
      <path d="M 246 616 L 234 624 M 252 616 L 266 624" fill="none" stroke="#383832" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
      <path d="M 250 616 C 246 586 238 564 244 538 C 248 522 258 514 254 498" fill="none" stroke="#383832" strokeWidth="3.2" strokeLinecap="round" opacity="0.84" />
      <ellipse cx="254" cy="495" rx="34" ry="12" fill="#555B50" opacity="0.86" filter="url(#evo-fine-brush)" />
      <ellipse cx="204" cy="544" rx="26" ry="10" fill="#555B50" opacity="0.78" filter="url(#evo-fine-brush)" />
      <ellipse cx="290" cy="526" rx="28" ry="10" fill="#383832" opacity="0.68" filter="url(#evo-fine-brush)" />
    </g>
  );
}

export function HomeWaterLandscape() {
  return (
    <g id="scene-home-water">
      <rect x="0" y="605" width="1440" height="320" fill="url(#evo-water-wash)" />
      <g stroke="#777064" strokeWidth="0.85" opacity="0.34" fill="none" strokeLinecap="round">
        <path d="M 190 668 Q 270 666 350 669" />
        <path d="M 840 676 Q 950 674 1060 677" />
      </g>
    </g>
  );
}

export function HomeDistantMountainsLandscape() {
  return (
    <g id="scene-home-distant-mountains">
      <path d="M -40 495 Q 160 442 320 468 Q 480 495 630 452 Q 740 426 830 470 L 830 580 L -40 580 Z" fill="url(#evo-far-mountain)" filter="url(#evo-brush)" />
      <path d="M 650 515 C 770 482 865 415 925 328 C 942 303 956 301 974 303 C 992 305 1006 304 1024 328 C 1085 412 1190 478 1350 510 L 1350 590 L 650 590 Z" fill="url(#evo-far-mountain)" filter="url(#evo-brush)" />
      <path d="M 926 329 C 943 306 958 304 975 305 C 992 306 1006 307 1022 329 C 995 344 980 356 968 346 C 956 358 942 343 926 329 Z" fill="#F0E5D5" opacity="0.52" filter="url(#evo-fine-brush)" />
    </g>
  );
}

export function HomeFoothillsLandscape() {
  return (
    <g id="scene-home-foothills">
      <path d="M -40 420 C 60 412 150 452 245 488 C 335 522 415 538 510 555 L 510 615 L -40 615 Z" fill="url(#evo-mid-terrain)" filter="url(#evo-brush)" />
      <path d="M 1110 545 C 1200 510 1295 486 1480 492 L 1480 610 L 1110 610 Z" fill="url(#evo-mid-terrain)" filter="url(#evo-brush)" />
    </g>
  );
}

export function HomeMistLandscape() {
  return (
    <g id="scene-home-mist">
      <path d="M 40 514 C 180 496 300 482 450 484 C 590 486 680 504 820 502 C 970 500 1080 484 1220 488 C 1310 491 1370 500 1400 506 C 1300 524 1180 544 1020 546 C 880 548 790 532 660 526 C 520 520 430 538 300 542 C 190 545 100 532 40 514 Z" fill="url(#evo-mist-veil)" opacity="0.72" filter="url(#evo-mist-blur)" />
    </g>
  );
}

export function HomeLandscape() {
  return (
    <svg
      id="home-landscape"
      data-landscape-art
      viewBox="0 0 1440 950"
      preserveAspectRatio="none"
      className="section-landscape"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="1440" height="950" fill="url(#evo-paper-ground)" />
      <rect x="0" y="0" width="1440" height="950" fill="transparent" filter="url(#evo-washi-grain)" />
      <g transform="translate(0 0)">
<g id="layer-home-distant-mountains" data-motion-role="distant-parallax" data-parallax-speed="0.06">
        <HomeDistantMountainsLandscape />
      </g>
      <g id="layer-home-anchored-terrain" data-motion-role="anchored-terrain">
        <HomeWaterLandscape />
      </g>
      <g id="layer-home-mid-ridges" data-parallax-speed="0.12">
        <HomeFoothillsLandscape />
      </g>
      <HomePinesLandscape />
      <g id="layer-home-mist" data-parallax-speed="0.16">
        <HomeMistLandscape />
      </g>
      </g>
    </svg>
  );
}
