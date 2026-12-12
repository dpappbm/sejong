// The previous / next chain of the pages: every chapter, book and lesson page once, each book page before its lessons.
import { describe, expect, it } from 'vitest';
import { BOOKS, bookPath, CHAPTER_PATHS, LESSONS, lessonPath, lessonsOf } from '../../src/lib/content';
import { neighbours, PAGE_SEQUENCE } from '../../src/lib/navigation';

describe('page navigation', () => {
  it('builds the addresses of the books and the lessons', () => {
    expect(bookPath('2B')).toBe('/2b/');
    expect(lessonPath('2B', 7)).toBe('/2b/7/');
  });

  it('has every chapter, book and lesson page once', () => {
    const paths = PAGE_SEQUENCE.map(page => page.path);
    const expected = [
      ...Object.values(CHAPTER_PATHS),
      ...BOOKS.map(bookPath),
      ...LESSONS.map(lesson => lessonPath(lesson.book, lesson.lesson)),
    ];
    expect([...paths].sort()).toEqual(expected.sort());
  });

  it('puts each book page between the page before the book and its first lesson', () => {
    for (const [index, book] of BOOKS.entries()) {
      const { previous, next } = neighbours(bookPath(book));
      const previousBook = BOOKS[index - 1];
      expect(next.path).toBe(lessonPath(book, lessonsOf(book)[0].lesson));
      expect(previous.path).toBe(
        previousBook ? lessonPath(previousBook, lessonsOf(previousBook).at(-1)!.lesson) : CHAPTER_PATHS.numbers
      );
    }
  });
});
