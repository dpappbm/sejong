// The checks shared by the chapters of cards ("Számok", "Végződések"), and the tags of all content cards.
import { describe, expect, it } from 'vitest';
import { basicRules } from '../../src/data/basics';
import { endingsCards, endingsIntro } from '../../src/data/endings';
import { numbersCards, numbersIntro } from '../../src/data/numbers';
import type { ContentCard } from '../../src/data/types';
import { examplesOf, plainText, type Content } from '../../src/lib/richText';
import { incompleteExamples, unlinkedMentions, untranslatedKorean } from '../helpers';

const CARD_CHAPTERS: [name: string, cards: ContentCard[], intro: Content][] = [
  ['numbers', numbersCards, numbersIntro],
  ['endings', endingsCards, endingsIntro],
];

describe.each(CARD_CHAPTERS)('%s chapter', (_name, cards, intro) => {
  it('has different ids', () => {
    const ids = cards.map(card => card.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('translates or glosses every Korean cell', () => {
    expect(cards.flatMap(card => untranslatedKorean(card.id, card.content))).toEqual([]);
  });

  it('has rows as wide as the header', () => {
    const uneven = cards.flatMap(card =>
      card.content.flatMap(block =>
        block.kind === 'table'
          ? block.rows.filter(row => row.length !== block.headers.length).map(row => `${card.id}: ${plainText(row)}`)
          : []
      )
    );
    expect(uneven).toEqual([]);
  });

  it('has translated examples', () => {
    expect(cards.flatMap(card => incompleteExamples(card.id, examplesOf(card.content)))).toEqual([]);
  });

  it('gives the references of the introduction with reference()', () => {
    const texts = intro.flatMap(block =>
      block.kind === 'list' ? block.items : 'content' in block ? block.content : []
    );
    expect(unlinkedMentions('introduction', texts)).toEqual([]);
  });
});

describe('tags of the content cards', () => {
  it('are not repeated on a card', () => {
    const repeated = [...basicRules, ...numbersCards, ...endingsCards].filter(
      ({ tags = [] }) => new Set(tags).size !== tags.length
    );
    expect(repeated.map(card => card.id)).toEqual([]);
  });
});
