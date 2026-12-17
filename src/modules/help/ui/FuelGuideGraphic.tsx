import React from 'react';
import type { RouteLanguage } from '@/i18n/locales';
import {
  getFuelDiagramLabels,
  type FuelDiagramLabels,
  type RefuelingDiagramId,
} from '../domain/guides/refuelingGuide';

const BG = '#FAF8F5';
const SURFACE = '#EBE9E4';
const CARD = '#FFFFFF';
const INK = '#2B2B2B';
const MUTED = '#6B7280';
const BORDER = '#D6D3CD';
const SKY = '#25A5E3';
const SKY_DARK = '#1A84B8';
const CORAL = '#FF7F50';
const RED = '#D92D20';
const YELLOW = '#F7C927';
const GREEN = '#16A34A';
const FONT = 'system-ui, -apple-system, "Noto Sans", sans-serif';

interface FuelGuideGraphicProps {
  diagram: RefuelingDiagramId;
  lang: RouteLanguage;
  label: string;
  className?: string;
}

function CanvasFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect width="480" height="340" rx="14" fill={BG} />
      <rect x="16" y="16" width="448" height="308" rx="18" fill={SURFACE} />
      {children}
    </>
  );
}

function NozzleHandle({
  x,
  y,
  color,
  jpText,
  subText,
  textColor = '#FFFFFF',
  highlighted,
}: {
  x: number;
  y: number;
  color: string;
  jpText: string;
  subText: string;
  textColor?: string;
  highlighted?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Header plaque */}
      <rect
        x="0"
        y="0"
        width="74"
        height="34"
        rx="6"
        fill={color}
        stroke={highlighted ? CORAL : INK}
        strokeWidth={highlighted ? 2.4 : 1.5}
      />
      <text
        x="37"
        y="16"
        textAnchor="middle"
        fill={textColor}
        fontSize="11.5"
        fontWeight="700"
        fontFamily={FONT}
      >
        {jpText}
      </text>
      <text
        x="37"
        y="29"
        textAnchor="middle"
        fill={textColor}
        fontSize="8.5"
        fontWeight="600"
        opacity="0.92"
        fontFamily={FONT}
      >
        {subText}
      </text>

      {/* Holster plate */}
      <rect x="13" y="42" width="48" height="72" rx="7" fill="#D5D2CB" stroke={INK} strokeWidth="1.6" />
      {/* Hose loop */}
      <path
        d="M37 104 C37 132 18 134 18 110"
        fill="none"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Nozzle spout + colour grip */}
      <path d="M35 46 L42 46 L40 62 L34 62 Z" fill="#9CA3AF" stroke={INK} strokeWidth="1.5" />
      <rect x="27" y="60" width="20" height="36" rx="5" fill={color} stroke={INK} strokeWidth="1.8" />
      <path d="M29 70 H23 V88 H29" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </g>
  );
}

