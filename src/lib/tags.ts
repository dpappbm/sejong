// Lookups of the tags of the grammar points (src/data/tags.ts): their order, group and points.
import { TAG_GROUPS, TAGS, type TagGroup, type TagId } from '../data/tags';
import { BOOKS, LESSONS, type BookCode, type PointInfo } from './content';

/** The global id of a tag, e.g. "tag-verb"; its card is on the "Címkék" page. */
export const tagReferenceId = (tag: TagId) => `tag-${tag}` as const;

export const TAG_IDS = Object.keys(TAGS) as TagId[];
const TAG_ORDER: TagId[] = TAG_GROUPS.flatMap(group => group.tags);
const GROUP_OF = new Map(TAG_GROUPS.flatMap(group => group.tags.map(tag => [tag, group] as const)));

export const groupOf = (tag: TagId): TagGroup => GROUP_OF.get(tag)!;

/** The tags of a point in the order of the tag groups. */
export const sortedTags = (point: PointInfo): TagId[] =>
  [...(point.tags ?? [])].sort((a, b) => TAG_ORDER.indexOf(a) - TAG_ORDER.indexOf(b));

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

/** The link chip of a tag (src/components/LinkChips.astro). */
export const tagChip = (tag: TagId) => ({
  label: TAGS[tag].label,
  id: tagReferenceId(tag),
  title: TAGS[tag].description,
});
