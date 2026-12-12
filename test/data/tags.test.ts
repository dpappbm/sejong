// The tags of the grammar points: the tag set, and the tags of each point against its texts and table.
import { describe, expect, it } from 'vitest';
import { groupOf, TAG, TAG_GROUPS, TAGS, type TagId } from '../../src/data/tags';
import { wordRows } from '../../src/lib/conjugationTable';
import { BOOKS, LESSONS, locate, POINTS_BY_ID, tagGroupPath, type PointInfo } from '../../src/lib/content';
import { headerTags, pointsWithTag, sortedTags, TAG_IDS, tagReferenceId, usedTagGroups } from '../../src/lib/tags';

const points = LESSONS.flatMap(lesson => lesson.points);
const tagged = points.filter(point => point.tags);
const WORD_CLASS_TAGS = TAG_GROUPS.find(group => group.id === 'word-class')!.tags;

/**
 * The word-class tags a point's conjugation table decides on (checked) and the ones it calls for (expected); null
 * without a table. A noun table calls for the noun tag; a word table decides on the verb and adjective tags by its
 * regular rows (the other rows may be contrasting words of another class), and leaves the noun tag to the texts.
 */
function tableWordClasses({ table }: PointInfo): { checked: TagId[]; expected: TagId[] } | null {
  if (!table) return null;
  if (table.kind === 'noun') return { checked: [TAG.noun], expected: [TAG.noun] };
  const { regular } = wordRows(table);
  const checked = [TAG.verb, TAG.adjective];
  return { checked, expected: checked.filter(tag => regular.some(word => word.wordClass === tag)) };
}

describe('tag set', () => {
  it('has every tag in exactly one group', () => {
    expect(TAG_GROUPS.flatMap(group => group.tags).sort()).toEqual([...TAG_IDS].sort());
  });

  it('has distinct labels', () => {
    const labels = Object.values(TAGS).map(tag => tag.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('gives each tag a page under the page of its group', () => {
    expect(tagGroupPath(groupOf(TAG.noPastBefore))).toBe('/tags/restriction/');
    expect(locate(tagReferenceId(TAG.noPastBefore))).toEqual({ path: '/tags/restriction/no-past-before/', anchor: '' });
  });
});

describe('tags of the grammar points', () => {
  it('are given to every point of a book or to none', () => {
    for (const book of BOOKS) {
      const bookPoints = points.filter(point => point.book === book);
      expect([0, bookPoints.length], book).toContain(bookPoints.filter(point => point.tags).length);
    }
  });

  it('are each given once, with a word class among them', () => {
    expect(
      tagged
        .filter(({ tags = [] }) => new Set(tags).size < tags.length || !tags.some(tag => WORD_CLASS_TAGS.includes(tag)))
        .map(point => point.id)
    ).toEqual([]);
  });

  it('name the word classes of the conjugation table', () => {
    const mismatches = tagged.flatMap(point => {
      const table = tableWordClasses(point);
      if (!table) return [];
      const given = table.checked.filter(tag => point.tags!.includes(tag));
      return table.expected.join() !== given.join() ? [`${point.id}: ${given} instead of ${table.expected}`] : [];
    });
    expect(mismatches).toEqual([]);
  });

  it('are shown in the order of the tag groups, the word classes and restrictions also in the header', () => {
    const point = POINTS_BY_ID.get('1B-03-1')!;
    expect(sortedTags(point)).toEqual([
      TAG.noun,
      TAG.verb,
      TAG.adjective,
      TAG.connective,
      TAG.reason,
      TAG.noPastBefore,
      TAG.noCommandAfter,
    ]);
    expect(headerTags(point)).toEqual([TAG.noun, TAG.verb, TAG.adjective, TAG.noPastBefore, TAG.noCommandAfter]);
  });

  it('get a card on the "Címkék" page only where some point has them', () => {
    const shown = usedTagGroups().flatMap(group => group.tags);
    expect(shown.length).toBeGreaterThan(0);
    expect(shown.filter(tag => !pointsWithTag(tag).length)).toEqual([]);
    expect(TAG_IDS.filter(tag => pointsWithTag(tag).length && !shown.includes(tag))).toEqual([]);
  });
});
