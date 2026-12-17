import React from 'react';
import type { DrivingCountryCode } from '../domain/guides/types';

export function CountryFlagIcon({
  country,
  className = 'h-5 w-7 shrink-0 rounded-tag border border-border/80',
}: {
  country: DrivingCountryCode;
  className?: string;
}) {
  switch (country) {
    case 'japan':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <circle cx="14" cy="10" r="5.5" fill="#BC002D" />
        </svg>
      );
    case 'taiwan':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect width="28" height="20" fill="#FE0000" />
          <rect width="14" height="10.5" fill="#000095" />
          <circle cx="7" cy="5.25" r="2.6" fill="#FFFFFF" />
          <g stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round">
            <line x1="7" y1="1.2" x2="7" y2="2.2" />
            <line x1="7" y1="8.3" x2="7" y2="9.3" />
            <line x1="3" y1="5.25" x2="4" y2="5.25" />
            <line x1="10" y1="5.25" x2="11" y2="5.25" />
            <line x1="4.2" y1="2.4" x2="4.9" y2="3.1" />
            <line x1="9.1" y1="7.4" x2="9.8" y2="8.1" />
            <line x1="9.8" y1="2.4" x2="9.1" y2="3.1" />
            <line x1="4.9" y1="7.4" x2="4.2" y2="8.1" />
          </g>
        </svg>
      );
    case 'thailand':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect width="28" height="20" fill="#A51931" />
          <rect y="3.33" width="28" height="13.34" fill="#F4F5F8" />
          <rect y="6.67" width="28" height="6.66" fill="#2D2A4A" />
        </svg>
      );
    case 'korea':
      return (
        <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <circle cx="14" cy="10" r="4.8" fill="#CD2E3A" />
          <path d="M9.2 10 A4.8 4.8 0 0 0 18.8 10 A2.4 2.4 0 0 1 14 10 A2.4 2.4 0 0 0 9.2 10 Z" fill="#0047A0" />
          <g stroke="#18181B" strokeWidth="1.1" strokeLinecap="round">
            <line x1="5.2" y1="5.8" x2="7.8" y2="3.4" />
            <line x1="6.4" y1="7.0" x2="9.0" y2="4.6" />
            <line x1="20.2" y1="3.4" x2="22.8" y2="5.8" />
            <line x1="19.0" y1="4.6" x2="21.6" y2="7.0" />
            <line x1="5.2" y1="14.2" x2="7.8" y2="16.6" />
            <line x1="6.4" y1="13.0" x2="9.0" y2="15.4" />
            <line x1="20.2" y1="16.6" x2="22.8" y2="14.2" />
            <line x1="19.0" y1="15.4" x2="21.6" y2="13.0" />
          </g>
        </svg>
      );
  }
}

export function DrivingFactBadge({
  kind,
  country,
}: {
  kind: 'drivingSide' | 'speedLimit' | 'tollSystem' | 'emergency';
  country: DrivingCountryCode;
}) {
  const isLeftHand = country === 'japan' || country === 'thailand';
  const urbanSpeed = country === 'thailand' ? '60' : '50';

  if (kind === 'drivingSide') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill={isLeftHand ? '#E8F4FC' : '#E8F6F0'} />
        <rect x="11" y="7" width="18" height="26" rx="3" fill="#FFFFFF" stroke="#D1D1D1" strokeWidth="1.5" />
        <line x1="20" y1="10" x2="20" y2="30" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="3 3" />
        {isLeftHand ? (
          <path d="M15.5 27 V14 M12.5 17 L15.5 13.5 L18.5 17" fill="none" stroke="#0A6EBD" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M24.5 27 V14 M21.5 17 L24.5 13.5 L27.5 17" fill="none" stroke="#13795B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    );
  }

  if (kind === 'speedLimit') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="#D92D20" strokeWidth="4.2" />
        <text x="20" y="25" textAnchor="middle" fill="#18181B" fontSize="14" fontWeight="700">
          {urbanSpeed}
        </text>
      </svg>
    );
  }

  if (kind === 'tollSystem') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#E8F4FC" />
        <rect x="7" y="11" width="26" height="18" rx="4" fill="#1570EF" />
        <rect x="11" y="15.5" width="7" height="5" rx="1.2" fill="#F7C927" />
        <path d="M21 17.5 H29 M21 21.5 H26.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#FDECEC" />
      <circle cx="20" cy="20" r="11" fill="#D92D20" />
      <path d="M20 14 V26 M14 20 H26" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
