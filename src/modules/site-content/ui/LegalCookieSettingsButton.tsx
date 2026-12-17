'use client';

import { openCookiePreferences } from '@/shared/analytics/consent-manager';

export function LegalCookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => openCookiePreferences()}
      className="text-primary font-medium hover:underline underline-offset-4 cursor-pointer"
    >
      {label}
    </button>
  );
}
