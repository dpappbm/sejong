import { describe, expect, it } from 'vitest';
import { audioId, oneLine, spokenText } from '../../../scripts/audio/spoken-text.mjs';

describe('oneLine', () => {
  it('leaves single spaces', () => {
    expect(oneLine(' 밥을  먹어요?\n네. ')).toBe('밥을 먹어요? 네.');
  });
});

describe('spokenText', () => {
  it.each([
    ['요즘 좀 피곤해 보여요.', '요즘 좀 피곤해 보여요.'],
    ['가: 뭐 먹을까요? 나: 비빔밥 먹어요.', '가: 뭐 먹을까요? 나: 비빔밥 먹어요.'],
    ['지금 뭐 해? – 음악 들어.', '가: 지금 뭐 해? 나: 음악 들어.'],
    ['한국 영화 〈괴물〉을 좋아해요.', '한국 영화 괴물을 좋아해요.'],
    ['내일은 덜 더웠으면….', '내일은 덜 더웠으면.'],
    ['하나/한', '하나, 한'],
    ['잊어버리다 / 깜빡하다', '잊어버리다, 깜빡하다'],
    ['가: 밥을 먹어요? ↗ 나: 네. 밥을 먹어요. ↘', '가: 밥을 먹어요? 나: 네. 밥을 먹어요.'],
    ['그럼 ∨ 다음에 만나요.', '그럼, 다음에 만나요.'],
    ['아, ∨ 나도 알아요.', '아, 나도 알아요.'],
  ])('reads %s as %s', (text, spoken) => {
    expect(spokenText(text)).toBe(spoken);
  });

  it('prefers the form given in overrides.json, looked up with single spaces', () => {
    expect(
      spokenText('서울에 산 지  5년이 됐어요.', {
        spokenForms: { '서울에 산 지 5년이 됐어요.': '서울에 산 지 오 년이 됐어요.' },
      })
    ).toBe('서울에 산 지 오 년이 됐어요.');
  });

  it('keeps the named speakers of a dialogue given in overrides.json', () => {
    const speakers = { 재민: 'M', 안나: 'F' };
    expect(spokenText('재민: 학교에서도 한국어를 배워? ↗ 안나: 응.', { speakers })).toBe(
      '재민: 학교에서도 한국어를 배워? 안나: 응.'
    );
  });

  it.each([
    '민수: 학교에서도 한국어를 배워?',
    '3월 15일에 한국에 가요.',
    '케이팝(K-POP)',
    '(옷을) 입다',
    '-와/과 관련되다',
    '일을/업무를 맡다',
    '놓고/두고 오다',
    '…',
  ])('refuses to guess the form of %s', text => {
    expect(() => spokenText(text)).toThrow('spokenForms');
  });
});

describe('audioId', () => {
  it('is stable and depends on the spoken text', () => {
    expect(audioId('나라')).toMatch(/^[0-9a-f]{12}$/);
    expect(audioId('나라')).toBe(audioId('나라'));
    expect(audioId('나라')).not.toBe(audioId('나라.'));
  });
});
