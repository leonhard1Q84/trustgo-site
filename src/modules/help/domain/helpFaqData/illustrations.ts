import type { HelpFaqIllustrationDefinition, LocaleText } from './types';

const text = (en: string, zh: string, ja: string, es: string, ko: string): LocaleText => ({ en, zh, ja, es, ko });

/**
 * Operational handbook photos shown beside Help Center answers.
 */
export const helpFaqIllustrations: Partial<Record<string, HelpFaqIllustrationDefinition>> = {
  'correct-fuel-type': {
    kind: 'image',
    src: '/images/help/refueling/03-fuel-nozzles.jpg',
    alt: text(
      'Japanese petrol pump nozzles side by side: yellow ハイオク (High-octane), red レギュラー (Regular) and green 軽油 (Diesel)',
      '日本加油機三色油槍實景對照：黃色「ハイオク」（高級汽油）、紅色「レギュラー」（一般汽油）、綠色「軽油」（柴油）',
      '日本の給油機ノズル実写：黄色「ハイオク」、赤色「レギュラー」、緑色「軽油」',
      'Boquereles de gasolinera en Japón: amarillo ハイオク, rojo レギュラー y verde 軽油',
      '일본 주유소 노즐 실물 사진: 노랑 ハイオク, 빨강 レギュラー, 초록 軽油'
    ),
  },
  'wrong-fuel': {
    kind: 'image',
    src: '/images/help/refueling/06-wrong-fuel-call.jpg',
    alt: text(
      'Driver standing safely beside the parked rental car with the unplugged key in hand, calling for assistance',
      '租車熄火停妥於油島旁，駕駛人手持拔下的車鑰匙站在安全處打電話求助',
      '給油機横にエンジンを止めて停車し、車のキーを手に安全な場所で電話連絡する運転者',
      'Conductor junto al coche apagado con la llave en la mano llamando a asistencia',
      '주유기 옆에 시동을 끄고 정차한 채 차 키를 손에 쥐고 안전한 곳에서 전화로 도움을 요청하는 운전자'
    ),
  },
  'refuel-before-return': {
    kind: 'image',
    src: '/images/help/refueling/05-full-tank-receipt.jpg',
    alt: text(
      'Car dashboard fuel gauge needle pointing to F (Full) with a hand holding a white paper fuel receipt',
      '車內儀表板油表指針指在 F 滿格位置，手邊拿著白色紙本加油收據',
      '車の燃料計の針がF（満タン）を指し、手元に白い紙の領収書を持っている様子',
      'Aguja del indicador de combustible apuntando a F (Lleno) junto a un recibo de papel',
      '차량 계기판 연료 게이지 바늘이 F(가득)를 가리키고 손에 흰색 종이 영수증을 든 모습'
    ),
  },
};
