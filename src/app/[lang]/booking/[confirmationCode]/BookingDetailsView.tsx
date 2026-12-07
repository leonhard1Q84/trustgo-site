'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '@/i18n/useI18n';
import type { RouteLanguage } from '@/i18n/locales';
import {
  BookingRecord,
  BookingVoucher,
  BookingVoucherHeader,
  OnlineCheckinBanner,
  CancellationModal,
  MasterTripItineraryCard,
  BookedDriverCard,
  BookingPoliciesAccordion,
  BookingFaqSection,
  BookingDetailsSidebar,
} from '@/modules/booking-management/public-api';

import { useBookingSync } from '@/modules/booking-management/application/use-booking-sync';
import { RentalError } from '@/modules/reservation/domain/validation';

interface BookingDetailsViewProps {
  initialBooking: BookingRecord;
  confirmationCode: string;
  lang: RouteLanguage;
  initialView?: string;
}

export function BookingDetailsView({
  initialBooking,
  confirmationCode,
  lang,
  initialView,
}: BookingDetailsViewProps) {
  const { t } = useI18n();
  const { booking, error, updateBooking: setBooking } = useBookingSync(
    initialBooking,
    confirmationCode,
    lang,
    'booking'
  );
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [voucherView, setVoucherView] = useState(initialView === 'voucher');

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setVoucherView(params.get('view') === 'voucher');
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const openVoucher = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('view', 'voucher');
    window.history.pushState(null, '', url.toString());
    setVoucherView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeVoucher = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    window.history.pushState(null, '', url.toString());
    setVoucherView(false);
  };

  if (error instanceof RentalError && error.code === 'booking_not_found') return null;
  if (error) throw error;

  if (voucherView) {
    return (
      <BookingVoucher
        key={booking.confirmationCode}
        booking={booking}
        lang={lang}
        onBack={closeVoucher}
        onBookingUpdated={(updated) => setBooking(updated)}
      />
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      {/* Back to bookings link */}
      <div className="booking-details-chrome flex items-center justify-between mb-6">
        <Link
          href={`/${lang}/manage-booking/orders`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-foreground-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('guest_back_list')}</span>
        </Link>
      </div>

      {/* 1. Header with Status Badge & Confirmation Code */}
      <BookingVoucherHeader
        booking={booking}
        onOpenVoucher={openVoucher}
        onOpenCancelModal={() => setShowCancelModal(true)}
      />

      {/* 2. Online identity verification before pick-up */}
      <OnlineCheckinBanner />

      {/* 3. Main Itinerary & Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:items-start">
        {/* ── LEFT COLUMN: Master Trip Itinerary, Driver, Policies & FAQ ── */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-4">
          {/* A. Integrated Master Trip Card: Vehicle + Duration Timeline + Depot Handover Guide & Map */}
          <MasterTripItineraryCard booking={booking} lang={lang} />

          {/* B. Booked Driver Information */}
          <BookedDriverCard driver={booking.driver} />

          {/* C. Rental Terms, Cancellation Rules & Driver License Policies */}
          <BookingPoliciesAccordion booking={booking} />

          {/* D. Frequently Asked Questions (FAQ) */}
          <BookingFaqSection />
        </div>

        {/* ── RIGHT COLUMN: Sticky Contact & Payment Details Sidebar ── */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-3.5">
          <BookingDetailsSidebar booking={booking} />
        </div>
      </div>

      {/* Cancellation Modal */}
      <CancellationModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        booking={booking}
        onCancelled={(updated) => setBooking(updated)}
      />
    </div>
  );
}
