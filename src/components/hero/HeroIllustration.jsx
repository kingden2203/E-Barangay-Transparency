function HeroIllustration() {
  return (
    <div className="hero-illustration">
      <svg class="illus-svg" viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="210" cy="160" rx="180" ry="120" fill="url(#bgGlow)" opacity="0.4"/>

          <defs>
            <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#dbeafe"/>
              <stop offset="100%" stop-color="transparent"/>
            </radialGradient>
            <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#3b82f6"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
            <linearGradient id="lightBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#93c5fd"/>
              <stop offset="100%" stop-color="#60a5fa"/>
            </linearGradient>
          </defs>

          <ellipse cx="320" cy="52" rx="20" ry="12" stroke="#93c5fd" stroke-width="5" fill="none" transform="rotate(-30 320 52)"/>
          <ellipse cx="348" cy="40" rx="20" ry="12" stroke="#93c5fd" stroke-width="5" fill="none" transform="rotate(-30 348 40)"/>
          <ellipse cx="375" cy="65" rx="20" ry="12" stroke="#60a5fa" stroke-width="5" fill="none" transform="rotate(60 375 65)"/>
          <ellipse cx="360" cy="92" rx="20" ry="12" stroke="#60a5fa" stroke-width="5" fill="none" transform="rotate(60 360 92)"/>

          <ellipse cx="68" cy="220" rx="16" ry="9" stroke="#bfdbfe" stroke-width="4" fill="none" transform="rotate(-30 68 220)"/>
          <ellipse cx="90" cy="210" rx="16" ry="9" stroke="#bfdbfe" stroke-width="4" fill="none" transform="rotate(-30 90 210)"/>

          <rect x="110" y="100" width="90" height="115" rx="6" fill="#fff" stroke="#bfdbfe" stroke-width="1.5"/>
          <rect x="110" y="100" width="90" height="22" rx="6" fill="#1e3a8a"/>
          <rect x="110" y="116" width="90" height="6" fill="#1e3a8a" rx="0"/>
          <text x="155" y="116" font-size="8" fill="#fff" text-anchor="middle" font-family="Inter" font-weight="600">LEDGER</text>
          <rect x="122" y="132" width="66" height="3" rx="1.5" fill="#dbeafe"/>
          <rect x="122" y="141" width="54" height="3" rx="1.5" fill="#dbeafe"/>
          <rect x="122" y="150" width="60" height="3" rx="1.5" fill="#dbeafe"/>
          <rect x="122" y="159" width="48" height="3" rx="1.5" fill="#e0f2fe"/>
          <rect x="122" y="168" width="58" height="3" rx="1.5" fill="#dbeafe"/>
          <rect x="122" y="177" width="42" height="3" rx="1.5" fill="#e0f2fe"/>
          <rect x="122" y="186" width="52" height="3" rx="1.5" fill="#dbeafe"/>
          <circle cx="178" cy="205" r="8" fill="#22c55e" opacity="0.9"/>
          <path d="M174 205l3 3 6-6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

          <rect x="240" y="110" width="95" height="85" rx="4" fill="#f0f7ff" stroke="#bfdbfe" stroke-width="1.5"/>
          <polygon points="240,110 287,80 335,110" fill="#dbeafe" stroke="#93c5fd" stroke-width="1.5"/>
          <rect x="252" y="130" width="8" height="50" rx="2" fill="#93c5fd"/>
          <rect x="268" y="130" width="8" height="50" rx="2" fill="#93c5fd"/>
          <rect x="299" y="130" width="8" height="50" rx="2" fill="#93c5fd"/>
          <rect x="315" y="130" width="8" height="50" rx="2" fill="#93c5fd"/>
          <rect x="276" y="155" width="22" height="30" rx="2" fill="#1e3a8a" opacity="0.7"/>
          <rect x="252" y="118" width="10" height="8" rx="1" fill="#60a5fa" opacity="0.8"/>
          <rect x="312" y="118" width="10" height="8" rx="1" fill="#60a5fa" opacity="0.8"/>

          <rect x="175" y="210" width="70" height="55" rx="8" fill="url(#blueGrad)" opacity="0.9"/>
          <rect x="183" y="220" width="54" height="8" rx="3" fill="rgba(255,255,255,0.25)"/>
          <rect x="183" y="233" width="54" height="8" rx="3" fill="rgba(255,255,255,0.2)"/>
          <rect x="183" y="246" width="54" height="8" rx="3" fill="rgba(255,255,255,0.15)"/>
          <circle cx="224" cy="224" r="2.5" fill="#4ade80"/>
          <circle cx="224" cy="237" r="2.5" fill="#facc15"/>
          <circle cx="224" cy="250" r="2.5" fill="#4ade80"/>

          <g transform="translate(60,70) rotate(-10)">
            <rect width="46" height="46" rx="6" fill="#dbeafe" stroke="#93c5fd" stroke-width="1.5"/>
            <rect x="8" y="8" width="30" height="30" rx="4" fill="#93c5fd" opacity="0.6"/>
            <rect x="14" y="14" width="18" height="18" rx="3" fill="#3b82f6" opacity="0.7"/>
          </g>

          <g transform="translate(358,155) rotate(15)">
            <rect width="36" height="36" rx="5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
            <rect x="6" y="6" width="24" height="24" rx="3" fill="#93c5fd" opacity="0.5"/>
          </g>

          <line x1="200" y1="215" x2="200" y2="165" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="5,4" opacity="0.7"/>
          <line x1="200" y1="155" x2="240" y2="155" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="5,4" opacity="0.7"/>
          <line x1="155" y1="215" x2="155" y2="190" stroke="#bfdbfe" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
          <line x1="105" y1="155" x2="80" y2="130" stroke="#bfdbfe" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.5"/>

          <circle cx="200" cy="155" r="5" fill="#3b82f6" opacity="0.9"/>
          <circle cx="200" cy="215" r="5" fill="#3b82f6" opacity="0.9"/>
          <circle cx="155" cy="215" r="4" fill="#60a5fa" opacity="0.8"/>
          <circle cx="80" cy="130" r="4" fill="#60a5fa" opacity="0.7"/>
        </svg>

    </div>
  );
}

export default HeroIllustration;