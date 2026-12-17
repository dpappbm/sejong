import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Blocks from '../../src/components/text/Blocks.astro';
import { TAG, tagReferenceId } from '../../src/data/tags';
import { hrefOf, lessonPath, withBase } from '../../src/lib/content';
import {
  bold,
  comparisonTable,
  exampleList,
  exampleParts,
  heading,
  korean,
  koreanWithTranslation,
  lineBreak,
  list,
  nativeNumber,
  paragraph,
  plainText,
  readAloud,
  reference,
  referenceLabel,
  referencesOf,
  simpleTable,
  sinoNumber,
  tagReference,
  text,
  textsOf,
  warning,
  type Content,
} from '../../src/lib/richText';

describe('text', () => {
  it('keeps plain text as a string and drops empty parts', () => {
    expect(text`sima`).toBe('sima');
    expect(text`${bold('félkövér')}`).toEqual(bold('félkövér'));
    expect(text`a ${bold('b')}`).toEqual(['a ', bold('b')]);
  });
});

describe('plainText', () => {
  it('drops the formatting', () => {
    expect(plainText(text`어떻게 지냈${bold('니')}?`)).toBe('어떻게 지냈니?');
    expect(plainText(text`Lásd ${reference('3A-09-1')}, ${bold(korean('가다'))}`)).toBe('Lásd 3A 9. lecke, 가다');
    expect(plainText(text`가${lineBreak}나`)).toBe('가 나');
    expect(plainText(text`ad; ${warning('csak ha mi adunk')}`)).toBe('ad; ⚠ csak ha mi adunk');
    expect(plainText(text`címke: ${tagReference(TAG.question)}`)).toBe('címke: kérdés');
  });
});

describe('readAloud', () => {
  it('spells out the numbers, the rest is the plain text', () => {
    const sentence = text`${bold(sinoNumber('20대'))}에 ${nativeNumber('3시')}까지 ${nativeNumber('여섯 달')}`;
    expect(plainText(sentence)).toBe('20대에 3시까지 여섯 달');
    expect(readAloud(sentence)).toBe('이십 대에 세 시까지 여섯 달');
    expect(readAloud(sinoNumber('1등', '일등'))).toBe('일등');
  });
});

describe('reference', () => {
  it('is labelled by its id, unless a label is given', () => {
    expect(referenceLabel('1A-10-2')).toBe('1A 10. lecke');
    expect(referenceLabel('rule-7')).toBe('Alapszabályok 7.');
    expect(plainText(reference('3A-12-2', '12. leckében'))).toBe('12. leckében');
  });
});

describe('exampleParts', () => {
  it('unpacks a note and the used structures', () => {
    expect(exampleParts(['가', 'a'])).toMatchObject({ note: undefined, uses: [] });
    expect(exampleParts(['가', 'a', 'jegyzet'])).toMatchObject({ note: 'jegyzet', uses: [] });
    expect(exampleParts(['가', 'a', { uses: ['3A-09-1'] }])).toMatchObject({ note: undefined, uses: ['3A-09-1'] });
  });
});

const content: Content = [
  heading('Cím'),
  paragraph`Első ${reference('1A-01-1')}`,
  list('elem', text`${reference('1A-01-2')}`),
  exampleList([['가요.', 'Megyek.', text`jegyzet` as string]]),
  simpleTable(['fej'], [[koreanWithTranslation('가다', 'megy')]]),
  comparisonTable(
    ['A', 'B'],
    [
      [
        ['가', 'a'],
        ['나', 'b', { note: reference('1A-02-1') }],
      ],
    ]
  ),
];

describe('textsOf', () => {
  it('finds the texts of every kind of block', () => {
    expect(textsOf(content).map(plainText)).toEqual([
      ...['Cím', 'Első 1A 1. lecke', 'elem', '1A 1. lecke', '가요.', 'Megyek.', 'jegyzet'],
      ...['fej', '가다megy', 'A', 'B', '가', 'a', '나', 'b', '1A 2. lecke'],
    ]);
    expect(textsOf(content).flatMap(referencesOf)).toEqual(['1A-01-1', '1A-01-2', '1A-02-1']);
  });
});

describe('Blocks', () => {
  const render = async (blocks: Content, path = lessonPath('1A', 1)) => {
    const container = await AstroContainer.create();
    const request = new Request('https://example.com' + withBase(path));
    const html = await container.renderToString(Blocks, { props: { content: blocks }, request });
    return html.replace(/\s+(?=<)|(?<=>)\s+/g, '').trim();
  };

  it('renders the formatting and escapes the texts', async () => {
    expect(await render([paragraph`a < b ${bold('c')} ${korean(text`가${bold('나')}`)}`])).toBe(
      '<p>a &lt; b<b>c</b><span class="korean">가<b>나</b></span></p>'
    );
    expect(await render([paragraph`${warning('Figyelem')} szöveg`])).toBe(
      '<p><span class="warning">⚠ Figyelem</span>szöveg</p>'
    );
    expect(await render([list('egy', text`${bold('két')}tő`), heading('Cím')])).toBe(
      '<ul><li>egy</li><li><b>két</b>tő</li></ul><h5>Cím</h5>'
    );
  });

  it('colours a number by its system, and shows the reading of digits', async () => {
    expect(await render([paragraph`${sinoNumber('20대')} ${nativeNumber('여섯 달')}`])).toBe(
      '<p><span class="korean number sino" title="kínai eredetű szám">20대</span>' +
        '<span class="number-reading korean">[이십 대]</span>' +
        '<span class="korean number native" title="koreai eredetű szám">여섯 달</span></p>'
    );
  });

  it('keeps the spaces inside a text', async () => {
    const container = await AstroContainer.create();
    const blocks = [paragraph`a ${bold('b')} ${korean('가')}, ${reference('1A-01-1')} c`];
    const html = await container.renderToString(Blocks, { props: { content: blocks } });
    expect(html.replace(/<[^>]+>/g, '').trim()).toBe('a b 가, 1A 1. lecke c');
  });

  it('links to the anchor on the same page and to the page elsewhere', async () => {
    const blocks = [paragraph`${reference('1A-01-2')}`];
    expect(await render(blocks)).toContain('href="#point-2"');
    expect(await render(blocks, lessonPath('3A', 1))).toContain(`href="${hrefOf('1A-01-2')}"`);
  });

  it('shows a tag as a badge linking to the page of the tag, not as a reference', async () => {
    const blocks = [paragraph`${tagReference(TAG.firstPerson)}`];
    expect(await render(blocks)).toContain(
      `class="tag-link tag restriction" href="${hrefOf(tagReferenceId(TAG.firstPerson))}"`
    );
    expect(referencesOf(blocks[0].kind === 'paragraph' ? blocks[0].content : '')).toEqual([]);
  });

  it('puts the Hungarian line under the Korean form', async () => {
    expect(await render([simpleTable(['fej'], [[koreanWithTranslation('가다', 'megy')]])])).toContain(
      '<td><span class="korean">가다</span><span class="translation">megy</span></td>'
    );
  });
});
