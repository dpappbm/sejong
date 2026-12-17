import { describe, expect, it } from 'vitest';
import groups from '../../src/data/groups';
import { numbersCards, numbersIntro } from '../../src/data/numbers';
import pronunciation from '../../src/data/pronunciation';
import type { RelatedGroup } from '../../src/data/types';
import { referenceSources, sampleTexts } from '../../src/lib/references';
import { elementsOf, numberReading, textsOf, type Text } from '../../src/lib/richText';
import { unmarkedNumbers } from '../helpers';

describe('numbers chapter', () => {
  it('can read every number aloud in its system', () => {
    const unreadable = [...numbersCards.map(card => card.content), numbersIntro]
      .flatMap(content => textsOf(content).flatMap(elementsOf))
      .flatMap(element => {
        if (element.kind !== 'number') return [];
        try {
          return /d/.test(numberReading(element)) ? [element.content] : [];
        } catch {
          return [element.content];
        }
      });
    expect(unreadable).toEqual([]);
  });
});

describe('numbers of the other content', () => {
  it('are number elements where written with digits', () => {
    const groupTexts = (groups as RelatedGroup[]).flatMap((group): Text[] => [
      ...textsOf(group.explanation),
      ...(group.kind === 'form'
        ? group.members.flatMap(([, breakdown, , example]) => [breakdown, ...example])
        : [
            ...(group.examples ?? []).flat(),
            ...sampleTexts(group.correctIncorrect),
            ...(group.side ?? []).map(([, side]) => side),
          ]),
    ]);
    const pronunciationTexts = [
      ...pronunciation.categories.flatMap(category =>
        (category.extra?.rows ?? []).flatMap(([, , examples]) => examples.map(([korean]) => korean))
      ),
      ...Object.values(pronunciation.lessons).flatMap(entry => [
        entry.sampleWord,
        entry.rule,
        entry.note ?? '',
        ...entry.examples.map(([korean]) => korean),
      ]),
    ];
    expect([
      ...referenceSources().flatMap(({ id, texts }) => unmarkedNumbers(id, texts)),
      ...unmarkedNumbers('groups', groupTexts),
      ...unmarkedNumbers('pronunciation', pronunciationTexts),
    ]).toEqual([]);
  });
});
