// The tags of the grammar points: what the structure attaches to, what it is, what it means and what it does not allow.
// A point has at most 5 tags (test/data/tags.test.ts); each tag links to its card on the "Címkék" page.

export interface Tag {
  label: string;
  /** One sentence: when a point gets the tag (the hover title of the tag and the text of its card). */
  description: string;
}

export const TAGS = {
  // ---------- word class ----------
  noun: { label: 'főnév', description: 'Főnévhez (vagy főnév elé) kapcsolódik.' },
  verb: { label: 'ige', description: 'Igéhez kapcsolódik.' },
  adjective: { label: 'melléknév', description: 'Melléknévhez kapcsolódik.' },

  // ---------- role ----------
  particle: { label: 'partikula', description: 'Főnév után álló partikula (szóvégi viszonyjel).' },
  connective: { label: 'kötőelem', description: 'Két tagmondatot kapcsol össze.' },
  sentenceEnding: { label: 'mondatzáró', description: 'A mondat végén álló végződés.' },
  modifier: { label: 'jelzői alak', description: 'Ige vagy melléknév jelzői alakja egy főnév előtt.' },
  auxiliary: { label: 'segédige', description: 'Az igéhez kapcsolódó segédige vagy segédszerkezet.' },
  reportedSpeech: { label: 'függő beszéd', description: 'Más szavait, kérdését, kérését adja vissza.' },
  negation: { label: 'tagadás', description: 'Tagadó szerkezet.' },
  tense: { label: 'igeidő', description: 'Az ige idejét (múlt, jelen, jövő) jelöli.' },
  speechLevel: { label: 'beszédszint', description: 'Beszédszint, stílus (udvarias, formális, tegező, írott).' },
  irregular: { label: 'rendhagyó szavak', description: 'Rendhagyó igék és melléknevek alakjai.' },
  honorific: { label: 'tisztelet', description: 'Tiszteleti vagy szerény alak.' },
  vocabulary: {
    label: 'szókincs',
    description: 'Szavak egy csoportja (mutató szavak, kérdőszavak, számlálószavak …).',
  },

  // ---------- meaning ----------
  reason: { label: 'ok', description: 'Okot, magyarázatot fejez ki.' },
  condition: { label: 'feltétel', description: 'Feltételt fejez ki („ha …”).' },
  time: { label: 'időviszony', description: 'Időpontot vagy időbeli sorrendet fejez ki (mielőtt, miután, amikor …).' },
  place: { label: 'hely, irány', description: 'Helyet, irányt, kiinduló- vagy végpontot jelöl.' },
  intention: { label: 'szándék, terv', description: 'A beszélő szándékát, tervét fejezi ki.' },
  wish: { label: 'kívánság', description: 'Vágyat, kívánságot fejez ki.' },
  suggestion: { label: 'javaslat, kérés', description: 'Javaslatot, kérést vagy felszólítást fejez ki.' },
  permission: { label: 'engedély, tiltás', description: 'Engedélyt vagy tiltást fejez ki.' },
  obligation: { label: 'kötelesség', description: 'Azt fejezi ki, hogy valamit meg kell tenni.' },
  ability: { label: 'képesség', description: 'Képességet, lehetőséget fejez ki („tud”, „nem tud”).' },
  supposition: { label: 'feltételezés', description: 'Feltételezést, találgatást, következtetést fejez ki.' },
  experience: { label: 'tapasztalat', description: 'Megtörtént, átélt dologra utal.' },
  discovery: { label: 'felismerés', description: 'Most észrevett, felismert tényt fejez ki.' },
  question: { label: 'kérdés', description: 'Kérdés vagy kérdőszó.' },
  comparison: { label: 'összehasonlítás', description: 'Két dolgot hasonlít össze.' },
  contrast: { label: 'ellentét', description: 'Szembeállít, ellentétet fejez ki.' },
  listing: { label: 'felsorolás', description: 'Felsorol, hozzátesz („és”, „is”, „vagy”).' },
  purpose: { label: 'cél', description: 'A cselekvés célját fejezi ki.' },
  change: { label: 'változás', description: 'Változást, valamivé válást fejez ki.' },
  progress: { label: 'folyamat', description: 'Éppen folyamatban lévő cselekvést fejez ki.' },

  // ---------- restriction ----------
  noPastBefore: { label: 'előtte nincs múlt idő', description: 'Elé nem kerülhet a múlt idő jele (-았/었-).' },
  noCommandAfter: {
    label: 'utána nincs felszólítás',
    description: 'Utána nem állhat felszólítás vagy javaslat.',
  },
  sameSubject: { label: 'azonos alany', description: 'A két tagmondat alanya ugyanaz.' },
  firstPerson: { label: 'első személyű alany', description: 'Kijelentésben csak a beszélő lehet az alany.' },
  notFirstPerson: {
    label: 'nem első személyű alany',
    description: 'A beszélő nem lehet az alany: másokról, dolgokról mondjuk.',
  },
  motionVerbAfter: { label: 'utána mozgásige', description: 'Utána mozgást jelentő ige áll (가다, 오다, 다니다).' },
  negativePredicate: { label: 'tagadó állítmánnyal', description: 'Csak tagadó állítmánnyal állhat.' },
  written: { label: 'írott nyelv', description: 'Főleg írott, hivatalos nyelvben használjuk.' },
  spoken: { label: 'beszélt nyelv', description: 'Főleg beszélt nyelvben használjuk.' },
} as const satisfies Record<string, Tag>;

