'use client';

import React, { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { useI18n } from '@/i18n/useI18n';
import type { RouteLanguage } from '@/i18n/locales';
import { Button } from '@/shared/ui/button';
import { RentalError } from '@/modules/reservation/domain/validation';
import type { BookingRecord } from '../../domain/types';
import { getBookingByConfirmationCode } from '../../application/booking-store';
import { buildVoucherDocuments, canIssueVoucher } from '../../presentation/voucher';
import { VoucherDocument } from './VoucherDocument';
import './voucher.css';

interface BookingVoucherProps {
  booking: BookingRecord;
  lang: RouteLanguage;
  onBack: () => void;
  onBookingUpdated?: (updated: BookingRecord) => void;
}

export function BookingVoucher({
  booking,
  lang,
  onBack,
  onBookingUpdated,
}: BookingVoucherProps) {
  const { t } = useI18n();
  const [current, setCurrent] = useState<BookingRecord>(booking);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<'access' | 'service' | null>(null);
  const [useSystemMenu, setUseSystemMenu] = useState(false);

  const eligible = canIssueVoucher(current);
  const voucherDocuments = useMemo(
    () => (eligible ? buildVoucherDocuments(current, lang) : []),
    [current, eligible, lang]
  );

  async function printLatest() {
    if (checking) return;
    setChecking(true);
    try {
      const fresh = await getBookingByConfirmationCode(booking.confirmationCode);
      if (fresh.confirmationCode !== booking.confirmationCode) {
        throw new Error('Booking confirmation code mismatch');
      }
      flushSync(() => {
        setCurrent(fresh);
        setError(null);
      });
      onBookingUpdated?.(fresh);
      if (canIssueVoucher(fresh)) {
        try {
          window.print();
        } catch {
          setUseSystemMenu(true);
        }
      }
    } catch (cause) {
      const isAccessError =
        cause instanceof RentalError &&
        (cause.code === 'booking_not_found' || cause.status === 401 || cause.status === 403);
      setError(isAccessError ? 'access' : 'service');
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="voucher-page">
      <nav className="voucher-tools" aria-label={t('voucher_title')}>
        <Button type="button" variant="secondary" onClick={onBack} className="min-h-11">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('voucher_back_booking')}</span>
        </Button>

        {eligible && error !== 'access' && (
          <Button type="button" disabled={checking} onClick={printLatest} className="min-h-11">
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{error ? t('voucher_retry') : t('voucher_print')}</span>
          </Button>
        )}
      </nav>

      {useSystemMenu && eligible && !error && (
        <p className="voucher-tools text-xs text-foreground-secondary" role="status">
          {t('voucher_system_print')}
        </p>
      )}

      {error ? (
        <div
          role="alert"
          className="mx-auto max-w-3xl rounded-card border border-destructive/20 bg-destructive-light p-4 text-sm text-destructive"
        >
          {error === 'access' ? t('voucher_access_required') : t('voucher_service_error')}
        </div>
      ) : eligible ? (
        <div className="voucher-versions">
          {voucherDocuments.map((documentData) => (
            <VoucherDocument key={documentData.lang} data={documentData} />
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="mx-auto max-w-3xl rounded-card border border-border bg-background p-6 text-sm text-foreground-secondary"
        >
          {t('voucher_unavailable')}
        </div>
      )}
    </div>
  );
}
