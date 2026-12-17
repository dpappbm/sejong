// The chapters (basic rules, pronunciation, honorific words, numbers, endings, tags): the cards of the home page and the menu
// (all but the tags), and the heading and contents of each chapter page.
import { basicRules } from '../data/basics';
import { endingsCards } from '../data/endings';
import honorifics from '../data/honorifics';
import { numbersCards } from '../data/numbers';
import pronunciation from '../data/pronunciation';
import { TAG_GROUPS } from '../data/tags';
import type { ContentCard, ReferenceId } from '../data/types';
import { CHAPTER_PATHS } from './content';
import { honorificCategoryId } from './references';
import { tagChip } from './tags';

/** A link chip (src/components/shared/LinkChips.astro). */
export interface LinkChip {
  label: string;
  id: ReferenceId;
  /** Hover title (default: the title of the target). */
  title?: string;
  /** An element of the current page to jump to instead of the page of the target. */
  anchor?: string;
}

export interface ChapterOutline {
  path: string;
  symbol: string;
  title: string;
  korean?: string;
  ownTag?: string;
  description: string;
  /** The chapter's cards, each linking to its place on the chapter page. */
  items: LinkChip[];
  /** false: not on the home page and in the menu (the Címkék page, reached from the tags of the points). */
  listed?: false;
}

/** The chips of a chapter's content cards, labelled with their titles. */
const cardChips = (cards: ContentCard[]): LinkChip[] => cards.map(({ id, title }) => ({ label: title, id }));

export const chapters: ChapterOutline[] = [
  {
    path: CHAPTER_PATHS.basics,
    symbol: '★',
    title: 'Alapszabályok',
    ownTag: '＋ Saját összefoglaló',
    description: 'Szótő és 받침, a -아/어 összevonás, rendhagyó igék, partikulák, jelzői alakok és beszédszintek.',
    items: cardChips(basicRules),
  },
  {
    path: CHAPTER_PATHS.pronunciation,
    symbol: '♪',
    title: 'Kiejtés',
    korean: '발음',
    description: 'A tankönyvi „발음” dobozok szabálytípus szerint, a leckék példáival.',
    items: pronunciation.categories.map(category => ({
      label: category.hungarian,
      id: `pronunciation-${category.id}`,
    })),
  },
  {
    path: CHAPTER_PATHS.honorifics,
    symbol: '◆',
    title: 'Tiszteleti szavak',
    korean: '높임말',
    ownTag: '＋ Saját összeállítás',
    description: 'Tiszteleti és szerény szópárok: partikulák, főnevek, igék, szerény alakok és megszólítás.',
    items: honorifics.categories.map((category, index) => ({
      label: category.hungarian,
      id: honorificCategoryId(index),
    })),
  },
  {
    path: CHAPTER_PATHS.numbers,
    symbol: '#',
    title: 'Számok',
    korean: '수',
    ownTag: '＋ Saját összeállítás',
    description:
      'Koreai és kínai eredetű számok, nagy számok, számlálószavak, dátum és idő, időtartam, sorszám, sorrend, gyakoriság és mennyiség.',
    items: cardChips(numbersCards),
  },
  {
    path: CHAPTER_PATHS.endings,
    symbol: '~',
    title: 'Végződések',
    korean: '어미',
    ownTag: '＋ Saját összeállítás',
    description:
      'A mondatzáró végződések beszédszint és mondatfajta szerint: kijelentés, rácsodálkozás, magyarázat, szándék, kérdés, felszólítás, javaslat, a 라 végződés és az idézett rövid alakok, árnyalatokkal és összehasonlításokkal.',
    items: cardChips(endingsCards),
  },
  {
    path: CHAPTER_PATHS.tags,
    symbol: '✦',
    title: 'Címkék',
    description:
      'A nyelvtani pontok címkék szerint: mihez kapcsolódnak, mit jelentenek, és mit nem engednek meg (pl. múlt idő előttük, felszólítás utánuk).',
    items: TAG_GROUPS.flatMap(group => group.tags.map(tagChip)),
    listed: false,
  },
];

/** The chapters on the home page and in the menu. */
export const listedChapters = chapters.filter(chapter => chapter.listed !== false);

/** The chapter of a chapter page. */
export const chapterAt = (path: string): ChapterOutline => chapters.find(chapter => chapter.path === path)!;
