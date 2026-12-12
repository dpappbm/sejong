// Lookups of the tags of the grammar points (src/data/tags.ts): their order and points.
import { groupOf, TAG_GROUPS, TAGS, tagSlug, type TagGroup, type TagId } from '../data/tags';
import { BOOKS, LESSONS, type BookCode, type PointInfo } from './content';

/** The global id of a tag, e.g. "tag-verb"; it leads to the page of the tag (/tags/word-class/verb/). */
export const tagReferenceId = (tag: TagId) => `tag-${tag}` as const;

export const TAG_IDS = Object.keys(TAGS) as TagId[];
const TAG_ORDER: TagId[] = TAG_GROUPS.flatMap(group => group.tags);

/** The tags of a point in the order of the tag groups. */
export const sortedTags = (point: PointInfo): TagId[] =>
  [...(point.tags ?? [])].sort((a, b) => TAG_ORDER.indexOf(a) - TAG_ORDER.indexOf(b));

/** The groups whose tags also stand in the header of a point card; every tag is in its "Címkék" bar. */
export const HEADER_TAG_GROUPS: TagGroup['id'][] = ['word-class', 'restriction'];

/** The tags of a point shown in its header: the word classes and the restrictions, in the order of the tag groups. */
export const headerTags = (point: PointInfo): TagId[] =>
  sortedTags(point).filter(tag => HEADER_TAG_GROUPS.includes(groupOf(tag).id));

/** The points with a tag, in textbook order. */
export const pointsWithTag = (tag: TagId): PointInfo[] =>
  LESSONS.flatMap(lesson => lesson.points).filter(point => point.tags?.includes(tag));

/** The points with a tag by book, only the books that have such points. */
export const pointsWithTagByBook = (tag: TagId): { book: BookCode; points: PointInfo[] }[] =>
  BOOKS.map(book => ({ book, points: pointsWithTag(tag).filter(point => point.book === book) })).filter(
    ({ points }) => points.length
  );

/** The tag groups with only the tags that some point has; the groups without such tags are left out. */
export const usedTagGroups = (): TagGroup[] =>
  TAG_GROUPS.map(group => ({ ...group, tags: group.tags.filter(tag => pointsWithTag(tag).length) })).filter(
    group => group.tags.length
  );

/** The link chip of a tag in the contents of the "Címkék" page (src/components/LinkChips.astro): it jumps to the card. */
export const tagChip = (tag: TagId) => ({
  label: TAGS[tag].label,
  id: tagReferenceId(tag),
  title: TAGS[tag].description,
  anchor: tagSlug(tag),
});
