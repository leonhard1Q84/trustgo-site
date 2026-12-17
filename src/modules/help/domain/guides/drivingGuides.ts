import type { RouteLanguage } from '@/i18n/locales';
import {
  getDrivingGuideUiCopy,
  JAPAN_MARKET_DEF,
  localizeMarket,
  TAIWAN_MARKET_DEF,
  type LocalizedMarketDef,
} from './drivingMarketsCore';
import { KOREA_MARKET_DEF, THAILAND_MARKET_DEF } from './drivingMarketsSeaKr';
import {
  drivingCountryCodes,
  type DrivingCountryCode,
  type DrivingGuideUiCopy,
  type DrivingMarketGuide,
} from './types';

const MARKET_MAP: Record<DrivingCountryCode, LocalizedMarketDef> = {
  japan: JAPAN_MARKET_DEF,
  taiwan: TAIWAN_MARKET_DEF,
  thailand: THAILAND_MARKET_DEF,
  korea: KOREA_MARKET_DEF,
};

export { drivingCountryCodes };

export function isDrivingCountryCode(value: string): value is DrivingCountryCode {
  return (drivingCountryCodes as readonly string[]).includes(value);
}

export function getDrivingGuideCopy(lang: RouteLanguage): DrivingGuideUiCopy {
  return getDrivingGuideUiCopy(lang);
}

export function getDrivingGuideMarket(
  lang: RouteLanguage,
  country: DrivingCountryCode
): DrivingMarketGuide {
  return localizeMarket(MARKET_MAP[country], lang);
}

export function getAllDrivingGuideMarkets(lang: RouteLanguage): DrivingMarketGuide[] {
  return drivingCountryCodes.map((country) => getDrivingGuideMarket(lang, country));
}
