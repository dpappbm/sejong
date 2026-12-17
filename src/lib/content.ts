// The content index: books, lessons in order, grammar points by id, and the page location of every id.
import book1A from '../data/books/1A';
import book1B from '../data/books/1B';
import book2A from '../data/books/2A';
import book2B from '../data/books/2B';
import book3A from '../data/books/3A';
import book3B from '../data/books/3B';
import book4A from '../data/books/4A';
import book4B from '../data/books/4B';
import { groupOf, tagSlug, type TagGroup, type TagId } from '../data/tags';
import type { BookData, Lesson, Point, PointId, ReferenceId } from '../data/types';

export const BOOKS = ['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B'] as const;
export type BookCode = (typeof BOOKS)[number];

export const BOOK_DATA: Record<BookCode, BookData> = {
  '1A': book1A,
  '1B': book1B,
  '2A': book2A,
  '2B': book2B,
  '3A': book3A,
  '3B': book3B,
  '4A': book4A,
  '4B': book4B,
};

/** The colour of each book on the site: the colour of its level (초급 1 … 중급 2), shared by the two books of the level. */
export const BOOK_COLORS: Record<BookCode, 'green' | 'blue' | 'purple' | 'orange'> = {
  '1A': 'green',
  '1B': 'green',
  '2A': 'blue',
  '2B': 'blue',
  '3A': 'purple',
  '3B': 'purple',
  '4A': 'orange',
  '4B': 'orange',
};
/** The class that colours an element and its contents in the book's colour (src/styles/_levels.scss). */
export const bookColorClass = (book: BookCode) => `level-${BOOK_COLORS[book]}`;
/** The short name of a book, e.g. "2B könyv". */
export const bookLabel = (book: BookCode) => `${book} könyv`;
/** The textbook's title, e.g. "세종한국어 2B". */
export const bookTitle = (book: BookCode) => `세종한국어 ${book}`;

/** Global id of a grammar point, e.g. pointId('3A', 9, 1) → "3A-09-1". */
export const pointId = (book: string, lesson: number, point: number) =>
  `${book}-${String(lesson).padStart(2, '0')}-${point}` as PointId;
export const lessonId = (book: BookCode, lesson: number) => `lesson-${book}-${lesson}` as const;
/** Key of a lesson in the data files, e.g. "3A-9". */
export const lessonKey = (book: string, lesson: number) => `${book}-${lesson}`;
/** Linear position of a lesson, for "already learned / not yet" comparisons. */
export const positionOf = (book: string, lesson: number | string) =>
  BOOKS.indexOf(book as BookCode) * 100 + Number(lesson);

const POINT_ID_PATTERN = /^([1-4][AB])-(\d\d)-(\d)$/;

export interface PointInfo extends Point {
  book: BookCode;
  id: PointId;
}

export interface LessonInfo {
  book: BookCode;
  lesson: number;
  key: string;
  title: Lesson;
  points: PointInfo[];
}

const byLessonAndPoint = (a: Point, b: Point) => a.lesson - b.lesson || a.point - b.point;

export const POINTS_BY_ID = new Map<string, PointInfo>();
for (const book of BOOKS) {
  for (const point of BOOK_DATA[book].points)
    POINTS_BY_ID.set(pointId(book, point.lesson, point.point), {
      ...point,
      book,
      id: pointId(book, point.lesson, point.point),
    });
}

/** Lessons that have grammar points, in textbook order. */
export const LESSONS: LessonInfo[] = BOOKS.flatMap(book => {
  const points = [...BOOK_DATA[book].points].sort(byLessonAndPoint);
  const lessonNumbers = [...new Set(points.map(point => point.lesson))];
  return lessonNumbers.map(lesson => ({
    book,
    lesson,
    key: lessonKey(book, lesson),
    title: BOOK_DATA[book].lessons[lesson] ?? { korean: '', hungarian: '' },
    points: points
      .filter(point => point.lesson === lesson)
      .map(point => POINTS_BY_ID.get(pointId(book, lesson, point.point))!),
  }));
});

