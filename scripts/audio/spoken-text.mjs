// The text the voice reads for a Korean text of the site, and the name of its sound file.
import { createHash } from 'node:crypto';

/** The text with single spaces. */
export const oneLine = text => text.replace(/\s+/g, ' ').trim();

/** The speakers of a dialogue whose sex is not given: the chosen voice says the first, its partner the second. */
const ANONYMOUS_SPEAKERS = ['가', '나', '다'];

/** The text of one speaker without the marks of the page. */
const readable = text =>
  text
    .replace(/\s*[↗↘]/g, '') // intonation arrows of the pronunciation boxes
    .replace(/,?\s*∨\s*/g, ', ') // pause marks of the pronunciation boxes: a short pause
    .replace(/[〈〉《》“”‘’"']/g, '')
    .replace(/…\.?$/, '.')
    .replace(/\s*\/\s*/g, ', ') // alternatives, with a short pause
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The turns of a dialogue: [speaker, text] pairs, or null for any other text. The speakers are 가, 나, 다 and the names
 * of `speakers`; turns after a dash without speakers are said by 가 and 나 in turn.
 */
function turnsOf(text, speakers) {
  const names = [...ANONYMOUS_SPEAKERS, ...Object.keys(speakers)].join('|');
  const [before, ...parts] = text.split(new RegExp(`(?:^|\\s)(${names}):\\s*`));
  if (parts.length && !before) return parts.flatMap((part, index) => (index % 2 ? [] : [[part, parts[index + 1]]]));
  const answers = text.split(/\s+–\s+/);
  return answers.length > 1 ? answers.map((answer, index) => [ANONYMOUS_SPEAKERS[index % 2], answer]) : null;
}

/**
 * The text to read. `spokenForms` (from overrides.json) gives the form of texts no rule can settle: numbers, Latin
 * letters and parentheses, which are sometimes read and sometimes not, and alternatives inside a phrase. A dialogue keeps
 * its speakers (`가: 뭐 먹을까요? 나: 비빔밥 먹어요.`), so that each is said by their own voice; `speakers` (also from
 * overrides.json) gives the named ones. Throws if anything unreadable is left.
 */
export function spokenText(rawText, { spokenForms = {}, speakers = {} } = {}) {
  const text = oneLine(rawText);
  const source = spokenForms[text] ?? text;
  // 놓고/두고 오다 and 다치다/부상을 당하다 look alike, but share different parts
  const isAmbiguous = source === text && text.includes(' ') && /[^ ][/][^ ]/.test(text);
  const turns = turnsOf(source, speakers)?.map(([speaker, turn]) => [speaker, readable(turn)]) ?? [
    [null, readable(source)],
  ];
  const isReadable = turns.every(([, turn]) => /^[가-힣 .,?!]+$/.test(turn) && /[가-힣]/.test(turn));
  if (isAmbiguous || !isReadable)
    throw new Error(`No spoken form for "${text}": add it to "spokenForms" in scripts/audio/overrides.json`);
  return turns.map(([speaker, turn]) => (speaker ? `${speaker}: ${turn}` : turn)).join(' ');
}

/** File name (without extension) of the sound of a spoken text. */
export const audioId = spoken => createHash('sha256').update(spoken, 'utf8').digest('hex').slice(0, 12);
