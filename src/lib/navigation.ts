// The previous / next chain of the pages: home ← basic rules ↔ pronunciation ↔ honorific words ↔ numbers ↔ 1A book ↔
// 1A 1 … 1A last ↔ 1B book ↔ 1B 1 … 4B last → home. Each book page comes right before its first lesson.
import { BOOKS, CHAPTER_PATHS, bookLabel, bookPath, bookTitle, lessonPath, lessonsOf } from './content';

export interface PageLink {
  path: string;
  label: string;
  /** Korean title shown after the label (books and lessons). */
  korean?: string;
}

const HOME: PageLink = { path: '/', label: 'Főoldal' };

export const PAGE_SEQUENCE: PageLink[] = [
  { path: CHAPTER_PATHS.basics, label: 'Alapszabályok' },
  { path: CHAPTER_PATHS.pronunciation, label: 'Kiejtés' },
  { path: CHAPTER_PATHS.honorifics, label: 'Tiszteleti szavak' },
  { path: CHAPTER_PATHS.numbers, label: 'Számok' },
  ...BOOKS.flatMap(book => [
    { path: bookPath(book), label: bookLabel(book), korean: bookTitle(book) },
    ...lessonsOf(book).map(lesson => ({
      path: lessonPath(lesson.book, lesson.lesson),
      label: `${lesson.book} · ${lesson.lesson}. lecke`,
      korean: lesson.title.korean,
    })),
  ]),
];

/** The previous and next page of a page in the chain; both ends lead to the home page. */
export function neighbours(path: string): { previous: PageLink; next: PageLink } {
  const index = PAGE_SEQUENCE.findIndex(page => page.path === path);
  if (index < 0) throw new Error(`page not in the navigation chain: ${path}`);
  return { previous: PAGE_SEQUENCE[index - 1] ?? HOME, next: PAGE_SEQUENCE[index + 1] ?? HOME };
}