export const POINT_COUNT = POINTS_BY_ID.size;

/** The lessons of a book, in order. */
export const lessonsOf = (book: BookCode) => LESSONS.filter(lesson => lesson.book === book);
/** The size of a book, e.g. "12 lecke · 24 nyelvtani pont". */
export const bookDescription = (book: BookCode) =>
  `${lessonsOf(book).length} lecke · ${BOOK_DATA[book].points.length} nyelvtani pont`;

// ---------- page locations ----------
/** The address part of a book, e.g. "2b". */
export const bookSlug = (book: string) => book.toLowerCase();
export const bookPath = (book: string) => `/${bookSlug(book)}/`;
export const lessonPath = (book: string, lesson: number | string) => `${bookPath(book)}${lesson}/`;
/** The getStaticPaths of the routes of each book ([book]/index.astro, [book]/practice.json.ts). */
export const bookStaticPaths = () => BOOKS.map(book => ({ params: { book: bookSlug(book) }, props: { book } }));
export const CHAPTER_PATHS = {
  basics: '/basics/',
  pronunciation: '/pronunciation/',
  honorifics: '/honorifics/',
  numbers: '/numbers/',
  endings: '/endings/',
  tags: '/tags/',
} as const;
/** The chapters of cards whose card ids start with the chapter's name: "numbers-large" is #large on /numbers/. */
export const CARD_CHAPTERS = ['numbers', 'endings'] as const;
export type CardChapter = (typeof CARD_CHAPTERS)[number];
const CARD_ID_PATTERN = new RegExp(`^(${CARD_CHAPTERS.join('|')})-(.+)$`);
/** The page of a tag group, e.g. "/tags/restriction/"; /tags/ itself shows all the tags. */
export const tagGroupPath = (group: TagGroup) => `${CHAPTER_PATHS.tags}${group.id}/`;
/** The page of a tag, e.g. "/tags/restriction/no-past-before/". */
export const tagPath = (tag: TagId) => `${tagGroupPath(groupOf(tag))}${tagSlug(tag)}/`;

export interface Location {
  path: string;
  /** Element id on the page; empty for the top of the page. */
  anchor: string;
}

/** The page and element of a global id (point, lesson, basic rule, pronunciation category, honorific category, card, tag). */
export function locate(id: ReferenceId): Location | null {
  let match = POINT_ID_PATTERN.exec(id);
  if (match) return { path: lessonPath(match[1], Number(match[2])), anchor: `point-${match[3]}` };
  if ((match = /^lesson-([1-4][AB])-(\d+)$/.exec(id))) return { path: lessonPath(match[1], match[2]), anchor: '' };
  if (/^rule-\d+$/.test(id)) return { path: CHAPTER_PATHS.basics, anchor: id };
  if ((match = /^pronunciation-(.+)$/.exec(id))) return { path: CHAPTER_PATHS.pronunciation, anchor: match[1] };
  if ((match = /^honorific-category-(\d+)$/.exec(id)))
    return { path: CHAPTER_PATHS.honorifics, anchor: `category-${match[1]}` };
  if ((match = CARD_ID_PATTERN.exec(id))) return { path: CHAPTER_PATHS[match[1] as CardChapter], anchor: match[2] };
  if ((match = /^tag-(.+)$/.exec(id))) return { path: tagPath(match[1] as TagId), anchor: '' };
  return null;
}

const BASE = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
/** A site path with the deploy base prepended. */
export const withBase = (path: string) => BASE + path;

/** The address of a global id. */
export function hrefOf(id: ReferenceId): string | null {
  const location = locate(id);
  return location && withBase(location.path) + (location.anchor ? '#' + location.anchor : '');
}

/** The address of a global id as seen from the page at pathname (Astro.url.pathname): on the same page only the anchor. */
export function hrefFrom(id: ReferenceId, pathname: string): string | null {
  const location = locate(id);
  return location && withBase(location.path) === pathname ? `#${location.anchor}` : hrefOf(id);
}
