// The tags of the grammar points: the tag set, and the tags of each point against its texts and table.
import { describe, expect, it } from 'vitest';
import { groupOf, TAG, TAG_GROUPS, TAGS, type TagId } from '../../src/data/tags';
import { wordRows } from '../../src/lib/conjugationTable';
import { BOOKS, LESSONS, locate, POINTS_BY_ID, tagGroupPath, type PointInfo } from '../../src/lib/content';
import { pointsWithTag, sortedTags, TAG_IDS, tagReferenceId, usedTagGroups } from '../../src/lib/tags';

const points = LESSONS.flatMap(lesson => lesson.points);
const tagged = points.filter(point => point.tags);
const WORD_CLASS_TAGS = TAG_GROUPS.find(group => group.id === 'word-class')!.tags;
const MAXIMUM_TAGS = 5;

/** The word-class tags a point's conjugation table calls for; null without a table. */
function tableWordClasses({ table }: PointInfo): TagId[] | null {
  if (!table) return null;
  if (table.kind === 'noun') return [TAG.noun];
  const { regular, irregular } = wordRows(table);
  return WORD_CLASS_TAGS.filter(tag => [...regular, ...irregular].some(word => word.wordClass === tag));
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

  it(`are at most ${MAXIMUM_TAGS}, each once, with a word class among them`, () => {
    expect(
      tagged
        .filter(
          ({ tags = [] }) =>
            tags.length > MAXIMUM_TAGS ||
            new Set(tags).size < tags.length ||
            !tags.some(tag => WORD_CLASS_TAGS.includes(tag))
        )
        .map(point => point.id)
    ).toEqual([]);
  });

  it('name the word classes of the conjugation table', () => {
    const mismatches = tagged.flatMap(point => {
      const expected = tableWordClasses(point);
      const given = WORD_CLASS_TAGS.filter(tag => point.tags!.includes(tag));
      return expected && expected.join() !== given.join() ? [`${point.id}: ${given} instead of ${expected}`] : [];
    });
    expect(mismatches).toEqual([]);
  });

  it('are shown in the order of the tag groups', () => {
    expect(sortedTags(POINTS_BY_ID.get('1B-03-1')!)).toEqual([
      TAG.verb,
      TAG.adjective,
      TAG.reason,
      TAG.noPastBefore,
      TAG.noCommandAfter,
    ]);
  });

  it('get a card on the "Címkék" page only where some point has them', () => {
    const shown = usedTagGroups().flatMap(group => group.tags);
    expect(shown.length).toBeGreaterThan(0);
    expect(shown.filter(tag => !pointsWithTag(tag).length)).toEqual([]);
    expect(TAG_IDS.filter(tag => pointsWithTag(tag).length && !shown.includes(tag))).toEqual([]);
  });
});
