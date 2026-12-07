import { htmlLangMap, routeToLanguage, type Language, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/translation';
import { getEquipmentChargeLines } from '@/modules/rate-details/domain/equipment';
import type { BookingRecord } from '../domain/types';
import { resolveVoucherBranch } from './voucherBranch';
import {
  cancellationPolicyLines,
  depositPolicyLines,
  documentRequirementLines,
} from './voucherPolicies';

const TRUSTGO_SUPPORT_EMAIL = 'support@trustgorental.com';
const CONFIRMATION_CODE_PATTERN = /^[A-HJ-NP-Z]{3}\d{4}$/;
const CONFIRMATION_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

function deriveStandardConfirmationCode(seed: string): string {
  // Deterministic FNV-1a 32-bit hash so legacy order IDs always map to the same
  // 3-letter (excluding I/O) + 4-digit confirmation code across reloads and languages.
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const value = (hash >>> 0) % (24 * 24 * 24 * 10_000);
  const digits = String(value % 10_000).padStart(4, '0');
  let letterIndex = Math.floor(value / 10_000);
  const l3 = CONFIRMATION_LETTERS[letterIndex % 24];
  letterIndex = Math.floor(letterIndex / 24);
  const l2 = CONFIRMATION_LETTERS[letterIndex % 24];
  letterIndex = Math.floor(letterIndex / 24);
  const l1 = CONFIRMATION_LETTERS[letterIndex % 24];
  return `${l1}${l2}${l3}${digits}`;
}

function resolveVoucherIdentifiers(booking: BookingRecord): {
  confirmationNumber: string;
  orderNumber: string;
} {
  const rawCode = booking.confirmationCode.trim().toUpperCase();
  if (CONFIRMATION_CODE_PATTERN.test(rawCode)) {
    return {
      confirmationNumber: rawCode,
      orderNumber: booking.bookingOrderNumber?.trim() || rawCode,
    };
  }
  return {
    confirmationNumber: deriveStandardConfirmationCode(rawCode),
    orderNumber: booking.bookingOrderNumber?.trim() || booking.confirmationCode.trim(),
  };
}

export function canIssueVoucher(booking: BookingRecord): boolean {
  return (
    Boolean(booking.confirmationCode?.trim()) &&
    booking.status === 'CONFIRMED' &&
    booking.paymentStatus !== 'processing' &&
    booking.paymentStatus !== 'unknown'
  );
}

function normalizeCurrency(raw?: string): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  if (value === '$') return 'USD';
  if (value === '¥') return 'JPY';
  if (value === '€') return 'EUR';
  if (value === '£') return 'GBP';
  if (/^[A-Za-z]{3}$/.test(value)) return value.toUpperCase();
  return undefined;
}

function formatMoney(
  amount: number | undefined,
  currencyRaw: string | undefined,
  locale: string
): string | undefined {
  const currency = normalizeCurrency(currencyRaw);
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0 || !currency) {
    return undefined;
  }
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
  }).format(amount);
}

function formatWallClockTime(value: string | undefined, locale: string, zone?: string) {
  if (!value || value.trim() === '--') return undefined;
  const parts = /^(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d)(:\d\d(?:\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/i.exec(
    value.trim()
  );
  if (!parts) return value;
  const [, day, clock, seconds, offset] = parts;
  if (offset && !zone) return value;
  const time = new Date(`${day}T${clock}${seconds || ''}${offset || 'Z'}`);
  if (!Number.isFinite(time.getTime())) return value;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: offset ? zone : 'UTC',
  }).format(time);
}

function stripSimilarSuffix(value: string | undefined) {
  return value
    ?.replace(
      /\s*\(?(?:or similar|或同級車型|或同级车型|または同等クラス|o similar|또는 동급 차량)\)?\s*$/iu,
      ''
    )
    .trim();
}

