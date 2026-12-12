import { describe, expect, it } from 'vitest';
import vocabulary from '../../src/data/vocabulary';
import { LESSONS } from '../../src/lib/content';
import { exportText } from '../../src/lib/exportFormat';
import { buildLessonExport, oneLine } from '../../src/lib/lessonExport';
import { plainText, type Text } from '../../src/lib/richText';
import { hasSound, soundOf } from '../../src/lib/sound';

const lessonExport = (key: string) => buildLessonExport(LESSONS.find(lesson => lesson.key === key)!);
const allRows = (key: string) => {
  const data = lessonExport(key);
  return [
    ...data.points.flatMap(point => [point.rule, ...point.examples]),
    ...(data.vocabulary?.textbook ?? []),
    ...(data.vocabulary?.own ?? []),
  ];
};

describe('lesson export', () => {
  it('exports the header of a point as its rule row', () => {
    expect(lessonExport('1A-1').points[0].rule).toEqual(['이에요/예요', '„… vagyok / … az” (a 이다 udvarias alakja)']);
  });

  it('exports the examples without highlighting', () => {
    const examples = lessonExport('3A-9').points[0].examples;
    expect(examples).toContainEqual(['요즘 날씨가 많이 추워졌어요.', 'Mostanában nagyon hideg lett.']);
  });

  it('exports correct usage samples, never incorrect ones', () => {
    const koreanTexts = lessonExport('3A-9')
      .points.flatMap(point => point.examples)
      .map(row => row[0]);
    expect(koreanTexts).toContain('날씨가 따뜻해졌어요.');
    expect(koreanTexts).not.toContain('날씨가 따뜻했어졌어요.');
    expect(koreanTexts).not.toContain('비가 오는 대신에 우산을 가져가세요.');
  });

  it('exports a correct sample with its translation, never with its note', () => {
    const rows = lessonExport('1A-8').points.flatMap(point => point.examples);
    expect(rows).toContainEqual(['피곤하지 않아요 / 안 피곤해요.', 'Nem vagyok fáradt.']);
    expect(rows.map(row => row[1])).not.toContain('a 하다 melléknév nem bomlik szét (nem: 피곤 안 해요)');
  });

  it('never exports the correction of an incorrect sample', () => {
    const koreanTexts = lessonExport('3A-9')
      .points.flatMap(point => point.examples)
      .map(row => row[0]);
    expect(koreanTexts).not.toContain('비가 오는데 우산을 가져가세요.');
    expect(koreanTexts).not.toContain('한국어는 어렵지만 공부해요.');
    for (const lesson of LESSONS) {
      const exported = new Set(buildLessonExport(lesson).points.flatMap(point => point.examples.map(row => row[0])));
      const corrections = lesson.points
        .flatMap(point => point.correctIncorrect ?? [])
        .flatMap(sample => ('incorrect' in sample && sample.correction ? [plainText(sample.correction.correct)] : []))
        .filter(korean => exported.has(korean));
      expect(corrections, lesson.key).toEqual([]);
    }
  });

  it('gives every lesson one export entry per point', () => {
    for (const lesson of LESSONS)
      expect(buildLessonExport(lesson).points.map(point => point.point)).toEqual(
        lesson.points.map(point => point.point)
      );
  });

  it('has no HTML, tab, line break or empty side in any row', () => {
    for (const lesson of LESSONS) {
      for (const [korean, hungarian] of allRows(lesson.key)) {
        expect(korean + hungarian).not.toMatch(/[<>\t\n]/);
        expect(korean).not.toBe('');
        expect(hungarian).not.toBe('');
      }
    }
  });

  it('splits the vocabulary into textbook and own words', () => {
    const { vocabulary } = lessonExport('3A-9');
    expect(vocabulary?.textbook).toContainEqual(['한여름', 'a nyár dereka, kánikula']);
    expect(vocabulary?.own).toContainEqual(['폭설', 'heves havazás, nagy hó']);
  });

  it('has only textbook words where the lesson has no own words', () => {
    const { vocabulary } = lessonExport('1A-1');
    expect(vocabulary?.textbook.length).toBeGreaterThan(0);
    expect(vocabulary?.own).toEqual([]);
  });

  it('exports the vocabulary of every lesson', () => {
    expect(lessonExport('1A-1').vocabulary?.textbook).toContainEqual(['나라', 'ország']);
    for (const lesson of LESSONS)
      expect(buildLessonExport(lesson).vocabulary?.textbook.length, lesson.key).toBeGreaterThan(0);
  });

  it('gives the sound of every example and word that has one, never of a rule', () => {
    for (const lesson of LESSONS) {
      const words = vocabulary[lesson.key];
      const koreanTexts: Text[] = [
        ...lesson.points.flatMap(point => [
          ...(point.examples ?? []).map(([korean]) => korean),
          ...(point.correctIncorrect ?? []).flatMap(sample => ('correct' in sample ? [sample.correct] : [])),
        ]),
        ...[...(words?.textbook ?? []), ...(words?.own ?? [])].map(([korean]) => korean),
      ];
      const expected = Object.fromEntries(
        koreanTexts.flatMap(korean => {
          const sound = soundOf(korean, lesson.book);
          return sound ? [[oneLine(korean), sound]] : [];
        })
      );
      expect(buildLessonExport(lesson).sounds, lesson.key).toEqual(expected);
    }
  });

  it.skipIf(!hasSound)('has the sounds of a book with sound files', () => {
    expect(lessonExport('3A-9').sounds['요즘 날씨가 많이 추워졌어요.']).toBeDefined();
  });

  it('writes one tab-separated line per row, each closed by a line break', () => {
    expect(
      exportText([
        ['가다', 'megy'],
        ['먹다', 'eszik'],
      ])
    ).toBe('가다\tmegy\n먹다\teszik\n');
    expect(exportText([])).toBe('');
  });
});
