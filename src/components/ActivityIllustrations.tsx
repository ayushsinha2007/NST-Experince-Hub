import type { ActivityId } from '../types/hub';

/**
 * Hand-crafted organic studio illustrations with warm strokes and soft fills.
 * Designed to avoid futuristic/neon tropes and communicate curiosity & warmth.
 */
export function HeroStudioIllustration() {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[340px] select-none"
      aria-hidden="true"
    >
      {/* Organic soft backdrop blobs */}
      <path
        d="M52 126C36 82 76 34 134 32C182 30 202 58 248 48C296 38 334 78 322 132C312 178 264 210 204 206C146 202 68 172 52 126Z"
        fill="#F4EFE6"
      />
      <circle cx="88" cy="70" r="24" fill="#EFEDF9" />
      <circle cx="282" cy="158" r="26" fill="#EAF2EE" />
      <circle cx="268" cy="64" r="16" fill="#FDF0E9" />

      {/* Open sketchbook / notebook */}
      <rect
        x="86"
        y="76"
        width="188"
        height="112"
        rx="14"
        fill="#FFFFFF"
        stroke="#14213D"
        strokeWidth="2.5"
      />
      <line x1="180" y1="78" x2="180" y2="186" stroke="#D6CEC0" strokeWidth="2" />

      {/* Left page: Curiosity magnifying glass & curve */}
      <circle cx="130" cy="122" r="21" fill="#E8F0F8" stroke="#14213D" strokeWidth="2.5" />
      <path d="M122 117C124 112 129 110 134 111" stroke="#4A80B8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="145" y1="137" x2="160" y2="152" stroke="#14213D" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M104 162H144" stroke="#D6CEC0" strokeWidth="2.5" strokeLinecap="round" />

      {/* Right page: Code & growth sprout */}
      <path
        d="M204 108L194 118L204 128"
        stroke="#5E8774"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M244 108L254 118L244 128"
        stroke="#5E8774"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="229" y1="104" x2="219" y2="132" stroke="#DF7B54" strokeWidth="2.5" strokeLinecap="round" />

      {/* Sprout / idea leaf */}
      <path d="M224 168V146" stroke="#5E8774" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M224 156C224 146 236 142 242 146C242 154 234 159 224 156Z"
        fill="#EAF2EE"
        stroke="#5E8774"
        strokeWidth="2.2"
      />
      <path
        d="M224 152C224 143 212 139 206 143C206 151 214 155 224 152Z"
        fill="#EAF2EE"
        stroke="#5E8774"
        strokeWidth="2.2"
      />

      {/* Floating gentle lightbulb badge */}
      <g transform="translate(158, 30)">
        <circle cx="22" cy="22" r="22" fill="#FDF0E9" stroke="#14213D" strokeWidth="2.2" />
        <path
          d="M22 12C17.6 12 14 15.4 14 19.8C14 22.7 15.6 24.8 17.4 26.6C18.3 27.5 18.8 28.6 19 29.8H25C25.2 28.6 25.7 27.5 26.6 26.6C28.4 24.8 30 22.7 30 19.8C30 15.4 26.4 12 22 12Z"
          fill="#FFFFFF"
          stroke="#DF7B54"
          strokeWidth="2.2"
        />
        <line x1="19.5" y1="33" x2="24.5" y2="33" stroke="#14213D" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Playful hand-drawn stars / sparkles */}
      <path d="M58 148L61 155L68 158L61 161L58 168L55 161L48 158L55 155Z" fill="#7B6EC4" opacity="0.7" />
      <path d="M302 98L304.5 104L310.5 106.5L304.5 109L302 115L299.5 109L293.5 106.5L299.5 104Z" fill="#5B8CC4" opacity="0.8" />
    </svg>
  );
}