function localizedEquipmentLabel(id: string, lang: Language): string {
  const labels: Record<string, Record<Language, string>> = {
    infantSeat: {
      EN: 'Infant Safety Seat',
      ZH: '嬰兒安全座椅',
      JA: 'ベビーシート',
      ES: 'Silla para bebé',
      KO: '영아용 카시트',
    },
    childSeat: {
      EN: 'Toddler Safety Seat',
      ZH: '兒童安全座椅',
      JA: 'チャイルドシート',
      ES: 'Silla infantil',
      KO: '유아용 카시트',
    },
    boosterSeat: {
      EN: 'Child Booster Cushion',
      ZH: '兒童增高坐墊',
      JA: 'ジュニアシート',
      ES: 'Asiento elevador',
      KO: '어린이용 부스터 시트',
    },
    gpsNavigation: {
      EN: 'GPS Satellite Navigator',
      ZH: 'GPS 導航儀',
      JA: 'カーナビ（GPS）',
      ES: 'Navegador GPS',
      KO: 'GPS 내비게이션',
    },
    snowChains: {
      EN: 'Winter Snow Chains',
      ZH: '防滑雪鏈',
      JA: 'タイヤチェーン',
      ES: 'Cadenas de nieve',
      KO: '스노우 체인',
    },
  };
  return labels[id]?.[lang] ?? id;
}

function localizedFuelLabel(fuel: string, t: (key: string) => string): string {
  const lower = fuel.toLowerCase();
  if (lower.includes('electric') || lower === 'ev') return t('voucher_fuel_ev');
  if (lower.includes('hybrid')) return t('voucher_fuel_hybrid');
  if (lower.includes('diesel')) return t('voucher_fuel_diesel');
  if (lower.includes('petrol') || lower.includes('gasoline')) return t('voucher_fuel_gasoline');
  return fuel;
}

function buildInsuranceLines(booking: BookingRecord, lang: Language, locale: string): string[] {
  const currency = booking.pricing.currency;
  const damageExcess = formatMoney(booking.insurance.damageExcess, currency, locale);
  const theftExcess = formatMoney(booking.insurance.theftExcess, currency, locale);
  const pkgName = booking.insurance.name;

  const lines: string[] = [];
  if (booking.insurance.damageExcess === 0 && booking.insurance.theftExcess === 0) {
    lines.push(
      {
        ZH: `已包含 ${pkgName}：涵蓋第三者責任險（TPL）、碰撞損害豁免（CDW）與盜竊保障，免賠額為 0。`,
        JA: `${pkgName} が含まれます：対人・対物賠償（TPL）、車両損害補償（CDW）、盗難補償付き（免責額 0）。`,
        EN: `Includes ${pkgName}: Third-Party Liability (TPL), Collision Damage Waiver (CDW), and Theft Protection with zero excess.`,
        ES: `Incluye ${pkgName}: Responsabilidad Civil (TPL), Exención por Daños (CDW) y Protección contra Robo con franquicia cero.`,
        KO: `${pkgName} 포함: 대인·대물 배상(TPL), 자차 손해 면책(CDW), 도난 보장(면책금 0).`,
      }[lang]
    );
  } else {
    lines.push(
      {
        ZH: `已包含 ${pkgName}：涵蓋第三者責任險（TPL）與碰撞損害豁免（CDW）；碰撞免賠額 ${damageExcess ?? booking.insurance.damageExcess}，盜竊免賠額 ${theftExcess ?? booking.insurance.theftExcess}。`,
        JA: `${pkgName} が含まれます：対人・対物賠償（TPL）および車両損害補償（CDW）付き。車両免責額 ${damageExcess ?? booking.insurance.damageExcess}、盗難免責額 ${theftExcess ?? booking.insurance.theftExcess}。`,
        EN: `Includes ${pkgName}: Third-Party Liability (TPL) and Collision Damage Waiver (CDW). Damage excess: ${damageExcess ?? booking.insurance.damageExcess}; theft excess: ${theftExcess ?? booking.insurance.theftExcess}.`,
        ES: `Incluye ${pkgName}: Responsabilidad Civil (TPL) y Exención por Daños (CDW). Franquicia por daños: ${damageExcess ?? booking.insurance.damageExcess}; por robo: ${theftExcess ?? booking.insurance.theftExcess}.`,
        KO: `${pkgName} 포함: 대인·대물 배상(TPL) 및 자차 손해 면책(CDW). 파손 면책금 ${damageExcess ?? booking.insurance.damageExcess}, 도난 면책금 ${theftExcess ?? booking.insurance.theftExcess}.`,
      }[lang]
    );
  }

  return lines;
}

