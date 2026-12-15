export function LandscapeDefs() {
  return (
    <defs>
      <filter id="evo-washi-grain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="12" result="noise" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.32 0 0 0 0 0.28 0 0 0 0 0.24 0 0 0 0.04 0" in="noise" result="warmNoise" />
        <feComposite in="warmNoise" in2="SourceGraphic" operator="over" />
      </filter>
      <filter id="evo-brush" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.016 0.028" numOctaves="4" seed="7" result="turbulence" />
        <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="10" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="evo-fine-brush" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="19" result="turbulence" />
        <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="evo-mist-blur" x="-20%" y="-80%" width="140%" height="260%">
        <feGaussianBlur stdDeviation="12" />
      </filter>
      <linearGradient id="evo-mist-veil" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F0E5D5" stopOpacity="0" />
        <stop offset="18%" stopColor="#F0E5D5" stopOpacity="0.24" />
        <stop offset="38%" stopColor="#F0E5D5" stopOpacity="0.58" />
        <stop offset="50%" stopColor="#F0E5D5" stopOpacity="0.85" />
        <stop offset="62%" stopColor="#F0E5D5" stopOpacity="0.58" />
        <stop offset="82%" stopColor="#F0E5D5" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#F0E5D5" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="evo-paper-ground" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F0E5D5" />
        <stop offset="18%" stopColor="#EADCC9" />
        <stop offset="48%" stopColor="#E6D7C3" />
        <stop offset="78%" stopColor="#EADCC9" />
        <stop offset="100%" stopColor="#F0E5D5" />
      </linearGradient>
      <linearGradient id="evo-far-mountain" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#A89B88" stopOpacity="0.44" />
        <stop offset="70%" stopColor="#C8B49A" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#EADCC9" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="evo-mid-terrain" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#777064" stopOpacity="0.54" />
        <stop offset="68%" stopColor="#A89B88" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#EADCC9" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="evo-near-terrain" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#51483F" stopOpacity="0.62" />
        <stop offset="60%" stopColor="#777064" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#EADCC9" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="evo-water-wash" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#EADCC9" stopOpacity="0.1" />
        <stop offset="50%" stopColor="#C8B49A" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#EADCC9" stopOpacity="0.12" />
      </linearGradient>
    </defs>
  );
}
