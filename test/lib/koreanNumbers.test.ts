import { describe, expect, it } from 'vitest';
import { hasDigit, nativeKorean, readNumbers, sinoKorean } from '../../src/lib/koreanNumbers';

describe('sinoKorean', () => {
  it('reads whole numbers, without 1 before 십, 백, 천 and 만', () => {
    expect([0, 1, 10, 11, 16, 20, 21, 99, 100, 105, 1000, 1920].map(sinoKorean)).toEqual([
      '영',
      '일',
      '십',
      '십일',
      '십육',
      '이십',
      '이십일',
      '구십구',
      '백',
      '백오',
      '천',
      '천구백이십',
    ]);
  });

  it('groups by ten thousands', () => {
    expect(sinoKorean(10000)).toBe('만');
    expect(sinoKorean(35000)).toBe('삼만 오천');
    expect(sinoKorean(128000)).toBe('십이만 팔천');
    expect(sinoKorean(1200000)).toBe('백이십만');
    expect(sinoKorean(100000000)).toBe('일억');
  });
});

describe('nativeKorean', () => {
  it('reads 1–99', () => {
    expect([1, 4, 10, 11, 20, 21, 35, 99].map(value => nativeKorean(value, false))).toEqual([
      '하나',
      '넷',
      '열',
      '열하나',
      '스물',
      '스물하나',
      '서른다섯',
      '아흔아홉',
    ]);
  });

  it('shortens the last part before a counter', () => {
    expect([1, 2, 3, 4, 5, 11, 20, 22].map(value => nativeKorean(value, true))).toEqual([
      '한',
      '두',
      '세',
      '네',
      '다섯',
      '열한',
      '스무',
      '스물두',
    ]);
  });

  it('has no 0 and nothing above 99', () => {
    expect(() => nativeKorean(0, false)).toThrow();
    expect(() => nativeKorean(100, true)).toThrow();
  });
});

describe('readNumbers', () => {
  it('spells out the numbers and separates the counter', () => {
    expect(readNumbers('20대', 'sino')).toBe('이십 대');
    expect(readNumbers('1920년대', 'sino')).toBe('천구백이십 년대');
    expect(readNumbers('제1과', 'sino')).toBe('제일 과');
    expect(readNumbers('2주에 한 번', 'sino')).toBe('이 주에 한 번');
    expect(readNumbers('3시', 'native')).toBe('세 시');
    expect(readNumbers('20살', 'native')).toBe('스무 살');
    expect(readNumbers('21살', 'native')).toBe('스물한 살');
  });

  it('reads a month as one word, with the two irregular month names', () => {
    expect(readNumbers('3월', 'sino')).toBe('삼월');
    expect(readNumbers('6월', 'sino')).toBe('유월');
    expect(readNumbers('10월', 'sino')).toBe('시월');
    expect(readNumbers('3월 15일', 'sino')).toBe('삼월 십오 일');
  });

  it('reads decimals digit by digit', () => {
    expect(readNumbers('2.5', 'sino')).toBe('이 점 오');
    expect(readNumbers('0.75', 'sino')).toBe('영 점 칠오');
    expect(() => readNumbers('2.5', 'native')).toThrow();
  });

  it('leaves the text without digits as it is', () => {
    expect(readNumbers('여섯 달', 'native')).toBe('여섯 달');
    expect(hasDigit('여섯 달')).toBe(false);
    expect(hasDigit('20대')).toBe(true);
  });
});