export interface VoucherChargeRow {
  label: string;
  value: string;
  emphasis?: 'total' | 'paid' | 'pickup';
}

export interface VoucherStopData {
  title: string;
  name: string;
  time: string;
  localTime?: string;
  details: Array<{ label: string; value: string; href?: string }>;
  instructionsTitle: string;
  instructions: string[];
}

export interface VoucherNoteSection {
  id: 'mileage' | 'fuel' | 'documents' | 'deposit' | 'insurance' | 'cancellation';
  label: string;
  lines: string[];
}

export interface VoucherData {
  lang: RouteLanguage;
  locale: string;
  title: string;
  present: string;
  logoImage: string;
  meta: Array<{ label: string; value: string }>;
  hero: Array<{ label: string; value: string }>;
  vehicleTitle: string;
  vehicleDetails: Array<{ label: string; value: string; wide?: boolean }>;
  stops: VoucherStopData[];
  chargesTitle: string;
  charges: VoucherChargeRow[];
  notes: VoucherNoteSection[];
  checkin: {
    title: string;
    instructions: string;
    url: string;
    qrImage: string;
    qrAlt: string;
  };
  cardBrands: readonly ['visa', 'mastercard', 'jcb'];
  disclaimer: string;
  help: string;
  helpUrl: string;
  contactEmail: string;
}

