import type { ObservationChallenge } from '../../data/brainTestData';

export function ObservationVisual({ challenge }: { challenge: ObservationChallenge }) {
  switch (challenge.visualType) {
    case 'arrow-direction':
      return (
        <svg viewBox="0 0 360 220" className="h-auto w-full max-w-[380px]" role="img" aria-label="Six numbered arrow tiles">
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const x = 24 + col * 112;
            const y = 16 + row * 100;
            const isDifferent = i === 3; // Tile 4 (1-indexed)
            return (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <rect width="90" height="84" rx="14" fill="#FFFFFF" stroke="#D6CEC0" strokeWidth="2" />
                <text x="12" y="20" fill="#64748B" fontSize="12" fontWeight="700">
                  {i + 1}
                </text>
                <g transform={`translate(45, 46) rotate(${isDifferent ? 45 : -45})`}>
                  <line x1="-18" y1="0" x2="16" y2="0" stroke="#14213D" strokeWidth="4" strokeLinecap="round" />
                  <path d="M7 -10L18 0L7 10" fill="none" stroke="#7B6EC4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            );
          })}
        </svg>
      );

    case 'count-triangles':
      return (
        <svg viewBox="0 0 280 240" className="h-auto w-full max-w-[300px]" role="img" aria-label="Overlapping star triangles">
          <rect width="280" height="240" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {/* Upward equilateral triangle */}
          <polygon
            points="140,30 58,172 222,172"
            fill="#EFEDF9"
            fillOpacity="0.65"
            stroke="#14213D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Downward equilateral triangle */}
          <polygon
            points="140,210 58,68 222,68"
            fill="#EAF2EE"
            fillOpacity="0.55"
            stroke="#7B6EC4"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'count-dots': {
      // 4x4 grid: 7 sage circles, 5 navy squares, 4 peach diamonds
      const cells = [
        'circle', 'square', 'diamond', 'circle',
        'square', 'circle', 'circle', 'diamond',
        'diamond', 'square', 'circle', 'square',
        'circle', 'diamond', 'square', 'circle',
      ] as const;
      return (
        <svg viewBox="0 0 280 240" className="h-auto w-full max-w-[300px]" role="img" aria-label="Grid of circles, squares, and diamonds">
          <rect width="280" height="240" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {cells.map((kind, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const cx = 44 + col * 64;
            const cy = 36 + row * 56;
            if (kind === 'circle') {
              return <circle key={idx} cx={cx} cy={cy} r="15" fill="#5E8774" />;
            }
            if (kind === 'square') {
              return <rect key={idx} x={cx - 13} y={cy - 13} width="26" height="26" rx="4" fill="#14213D" />;
            }
            return (
              <polygon
                key={idx}
                points={`${cx},${cy - 16} ${cx + 16},${cy} ${cx},${cy + 16} ${cx - 16},${cy}`}
                fill="#DF7B54"
              />
            );
          })}
        </svg>
      );
    }

    case 'pattern-tile':
      return (
        <svg viewBox="0 0 260 240" className="h-auto w-full max-w-[280px]" role="img" aria-label="3 by 3 checkerboard pattern with one mismatched tile">
          <rect width="260" height="240" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {/* Column headers */}
          {[1, 2, 3].map((c, idx) => (
            <text key={c} x={68 + idx * 62} y="24" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700">
              C{c}
            </text>
          ))}
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <text x="20" y={66 + row * 62} fill="#64748B" fontSize="11" fontWeight="700">
                R{row + 1}
              </text>
              {[0, 1, 2].map((col) => {
                const isOdd = row === 1 && col === 2; // Row 2, Col 3
                const fill = isOdd
                  ? '#7B6EC4'
                  : (row + col) % 2 === 0
                    ? '#F4EFE6'
                    : '#14213D';
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={40 + col * 62}
                    y={34 + row * 62}
                    width="56"
                    height="56"
                    rx="10"
                    fill={fill}
                    stroke="#D6CEC0"
                    strokeWidth="2"
                  />
                );
              })}
            </g>
          ))}
        </svg>
      );

    case 'count-squares':
      return (
        <svg viewBox="0 0 240 220" className="h-auto w-full max-w-[260px]" role="img" aria-label="2 by 2 square grid">
          <rect width="240" height="220" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          <rect x="45" y="35" width="150" height="150" fill="#EFEDF9" stroke="#14213D" strokeWidth="4" />
          <line x1="120" y1="35" x2="120" y2="185" stroke="#14213D" strokeWidth="4" />
          <line x1="45" y1="110" x2="195" y2="110" stroke="#14213D" strokeWidth="4" />
        </svg>
      );

    case 'odd-rotation': {
      const cards = ['A', 'B', 'C', 'D'];
      return (
        <svg viewBox="0 0 360 150" className="h-auto w-full max-w-[380px]" role="img" aria-label="Four shape cards A through D">
          {cards.map((label, idx) => {
            const x = 14 + idx * 86;
            const cx = x + 38;
            const cy = 84;
            return (
              <g key={label}>
                <rect x={x} y="16" width="76" height="114" rx="14" fill="#FFFFFF" stroke="#D6CEC0" strokeWidth="2" />
                <text x={cx} y="38" textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="700">
                  Card {label}
                </text>
                {label === 'C' ? (
                  <polygon
                    points={`${cx},${cy - 24} ${cx + 7},${cy - 7} ${cx + 24},${cy - 7} ${cx + 10},${cy + 4} ${cx + 15},${cy + 22} ${cx},${cy + 11} ${cx - 15},${cy + 22} ${cx - 10},${cy + 4} ${cx - 24},${cy - 7} ${cx - 7},${cy - 7}`}
                    fill="#DF7B54"
                    stroke="#14213D"
                    strokeWidth="2"
                  />
                ) : (
                  <polygon
                    points={Array.from({ length: 6 })
                      .map((_, k) => {
                        const a = (k * 60 - 30) * (Math.PI / 180);
                        return `${cx + Math.cos(a) * 23},${cy + Math.sin(a) * 23}`;
                      })
                      .join(' ')}
                    fill="#7B6EC4"
                    fillOpacity="0.25"
                    stroke="#14213D"
                    strokeWidth="2.5"
                  />
                )}
              </g>
            );
          })}
        </svg>
      );
    }

    case 'clock-mirror':
      return (
        <svg viewBox="0 0 320 200" className="h-auto w-full max-w-[340px]" role="img" aria-label="Mirror reflection of an analog clock showing 9 o clock">
          <rect width="320" height="200" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {/* Clock face showing 9:00 */}
          <circle cx="130" cy="102" r="66" fill="#FAF8F4" stroke="#14213D" strokeWidth="3.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={130 + Math.cos(rad) * 54}
                cy={102 + Math.sin(rad) * 54}
                r={deg % 90 === 0 ? 3.5 : 2}
                fill="#14213D"
              />
            );
          })}
          {/* Minute hand up (12) & Hour hand left (9) */}
          <line x1="130" y1="102" x2="130" y2="54" stroke="#7B6EC4" strokeWidth="4" strokeLinecap="round" />
          <line x1="130" y1="102" x2="92" y2="102" stroke="#14213D" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="130" cy="102" r="5" fill="#DF7B54" />
          {/* Mirror plane */}
          <line x1="236" y1="24" x2="236" y2="176" stroke="#5B8CC4" strokeWidth="3" strokeDasharray="6 4" />
          <text x="246" y="42" fill="#376496" fontSize="12" fontWeight="700">
            Mirror
          </text>
          <text x="130" y="186" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
            Reflected View: 9:00
          </text>
        </svg>
      );

    case 'color-shape-count': {
      // 4 peach triangles, 3 peach circles, 3 blue triangles, 2 sage squares = 12 items
      const items = [
        { shape: 'tri', color: '#DF7B54' },
        { shape: 'cir', color: '#DF7B54' },
        { shape: 'tri', color: '#5B8CC4' },
        { shape: 'tri', color: '#DF7B54' },
        { shape: 'sq', color: '#5E8774' },
        { shape: 'tri', color: '#5B8CC4' },
        { shape: 'cir', color: '#DF7B54' },
        { shape: 'tri', color: '#DF7B54' },
        { shape: 'cir', color: '#DF7B54' },
        { shape: 'sq', color: '#5E8774' },
        { shape: 'tri', color: '#DF7B54' },
        { shape: 'tri', color: '#5B8CC4' },
      ];
      return (
        <svg viewBox="0 0 320 210" className="h-auto w-full max-w-[340px]" role="img" aria-label="Twelve coloured geometric shapes">
          <rect width="320" height="210" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {items.map((item, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const cx = 48 + col * 74;
            const cy = 42 + row * 62;
            if (item.shape === 'tri') {
              return (
                <polygon
                  key={idx}
                  points={`${cx},${cy - 18} ${cx + 19},${cy + 15} ${cx - 19},${cy + 15}`}
                  fill={item.color}
                />
              );
            }
            if (item.shape === 'cir') {
              return <circle key={idx} cx={cx} cy={cy} r="16" fill={item.color} />;
            }
            return <rect key={idx} x={cx - 15} y={cy - 15} width="30" height="30" rx="4" fill={item.color} />;
          })}
        </svg>
      );
    }

    case 'symbol-pair': {
      // Tiles 1 & 4 match exactly; Tiles 2 & 3 differ
      const constellations: Array<Array<[number, number]>> = [
        [[18, 52], [36, 36], [56, 20]], // Tile 1
        [[56, 52], [36, 36], [18, 20]], // Tile 2 (mirrored)
        [[20, 24], [36, 48], [56, 24]], // Tile 3 (V-shape)
        [[18, 52], [36, 36], [56, 20]], // Tile 4 (exact match to 1!)
      ];
      return (
        <svg viewBox="0 0 340 120" className="h-auto w-full max-w-[360px]" role="img" aria-label="Four constellation tiles numbered 1 to 4">
          {constellations.map((pts, idx) => {
            const x = 12 + idx * 82;
            return (
              <g key={idx} transform={`translate(${x}, 14)`}>
                <rect width="72" height="84" rx="14" fill="#FFFFFF" stroke="#D6CEC0" strokeWidth="2" />
                <text x="10" y="18" fill="#64748B" fontSize="12" fontWeight="700">
                  {idx + 1}
                </text>
                {pts.map(([dx, dy], dIdx) => (
                  <circle key={dIdx} cx={dx} cy={dy + 8} r="5.5" fill="#14213D" />
                ))}
              </g>
            );
          })}
        </svg>
      );
    }

    case 'ring-count': {
      // 5 rings around center navy dot
      const ringColors = ['#5B8CC4', '#EAF2EE', '#7B6EC4', '#FDF0E9', '#14213D'];
      return (
        <svg viewBox="0 0 240 220" className="h-auto w-full max-w-[260px]" role="img" aria-label="Concentric rings around a center dot">
          <rect width="240" height="220" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {[90, 74, 58, 42, 26].map((r, idx) => (
            <circle
              key={r}
              cx="120"
              cy="110"
              r={r}
              fill={ringColors[idx]}
              stroke="#14213D"
              strokeWidth="1.5"
            />
          ))}
          <circle cx="120" cy="110" r="10" fill="#FAF8F4" stroke="#14213D" strokeWidth="2" />
        </svg>
      );
    }

    case 'line-intersection':
      return (
        <svg viewBox="0 0 260 210" className="h-auto w-full max-w-[280px]" role="img" aria-label="Two horizontal ribbons crossing two vertical ribbons">
          <rect width="260" height="210" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          {/* Two vertical ribbons */}
          <rect x="78" y="24" width="16" height="162" rx="8" fill="#7B6EC4" fillOpacity="0.82" />
          <rect x="166" y="24" width="16" height="162" rx="8" fill="#7B6EC4" fillOpacity="0.82" />
          {/* Two horizontal ribbons */}
          <rect x="30" y="64" width="200" height="16" rx="8" fill="#5E8774" fillOpacity="0.82" />
          <rect x="30" y="130" width="200" height="16" rx="8" fill="#5E8774" fillOpacity="0.82" />
        </svg>
      );

    case 'missing-corner':
    default:
      return (
        <svg viewBox="0 0 240 220" className="h-auto w-full max-w-[260px]" role="img" aria-label="Square mosaic missing one corner dot">
          <rect width="240" height="220" rx="16" fill="#FFFFFF" stroke="#E7E1D6" strokeWidth="2" />
          <rect x="44" y="34" width="152" height="152" rx="18" fill="#EFEDF9" stroke="#14213D" strokeWidth="3" />
          <circle cx="120" cy="110" r="24" fill="#FFFFFF" stroke="#7B6EC4" strokeWidth="3" />
          {/* Top-Left, Top-Right, Bottom-Right dots (Bottom-Left omitted) */}
          <circle cx="64" cy="54" r="8" fill="#DF7B54" />
          <circle cx="176" cy="54" r="8" fill="#DF7B54" />
          <circle cx="176" cy="166" r="8" fill="#DF7B54" />
        </svg>
      );
  }
}