export type TagId = keyof typeof TAGS;
/** The tags by name, for the data files: tags: [TAG.verb, TAG.noPastBefore]. */
export const TAG = Object.fromEntries(Object.keys(TAGS).map(tag => [tag, tag])) as { readonly [Id in TagId]: Id };

export interface TagGroup {
  /** Also the CSS class of the group's tags and the address part of its tag pages (/tags/restriction/…/). */
  id: 'word-class' | 'role' | 'meaning' | 'restriction';
  title: string;
  /** The tags of the group, in the order they are shown. */
  tags: TagId[];
}

export const TAG_GROUPS: TagGroup[] = [
  { id: 'word-class', title: 'Szófaj', tags: [TAG.noun, TAG.verb, TAG.adjective] },
  {
    id: 'role',
    title: 'Szerep',
    tags: [
      TAG.particle,
      TAG.connective,
      TAG.sentenceEnding,
      TAG.modifier,
      TAG.auxiliary,
      TAG.reportedSpeech,
      TAG.negation,
      TAG.tense,
      TAG.speechLevel,
      TAG.irregular,
      TAG.honorific,
      TAG.vocabulary,
    ],
  },
  {
    id: 'meaning',
    title: 'Jelentés',
    tags: [
      TAG.reason,
      TAG.condition,
      TAG.time,
      TAG.place,
      TAG.intention,
      TAG.wish,
      TAG.suggestion,
      TAG.permission,
      TAG.obligation,
      TAG.ability,
      TAG.supposition,
      TAG.experience,
      TAG.discovery,
      TAG.question,
      TAG.comparison,
      TAG.contrast,
      TAG.listing,
      TAG.purpose,
      TAG.change,
      TAG.progress,
    ],
  },
  {
    id: 'restriction',
    title: 'Megszorítás',
    tags: [
      TAG.noPastBefore,
      TAG.noCommandAfter,
      TAG.sameSubject,
      TAG.firstPerson,
      TAG.notFirstPerson,
      TAG.motionVerbAfter,
      TAG.negativePredicate,
      TAG.written,
      TAG.spoken,
    ],
  },
];

const GROUP_OF = new Map(TAG_GROUPS.flatMap(group => group.tags.map(tag => [tag, group] as const)));
export const groupOf = (tag: TagId): TagGroup => GROUP_OF.get(tag)!;
/** The global id of a tag, e.g. "tag-verb"; it leads to the page of the tag (/tags/word-class/verb/). */
export const tagReferenceId = (tag: TagId) => `tag-${tag}` as const;
/** The address part of a tag, e.g. "no-past-before". */
export const tagSlug = (tag: TagId) => tag.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
