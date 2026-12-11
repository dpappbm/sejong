import { describe, expect, it } from 'vitest';
import groups from '../../src/data/groups';
import { numbersCards, numbersIntro } from '../../src/data/numbers';
import pronunciation from '../../src/data/pronunciation';
import type { RelatedGroup } from '../../src/data/types';
import { referenceSources, sampleTexts } from '../../src/lib/references';
import { elementsOf, examplesOf, numberReading, plainText, textsOf, type Text } from '../../src/lib/richText';
import { incompleteExamples, unlinkedMentions, unmarkedNumbers, untranslatedKorean } from '../helpers';

describe('numbers chapter', () => {
  it('has different ids', () => {
    const ids = numbersCards.map(card => card.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('translates or glosses every Korean cell', () => {
    expect(numbersCards.flatMap(card => untranslatedKorean(card.id, card.content))).toEqual([]);
  });

  it('has rows as wide as the header', () => {
    const uneven = numbersCards.flatMap(card =>
      card.content.flatMap(block =>
        block.kind === 'table'
          ? block.rows.filter(row => row.length !== block.headers.length).map(row => `${card.id}: ${plainText(row)}`)
          : []
      )
    );
    expect(uneven).toEqual([]);
  });

  it('has translated examples', () => {
    expect(numbersCards.flatMap(card => incompleteExamples(card.id, examplesOf(card.content)))).toEqual([]);
  });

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

  it('gives the references of the introduction with reference()', () => {
    const texts = numbersIntro.flatMap(block =>
      block.kind === 'list' ? block.items : 'content' in block ? block.content : []
    );
    expect(unlinkedMentions('introduction', texts)).toEqual([]);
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