export function ActivityIllustration({ id }: { id: ActivityId }) {
  switch (id) {
    case 'ai-detective':
      return (
        <svg viewBox="0 0 120 92" fill="none" className="h-20 w-auto" aria-hidden="true">
          <rect x="14" y="14" width="64" height="52" rx="10" fill="#FFFFFF" stroke="#14213D" strokeWidth="2.2" />
          <path d="M22 54L36 38L48 49L57 41L70 54H22Z" fill="#E8F0F8" stroke="#4A80B8" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="34" cy="28" r="5" fill="#FDF0E9" stroke="#DF7B54" strokeWidth="1.8" />
          <circle cx="78" cy="52" r="20" fill="#FFFFFF" fillOpacity="0.92" stroke="#14213D" strokeWidth="2.4" />
          <circle cx="78" cy="52" r="12" fill="#E8F0F8" stroke="#4A80B8" strokeWidth="1.8" />
          <line x1="92" y1="66" x2="105" y2="79" stroke="#14213D" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      );

    case 'brain-test':
      return (
        <svg viewBox="0 0 120 92" fill="none" className="h-20 w-auto" aria-hidden="true">
          <path
            d="M36 62C25 62 18 54 18 44C18 37 22 31 28 28C29 20 36 14 45 14C52 14 57 18 60 23C63 18 68 14 75 14C84 14 91 20 92 28C98 31 102 37 102 44C102 54 95 62 84 62H36Z"
            fill="#FFFFFF"
            stroke="#14213D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M60 23V62" stroke="#7B6EC4" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="42" cy="39" r="6" fill="#EFEDF9" stroke="#7B6EC4" strokeWidth="2" />
          <rect x="70" y="33" width="12" height="12" rx="3" fill="#EFEDF9" stroke="#7B6EC4" strokeWidth="2" />
          <path d="M40 74H80" stroke="#7B6EC4" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="60" cy="74" r="4" fill="#7B6EC4" />
        </svg>
      );

    case 'code-cracker':
      return (
        <svg viewBox="0 0 120 92" fill="none" className="h-20 w-auto" aria-hidden="true">
          <rect x="16" y="16" width="88" height="60" rx="12" fill="#FFFFFF" stroke="#14213D" strokeWidth="2.2" />
          <line x1="16" y1="30" x2="104" y2="30" stroke="#E7E1D6" strokeWidth="2" />
          <circle cx="26" cy="23" r="2.5" fill="#DF7B54" />
          <circle cx="34" cy="23" r="2.5" fill="#5E8774" />
          <circle cx="42" cy="23" r="2.5" fill="#5B8CC4" />
          <path d="M44 45L34 53L44 61" stroke="#5E8774" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 45L86 53L76 61" stroke="#5E8774" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="64" y1="42" x2="56" y2="64" stroke="#14213D" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'ai-creator':
      return (
        <svg viewBox="0 0 120 92" fill="none" className="h-20 w-auto" aria-hidden="true">
          <path
            d="M28 68C18 60 18 41 29 29C41 16 64 14 82 22C98 29 102 47 92 59C84 68 70 64 62 67C54 70 40 77 28 68Z"
            fill="#FFFFFF"
            stroke="#14213D"
            strokeWidth="2.2"
          />
          <circle cx="42" cy="36" r="6" fill="#FDF0E9" stroke="#DF7B54" strokeWidth="2" />
          <circle cx="62" cy="30" r="5.5" fill="#EFEDF9" stroke="#7B6EC4" strokeWidth="2" />
          <circle cx="79" cy="40" r="5.5" fill="#EAF2EE" stroke="#5E8774" strokeWidth="2" />
          <circle cx="42" cy="54" r="5" fill="#EBF3FB" stroke="#5B8CC4" strokeWidth="2" />
          <path d="M72 60L96 36" stroke="#14213D" strokeWidth="3" strokeLinecap="round" />
          <path d="M68 64C64 68 62 74 66 76C71 77 75 71 74 66" fill="#DF7B54" />
        </svg>
      );

    case 'optical-illusions':
      return (
        <svg viewBox="0 0 120 92" fill="none" className="h-20 w-auto" aria-hidden="true">
          <path
            d="M16 46C28 27 44 20 60 20C76 20 92 27 104 46C92 65 76 72 60 72C44 72 28 65 16 46Z"
            fill="#FFFFFF"
            stroke="#14213D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="46" r="16" fill="#EBF3FB" stroke="#5B8CC4" strokeWidth="2.2" />
          <circle cx="60" cy="46" r="7" fill="#14213D" />
          <circle cx="64" cy="42" r="2.5" fill="#FFFFFF" />
          <path d="M32 78L48 78M36 74L32 78L36 82M72 78L88 78M84 74L88 78L84 82" stroke="#5B8CC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
