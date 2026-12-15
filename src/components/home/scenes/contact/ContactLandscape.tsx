export function ContactLakeLandscape() {
  return (
    <g id="scene-contact-lake" data-motion-role="contact-lake">
      <rect x="0" y="3280" width="1440" height="1220" fill="url(#evo-water-wash)" />
      <line x1="0" y1="4130" x2="1440" y2="4130" stroke="#A89B88" strokeWidth="0.8" opacity="0.5" />
      <path d="M 1030 4127 Q 1052 4136 1076 4127 L 1068 4132 L 1038 4132 Z" fill="#51483F" opacity="0.7" />
      <g stroke="#777064" strokeWidth="0.85" opacity="0.34" fill="none" strokeLinecap="round">
        <path d="M 240 3420 Q 420 3418 600 3421" />
        <path d="M 780 3560 Q 980 3558 1180 3561" />
        <path d="M 960 4158 Q 1045 4156 1130 4159" />
      </g>
    </g>
  );
}



export function ContactLandscape() {
  return (
    <svg
      id="contact-landscape"
      data-landscape-art
      viewBox="0 0 1440 1600"
      preserveAspectRatio="none"
      className="section-landscape"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="1440" height="1600" fill="url(#evo-paper-ground)" />
      <rect x="0" y="0" width="1440" height="1600" fill="transparent" filter="url(#evo-washi-grain)" />
      <g transform="translate(0 -3050)">
<g id="layer-contact-lake" data-motion-role="contact-lake">
        <ContactLakeLandscape />
      </g>
      </g>
    </svg>
  );
}
