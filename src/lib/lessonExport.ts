// Export data of a lesson: Korean–Hungarian rows for flash-card tools (one "korean<TAB>hungarian" line per row).
import vocabulary from '../data/vocabulary';
import type { CorrectSample, KoreanHungarian, VocabularyRow } from '../data/types';
import type { LessonInfo, PointInfo } from './content';
import { plainText, type Text } from './richText';
import { soundOf, type Sound } from './sound';

export interface PointExport {
  /** Number of the point within the lesson. */
  point: number;
  form: string;
  /** The header of the card: [form, Hungarian name]. */
  rule: KoreanHungarian;
  /** The example sentences and the correct usage samples that have a translation. */
  examples: KoreanHungarian[];
}

/** The sounds of the Korean texts, keyed by the exported text. */
export type Sounds = Record<string, Sound>;

export interface LessonExport {
  points: PointExport[];
  /** null: the lesson has no vocabulary yet. */
  vocabulary: { textbook: KoreanHungarian[]; own: KoreanHungarian[] } | null;
  /** The sounds of the examples and the words (a rule is never read aloud). */
  sounds: Sounds;
}

/** A row before export, with its formatting. */
type TextRow = [korean: Text, hungarian: Text];

/** The Korean and Hungarian sides of an example or a vocabulary row, without its details. */
const textRow = ([korean, hungarian]: readonly [Text, Text, ...unknown[]]): TextRow => [korean, hungarian];

/** Plain text on one line: no tabs or line breaks (they would break the row format). */
export const oneLine = (text: Text) => plainText(text).replace(/\s+/g, ' ').trim();

function uniqueRows(rows: TextRow[]): KoreanHungarian[] {
  const seen = new Set<string>();
  return rows
    .map(([korean, hungarian]): KoreanHungarian => [oneLine(korean), oneLine(hungarian)])
    .filter(([korean, hungarian]) => {
      const key = `${korean}\t${hungarian}`;
      if (!korean || !hungarian || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

/** The example sentences and the correct usage samples of a point. */
function exampleRows(point: PointInfo): TextRow[] {
  const examples = (point.examples ?? []).map(textRow);
  // Incorrect samples are never exported; a correct one goes with its translation, without its note.
  const correctSamples = (point.correctIncorrect ?? [])
    .filter((sample): sample is CorrectSample => 'correct' in sample)
    .map((sample): TextRow => [sample.correct, sample.translation]);
  return [...examples, ...correctSamples];
}

function pointExport(point: PointInfo): PointExport {
  const form = oneLine(point.form);
  return {
    point: point.point,
    form,
    rule: [form, oneLine(point.name)],
    examples: uniqueRows(exampleRows(point)),
  };
}

const vocabularyRows = (part: VocabularyRow[] | undefined) => (part ?? []).map(textRow);

/** The sound of each Korean text that has one; it is found from the formatted text (numbers are read out). */
function rowSounds(rows: TextRow[], book: string): Sounds {
  const sounds: Sounds = {};
  for (const [korean] of rows) {
    const sound = soundOf(korean, book);
    if (sound) sounds[oneLine(korean)] ??= sound;
  }
  return sounds;
}

/** The rows behind the leaf checkboxes of the row tree, keyed like their "data-tree-rows". */
export function rowGroups(data: LessonExport): Record<string, KoreanHungarian[]> {
  const groups: Record<string, KoreanHungarian[]> = {};
  for (const point of data.points) {
    groups[`point-${point.point}-rule`] = [point.rule];
    groups[`point-${point.point}-examples`] = point.examples;
  }
  if (data.vocabulary) {
    groups['vocabulary-textbook'] = data.vocabulary.textbook;
    groups['vocabulary-own'] = data.vocabulary.own;
  }
  return groups;
}

export function buildLessonExport(lesson: LessonInfo): LessonExport {
  const lessonVocabulary = vocabulary[lesson.key];
  const textbookRows = vocabularyRows(lessonVocabulary?.textbook);
  const ownRows = vocabularyRows(lessonVocabulary?.own);
  const textbook = uniqueRows(textbookRows);
  const own = uniqueRows(ownRows);
  return {
    points: lesson.points.map(pointExport),
    vocabulary: textbook.length || own.length ? { textbook, own } : null,
    sounds: rowSounds([...lesson.points.flatMap(exampleRows), ...textbookRows, ...ownRows], lesson.book),
  };
}