export function buildVoucher(booking: BookingRecord, lang: RouteLanguage): VoucherData {
  const language = routeToLanguage(lang);
  const locale = htmlLangMap[lang];
  const t = (key: string) => getTranslation(key, lang);
  const missing = t('voucher_missing');

  const modelBase = stripSimilarSuffix(booking.vehicle.name);
  const vehicleDisplay = modelBase ? `${modelBase} ${t('voucher_or_similar')}` : missing;

  const gearDisplay =
    booking.vehicle.gear === 'Manual' ? t('voucher_gear_manual') : t('voucher_gear_automatic');

  const equipmentLines = (() => {
    try {
      return getEquipmentChargeLines(booking.equipment, Math.max(1, booking.trip.rentalDays));
    } catch {
      return [];
    }
  })();

  const extrasList = equipmentLines.map(
    (line) => `${localizedEquipmentLabel(line.id, language)} × ${line.quantity.toLocaleString(locale)}`
  );

  const pickupBranch = resolveVoucherBranch({
    location: booking.trip.pickupLocation,
    storeCode: booking.trip.pickupStoreCode,
    supplierName: booking.vehicle.supplier.name,
    locationType: booking.vehicle.supplier.locationType,
    pickup: true,
    lang,
    t,
  });

  const returnBranch = resolveVoucherBranch({
    location: booking.trip.returnLocation,
    storeCode: booking.trip.returnStoreCode ?? booking.trip.pickupStoreCode,
    supplierName: booking.vehicle.supplier.name,
    locationType: booking.vehicle.supplier.locationType,
    pickup: false,
    lang,
    t,
  });

  const stops: VoucherStopData[] = [
    {
      title: t('voucher_pickup'),
      branch: pickupBranch,
      at: booking.trip.pickupDateTime,
      instructionsTitle: t('voucher_pickup_guide'),
    },
    {
      title: t('voucher_return'),
      branch: returnBranch,
      at: booking.trip.returnDateTime,
      instructionsTitle: t('voucher_return_guide'),
    },
  ].map(({ title, branch, at, instructionsTitle }) => {
    const time = formatWallClockTime(at, locale, branch.zone ?? booking.trip.timeZone);
    const explicitOffset = /(?:Z|[+-]\d\d:\d\d)$/i.test(at ?? '');
    return {
      title,
      name: branch.name || missing,
      time: time || missing,
      localTime: time && (branch.zone || !explicitOffset) ? t('voucher_local_time') : undefined,
      details: branch.details,
      instructionsTitle,
      instructions: branch.directions,
    };
  });

  // Charges breakdown
  const { pricing } = booking;
  const currency = pricing.currency;
  const chargeRows: Array<VoucherChargeRow | undefined> = [];

  const rentalVal = formatMoney(pricing.baseRentalSubtotal, currency, locale);
  if (rentalVal) {
    chargeRows.push({ label: t('voucher_charge_rental'), value: rentalVal });
  }

  const insurancePkgKey = `ic_pkg_${booking.insurance.id === 'zero-excess' ? 'zero' : booking.insurance.id}_name`;
  const insuranceLabel = getTranslation(insurancePkgKey, lang);
  if (pricing.insuranceSubtotal === 0) {
    chargeRows.push({ label: insuranceLabel, value: t('voucher_included_value') });
  } else {
    const insVal = formatMoney(pricing.insuranceSubtotal, currency, locale);
    if (insVal) chargeRows.push({ label: insuranceLabel, value: insVal });
  }

  for (const eq of equipmentLines) {
    const eqVal = formatMoney(eq.amount, currency, locale);
    if (eqVal) {
      const qty = eq.quantity > 1 ? ` × ${eq.quantity.toLocaleString(locale)}` : '';
      chargeRows.push({ label: `${localizedEquipmentLabel(eq.id, language)}${qty}`, value: eqVal });
    }
  }

  for (const fee of pricing.specialFees ?? []) {
    const feeVal = formatMoney(fee.amount, currency, locale);
    if (feeVal) {
      chargeRows.push({ label: getTranslation(fee.labelKey, lang), value: feeVal });
    }
  }

  if (pricing.taxesAndFees > 0) {
    const taxVal = formatMoney(pricing.taxesAndFees, currency, locale);
    if (taxVal) chargeRows.push({ label: t('voucher_charge_taxes'), value: taxVal });
  }

  const totalVal = formatMoney(pricing.totalCharge, currency, locale);
  if (totalVal) {
    chargeRows.push({
      label: t('voucher_charge_estimated_total'),
      value: totalVal,
      emphasis: 'total',
    });
  }

  const paidVal =
    booking.paidAmount !== undefined ? formatMoney(booking.paidAmount, currency, locale) : undefined;
  if (paidVal) {
    chargeRows.push({ label: t('voucher_charge_paid'), value: paidVal, emphasis: 'paid' });
  } else {
    const payNowVal = formatMoney(pricing.payNow, currency, locale);
    if (payNowVal) chargeRows.push({ label: t('voucher_charge_online'), value: payNowVal });
  }

  const payAtCounterVal = formatMoney(pricing.payAtCounter, currency, locale);
  if (payAtCounterVal) {
    chargeRows.push({
      label: t('voucher_charge_pickup'),
      value: payAtCounterVal,
      emphasis: 'pickup',
    });
  }

  const charges = chargeRows.filter((row): row is VoucherChargeRow => Boolean(row));

  // Mileage policy
  const mileageLines = (() => {
    const raw = booking.vehicle.mileagePolicy;
    if (/unlimited/i.test(raw)) return [t('voucher_mileage_unlimited')];
    const limitMatch = /(\d+(?:\.\d+)?)\s*(km|mi)\s*\/\s*day/i.exec(raw);
    if (limitMatch) {
      const [, num, unit] = limitMatch;
      const unitLabel =
        unit.toLowerCase() === 'km' && language === 'ZH' ? '公里' : unit.toLowerCase();
      return [t('voucher_mileage_included_day').replace('{distance}', `${num} ${unitLabel}`)];
    }
    return raw ? [raw] : [missing];
  })();

  // Fuel / energy policy
  const fuelLines = (() => {
    const isElectric = ['electric', 'ev'].includes(booking.vehicle.fuel.toLowerCase());
    if (isElectric) return [t('voucher_energy_full_charge')];
    if (/pre-?purchase/i.test(booking.vehicle.fuelPolicy)) return [t('voucher_fuel_prepurchase')];
    if (/full/i.test(booking.vehicle.fuelPolicy)) return [t('voucher_fuel_full_to_full')];
    return booking.vehicle.fuelPolicy ? [booking.vehicle.fuelPolicy] : [missing];
  })();

  // Deposit policy (same data chain as pricing / vehicle)
  const depositAmount = pricing.securityDeposit ?? booking.vehicle.depositAmount;
  const depositAmountText = formatMoney(depositAmount, currency, locale);

  // Driver full name (no private email/phone/ID on voucher per BR-07)
  const driverName = [booking.driver.firstName, booking.driver.lastName]
    .filter((part) => Boolean(part?.trim()))
    .join(' ');

  const { confirmationNumber, orderNumber } = resolveVoucherIdentifiers(booking);
  const meta = [
    { label: t('voucher_confirmation'), value: confirmationNumber },
    { label: t('voucher_order_number'), value: orderNumber },
  ];

  const rawNotes: VoucherNoteSection[] = [
    { id: 'mileage', label: t('voucher_mileage_policy'), lines: mileageLines },
    { id: 'fuel', label: t('voucher_fuel_policy'), lines: fuelLines },
    {
      id: 'documents',
      label: t('voucher_documents_title'),
      lines: documentRequirementLines(
        booking.driver.licenseCountry || booking.trip.licenseCountry,
        pickupBranch.marketCode,
        lang
      ),
    },
    {
      id: 'deposit',
      label: t('voucher_deposit_title'),
      lines: depositPolicyLines(depositAmount, depositAmountText, lang),
    },
    {
      id: 'insurance',
      label: t('voucher_insurance_title'),
      lines: buildInsuranceLines(booking, language, locale),
    },
    {
      id: 'cancellation',
      label: t('voucher_cancellation_title'),
      lines: cancellationPolicyLines(
        booking.trip.pickupDateTime,
        booking.vehicle.cancellationFreeHours,
        lang,
        locale
      ),
    },
  ];
  const notes = rawNotes.filter((section) => section.lines.length > 0);

  return {
    lang,
    locale,
    title: t('voucher_title'),
    present: t('voucher_present'),
    logoImage: '/brand/trustgo-logo.svg',
    meta,
    hero: [
      { label: t('voucher_confirmation'), value: confirmationNumber },
      { label: t('voucher_driver'), value: driverName || missing },
    ],
    vehicleTitle: t('voucher_vehicle_details'),
    vehicleDetails: [
      { label: t('voucher_vehicle'), value: vehicleDisplay, wide: true },
      { label: t('voucher_transmission'), value: gearDisplay },
      { label: t('voucher_seats'), value: String(booking.vehicle.seats) },
      { label: t('voucher_fuel'), value: localizedFuelLabel(booking.vehicle.fuel, t) },
      { label: t('voucher_luggage'), value: String(booking.vehicle.bags) },
      ...(extrasList.length
        ? [{ label: t('voucher_extras'), value: extrasList.join(' · '), wide: true }]
        : []),
    ],
    stops,
    chargesTitle: t('voucher_charges'),
    charges,
    notes,
    checkin: {
      title: t('voucher_checkin'),
      instructions: t('voucher_checkin_scan'),
      url: 'https://vip.fleetedge.com',
      qrImage: '/images/booking/vip-fleetedge-checkin-qr.png',
      qrAlt: t('voucher_qr_alt'),
    },
    cardBrands: ['visa', 'mastercard', 'jcb'] as const,
    disclaimer: t('voucher_not_invoice'),
    help: t('guest_contact'),
    helpUrl: `mailto:${TRUSTGO_SUPPORT_EMAIL}?subject=${encodeURIComponent(
      `TrustGo booking ${booking.confirmationCode}`
    )}`,
    contactEmail: TRUSTGO_SUPPORT_EMAIL,
  };
}

export function buildVoucherDocuments(
  booking: BookingRecord,
  lang: RouteLanguage
): VoucherData[] {
  const customerVoucher = buildVoucher(booking, lang);
  if (lang === 'en') return [customerVoucher];
  return [customerVoucher, buildVoucher(booking, 'en')];
}