function FuelGaugeDial({
  x,
  y,
  fullLabel,
  needleToFull = true,
  sideArrow,
}: {
  x: number;
  y: number;
  fullLabel?: string;
  needleToFull?: boolean;
  sideArrow?: 'left' | 'right';
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="56" cy="56" r="50" fill={CARD} stroke={INK} strokeWidth="2.2" />
      <path
        d="M22 64 A35 35 0 0 1 90 64"
        fill="none"
        stroke={BORDER}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {needleToFull && (
        <path
          d="M56 29 A35 35 0 0 1 90 64"
          fill="none"
          stroke={CORAL}
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}
      <text x="20" y="79" textAnchor="middle" fill={MUTED} fontSize="11" fontWeight="700" fontFamily={FONT}>
        E
      </text>
      <text
        x="92"
        y="79"
        textAnchor="middle"
        fill={needleToFull ? CORAL : INK}
        fontSize="12"
        fontWeight="800"
        fontFamily={FONT}
      >
        F
      </text>
      {/* Pump icon + side triangle */}
      <rect x="47" y="39" width="12" height="14" rx="2" fill={INK} />
      <rect x="49" y="41" width="8" height="5" fill={CARD} />
      <path d="M59 42 H62 V51" fill="none" stroke={INK} strokeWidth="1.5" />
      {sideArrow === 'left' && (
        <polygon points="36,46 43,41 43,51" fill={CORAL} />
      )}
      {sideArrow === 'right' && (
        <polygon points="76,46 69,41 69,51" fill={CORAL} />
      )}
      {/* Needle */}
      {needleToFull ? (
        <line x1="56" y1="68" x2="83" y2="55" stroke={CORAL} strokeWidth="3.2" strokeLinecap="round" />
      ) : (
        <line x1="56" y1="68" x2="46" y2="39" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="56" cy="68" r="5" fill={INK} />
      {fullLabel && (
        <g transform="translate(18, 86)">
          <rect width="76" height="22" rx="11" fill={CORAL} />
          <text x="38" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
            {fullLabel}
          </text>
        </g>
      )}
    </g>
  );
}

function PaperReceipt({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M0 6 C0 2.7 2.7 0 6 0 H74 C77.3 0 80 2.7 80 6 V96 L72 90 L64 96 L56 90 L48 96 L40 90 L32 96 L24 90 L16 96 L8 90 L0 96 Z"
        fill={CARD}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="12" y="14" width="38" height="6" rx="3" fill={INK} opacity="0.75" />
      <line x1="12" y1="30" x2="68" y2="30" stroke={BORDER} strokeWidth="2" />
      <line x1="12" y1="42" x2="54" y2="42" stroke={BORDER} strokeWidth="2" />
      <line x1="12" y1="54" x2="64" y2="54" stroke={BORDER} strokeWidth="2" />
      <circle cx="62" cy="70" r="10" fill={GREEN} />
      <path d="M57 70 L61 74 L68 66" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="40" y="114" textAnchor="middle" fill={INK} fontSize="10.5" fontWeight="700" fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

function FuelMatchDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      {/* Left card: fuel flap sticker */}
      <rect x="26" y="30" width="156" height="232" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <text x="104" y="54" textAnchor="middle" fill={INK} fontSize="12" fontWeight="700" fontFamily={FONT}>
        {t.flapTitle}
      </text>
      <path d="M38 158 Q44 96 102 86 H172 V214 H38 Z" fill={SKY} stroke={INK} strokeWidth="2" />
      <rect x="60" y="126" width="42" height="44" rx="7" fill="#1E293B" stroke={INK} strokeWidth="1.8" />
      <circle cx="81" cy="148" r="13" fill="#475569" stroke={INK} strokeWidth="1.5" />
      <path d="M102 126 L166 114 V182 L102 170 Z" fill={SKY_DARK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="108" y="128" width="52" height="40" rx="5" fill={CARD} stroke={CORAL} strokeWidth="2.4" />
      <rect x="113" y="134" width="42" height="16" rx="3" fill={RED} />
      <text x="134" y="145.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily={FONT}>
        レギュラー
      </text>
      <text x="134" y="161" textAnchor="middle" fill={INK} fontSize="7.5" fontWeight="600" fontFamily={FONT}>
        {t.regularLabel}
      </text>

      {/* Connector arrow */}
      <line x1="186" y1="148" x2="206" y2="148" stroke={CORAL} strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="203,141 215,148 203,155" fill={CORAL} />
      <text x="199" y="132" textAnchor="middle" fill={CORAL} fontSize="9" fontWeight="800" fontFamily={FONT}>
        {t.matchLabel}
      </text>

      {/* Right card: 3 nozzles cleanly inside 238px */}
      <rect x="218" y="30" width="236" height="232" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <NozzleHandle x={224} y={50} color={RED} jpText="レギュラー" subText={t.regularLabel} highlighted />
      <NozzleHandle x={299} y={50} color={YELLOW} jpText="ハイオク" subText={t.highOctaneLabel} textColor="#18181B" />
      <NozzleHandle x={374} y={50} color={GREEN} jpText="軽油" subText={t.dieselLabel} />

      {/* Bottom warning strip */}
      <rect x="26" y="274" width="428" height="36" rx="10" fill={CARD} stroke={CORAL} strokeWidth="1.6" />
      <circle cx="48" cy="292" r="10" fill={CORAL} />
      <text x="48" y="296" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily={FONT}>
        !
      </text>
      <text x="68" y="296" fill={INK} fontSize="11.5" fontWeight="600" fontFamily={FONT}>
        {t.nozzleCaution}
      </text>
    </CanvasFrame>
  );
}

function WrongFuelDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      {/* Panel 1: Stop & holster nozzle */}
      <rect x="26" y="34" width="132" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <rect x="52" y="54" width="80" height="122" rx="8" fill={SURFACE} stroke={INK} strokeWidth="2" />
      <rect x="64" y="68" width="56" height="28" rx="4" fill={CARD} stroke={INK} strokeWidth="1.5" />
      <rect x="82" y="110" width="20" height="44" rx="5" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      {/* Coral return arrow */}
      <path d="M108 148 C122 148 124 128 112 122" fill="none" stroke={CORAL} strokeWidth="3" strokeLinecap="round" />
      <polygon points="116,116 106,121 114,128" fill={CORAL} />
      <circle cx="92" cy="216" r="18" fill={CORAL} />
      <rect x="84" y="208" width="16" height="16" rx="2" fill="#FFFFFF" />
      <text x="92" y="266" textAnchor="middle" fill={INK} fontSize="12" fontWeight="700" fontFamily={FONT}>
        {t.stopStep}
      </text>

      {/* Arrow 1 -> 2 */}
      <polygon points="163,164 171,170 163,176" fill={MUTED} />

      {/* Panel 2: Key & Ignition crossed out */}
      <rect x="174" y="34" width="132" height="272" rx="14" fill={CARD} stroke={RED} strokeWidth="2" />
      {/* Ignition barrel */}
      <circle cx="240" cy="112" r="34" fill={SURFACE} stroke={INK} strokeWidth="2" />
      <circle cx="240" cy="112" r="22" fill={CARD} stroke={INK} strokeWidth="1.6" />
      <rect x="236" y="98" width="8" height="28" rx="2" fill={INK} />
      {/* Key below */}
      <rect x="218" y="160" width="22" height="16" rx="4" fill={INK} />
      <rect x="240" y="165" width="26" height="6" rx="2" fill="#9CA3AF" stroke={INK} strokeWidth="1.4" />
      {/* Giant prohibition slash */}
      <circle cx="240" cy="138" r="54" fill="none" stroke={RED} strokeWidth="7" />
      <line x1="202" y1="100" x2="278" y2="176" stroke={RED} strokeWidth="7" strokeLinecap="round" />
      <rect x="192" y="206" width="96" height="26" rx="13" fill={RED} />
      <text x="240" y="223" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
        {t.engineOff}
      </text>
      <text x="240" y="266" textAnchor="middle" fill={RED} fontSize="12" fontWeight="700" fontFamily={FONT}>
        {t.noStartStep}
      </text>

      {/* Arrow 2 -> 3 */}
      <polygon points="311,164 319,170 311,176" fill={MUTED} />

      {/* Panel 3: Safe distance + phone call */}
      <rect x="322" y="34" width="132" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      {/* Mini blue car parked */}
      <rect x="344" y="138" width="54" height="26" rx="8" fill={SKY} stroke={INK} strokeWidth="1.8" />
      <circle cx="356" cy="166" r="6" fill={INK} />
      <circle cx="386" cy="166" r="6" fill={INK} />
      {/* Person standing safely away calling */}
      <circle cx="422" cy="112" r="11" fill={INK} />
      <path d="M408 168 L412 128 H432 L436 168 Z" fill="#9CA3AF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Coral smartphone */}
      <rect x="403" y="108" width="11" height="20" rx="3" fill={CORAL} stroke={INK} strokeWidth="1.5" />
      {/* Signal waves */}
      <path d="M395 104 C391 110 391 118 395 124" fill="none" stroke={CORAL} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M388 100 C382 109 382 119 388 128" fill="none" stroke={CORAL} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="388" cy="216" r="18" fill={SKY} />
      <path d="M381 209 C381 209 384 207 386 210 L388 214 L385 216 C386 219 389 221 392 222 L394 219 L398 221 C400 223 398 226 398 226 C394 228 380 218 381 209 Z" fill="#FFFFFF" />
      <text x="388" y="266" textAnchor="middle" fill={INK} fontSize="12" fontWeight="700" fontFamily={FONT}>
        {t.callStep}
      </text>
    </CanvasFrame>
  );
}

function FullTankDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      <rect x="28" y="34" width="210" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <FuelGaugeDial x={77} y={64} fullLabel={t.fullLabel} needleToFull />
      <text x="133" y="228" textAnchor="middle" fill={INK} fontSize="12" fontWeight="700" fontFamily={FONT}>
        {t.keepReceiptLabel}
      </text>
      {/* Small blue car + return bay silhouette */}
      <rect x="78" y="246" width="110" height="32" rx="10" fill={SKY} stroke={INK} strokeWidth="1.8" />
      <path d="M98 246 L110 232 H154 L168 246 Z" fill="#E0F2FE" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="102" cy="278" r="10" fill={INK} />
      <circle cx="164" cy="278" r="10" fill={INK} />

      {/* Right panel: receipt */}
      <rect x="256" y="34" width="196" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <PaperReceipt x={314} y={96} label={t.receiptLabel} />
    </CanvasFrame>
  );
}

function ParkEngineOffDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      {/* Left inset: dashboard gauge arrow */}
      <rect x="28" y="34" width="152" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <FuelGaugeDial x={48} y={56} needleToFull={false} sideArrow="left" />
      <text x="104" y="196" textAnchor="middle" fill={INK} fontSize="11.5" fontWeight="700" fontFamily={FONT}>
        {t.fuelSideHint}
      </text>
      {/* Ignition OFF badge */}
      <rect x="44" y="222" width="120" height="58" rx="10" fill={SURFACE} stroke={INK} strokeWidth="1.6" />
      <circle cx="72" cy="251" r="13" fill={CORAL} />
      <rect x="67" y="245" width="10" height="12" rx="2" fill="#FFFFFF" />
      <text x="122" y="255" textAnchor="middle" fill={INK} fontSize="11" fontWeight="800" fontFamily={FONT}>
        {t.engineOff}
      </text>

      {/* Right panel: car aligned on fuel-flap side beside pump */}
      <rect x="196" y="34" width="256" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      {/* Pump island */}
      <rect x="218" y="76" width="56" height="148" rx="8" fill={SURFACE} stroke={INK} strokeWidth="2" />
      <rect x="226" y="88" width="40" height="34" rx="4" fill={CARD} stroke={INK} strokeWidth="1.5" />
      <rect x="230" y="138" width="10" height="24" rx="3" fill={RED} />
      <rect x="243" y="138" width="10" height="24" rx="3" fill={YELLOW} />
      <rect x="256" y="138" width="10" height="24" rx="3" fill={GREEN} />

      {/* Top-down sky blue car aligned on left fuel-flap side */}
      <rect x="314" y="74" width="94" height="176" rx="24" fill={SKY} stroke={INK} strokeWidth="2.2" />
      <rect x="326" y="106" width="70" height="34" rx="8" fill="#E0F2FE" stroke={INK} strokeWidth="1.6" />
      <rect x="328" y="182" width="66" height="26" rx="7" fill="#E0F2FE" stroke={INK} strokeWidth="1.6" />
      {/* Coral alignment highlight on fuel-flap side */}
      <rect x="307" y="186" width="12" height="24" rx="4" fill={CORAL} stroke={INK} strokeWidth="1.5" />
      <line x1="278" y1="198" x2="303" y2="198" stroke={CORAL} strokeWidth="2.6" strokeDasharray="4 4" />

      {/* White parking box */}
      <path d="M298 62 V264 H424 V62" fill="none" stroke={BORDER} strokeWidth="2.5" strokeDasharray="8 6" />
    </CanvasFrame>
  );
}

function SelfPaymentDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      <rect x="28" y="30" width="424" height="280" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      {/* Touchscreen panel */}
      <rect x="46" y="52" width="244" height="194" rx="10" fill={SURFACE} stroke={INK} strokeWidth="2" />
      <rect x="58" y="64" width="220" height="24" rx="4" fill={INK} />
      <text x="168" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
        {t.payStepHint}
      </text>

      {/* Card option */}
      <rect x="62" y="102" width="98" height="62" rx="8" fill={CARD} stroke={SKY} strokeWidth="2.2" />
      <rect x="86" y="114" width="48" height="28" rx="4" fill={SKY} />
      <rect x="86" y="120" width="48" height="6" fill={INK} />
      <text x="111" y="156" textAnchor="middle" fill={INK} fontSize="11" fontWeight="700" fontFamily={FONT}>
        {t.cardLabel}
      </text>

      {/* Cash option */}
      <rect x="176" y="102" width="98" height="62" rx="8" fill={CARD} stroke={INK} strokeWidth="1.8" />
      <rect x="200" y="114" width="48" height="28" rx="4" fill="#DCFCE7" stroke={GREEN} strokeWidth="1.8" />
      <text x="224" y="133" textAnchor="middle" fill={GREEN} fontSize="14" fontWeight="800" fontFamily={FONT}>
        ¥
      </text>
      <text x="225" y="156" textAnchor="middle" fill={INK} fontSize="11" fontWeight="700" fontFamily={FONT}>
        {t.cashLabel}
      </text>

      {/* Full preset button highlighted */}
      <rect x="62" y="178" width="212" height="52" rx="8" fill={CORAL} stroke={INK} strokeWidth="1.8" />
      <text x="168" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
        満タン · {t.fullPresetLabel}
      </text>
      <text x="168" y="219" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" opacity="0.92" fontFamily={FONT}>
        AUTO-FULL
      </text>

      {/* Right hardware slots: Card + Cash */}
      <rect x="314" y="52" width="120" height="86" rx="10" fill={SURFACE} stroke={INK} strokeWidth="1.8" />
      <rect x="332" y="72" width="84" height="10" rx="3" fill={INK} />
      <rect x="348" y="80" width="52" height="36" rx="4" fill={SKY} stroke={INK} strokeWidth="1.6" />
      <text x="374" y="130" textAnchor="middle" fill={INK} fontSize="10.5" fontWeight="700" fontFamily={FONT}>
        {t.cardLabel}
      </text>

      <rect x="314" y="156" width="120" height="90" rx="10" fill={SURFACE} stroke={INK} strokeWidth="1.8" />
      <rect x="332" y="176" width="84" height="10" rx="3" fill={INK} />
      <rect x="348" y="184" width="52" height="36" rx="3" fill="#DCFCE7" stroke={GREEN} strokeWidth="1.6" />
      <text x="374" y="206" textAnchor="middle" fill={GREEN} fontSize="14" fontWeight="800" fontFamily={FONT}>
        ¥
      </text>
      <text x="374" y="236" textAnchor="middle" fill={INK} fontSize="10.5" fontWeight="700" fontFamily={FONT}>
        {t.cashLabel}
      </text>

      <text x="240" y="286" textAnchor="middle" fill={MUTED} fontSize="11" fontWeight="600" fontFamily={FONT}>
        セルフ · Self-service kiosk
      </text>
    </CanvasFrame>
  );
}

function FillAndReceiptDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      {/* Left: nozzle inserted fully + auto-stop click */}
      <rect x="28" y="34" width="246" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <path d="M28 156 Q40 100 104 94 H192 V228 H28 Z" fill={SKY} stroke={INK} strokeWidth="2" />
      <circle cx="112" cy="158" r="24" fill="#1E293B" stroke={INK} strokeWidth="2" />
      {/* Nozzle inserted */}
      <path d="M108 156 L174 128 L188 150 L122 170 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M180 144 C204 166 206 206 186 232" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {/* Auto-stop badge */}
      <rect x="52" y="50" width="198" height="34" rx="17" fill={CORAL} />
      <text x="151" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
        {t.autoStopLabel} · {t.noTopUpLabel}
      </text>

      {/* Right: receipt + change */}
      <rect x="292" y="34" width="160" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      <PaperReceipt x={332} y={70} label={t.receiptLabel} />
      {/* Coins */}
      <circle cx="352" cy="244" r="14" fill={YELLOW} stroke={INK} strokeWidth="1.8" />
      <text x="352" y="249" textAnchor="middle" fill={INK} fontSize="12" fontWeight="800" fontFamily={FONT}>
        ¥
      </text>
      <circle cx="388" cy="248" r="12" fill="#E5E7EB" stroke={INK} strokeWidth="1.8" />
    </CanvasFrame>
  );
}

function FullServicePullInDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      <rect x="28" y="34" width="424" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      {/* Attendant guiding */}
      <circle cx="122" cy="112" r="16" fill={INK} />
      <path d="M104 106 H140 L144 98 H108 Z" fill={SKY} stroke={INK} strokeWidth="1.8" />
      <path d="M98 214 L106 134 H138 L146 214 Z" fill={SKY_DARK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Guiding hand/flag */}
      <path d="M138 148 L174 128" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="170" y="114" width="22" height="18" rx="4" fill={CORAL} stroke={INK} strokeWidth="1.6" />

      {/* Sky-blue car pulling in */}
      <rect x="220" y="156" width="190" height="58" rx="14" fill={SKY} stroke={INK} strokeWidth="2" />
      <path d="M248 156 L270 120 H366 L392 156 Z" fill="#E0F2FE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="266" cy="214" r="18" fill={INK} />
      <circle cx="266" cy="214" r="8" fill="#E5E7EB" />
      <circle cx="368" cy="214" r="18" fill={INK} />
      <circle cx="368" cy="214" r="8" fill="#E5E7EB" />

      {/* Bottom caption badge */}
      <rect x="120" y="252" width="240" height="32" rx="16" fill={SURFACE} stroke={BORDER} strokeWidth="1.5" />
      <text x="240" y="272" textAnchor="middle" fill={INK} fontSize="11.5" fontWeight="700" fontFamily={FONT}>
        {t.pullInHint}
      </text>
    </CanvasFrame>
  );
}

function FullServiceOrderDiagram({ t }: { t: FuelDiagramLabels }) {
  return (
    <CanvasFrame>
      <rect x="28" y="34" width="424" height="272" rx="14" fill={CARD} stroke={BORDER} strokeWidth="1.5" />
      {/* Car window frame on left */}
      <path d="M28 110 H164 L190 190 V306 H28 Z" fill={SKY} stroke={INK} strokeWidth="2" />
      <rect x="44" y="124" width="110" height="72" rx="8" fill="#E0F2FE" stroke={INK} strokeWidth="1.8" />
      <circle cx="96" cy="164" r="16" fill={INK} />
      <path d="M74 196 C78 180 114 180 118 196 Z" fill="#9CA3AF" stroke={INK} strokeWidth="1.8" />

      {/* Speech phrase card */}
      <rect x="212" y="54" width="218" height="218" rx="14" fill={SURFACE} stroke={CORAL} strokeWidth="2.2" />
      <text x="321" y="80" textAnchor="middle" fill={CORAL} fontSize="11" fontWeight="800" fontFamily={FONT}>
        {t.sayPhraseLabel}
      </text>

      <rect x="228" y="94" width="186" height="46" rx="8" fill={RED} />
      <text x="321" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
        レギュラー・満タン
      </text>
      <text x="321" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily={FONT}>
        {t.regularLabel} · {t.fullPresetLabel}
      </text>

      <rect x="228" y="150" width="186" height="46" rx="8" fill={YELLOW} stroke={INK} strokeWidth="1.4" />
      <text x="321" y="170" textAnchor="middle" fill="#18181B" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
        ハイオク・満タン
      </text>
      <text x="321" y="187" textAnchor="middle" fill="#18181B" fontSize="9.5" fontWeight="600" fontFamily={FONT}>
        {t.highOctaneLabel} · {t.fullPresetLabel}
      </text>

      <rect x="228" y="206" width="186" height="46" rx="8" fill={GREEN} />
      <text x="321" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
        軽油・満タン
      </text>
      <text x="321" y="243" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily={FONT}>
        {t.dieselLabel} · {t.fullPresetLabel}
      </text>
    </CanvasFrame>
  );
}

export default function FuelGuideGraphic({
  diagram,
  lang,
  label,
  className = 'w-full h-auto',
}: FuelGuideGraphicProps) {
  const t = getFuelDiagramLabels(lang);

  const renderDiagram = () => {
    switch (diagram) {
      case 'fuel-match':
        return <FuelMatchDiagram t={t} />;
      case 'wrong-fuel':
        return <WrongFuelDiagram t={t} />;
      case 'full-tank':
        return <FullTankDiagram t={t} />;
      case 'park-engine-off':
        return <ParkEngineOffDiagram t={t} />;
      case 'self-payment':
        return <SelfPaymentDiagram t={t} />;
      case 'fill-and-receipt':
        return <FillAndReceiptDiagram t={t} />;
      case 'full-service-pull-in':
        return <FullServicePullInDiagram t={t} />;
      case 'full-service-order':
        return <FullServiceOrderDiagram t={t} />;
    }
  };

  return (
    <svg
      viewBox="0 0 480 340"
      role="img"
      aria-label={label}
      className={className}
    >
      {renderDiagram()}
    </svg>
  );
}
