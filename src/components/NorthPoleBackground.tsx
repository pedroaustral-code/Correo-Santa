export function NorthPoleBackground() {
  return (
    <div
      aria-hidden="true"
      className="north-pole-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradiente del cielo polar: negro azulado arriba hasta bruma blanca-azulada en el horizonte */}
          <linearGradient id="polar-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050a14" />
            <stop offset="28%" stopColor="#0c192d" />
            <stop offset="56%" stopColor="#1c3654" />
            <stop offset="76%" stopColor="#3e6488" />
            <stop offset="90%" stopColor="#83a6c5" />
            <stop offset="100%" stopColor="#c5d8e8" />
          </linearGradient>

          {/* Resplandor lunar entre nubes */}
          <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f2f8ff" stopOpacity="0.6" />
            <stop offset="40%" stopColor="#b5d0ea" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#3e6488" stopOpacity="0" />
          </radialGradient>

          {/* Cerros lejanos */}
          <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#263f5b" />
            <stop offset="50%" stopColor="#172940" />
            <stop offset="100%" stopColor="#0f1c2e" />
          </linearGradient>

          {/* Cerros nevados medios */}
          <linearGradient id="hill-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eaf3fb" />
            <stop offset="26%" stopColor="#b8d0e6" />
            <stop offset="75%" stopColor="#5c7fa1" />
            <stop offset="100%" stopColor="#2b4563" />
          </linearGradient>

          {/* Cerros nevados frontales */}
          <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fbff" />
            <stop offset="38%" stopColor="#d3e3f2" />
            <stop offset="85%" stopColor="#8faec9" />
            <stop offset="100%" stopColor="#5c7ea0" />
          </linearGradient>

          {/* Fachada roja del taller de Santa */}
          <linearGradient id="workshop-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b31f2a" />
            <stop offset="100%" stopColor="#6f1018" />
          </linearGradient>

          <linearGradient id="workshop-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8f1822" />
            <stop offset="100%" stopColor="#4f0b12" />
          </linearGradient>

          {/* Luz amarilla cálida de ventanas */}
          <linearGradient id="window-warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4b8" />
            <stop offset="55%" stopColor="#ffd35c" />
            <stop offset="100%" stopColor="#e59a24" />
          </linearGradient>

          <radialGradient id="window-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe47a" stopOpacity="0.68" />
            <stop offset="50%" stopColor="#f5b83d" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#f5b83d" stopOpacity="0" />
          </radialGradient>

          {/* Reflejo cálido sobre la nieve frente al taller */}
          <radialGradient id="snow-warm-bounce" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffdc73" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#ffd066" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffd066" stopOpacity="0" />
          </radialGradient>

          {/* Humo de la chimenea */}
          <radialGradient id="smoke-puff" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#eef5fc" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#b8cde0" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#7a96b3" stopOpacity="0" />
          </radialGradient>

          {/* Nubes */}
          <linearGradient id="cloud-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f1d30" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#26405e" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="cloud-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a4668" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6f93b5" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="cloud-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b7cde2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#eef5fc" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Fondo del cielo */}
        <rect width="1440" height="900" fill="url(#polar-sky)" />

        {/* Estrellas tenues entre nubes */}
        <g fill="#f0f7ff" opacity="0.55">
          <circle cx="110" cy="70" r="1.4" />
          <circle cx="240" cy="115" r="1" />
          <circle cx="380" cy="52" r="1.6" />
          <circle cx="545" cy="96" r="1.1" />
          <circle cx="670" cy="40" r="1.3" />
          <circle cx="815" cy="88" r="1" />
          <circle cx="960" cy="55" r="1.5" />
          <circle cx="1120" cy="108" r="1.2" />
          <circle cx="1290" cy="64" r="1.5" />
          <circle cx="1375" cy="130" r="1.1" />
          <circle cx="470" cy="160" r="0.9" />
          <circle cx="1030" cy="168" r="1" />
        </g>

        {/* Halo de luna velada por nubes */}
        <circle cx="1080" cy="190" r="190" fill="url(#moon-glow)" />
        <circle cx="1080" cy="190" r="32" fill="#e8f3ff" opacity="0.78" />

        {/* Capa de nubes lejanas */}
        <g className="cloud-drift-slow">
          <path
            d="M-120 210 Q-20 155 110 185 Q210 120 350 170 Q470 115 620 165 Q760 125 900 175 Q1040 120 1180 170 Q1310 130 1460 180 L1560 280 L-120 280 Z"
            fill="url(#cloud-dark)"
          />
          <path
            d="M-80 315 Q70 250 230 285 Q380 210 560 270 Q720 220 910 280 Q1090 225 1270 278 Q1390 250 1540 295 L1540 390 L-80 390 Z"
            fill="url(#cloud-mid)"
          />
        </g>

        {/* Capa de nubes bajas y bruma */}
        <g className="cloud-drift-reverse">
          <path
            d="M-100 420 Q60 355 240 395 Q420 330 620 385 Q780 335 970 390 Q1160 330 1340 385 Q1450 365 1560 405 L1560 540 L-100 540 Z"
            fill="url(#cloud-light)"
          />
          <ellipse cx="260" cy="245" rx="185" ry="44" fill="#d9e8f6" opacity="0.14" />
          <ellipse cx="960" cy="215" rx="220" ry="52" fill="#e5f0fa" opacity="0.16" />
          <ellipse cx="1220" cy="340" rx="190" ry="40" fill="#eef6ff" opacity="0.15" />
        </g>

        {/* Cerros lejanos cubiertos de sombra y nieve */}
        <path
          d="M0 640 Q140 530 290 595 Q430 515 590 585 Q720 545 860 590 Q1030 505 1190 580 Q1320 525 1440 590 L1440 900 L0 900 Z"
          fill="url(#hill-far)"
        />
        {/* Filo nevado en cerros lejanos */}
        <path
          d="M0 640 Q140 530 290 595 Q430 515 590 585 Q720 545 860 590 Q1030 505 1190 580 Q1320 525 1440 590"
          fill="none"
          stroke="#c8dcf0"
          strokeOpacity="0.45"
          strokeWidth="3"
        />

        {/* Cerros nevados medios */}
        <path
          d="M0 695 Q190 610 410 660 Q570 605 720 622 Q880 605 1050 658 Q1260 602 1440 675 L1440 900 L0 900 Z"
          fill="url(#hill-mid)"
        />

        {/* Pinos nevados pequeños en los cerros laterales */}
        <g fill="#0c1b2c">
          {/* Izquierda */}
          <g transform="translate(215 628) scale(0.95)">
            <polygon points="0,-52 -18,-18 18,-18" />
            <polygon points="0,-34 -24,4 24,4" />
            <polygon points="0,-14 -28,26 28,26" />
            <polygon points="0,-52 -10,-32 10,-32" fill="#e6f0fa" opacity="0.88" />
            <polygon points="0,-34 -12,-14 12,-14" fill="#d4e4f4" opacity="0.72" />
          </g>
          <g transform="translate(262 638) scale(0.7)">
            <polygon points="0,-52 -18,-18 18,-18" />
            <polygon points="0,-34 -24,4 24,4" />
            <polygon points="0,-14 -28,26 28,26" />
            <polygon points="0,-52 -10,-32 10,-32" fill="#e6f0fa" opacity="0.85" />
          </g>
          <g transform="translate(490 618) scale(0.62)">
            <polygon points="0,-52 -18,-18 18,-18" />
            <polygon points="0,-34 -24,4 24,4" />
            <polygon points="0,-14 -28,26 28,26" />
            <polygon points="0,-52 -10,-32 10,-32" fill="#e6f0fa" opacity="0.85" />
          </g>
          {/* Derecha */}
          <g transform="translate(955 622) scale(0.65)">
            <polygon points="0,-52 -18,-18 18,-18" />
            <polygon points="0,-34 -24,4 24,4" />
            <polygon points="0,-14 -28,26 28,26" />
            <polygon points="0,-52 -10,-32 10,-32" fill="#e6f0fa" opacity="0.85" />
          </g>
          <g transform="translate(1178 632) scale(0.95)">
            <polygon points="0,-52 -18,-18 18,-18" />
            <polygon points="0,-34 -24,4 24,4" />
            <polygon points="0,-14 -28,26 28,26" />
            <polygon points="0,-52 -10,-32 10,-32" fill="#e6f0fa" opacity="0.88" />
            <polygon points="0,-34 -12,-14 12,-14" fill="#d4e4f4" opacity="0.72" />
          </g>
          <g transform="translate(1226 644) scale(0.68)">
            <polygon points="0,-52 -18,-18 18,-18" />
            <polygon points="0,-34 -24,4 24,4" />
            <polygon points="0,-14 -28,26 28,26" />
            <polygon points="0,-52 -10,-32 10,-32" fill="#e6f0fa" opacity="0.85" />
          </g>
        </g>

        {/* TALLER DE SANTA (centrado en el horizonte) */}
        <g transform="translate(720 626)">
          {/* Humo saliendo de la chimenea */}
          <g transform="translate(58 -150)">
            <circle className="smoke-puff smoke-puff-1" cx="0" cy="0" r="14" fill="url(#smoke-puff)" />
            <circle className="smoke-puff smoke-puff-2" cx="4" cy="-6" r="17" fill="url(#smoke-puff)" />
            <circle className="smoke-puff smoke-puff-3" cx="-2" cy="-10" r="20" fill="url(#smoke-puff)" />
            <circle className="smoke-puff smoke-puff-4" cx="6" cy="-12" r="22" fill="url(#smoke-puff)" />
          </g>

          {/* Resplandor amarillento reflejado en la nieve */}
          <ellipse cx="0" cy="24" rx="195" ry="38" fill="url(#snow-warm-bounce)" />

          {/* Ala izquierda del taller */}
          <rect x="-152" y="-58" width="68" height="72" fill="url(#workshop-side)" rx="2" />
          {/* Techo izquierdo */}
          <polygon points="-164,-56 -118,-96 -74,-56" fill="#0d1724" />
          <path
            d="M-166,-56 Q-142,-78 -118,-96 Q-94,-78 -72,-56 Q-94,-50 -118,-52 Q-142,-50 -166,-56 Z"
            fill="#f4f9ff"
          />
          {/* Ventana ala izquierda */}
          <circle cx="-118" cy="-24" r="30" fill="url(#window-halo)" className="window-glow" />
          <rect x="-131" y="-36" width="26" height="26" rx="2" fill="url(#window-warm)" stroke="#4f0b12" strokeWidth="2.5" className="window-glow" />
          <line x1="-118" y1="-36" x2="-118" y2="-10" stroke="#6f1018" strokeWidth="2" />
          <line x1="-131" y1="-23" x2="-105" y2="-23" stroke="#6f1018" strokeWidth="2" />

          {/* Ala derecha del taller */}
          <rect x="84" y="-58" width="68" height="72" fill="url(#workshop-side)" rx="2" />
          {/* Techo derecho */}
          <polygon points="74,-56 118,-96 164,-56" fill="#0d1724" />
          <path
            d="M72,-56 Q94,-78 118,-96 Q142,-78 166,-56 Q142,-50 118,-52 Q94,-50 72,-56 Z"
            fill="#f4f9ff"
          />
          {/* Ventana ala derecha */}
          <circle cx="118" cy="-24" r="30" fill="url(#window-halo)" className="window-glow" />
          <rect x="105" y="-36" width="26" height="26" rx="2" fill="url(#window-warm)" stroke="#4f0b12" strokeWidth="2.5" className="window-glow" />
          <line x1="118" y1="-36" x2="118" y2="-10" stroke="#6f1018" strokeWidth="2" />
          <line x1="105" y1="-23" x2="131" y2="-23" stroke="#6f1018" strokeWidth="2" />

          {/* Chimenea del taller */}
          <rect x="44" y="-146" width="28" height="48" fill="#2c333f" stroke="#131922" strokeWidth="2" />
          <rect x="39" y="-151" width="38" height="10" rx="2" fill="#1e2430" />
          <path d="M38,-151 Q58,-158 78,-151 Q68,-146 58,-147 Q48,-146 38,-151 Z" fill="#f7fbff" />

          {/* Edificio principal rojo */}
          <rect x="-92" y="-82" width="184" height="98" fill="url(#workshop-wall)" rx="3" />
          {/* Frontón central */}
          <polygon points="-92,-80 0,-138 92,-80" fill="url(#workshop-wall)" />

          {/* Techo principal cubierto de nieve */}
          <polygon points="-108,-78 0,-150 108,-78 92,-76 0,-136 -92,-76" fill="#0d1724" />
          <path
            d="M-110,-77 L0,-152 L110,-77 Q90,-68 70,-73 Q40,-66 0,-74 Q-40,-66 -70,-73 Q-90,-68 -110,-77 Z"
            fill="#f7fbff"
          />

          {/* Ventana redonda superior del ático */}
          <circle cx="0" cy="-96" r="32" fill="url(#window-halo)" className="window-glow" />
          <circle cx="0" cy="-96" r="16" fill="url(#window-warm)" stroke="#4f0b12" strokeWidth="2.5" className="window-glow" />
          <line x1="0" y1="-112" x2="0" y2="-80" stroke="#6f1018" strokeWidth="2" />
          <line x1="-16" y1="-96" x2="16" y2="-96" stroke="#6f1018" strokeWidth="2" />

          {/* Ventana grande izquierda */}
          <circle cx="-54" cy="-34" r="38" fill="url(#window-halo)" className="window-glow" />
          <rect x="-72" y="-52" width="36" height="36" rx="3" fill="url(#window-warm)" stroke="#4f0b12" strokeWidth="2.5" className="window-glow" />
          <line x1="-54" y1="-52" x2="-54" y2="-16" stroke="#6f1018" strokeWidth="2" />
          <line x1="-72" y1="-34" x2="-36" y2="-34" stroke="#6f1018" strokeWidth="2" />
          {/* Nieve en alféizar izquierdo */}
          <rect x="-75" y="-18" width="42" height="5" rx="2.5" fill="#f4f9ff" />

          {/* Ventana grande derecha */}
          <circle cx="54" cy="-34" r="38" fill="url(#window-halo)" className="window-glow" />
          <rect x="36" y="-52" width="36" height="36" rx="3" fill="url(#window-warm)" stroke="#4f0b12" strokeWidth="2.5" className="window-glow" />
          <line x1="54" y1="-52" x2="54" y2="-16" stroke="#6f1018" strokeWidth="2" />
          <line x1="36" y1="-34" x2="72" y2="-34" stroke="#6f1018" strokeWidth="2" />
          {/* Nieve en alféizar derecho */}
          <rect x="33" y="-18" width="42" height="5" rx="2.5" fill="#f4f9ff" />

          {/* Puerta arqueada central y farolillo */}
          <path d="M-19,16 L-19,-22 A19,19 0 0 1 19,-22 L19,16 Z" fill="#2d1814" stroke="#4f0b12" strokeWidth="2.5" />
          <circle cx="0" cy="-19" r="7" fill="url(#window-warm)" className="window-glow" />
          <circle cx="11" cy="-2" r="2.2" fill="#f5c95e" />
          {/* Toldo nevado sobre la puerta */}
          <path d="M-26,-34 Q0,-46 26,-34 Z" fill="#f7fbff" />
        </g>

        {/* Cerros nevados en primer plano */}
        <path
          d="M0 725 Q220 672 470 715 Q630 638 720 638 Q810 638 970 715 Q1220 670 1440 722 L1440 900 L0 900 Z"
          fill="url(#hill-front)"
        />
        {/* Sombra azulada suave en las curvas de la nieve */}
        <path
          d="M0 790 Q320 735 680 785 Q1060 830 1440 760 L1440 900 L0 900 Z"
          fill="#6e91b5"
          opacity="0.28"
        />
      </svg>

      {/* Viñeta sutil para enmarcar los bordes en tonos azul-negro */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_58%,transparent_42%,rgba(4,9,18,0.52)_100%)]" />
    </div>
  );
}
