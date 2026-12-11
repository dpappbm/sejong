// The Korean reading of numbers written with digits, in either number system: "20대" (Sino-Korean) is read
// "이십 대", "3시" (native Korean) "세 시". The site shows the reading, and the sound files will be made from it.

/** The native Korean (하나, 둘 …) or the Sino-Korean (일, 이 …) number system. */
export type NumberSystem = 'native' | 'sino';

const SINO_DIGITS = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const SINO_UNITS = ['', '십', '백', '천'];
const SINO_GROUPS = ['', '만', '억', '조'];

/** A Sino-Korean group of up to four digits (1–9999): 1 is not said before 십, 백 and 천 (백오, not 일백오). */
function sinoGroup(value: number): string {
  return [...String(value)]
    .reverse()
    .map((digit, place) => {
      if (digit === '0') return '';
      const name = digit === '1' && place > 0 ? '' : SINO_DIGITS[Number(digit)];
      return name + SINO_UNITS[place];
    })
    .reverse()
    .join('');
}

/** The Sino-Korean reading of a whole number, grouped by ten thousands: 35000 → 삼만 오천, 10000 → 만. */
export function sinoKorean(value: number): string {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error(`Not a whole number: ${value}`);
  if (value === 0) return SINO_DIGITS[0];
  const groups: string[] = [];
  for (let rest = value, index = 0; rest > 0; rest = Math.floor(rest / 10000), index++) {
    const group = rest % 10000;
    if (index >= SINO_GROUPS.length) throw new Error(`Too large: ${value}`);
    if (group === 0) continue;
    // 만 alone: 10000 is 만, not 일만
    const name = group === 1 && index === 1 ? '' : sinoGroup(group);
    groups.unshift(name + SINO_GROUPS[index]);
  }
  return groups.join(' ');
}

const NATIVE_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
const NATIVE_TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
/** The forms before a counter that differ: 한 개, 두 개, 세 개, 네 개, 스무 개. */
const BEFORE_COUNTER: Record<string, string> = { 하나: '한', 둘: '두', 셋: '세', 넷: '네', 스물: '스무' };

/** The native Korean reading of 1–99; before a counter the last part is shortened (열한, 스무). */
export function nativeKorean(value: number, beforeCounter: boolean): string {
  if (!Number.isInteger(value) || value < 1 || value > 99)
    throw new Error(`Native Korean numbers go from 1 to 99: ${value}`);
  const tens = NATIVE_TENS[Math.floor(value / 10)];
  const ones = NATIVE_ONES[value % 10];
  if (!beforeCounter) return tens + ones;
  return ones ? tens + (BEFORE_COUNTER[ones] ?? ones) : (BEFORE_COUNTER[tens] ?? tens);
}

const HANGUL_AFTER = /^[가-힣]/;
/** The month names that drop the last sound of the number: 유월 (June), 시월 (October). */
const MONTH_FORMS: Record<number, string> = { 6: '유', 10: '시' };

/**
 * The text with its numbers read in the given system: "20대" → "이십 대", "3시" → "세 시", "2.5" → "이 점 오".
 * A counter right after the number is separated by a space, as in written Korean (이십 대, 세 시); a month name is
 * one word (삼월, 시월).
 */
export function readNumbers(written: string, system: NumberSystem): string {
  return written.replace(/(\d+)(?:\.(\d+))?/g, (match, whole: string, fraction: string | undefined, offset: number) => {
    const after = written.slice(offset + match.length);
    if (system === 'sino' && fraction === undefined && after.startsWith('월'))
      return MONTH_FORMS[Number(whole)] ?? sinoKorean(Number(whole));
    const counter = HANGUL_AFTER.test(after);
    let reading: string;
    if (system === 'native') {
      if (fraction !== undefined) throw new Error(`No native Korean decimal: ${match}`);
      reading = nativeKorean(Number(whole), counter);
    } else {
      reading = sinoKorean(Number(whole));
      if (fraction !== undefined) reading += ` 점 ${[...fraction].map(digit => SINO_DIGITS[Number(digit)]).join('')}`;
    }
    return counter ? `${reading} ` : reading;
  });
}

/** Whether the text has a digit, so that its reading differs from the written form. */
export const hasDigit = (written: string) => /\d/.test(written);
