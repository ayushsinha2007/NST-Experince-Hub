interface IllusionCanvasProps {
  illusionId: string;
  showHelper: boolean;
  prefersReducedMotion: boolean;
}

export function IllusionCanvas({
  illusionId,
  showHelper,
  prefersReducedMotion,
}: IllusionCanvasProps) {
  switch (illusionId) {
    case 'rubin-vase':
      return (
        <svg viewBox="0 0 420 280" className="h-auto w-full max-w-[440px]" role="img" aria-label="Rubin Vase figure-ground illusion">
          <rect width="420" height="280" rx="18" fill="#14213D" />
          {/* Central Vase / Negated Face Profiles */}
          <path
            d="M150 36
               C170 40, 175 62, 165 76
               C155 88, 174 96, 176 108
               C178 120, 162 128, 168 140
               C174 150, 164 162, 178 172
               C194 184, 186 208, 160 226
               C148 234, 145 244, 152 248
               H268
               C275 244, 272 234, 260 226
               C234 208, 226 184, 242 172
               C256 162, 246 150, 252 140
               C258 128, 242 120, 244 108
               C246 96, 265 88, 255 76
               C245 62, 250 40, 270 36
               Z"
            fill="#FAF8F4"
            stroke={showHelper ? '#DF7B54' : 'none'}
            strokeWidth={showHelper ? 3.5 : 0}
          />
          {showHelper && (
            <>
              <text x="210" y="148" textAnchor="middle" fill="#14213D" fontSize="13" fontWeight="700">
                VASE
              </text>
              <text x="115" y="148" textAnchor="middle" fill="#FAF8F4" fontSize="12" fontWeight="700">
                FACE
              </text>
              <text x="305" y="148" textAnchor="middle" fill="#FAF8F4" fontSize="12" fontWeight="700">
                FACE
              </text>
            </>
          )}
        </svg>
      );

    case 'muller-lyer':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Müller-Lyer illusion">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Alignment Guides */}
          {showHelper && (
            <>
              <line x1="120" y1="36" x2="120" y2="224" stroke="#5E8774" strokeWidth="2" strokeDasharray="6 4" />
              <line x1="300" y1="36" x2="300" y2="224" stroke="#5E8774" strokeWidth="2" strokeDasharray="6 4" />
              <text x="210" y="238" textAnchor="middle" fill="#3E6654" fontSize="12" fontWeight="700">
                Exact same length (180 units)
              </text>
            </>
          )}

          {/* Top line A: inward fins (outward-looking) */}
          <text x="48" y="88" fill="#4A5568" fontSize="14" fontWeight="700">A</text>
          <line x1="120" y1="84" x2="300" y2="84" stroke="#14213D" strokeWidth="5" strokeLinecap="round" />
          <path d="M96 60L120 84L96 108" fill="none" stroke="#5B8CC4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M324 60L300 84L324 108" fill="none" stroke="#5B8CC4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Bottom line B: outward arrowheads */}
          <text x="48" y="178" fill="#4A5568" fontSize="14" fontWeight="700">B</text>
          <line x1="120" y1="174" x2="300" y2="174" stroke="#14213D" strokeWidth="5" strokeLinecap="round" />
          <path d="M144 150L120 174L144 198" fill="none" stroke="#5B8CC4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M276 150L300 174L276 198" fill="none" stroke="#5B8CC4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'duck-rabbit':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Duck-Rabbit ambiguous figure">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Classic hand-drawn style duck-rabbit silhouette */}
          <path
            d="M272 204
               C272 178, 268 158, 286 138
               C306 116, 304 72, 268 58
               C238 46, 206 58, 190 76
               C170 74, 136 62, 102 64
               C84 65, 82 78, 104 84
               C130 92, 152 96, 166 102
               C148 106, 118 106, 92 110
               C72 114, 74 128, 98 130
               C132 133, 162 128, 178 132
               C176 154, 190 174, 212 184
               C218 192, 218 202, 216 208"
            fill="#EFEDF9"
            stroke="#14213D"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Shared Eye */}
          <circle cx="222" cy="96" r="7" fill="#14213D" />
          <circle cx="224" cy="94" r="2.2" fill="#FFFFFF" />
          {/* Nose / back of head detail */}
          <path d="M292 94C298 95 301 100 298 106" stroke="#14213D" strokeWidth="3" strokeLinecap="round" fill="none" />

          {showHelper && (
            <>
              <text x="95" y="42" fill="#376496" fontSize="12" fontWeight="700">
                ← Duck Bill / Rabbit Ears
              </text>
              <text x="275" y="232" fill="#584B9E" fontSize="12" fontWeight="700">
                Rabbit Nose →
              </text>
            </>
          )}
        </svg>
      );

    case 'ebbinghaus':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Ebbinghaus size illusion">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Left centre circle (radius 18) */}
          <circle cx="118" cy="130" r="18" fill="#DF7B54" />
          {/* Right centre circle (identical radius 18) */}
          <circle cx="302" cy="130" r="18" fill="#DF7B54" />

          {/* Surrounding circles hidden when helper active */}
          {!showHelper && (
            <>
              {/* Left: Large surrounding circles */}
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={`big-${deg}`}
                    cx={118 + Math.cos(rad) * 64}
                    cy={130 + Math.sin(rad) * 64}
                    r="25"
                    fill="#5B8CC4"
                  />
                );
              })}

              {/* Right: Small surrounding circles */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={`small-${deg}`}
                    cx={302 + Math.cos(rad) * 34}
                    cy={130 + Math.sin(rad) * 34}
                    r="8"
                    fill="#5B8CC4"
                  />
                );
              })}
            </>
          )}

          {showHelper && (
            <>
              <line x1="118" y1="100" x2="302" y2="100" stroke="#5E8774" strokeWidth="2" strokeDasharray="5 4" />
              <line x1="118" y1="160" x2="302" y2="160" stroke="#5E8774" strokeWidth="2" strokeDasharray="5 4" />
              <text x="210" y="216" textAnchor="middle" fill="#3E6654" fontSize="13" fontWeight="700">
                Both orange circles have identical radius (18 units)
              </text>
            </>
          )}
        </svg>
      );

    case 'penrose-triangle':
      return (
        <svg viewBox="0 0 420 270" className="h-auto w-full max-w-[440px]" role="img" aria-label="Penrose impossible triangle">
          <rect width="420" height="270" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Three interlocking impossible beams */}
          {/* Beam 1: Bottom & Right outer */}
          <polygon
            points="100,224 316,224 334,194 152,194 228,62 194,62"
            fill={showHelper ? '#5B8CC4' : '#EBF3FB'}
            stroke="#14213D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Beam 2: Left outer & Top */}
          <polygon
            points="100,224 194,62 228,62 138,218 298,218 316,224"
            fill="none"
          />
          <polygon
            points="210,34 84,224 118,224 228,62 298,184 334,184"
            fill={showHelper ? '#DF7B54' : '#5B8CC4'}
            stroke="#14213D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Beam 3: Right inner & Bottom */}
          <polygon
            points="210,34 244,34 352,224 118,224 136,194 298,194"
            fill={showHelper ? '#5E8774' : '#14213D'}
            stroke="#14213D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner clean triangle cutout */}
          <polygon
            points="210,94 156,194 264,194"
            fill="#FAF8F4"
            stroke="#14213D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ponzo':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Ponzo perspective illusion">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Converging railway tracks */}
          <line x1="65" y1="238" x2="188" y2="26" stroke="#14213D" strokeWidth="5" strokeLinecap="round" />
          <line x1="355" y1="238" x2="232" y2="26" stroke="#14213D" strokeWidth="5" strokeLinecap="round" />
          {/* Subtle sleepers */}
          {[56, 86, 120, 158, 200].map((y, idx) => {
            const halfW = 30 + idx * 24;
            return (
              <line
                key={y}
                x1={210 - halfW}
                y1={y}
                x2={210 + halfW}
                y2={y}
                stroke="#D6CEC0"
                strokeWidth="3"
              />
            );
          })}

          {/* Identical width peach bars (width = 110) */}
          <rect x="155" y="64" width="110" height="14" rx="4" fill="#DF7B54" />
          <rect x="155" y="182" width="110" height="14" rx="4" fill="#DF7B54" />

          {showHelper && (
            <>
              <line x1="155" y1="45" x2="155" y2="215" stroke="#5E8774" strokeWidth="2" strokeDasharray="5 4" />
              <line x1="265" y1="45" x2="265" y2="215" stroke="#5E8774" strokeWidth="2" strokeDasharray="5 4" />
              <text x="210" y="246" textAnchor="middle" fill="#3E6654" fontSize="12" fontWeight="700">
                Both orange bars are 110 units wide
              </text>
            </>
          )}
        </svg>
      );

    case 'cafe-wall':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Café Wall parallel lines illusion">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          <g clipPath="url(#cafe-clip)">
            <defs>
              <clipPath id="cafe-clip">
                <rect x="24" y="24" width="372" height="212" rx="10" />
              </clipPath>
            </defs>
            {[0, 1, 2, 3, 4, 5].map((row) => {
              const offsets = [0, 18, 36, 18, 0, 18];
              const xOffset = showHelper ? 0 : offsets[row];
              const y = 24 + row * 35;
              return (
                <g key={row}>
                  {Array.from({ length: 10 }).map((_, col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={24 + col * 42 - xOffset}
                      y={y}
                      width="42"
                      height="33"
                      fill={col % 2 === 0 ? '#14213D' : '#FFFFFF'}
                    />
                  ))}
                  {row < 5 && (
                    <line
                      x1="24"
                      y1={y + 34}
                      x2="396"
                      y2={y + 34}
                      stroke={showHelper ? '#DF7B54' : '#8A94A6'}
                      strokeWidth="2.5"
                    />
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      );

    case 'kanizsa-triangle':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Kanizsa illusory triangle">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Three dark pac-man inducers */}
          <circle cx="210" cy="62" r="28" fill="#14213D" />
          <circle cx="122" cy="206" r="28" fill="#14213D" />
          <circle cx="298" cy="206" r="28" fill="#14213D" />

          {/* Outlined secondary triangle underneath */}
          <polygon
            points="210,224 128,96 292,96"
            fill="none"
            stroke="#5B8CC4"
            strokeWidth="3.5"
          />

          {/* The illusory bright ivory triangle (only outlined when helper is toggled) */}
          <polygon
            points="210,62 122,206 298,206"
            fill="#FAF8F4"
            stroke={showHelper ? '#DF7B54' : 'none'}
            strokeWidth={showHelper ? 2.5 : 0}
            strokeDasharray={showHelper ? '6 4' : undefined}
          />
        </svg>
      );

    case 'necker-cube':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Necker wireframe cube">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Optional Front Face shading */}
          {showHelper && (
            <rect
              x="128"
              y="92"
              width="110"
              height="110"
              fill="#5B8CC4"
              fillOpacity="0.28"
            />
          )}
          {/* Back face (upper-right) */}
          <rect x="182" y="48" width="110" height="110" fill="none" stroke="#14213D" strokeWidth="3.5" />
          {/* Front face (lower-left) */}
          <rect x="128" y="92" width="110" height="110" fill="none" stroke="#14213D" strokeWidth="3.5" />
          {/* Connectors */}
          <line x1="128" y1="92" x2="182" y2="48" stroke="#14213D" strokeWidth="3.5" />
          <line x1="238" y1="92" x2="292" y2="48" stroke="#14213D" strokeWidth="3.5" />
          <line x1="128" y1="202" x2="182" y2="158" stroke="#14213D" strokeWidth="3.5" />
          <line x1="238" y1="202" x2="292" y2="158" stroke="#14213D" strokeWidth="3.5" />
        </svg>
      );

    case 'peripheral-drift':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Calm static peripheral drift pattern">
          <rect width="420" height="260" rx="18" fill={showHelper || prefersReducedMotion ? '#FAF8F4' : '#DCE7F3'} stroke="#E7E1D6" strokeWidth="2" />
          {[132, 288].map((cx, ringGroupIdx) => (
            <g key={cx} transform={`translate(${cx}, 130)`}>
              {[84, 62, 40].map((r, ringIdx) => {
                const count = 16 - ringIdx * 3;
                const dir = (ringGroupIdx + ringIdx) % 2 === 0 ? 1 : -1;
                return Array.from({ length: count }).map((__, i) => {
                  const angle = (i * 360) / count;
                  return (
                    <g key={`${r}-${i}`} transform={`rotate(${angle}) translate(${r}, 0)`}>
                      <ellipse
                        cx="0"
                        cy="0"
                        rx={8 - ringIdx}
                        ry={13 - ringIdx * 1.5}
                        fill={showHelper || prefersReducedMotion ? '#5B8CC4' : '#14213D'}
                      />
                      <ellipse
                        cx={dir * 1.8}
                        cy="0"
                        rx={5.5 - ringIdx * 0.8}
                        ry={9 - ringIdx}
                        fill={showHelper || prefersReducedMotion ? '#EBF3FB' : '#5B8CC4'}
                      />
                      <ellipse
                        cx={dir * 3}
                        cy="0"
                        rx={3.2 - ringIdx * 0.4}
                        ry={5.5 - ringIdx * 0.6}
                        fill="#FAF8F4"
                      />
                    </g>
                  );
                });
              })}
              <circle cx="0" cy="0" r="6" fill="#DF7B54" />
            </g>
          ))}
        </svg>
      );

    case 'corridor-perspective':
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Hallway perspective size illusion">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Perspective lines converging toward left-center */}
          <line x1="40" y1="24" x2="395" y2="112" stroke="#D6CEC0" strokeWidth="2" />
          <line x1="40" y1="74" x2="395" y2="128" stroke="#D6CEC0" strokeWidth="2" />
          <line x1="40" y1="236" x2="395" y2="148" stroke="#14213D" strokeWidth="2.5" />
          <line x1="40" y1="184" x2="395" y2="138" stroke="#D6CEC0" strokeWidth="2" />
          {[95, 165, 235, 305, 355].map((x) => (
            <line
              key={x}
              x1={x}
              y1={24 + (x - 40) * 0.24}
              x2={x}
              y2={236 - (x - 40) * 0.24}
              stroke="#E7E1D6"
              strokeWidth="2"
            />
          ))}

          {/* Foreground person (left) & Background person (right) — IDENTICAL 68px height! */}
          {[
            { x: 112, yTop: 120, color: '#5B8CC4' },
            { x: 294, yTop: 94, color: '#DF7B54' },
          ].map((p, idx) => (
            <g key={idx} transform={`translate(${p.x}, ${p.yTop})`}>
              <circle cx="0" cy="10" r="9" fill={p.color} />
              <rect x="-10" y="21" width="20" height="28" rx="7" fill={p.color} />
              <rect x="-8" y="48" width="6" height="20" rx="3" fill="#14213D" />
              <rect x="2" y="48" width="6" height="20" rx="3" fill="#14213D" />
            </g>
          ))}

          {showHelper && (
            <>
              <rect x="92" y="120" width="40" height="68" fill="none" stroke="#5E8774" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="274" y="94" width="40" height="68" fill="none" stroke="#5E8774" strokeWidth="2" strokeDasharray="4 3" />
              <text x="210" y="248" textAnchor="middle" fill="#3E6654" fontSize="12" fontWeight="700">
                Both figures are exactly 68 units tall
              </text>
            </>
          )}
        </svg>
      );

    case 'impossible-fork':
    default:
      return (
        <svg viewBox="0 0 420 260" className="h-auto w-full max-w-[440px]" role="img" aria-label="Impossible trident illusion">
          <rect width="420" height="260" rx="18" fill="#FAF8F4" stroke="#E7E1D6" strokeWidth="2" />
          {/* Left 3 rounded prongs turning into 2 rectangular bars on the right */}
          <g stroke="#14213D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Top outer line */}
            <path d="M84 62 H336 V198 H84" />
            {/* Prong 1 (top) ellipse + inner edge */}
            <ellipse cx="84" cy="76" rx="10" ry="14" fill="#EBF3FB" />
            <line x1="84" y1="90" x2="262" y2="90" />
            {/* Middle illusion lines */}
            <ellipse cx="84" cy="130" rx="10" ry="14" fill="#EBF3FB" />
            <line x1="84" y1="116" x2="262" y2="90" />
            <line x1="84" y1="144" x2="262" y2="170" />
            {/* Prong 3 (bottom) */}
            <ellipse cx="84" cy="184" rx="10" ry="14" fill="#EBF3FB" />
            <line x1="84" y1="170" x2="262" y2="170" />
            {/* Right inner U connecting the two solid bars */}
            <path d="M262 90 V116 H312 V144 H262 V170" />
          </g>
          {showHelper && (
            <>
              <line x1="210" y1="24" x2="210" y2="236" stroke="#DF7B54" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="140" y="38" textAnchor="middle" fill="#376496" fontSize="12" fontWeight="700">
                3 round prongs
              </text>
              <text x="285" y="38" textAnchor="middle" fill="#B55431" fontSize="12" fontWeight="700">
                2 flat bars
              </text>
            </>
          )}
        </svg>
      );
  }
}
