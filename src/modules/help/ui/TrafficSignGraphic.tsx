import React from 'react';
import type { TrafficSignCode } from '../domain/guides/types';

const SIGN_RED = '#D92D20';
const SIGN_BLUE = '#1570EF';
const SIGN_YELLOW = '#F7C927';
const SIGN_INK = '#18181B';
const SIGN_WHITE = '#FFFFFF';

function InvertedRedTriangle({
  topText,
  subText,
  filled,
}: {
  topText: string;
  subText?: string;
  filled?: boolean;
}) {
  return (
    <>
      <polygon
        points="14,18 106,18 60,104"
        fill={filled ? SIGN_RED : SIGN_WHITE}
        stroke={filled ? SIGN_WHITE : SIGN_RED}
        strokeWidth={filled ? 5 : 10}
        strokeLinejoin="round"
      />
      {filled && (
        <polygon
          points="10,14 110,14 60,109"
          fill="none"
          stroke={SIGN_RED}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      <text
        x="60"
        y={subText ? '43' : '48'}
        textAnchor="middle"
        fill={filled ? SIGN_WHITE : SIGN_BLUE}
        fontSize={topText.length > 2 ? '16' : '22'}
        fontWeight="700"
      >
        {topText}
      </text>
      {subText && (
        <text
          x="60"
          y="63"
          textAnchor="middle"
          fill={filled ? SIGN_WHITE : SIGN_INK}
          fontSize="12"
          fontWeight="700"
        >
          {subText}
        </text>
      )}
    </>
  );
}

function OctagonStop({ mainText, subText }: { mainText: string; subText?: string }) {
  return (
    <>
      <polygon
        points="38,12 82,12 108,38 108,82 82,108 38,108 12,82 12,38"
        fill={SIGN_RED}
        stroke={SIGN_WHITE}
        strokeWidth="4"
      />
      <polygon
        points="37,9 83,9 111,37 111,83 83,111 37,111 9,83 9,37"
        fill="none"
        stroke={SIGN_RED}
        strokeWidth="2.5"
      />
      <text
        x="60"
        y={subText ? '56' : '70'}
        textAnchor="middle"
        fill={SIGN_WHITE}
        fontSize={mainText.length === 1 ? '38' : '24'}
        fontWeight="700"
      >
        {mainText}
      </text>
      {subText && (
        <text x="60" y="80" textAnchor="middle" fill={SIGN_WHITE} fontSize="14" fontWeight="700">
          {subText}
        </text>
      )}
    </>
  );
}

function NoEntryCircle() {
  return (
    <>
      <circle cx="60" cy="60" r="46" fill={SIGN_RED} stroke={SIGN_WHITE} strokeWidth="3" />
      <rect x="26" y="51" width="68" height="18" rx="3" fill={SIGN_WHITE} />
    </>
  );
}

function SpeedLimitCircle({ speed, label }: { speed: string; label?: string }) {
  return (
    <>
      <circle cx="60" cy="60" r="46" fill={SIGN_WHITE} stroke={SIGN_RED} strokeWidth="10" />
      <text
        x="60"
        y={label ? '64' : '71'}
        textAnchor="middle"
        fill={SIGN_INK}
        fontSize="36"
        fontWeight="700"
      >
        {speed}
      </text>
      {label && (
        <text x="60" y="83" textAnchor="middle" fill={SIGN_INK} fontSize="10" fontWeight="700">
          {label}
        </text>
      )}
    </>
  );
}

function ParkingRestrictionCircle({ doubleCross }: { doubleCross?: boolean }) {
  return (
    <>
      <circle cx="60" cy="60" r="46" fill={SIGN_BLUE} stroke={SIGN_RED} strokeWidth="10" />
      <line x1="29" y1="29" x2="91" y2="91" stroke={SIGN_RED} strokeWidth="10" strokeLinecap="round" />
      {doubleCross && (
        <line
          x1="91"
          y1="29"
          x2="29"
          y2="91"
          stroke={SIGN_RED}
          strokeWidth="10"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

function OneWayBox({ circle }: { circle?: boolean }) {
  return circle ? (
    <>
      <circle cx="60" cy="60" r="46" fill={SIGN_BLUE} />
      <path
        d="M60 28 L80 50 H67 V90 H53 V50 H40 Z"
        fill={SIGN_WHITE}
      />
    </>
  ) : (
    <>
      <rect x="14" y="34" width="92" height="52" rx="6" fill={SIGN_BLUE} />
      <path d="M28 60 H74 V46 L94 60 L74 74 V60" fill={SIGN_WHITE} stroke={SIGN_WHITE} strokeWidth="4" strokeLinejoin="round" />
    </>
  );
}

function CrosswalkPentagon() {
  return (
    <>
      <polygon
        points="60,12 104,42 104,104 16,104 16,42"
        fill={SIGN_BLUE}
        stroke={SIGN_WHITE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="36" r="6" fill={SIGN_WHITE} />
      <path
        d="M60 45 L50 66 L42 82 M60 45 L70 64 L78 82 M48 54 L60 49 L73 56"
        stroke={SIGN_WHITE}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M28 91 H39 M48 91 H59 M68 91 H79 M88 91 H94"
        stroke={SIGN_WHITE}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  );
}

function WarningFrame({
  shape,
  fill = SIGN_YELLOW,
  children,
}: {
  shape: 'diamond' | 'triangle';
  fill?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {shape === 'diamond' ? (
        <polygon
          points="60,10 110,60 60,110 10,60"
          fill={fill}
          stroke={SIGN_INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      ) : (
        <polygon
          points="60,14 108,100 12,100"
          fill={fill}
          stroke={SIGN_RED}
          strokeWidth="8"
          strokeLinejoin="round"
        />
      )}
      {children}
    </>
  );
}

function TrainIcon({ yOffset = 0 }: { yOffset?: number }) {
  return (
    <g transform={`translate(0, ${yOffset})`}>
      <rect x="44" y="42" width="32" height="28" rx="4" fill={SIGN_INK} />
      <rect x="49" y="47" width="22" height="10" rx="2" fill={SIGN_WHITE} />
      <circle cx="51" cy="63" r="2.5" fill={SIGN_WHITE} />
      <circle cx="69" cy="63" r="2.5" fill={SIGN_WHITE} />
      <path d="M46 72 L40 82 M74 72 L80 82 M42 78 H78" stroke={SIGN_INK} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function SlipperyIcon({ yOffset = 0 }: { yOffset?: number }) {
  return (
    <g transform={`translate(0, ${yOffset})`}>
      <rect x="45" y="38" width="30" height="18" rx="4" fill={SIGN_INK} />
      <rect x="49" y="41" width="22" height="7" rx="1.5" fill={SIGN_WHITE} />
      <path
        d="M44 62 Q38 69 45 75 Q52 81 44 87 M74 62 Q68 69 75 75 Q82 81 74 87"
        fill="none"
        stroke={SIGN_INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </g>
  );
}

function PedestrianIcon({ yOffset = 0 }: { yOffset?: number }) {
  return (
    <g transform={`translate(0, ${yOffset})`}>
      <circle cx="60" cy="43" r="5" fill={SIGN_INK} />
      <path
        d="M60 50 L53 68 L46 82 M60 50 L68 67 L74 82 M49 59 L60 54 L71 61"
        fill="none"
        stroke={SIGN_INK}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function renderSignShape(signCode: TrafficSignCode): React.ReactNode {
  switch (signCode) {
    case 'jp-stop':
      return <InvertedRedTriangle topText="止まれ" subText="STOP" filled />;
    case 'jp-slow':
      return <InvertedRedTriangle topText="徐行" />;
    case 'tw-yield':
      return <InvertedRedTriangle topText="讓" />;
    case 'th-yield':
      return <InvertedRedTriangle topText="ให้ทาง" />;
    case 'kr-yield':
      return <InvertedRedTriangle topText="양보" />;
    case 'tw-stop':
      return <OctagonStop mainText="停" />;
    case 'th-stop':
      return <OctagonStop mainText="หยุด" subText="STOP" />;
    case 'kr-stop':
      return <OctagonStop mainText="정지" subText="STOP" />;
    case 'jp-no-entry':
    case 'tw-no-entry':
    case 'th-no-entry':
    case 'kr-no-entry':
      return <NoEntryCircle />;
    case 'jp-road-closed':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill={SIGN_WHITE} stroke={SIGN_RED} strokeWidth="10" />
          <line x1="29" y1="29" x2="91" y2="91" stroke={SIGN_RED} strokeWidth="10" strokeLinecap="round" />
        </>
      );
    case 'jp-speed-limit':
    case 'tw-speed-limit':
    case 'kr-speed-limit':
      return <SpeedLimitCircle speed="50" label="km/h" />;
    case 'th-speed-limit':
      return <SpeedLimitCircle speed="80" label="km/h" />;
    case 'jp-no-parking':
    case 'tw-no-parking':
    case 'th-no-parking':
    case 'kr-no-parking':
      return <ParkingRestrictionCircle />;
    case 'jp-no-stopping':
    case 'tw-no-stopping':
    case 'th-no-stopping':
    case 'kr-no-stopping':
      return <ParkingRestrictionCircle doubleCross />;
    case 'th-no-uturn':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill={SIGN_WHITE} stroke={SIGN_RED} strokeWidth="10" />
          <path
            d="M46 82 V52 A14 14 0 0 1 74 52 V74 M67 67 L74 76 L81 67"
            fill="none"
            stroke={SIGN_INK}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="29" y1="29" x2="91" y2="91" stroke={SIGN_RED} strokeWidth="9" strokeLinecap="round" />
        </>
      );
    case 'kr-school-zone':
      return (
        <>
          <rect x="18" y="14" width="84" height="92" rx="10" fill={SIGN_YELLOW} stroke={SIGN_INK} strokeWidth="3" />
          <circle cx="60" cy="54" r="28" fill={SIGN_WHITE} stroke={SIGN_RED} strokeWidth="7" />
          <text x="60" y="64" textAnchor="middle" fill={SIGN_INK} fontSize="26" fontWeight="700">
            30
          </text>
          <text x="60" y="96" textAnchor="middle" fill={SIGN_INK} fontSize="10" fontWeight="700">
            어린이보호
          </text>
        </>
      );
    case 'jp-one-way':
    case 'tw-one-way':
      return <OneWayBox />;
    case 'kr-one-way':
      return <OneWayBox circle />;
    case 'jp-pedestrian-crossing':
    case 'kr-pedestrian':
      return <CrosswalkPentagon />;
    case 'jp-railroad':
    case 'th-railroad':
      return (
        <WarningFrame shape="diamond">
          <TrainIcon />
        </WarningFrame>
      );
    case 'jp-slippery':
    case 'th-slippery':
      return (
        <WarningFrame shape="diamond">
          <SlipperyIcon />
        </WarningFrame>
      );
    case 'th-pedestrian':
      return (
        <WarningFrame shape="diamond">
          <PedestrianIcon />
        </WarningFrame>
      );
    case 'jp-falling-rocks':
      return (
        <WarningFrame shape="diamond">
          <polygon points="34,82 54,44 54,82" fill={SIGN_INK} />
          <circle cx="70" cy="48" r="5" fill={SIGN_INK} />
          <circle cx="77" cy="61" r="4.5" fill={SIGN_INK} />
          <circle cx="68" cy="72" r="6" fill={SIGN_INK} />
        </WarningFrame>
      );
    case 'tw-pedestrian':
      return (
        <WarningFrame shape="triangle" fill={SIGN_WHITE}>
          <PedestrianIcon yOffset={10} />
        </WarningFrame>
      );
    case 'tw-railroad':
      return (
        <WarningFrame shape="triangle" fill={SIGN_WHITE}>
          <TrainIcon yOffset={12} />
        </WarningFrame>
      );
    case 'tw-slippery':
      return (
        <WarningFrame shape="triangle" fill={SIGN_WHITE}>
          <SlipperyIcon yOffset={10} />
        </WarningFrame>
      );
    case 'kr-slippery':
      return (
        <WarningFrame shape="triangle" fill={SIGN_YELLOW}>
          <SlipperyIcon yOffset={10} />
        </WarningFrame>
      );
  }
}

export default function TrafficSignGraphic({
  signCode,
  label,
  className = 'h-24 w-24 shrink-0',
}: {
  signCode: TrafficSignCode;
  label: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="4 4 112 112"
      className={className}
      role="img"
      aria-label={label}
    >
      {renderSignShape(signCode)}
    </svg>
  );
}
