// The "Végződések" chapter: the sentence-final endings of the books (1A–4B) by speech level and sentence type, with their
// nuances, comparisons and the points that teach them. Endings the books use without teaching them say "nincs lecke".
import {
  bold,
  comparisonTable,
  exampleList,
  heading,
  korean,
  koreanGlossedInRow,
  koreanWithTranslation,
  list,
  mutedParagraph,
  paragraph,
  reference,
  simpleTable,
  tagReference,
  text,
  translation,
  warning,
  type Block,
  type Content,
  type Text,
} from '../lib/richText';
import type { BookCode } from '../lib/content';
import { TAG, type TagId } from './tags';
import type { EndingsCard, PointId } from './types';

// ---------- helpers ----------
const joined = (items: Text[]): Text => items.flatMap((item, index) => (index ? [', ', item] : [item]));

/** Links to the points that teach an ending. */
const taught = (...points: PointId[]): Text => joined(points.map(point => reference(point)));

/** A lesson whose text uses an ending without teaching it, e.g. a listening text. */
const lessonText = (book: BookCode, lesson: number, kind: string): Text =>
  reference(`lesson-${book}-${lesson}`, `${book} ${lesson}. lecke (${kind})`);

const NOT_TAUGHT = 'nincs lecke';
/** An ending the books do not teach as a point, with the places where it still appears. */
const notTaught = (...seenIn: Text[]): Text =>
  seenIn.length ? [NOT_TAUGHT, '; előfordul: ', joined(seenIn)] : NOT_TAUGHT;

/** A table of endings: the ending, what it adds, an example and where it is taught. */
const endingTable = (rows: Text[][]): Block => simpleTable(['Végződés', 'Mit tesz hozzá', 'Példa', 'Lecke'], rows);
const endingRow = (ending: string, meaning: Text, [koreanText, hungarian]: [string, string], lessons: Text): Text[] => [
  koreanGlossedInRow(ending),
  meaning,
  koreanWithTranslation(koreanText, hungarian),
  lessons,
];

/** Cells of forms, each with its Hungarian line, e.g. the dictionary form, -자, -아/어라 and -(으)라고 of a verb. */
const formCells = (...forms: [korean: string, hungarian: string][]): Text[] =>
  forms.map(([koreanText, hungarian]) => koreanWithTranslation(koreanText, hungarian));

/** A table of one word in several forms: the form, its Hungarian and its nuance. */
const formTable = (rows: Text[][]): Block => simpleTable(['Alak', 'Magyarul', 'Árnyalat'], rows);
const formRow = (form: string, hungarian: string, nuance: Text): Text[] => [
  koreanGlossedInRow(form),
  hungarian,
  nuance,
];

/** A cell with a form, its Hungarian line and the lessons after it. */
const formCell = (form: string, hungarian: string, lessons: Text = NOT_TAUGHT): Text => [
  korean(form),
  translation(hungarian),
  lessons,
];

// ---------- introduction ----------
export const endingsIntro: Content = [
  paragraph`A koreai mondat végén álló végződés (${korean('종결 어미')}) egyszerre két dolgot mond meg: a ${bold('beszédszintet')} (kinek beszélek, mennyire udvariasan) és a ${bold('mondatfajtát')} (kijelentés, kérdés, felszólítás, javaslat). Sok végződés ezen felül ${bold('árnyalatot')} is ad: rácsodálkozást, magyarázatot, szándékot vagy felidézett élményt.`,
  paragraph`Itt a könyvek (1A–4B) mondatzáró végződései vannak, csoportosítva és összehasonlítva. A táblázatok „Lecke” oszlopa a végződést tanító nyelvtani pontra visz. Ahol „${NOT_TAUGHT}” áll, azt a végződést a tankönyv nem tanítja külön pontként, csak előfordul egy magyarázatban, példában vagy szövegben. Az oldal az ilyen végződést tanító pontokat a ${tagReference(TAG.sentenceEnding)} címkével jelöli.`,
  mutedParagraph`A kötő végződések (${korean('-고, -아서, -는데, -(으)면')} …) a leckéknél és a „Rokon szerkezetek” dobozokban vannak. A beszédszintek rövid táblázata: ${reference('rule-8')}`,
];

// ---------- cards ----------
const overview: Content = [
  paragraph`A sor a beszédszint, az oszlop a mondatfajta. A példaige a ${korean('가다')} „megy”. Felülről lefelé csökken az udvariasság.`,
  simpleTable(
    ['Beszédszint', 'Kijelentés', 'Kérdés', 'Felszólítás', 'Javaslat'],
    [
      [
        koreanWithTranslation('합쇼체', 'formális, hivatalos'),
        formCell('갑니다', 'megyek', taught('1B-04-2')),
        formCell('갑니까?', 'megy?', taught('1B-04-2')),
        formCell('가십시오', 'menjen!'),
        formCell('갑시다', 'menjünk!', taught('1B-06-2')),
      ],
      [
        koreanWithTranslation('해요체', 'udvarias, hétköznapi'),
        formCell('가요', 'megyek', taught('1A-04-1')),
        formCell('가요?', 'mész?', taught('1A-04-1')),
        formCell('가세요', 'menj(en)!', taught('1A-06-2')),
        formCell('가요 · 갈까요?', 'menjünk! · menjünk?', taught('1B-06-2', '1A-10-2')),
      ],
      [
        koreanWithTranslation('반말', 'tegező'),
        formCell('가', 'megyek', taught('2B-11-1')),
        formCell('가?', 'mész?', taught('2B-11-1')),
        formCell('가', 'menj!', taught('2B-11-1')),
        formCell('가 · 갈까?', 'menjünk! · menjünk?', taught('2B-11-1')),
      ],
      [
        koreanWithTranslation('해라체 · 한다체', 'tegező, „lefelé” · írott'),
        formCell('간다', 'megyek / megy', taught('3A-12-1')),
        formCell('가니? · 가냐?', 'mész?', taught('3A-01-1', '4A-03-2')),
        formCell('가라', 'menj!', reference('endings-ra', 'A 라 végződés')),
        formCell('가자', 'menjünk!', taught('3A-01-1')),
      ],
    ]
  ),
  list(
    text`Ismeretlen felnőttel a ${bold('해요체')} a biztos választás. A ${bold('합쇼체')} a hivatalos helyzeté: bemondás, prezentáció, hírek, ügyfélszolgálat, katonaság. A ${bold('반말')} és a ${bold('해라체')} csak közeli barátnak, fiatalabbnak szól.`,
    text`A ${korean('해요체')} és a ${korean('반말')} mind a négy mondatfajtában ugyanazt az alakot használja (${korean('가요, 가')}): a hanglejtés és a helyzet dönti el, kijelentés, kérdés, felszólítás vagy javaslat-e.`,
    text`A ${korean('해라체')} kérdése a beszédben ${korean('-니?')} (${reference('3A-01-1')}; kedvesebb, gyereknek, fiatalabbnak) vagy ${korean('-냐?')} (nyersebb, barátok közt); a ${korean('-냐')} alakot a könyv az idézésnél tanítja: ${korean('-냐고 하다, -냬요')} (${reference('4A-03-2')}).`,
    text`A tiszteleti ${korean('-(으)시-')} (${reference('2B-03-1')}) bármelyik szinthez hozzájöhet: ${korean('가세요')} = ${korean('가 + 시 + 어요')}, ${korean('가십니까?')}, ${korean('가셔?')}`
  ),
];

const statement: Content = [
  endingTable([
    endingRow('-아요/어요', 'hétköznapi, udvarias beszéd', ['집에 가요.', 'Hazamegyek.'], taught('1A-04-1')),
    endingRow('이에요/예요', 'főnév után: „… vagyok, … az”', ['학생이에요.', 'Diák vagyok.'], taught('1A-01-1')),
    endingRow('이/가 아니에요', 'főnév tagadása', ['학생이 아니에요.', 'Nem vagyok diák.'], taught('1A-02-2')),
    endingRow(
      '-습니다/ㅂ니다',
      'formális, hivatalos',
      ['내일 회의가 있습니다.', 'Holnap megbeszélés lesz.'],
      taught('1B-04-2')
    ),
    endingRow('입니다', 'a 이다 formális alakja', ['저는 김민수입니다.', 'Kim Minszu vagyok.'], taught('1B-04-2')),
    endingRow('-아/어', 'tegező (반말)', ['집에 가.', 'Hazamegyek.'], taught('2B-11-1')),
    endingRow('이야/야', 'a 이다 tegező alakja', ['내 친구야.', 'Ő a barátom.'], taught('2B-11-1')),
    endingRow(
      '-는다/ㄴ다/다',
      'írott, semleges (napló, cikk); beszédben tegező, „lefelé”',
      ['나는 매일 일기를 쓴다.', 'Minden nap naplót írok.'],
      taught('3A-12-1')
    ),
    endingRow('이다/다', 'a 이다 írott alakja', ['오늘은 휴일이다.', 'Ma szünnap van.'], taught('3A-12-1')),
  ]),
  paragraph`${bold('Idő minden szinten')}: a múlt ${korean('-았/었-')} (${reference('1A-09-2')}), a jövő ${korean('-(으)ㄹ 거')} (${reference('1B-03-2')}).`,
  simpleTable(
    ['Beszédszint', 'Jelen', 'Múlt', 'Jövő'],
    [
      [
        'udvarias',
        koreanWithTranslation('가요', 'megyek'),
        koreanWithTranslation('갔어요', 'mentem'),
        koreanWithTranslation('갈 거예요', 'menni fogok'),
      ],
      [
        'formális',
        koreanWithTranslation('갑니다', 'megyek'),
        koreanWithTranslation('갔습니다', 'mentem'),
        koreanWithTranslation('갈 겁니다', 'menni fogok'),
      ],
      [
        'tegező',
        koreanWithTranslation('가', 'megyek'),
        koreanWithTranslation('갔어', 'mentem'),
        koreanWithTranslation('갈 거야', 'menni fogok'),
      ],
      [
        'írott',
        koreanWithTranslation('간다', 'megyek'),
        koreanWithTranslation('갔다', 'mentem'),
        koreanWithTranslation('갈 것이다', 'menni fogok'),
      ],
    ]
  ),
  list(
    text`A ${korean('-습니다')} és a ${korean('-아요/어요')} jelentése ugyanaz, csak a helyzet más. Bemutatkozás, prezentáció, ügyfél: ${korean('합쇼체')}; ugyanaz az ember a kávészünetben már ${korean('해요체')}-t használ. Egy beszéden belül is keveredhet: formális nyitás, udvarias folytatás.`,
    text`${warning('A -는다 a beszédben tegező')} és kicsit kategorikus („megyek, és kész”), udvarias helyzetben nem használjuk. Írásban (napló, esszé, beszámoló) viszont ez a semleges stílus (${tagReference(TAG.written)}).`
  ),
];

const surprise: Content = [
  paragraph`Mindegyik azt jelzi, hogy a beszélő valamit ${bold('maga tapasztalt')}. A különbség az, hogy ${bold('most')} látja-e, vagy ${bold('korábban')} látta, és hogy kinek mondja.`,
  endingTable([
    endingRow(
      '-네요',
      'most tapasztalom, és megosztom a hallgatóval',
      ['음식이 정말 맛있네요.', 'Ez az étel tényleg finom!'],
      taught('2B-05-1')
    ),
    endingRow(
      '-는구나/구나',
      'most jövök rá; tegező, gyakran magamban mondom',
      ['벌써 봄이구나!', 'Nahát, már tavasz van!'],
      taught('3B-03-2')
    ),
    endingRow(
      '-는군요/군요',
      'a -구나 udvarias alakja; gyakran a másik szavára: „szóval így van”',
      ['그렇군요.', 'Értem, szóval így van.'],
      notTaught(reference('3B-03-2'), lessonText('3A', 3, 'hallgatás'), lessonText('3A', 12, 'hallgatás'))
    ),
    endingRow(
      '-는데요/(으)ㄴ데요',
      'csodálat („… ám!”), és várom a másik reakcióját',
      ['한국어를 정말 잘하시는데요!', 'De jól beszél koreaiul!'],
      taught('2B-09-2')
    ),
    endingRow(
      '-다니',
      'hihetetlen, nehezen elfogadható hír',
      ['벌써 졸업이라니!', 'Hogy már itt a ballagás!'],
      taught('4B-12-1')
    ),
    endingRow(
      '얼마나 -다고요',
      'nyomaték: „nem is tudod, mennyire …!”',
      ['이 식당 음식이 얼마나 맛있다고요.', 'Nem is tudod, milyen finom ennek az étteremnek az étele!'],
      taught('4A-09-2')
    ),
    endingRow(
      '-더라고요',
      'korábban tapasztaltam, most elmesélem',
      ['그 식당 음식이 맛있더라고요.', 'Annak az étteremnek finom az étele (ettem ott).'],
      taught('3A-11-2')
    ),
    endingRow(
      '-던데요',
      'korábban tapasztaltam, és csodálkozva vagy ellenvetésként mondom',
      ['그 영화 재미있던데요.', 'Pedig az a film jó volt (láttam).'],
      taught('3B-10-1')
    ),
  ]),
  paragraph`${bold('Ugyanaz a mondat, más tapasztalat')}: „finom”.`,
  formTable([
    formRow('맛있네요', 'Finom!', 'most kóstolom, a társamnak mondom'),
    formRow('맛있구나', 'Ó, ez finom!', 'most jövök rá; magamban vagy fiatalabbnak'),
    formRow('맛있군요', 'Lám, finom.', 'most jövök rá, udvariasan; kicsit írott ízű'),
    formRow('맛있는데요', 'De hiszen finom!', 'csodálat vagy enyhe ellenkezés („azt hittem, nem az”)'),
    formRow('맛있더라고요', 'Finom volt, tapasztaltam.', 'tegnap ettem ott, most mesélem'),
    formRow('맛있던데요', 'Pedig finom volt!', 'tapasztaltam, és meglepődve vagy ellenvetésként mondom'),
    formRow('맛있대요', 'Azt mondják, finom.', text`nem én tapasztaltam, hallottam (${reference('4A-03-1')})`),
  ]),
  list(
    text`A ${korean('-네요')} a hallgatónak szól, ezért beszélgetésben természetes. A ${korean('-구나')} inkább felkiáltás, gyakran magának mondja az ember; idősebbnek nem mondjuk.`,
    text`${warning('A -더라고요 és a -던데요 nem áll a saját szándékos cselekvésemen')}: ${korean('제가 밥을 먹더라고요')} helytelen. A saját érzésemen viszont igen: ${korean('저는 좀 피곤하더라고요')} „Elég fáradt voltam (éreztem).”`
  ),
];

const explanation: Content = [
  paragraph`Ezek a végződések azt mutatják, ${bold('mit tud már a hallgató')}: új információt adok, emlékeztetem, vagy közös tudásra építek.`,
  endingTable([
    endingRow(
      '-거든요',
      'ok vagy háttér, amit a hallgató nem tud',
      ['오늘 못 가요. 일이 있거든요.', 'Ma nem tudok menni. Ugyanis dolgom van.'],
      taught('3B-03-1')
    ),
    endingRow(
      '-잖아요',
      'ok, amit a hallgató már tud (emlékeztetés)',
      ['우산 가져가요. 비가 오잖아요.', 'Vigyél esernyőt. Hiszen esik.'],
      taught('3A-06-1')
    ),
    endingRow(
      '-는데요/(으)ㄴ데요',
      'helyzet, háttér, amire a másik reagáljon (nyitva hagyott mondat)',
      ['여보세요, 저 김민수인데요.', 'Halló, Kim Minszu vagyok (és …).'],
      taught('2A-08-1')
    ),
    endingRow(
      '-지요/죠',
      'a hallgató is tudja: megerősítés, egyetértés',
      ['그럼요, 좋죠.', 'Persze, jó.'],
      taught('2A-06-2')
    ),
    endingRow(
      '-는 것이다 · -는 거예요',
      'magyarázat, a valódi ok: „arról van szó, hogy …”',
      ['늦은 게 아니라 길이 막힌 거예요.', 'Nem késtem, hanem dugó volt.'],
      taught('4A-10-2')
    ),
    endingRow(
      '-기는요',
      'a dicséret szerény elhárítása',
      ['잘하기는요.', 'Ugyan, dehogy (megy olyan jól).'],
      taught('3B-08-2')
    ),
  ]),
  comparisonTable(
    ['-거든요: a hallgató nem tudja', '-잖아요: a hallgató tudja'],
    [
      [
        ['배고파요. 아침을 안 먹었거든요.', 'Éhes vagyok. Ugyanis nem reggeliztem.'],
        ['배고프죠? 아침을 안 먹었잖아요.', 'Éhes vagy, ugye? Hiszen nem reggeliztél.'],
      ],
      [
        ['이 책 읽어 보세요. 정말 재미있거든요.', 'Olvasd el ezt a könyvet. Ugyanis nagyon érdekes.'],
        [
          '이 책 읽어 보세요. 재미있는 책 좋아하잖아요.',
          'Olvasd el ezt a könyvet. Hiszen szereted az érdekes könyveket.',
        ],
      ],
    ]
  ),
  list(
    text`A ${korean('-거든요')} történet elején is áll: előbb a háttér, aztán jön a lényeg. ${korean('제가 어제 시장에 갔거든요. 그런데 거기에서 선생님을 만났어요.')} „Tegnap elmentem a piacra. És képzeld, ott találkoztam a tanárral.”`,
    text`${warning('A -잖아요 kioktató lehet')}, ha a hallgató valójában nem tudja, amire emlékeztetem: „hát nem tudod?”. Idősebbnek óvatosan.`
  ),
];

const intention: Content = [
  paragraph`Mindegyik a beszélő (kérdésben a hallgató) ${bold('jövőbeli cselekvéséről')} szól. A különbség: kire tekintettel dönt, mennyire erős és mennyire friss a szándék.`,
  endingTable([
    endingRow(
      '-(으)ㄹ 거예요',
      'terv, már eldöntött; másról: feltételezés',
      ['주말에 부산에 갈 거예요.', 'Hétvégén Puszanba megyek.'],
      taught('1B-03-2')
    ),
    endingRow(
      '-겠어요 · -겠습니다',
      'szándék, itt és most kimondva; hivatalos vállalás',
      ['내일까지 끝내겠습니다.', 'Holnapig befejezem.'],
      notTaught(reference('2B-01-1'))
    ),
    endingRow(
      '-(으)ㄹ게요',
      'ígéret, a hallgatóra tekintettel (csak én)',
      ['제가 도와 줄게요.', 'Majd én segítek.'],
      taught('2B-01-2')
    ),
    endingRow('-(으)ㄹ래요', 'saját kedvem, akaratom', ['저는 커피 마실래요.', 'Én kávét kérek.'], taught('2B-01-1')),
    endingRow(
      '-(으)ㄹ까 해요',
      'bizonytalan terv',
      ['주말에 영화나 볼까 해요.', 'Azon gondolkodom, hogy hétvégén megnézek egy filmet.'],
      taught('3A-03-1')
    ),
    endingRow(
      '-아야겠다/어야겠다',
      'most döntöttem el: meg kell tennem',
      ['피곤해서 오늘은 일찍 자야겠어요.', 'Fáradt vagyok, ma korán le kell feküdnöm.'],
      taught('3A-08-2')
    ),
    endingRow(
      '-아야지/어야지',
      'elhatározás magamnak; másnak: „kellene már …”',
      ['내일부터 운동해야지.', 'Holnaptól sportolni fogok, ez kell.'],
      taught('4B-05-2')
    ),
    endingRow(
      '-(으)ㄹ걸 그랬다',
      'megbánás: jobb lett volna megtenni',
      ['우산을 가져올걸 그랬어요.', 'Jobb lett volna hozni esernyőt.'],
      taught('3B-06-2')
    ),
    endingRow(
      '-았어야 했는데',
      'erősebb megbánás: meg kellett volna tenni',
      ['더 일찍 출발했어야 했는데.', 'Korábban kellett volna indulni.'],
      taught('4B-04-1')
    ),
  ]),
  paragraph`${bold('Ugyanaz a cselekvés, más szándék')}: „megyek”.`,
  formTable([
    formRow('제가 갈 거예요', 'Én megyek.', 'terv, tényközlés'),
    formRow('제가 갈게요', 'Majd én megyek.', 'ígéret, a hallgatóra tekintettel („ha neked így jó”)'),
    formRow('저는 갈래요', 'Én menni akarok.', 'a saját kedvem szerint'),
    formRow('제가 가겠습니다', 'Megyek (vállalom).', 'hivatalos, határozott vállalás'),
    formRow('가야겠어요', 'El kell mennem.', 'most jöttem rá, belső kényszer'),
    formRow('갈까 해요', 'Lehet, hogy elmegyek.', 'még bizonytalan'),
  ]),
  list(
    text`${warning('A -(으)ㄹ게요 csak a saját cselekvésemről szól')} (${tagReference(TAG.firstPerson)}), és kérdés sem lehet: ${korean('친구가 갈게요')} és ${korean('갈게요?')} helytelen. Kérdésben: ${korean('갈래요?')} „Van kedved menni?”, ${korean('갈 거예요?')} „Mész?”.`,
    text`Udvariasabb kérdés a másik szándékára: ${korean('-(으)시겠어요?')} (${korean('커피 드시겠어요?')} „Parancsol kávét?”), lásd: ${reference('2B-01-1')}.`
  ),
];

const questions: Content = [
  paragraph`A legtöbb végződésből emelkedő hanglejtéssel kérdés lesz (${korean('가요? 가? 갔어?')}). Saját kérdő alakja a ${korean('합쇼체')}-nek (${korean('-습니까?')}) és a ${korean('해라체')}-nek (${korean('-니?, -냐?')}) van, és van egy lágy, udvarias kérdés is: a ${korean('-나요? / -(으)ㄴ가요?')}`,
  endingTable([
    endingRow('-아요/어요?', 'hétköznapi, udvarias kérdés', ['어디에 가요?', 'Hová mész?'], taught('1A-04-1')),
    endingRow(
      '-습니까?/ㅂ니까?',
      'formális kérdés',
      ['회의는 몇 시에 시작합니까?', 'Hány órakor kezdődik a megbeszélés?'],
      taught('1B-04-2')
    ),
    endingRow('-아/어?', 'tegező (반말)', ['어디 가?', 'Hová mész?'], taught('2B-11-1')),
    endingRow('-니?', 'tegező, kedves; gyereknek, fiatalabbnak', ['밥 먹었니?', 'Ettél már?'], taught('3A-01-1')),
    endingRow('-냐?', 'tegező, nyersebb; az idézésben -냐고', ['뭐 하냐?', 'Mit csinálsz?'], taught('4A-03-2')),
    endingRow(
      '-나요? / -(으)ㄴ가요?',
      'lágy, tapintatos kérdés („vajon …?”)',
      ['영화는 언제 개봉하나요?', 'Mikor kerül mozikba a film?'],
      notTaught(lessonText('3A', 5, 'hallgatás'), lessonText('3A', 12, 'hallgatás'))
    ),
  ]),
  heading('-나요? / -(으)ㄴ가요?: a lágy kérdés'),
  paragraph`Kíváncsiságot vagy kis bizonytalanságot fejez ki, ezért kevésbé egyenes, mint a ${korean('-아요/어요?')}, és kedvesebbnek, tapintatosabbnak hangzik. Eladók, ügyintézők, idegenek közt gyakori: ${korean('운동화에 무슨 문제가 있나요?')} „Mi a gond a cipővel?” Magyarul nagyjából „…-e?”, „vajon …?”.`,
  simpleTable(
    ['Mihez járul', 'Végződés', 'Példa'],
    [
      ['ige, 있다/없다', korean('-나요?'), koreanWithTranslation('가나요? · 맛있나요?', 'megy? · finom?')],
      ['melléknév, magánhangzó után', korean('-ㄴ가요?'), koreanWithTranslation('바쁜가요?', 'elfoglalt?')],
      ['melléknév, mássalhangzó után', korean('-은가요?'), koreanWithTranslation('작은가요?', 'kicsi?')],
      [
        '이다 / 아니다',
        koreanGlossedInRow('인가요? · 아닌가요?'),
        koreanWithTranslation('학생인가요? · 아닌가요?', 'diák? · nem az?'),
      ],
      ['múlt idő, bármelyik szó', korean('-았나요?/었나요?'), koreanWithTranslation('끝났나요?', 'véget ért?')],
    ]
  ),
  list(
    text`Rendhagyó melléknevek: ${korean('춥다 → 추운가요?')} „hideg van?” (ㅂ-rendhagyó), ${korean('길다 → 긴가요?')} „hosszú?” (az ㄹ kiesik).`,
    text`${warning('Igével nem -(으)ㄴ가요')}: ${korean('간가요?')} helytelen, helyesen ${korean('가나요?')} A beszélt nyelvben melléknévvel is hallani a ${korean('-나요?')}-t (${korean('좋나요?')}), de írásban a ${korean('-(으)ㄴ가요?')} a szabályos.`
  ),
  paragraph`Ugyanez a ${korean('-나 / -(으)ㄴ가')} más szavak előtt is áll, mint beágyazott „vajon …-e”:`,
  endingTable([
    endingRow(
      '-나/(으)ㄴ가 보다',
      'úgy tűnik (látott jelből következtetek)',
      ['비가 오나 봐요.', 'Úgy tűnik, esik.'],
      taught('3A-02-2')
    ),
    endingRow(
      '-나/(으)ㄴ가 싶다',
      'az az érzésem, talán … (saját sejtés)',
      ['제가 너무 바쁜가 싶어요.', 'Az az érzésem, talán túl elfoglalt vagyok.'],
      notTaught()
    ),
    endingRow(
      '-나 해서',
      'gondoltam, hátha …, ezért …',
      ['혹시 집에 있나 해서 전화했어요.', 'Gondoltam, hátha otthon vagy, ezért hívtalak.'],
      [NOT_TAUGHT, '; rokona: ', reference('3A-03-1')]
    ),
    endingRow(
      '-나/(으)ㄴ가 궁금하다',
      'kíváncsi vagyok, …-e',
      ['친구가 잘 지내나 궁금해요.', 'Kíváncsi vagyok, jól van-e a barátom.'],
      [NOT_TAUGHT, '; a könyvbeli változata: ', reference('4B-06-1')]
    ),
  ]),
  paragraph`${bold('Ugyanaz a kérdés, más árnyalat')}: „elfoglalt vagy?”`,
  formTable([
    formRow('바빠요?', 'Elfoglalt vagy?', 'egyenes kérdés'),
    formRow('바쁜가요?', 'Elfoglalt vagy (vajon)?', 'lágyabb, tapintatosabb'),
    formRow('바쁘세요?', 'Elfoglalt (Ön)?', text`tiszteleti, idősebbnek (${reference('2B-03-1')})`),
    formRow('바쁘지요?', 'Elfoglalt vagy, ugye?', text`feltételezem, megerősítést várok (${reference('2A-06-2')})`),
    formRow(
      '바쁘지 않아요?',
      'Nem vagy elfoglalt?',
      text`szerintem az vagy, egyetértést várok (${reference('4A-09-1')})`
    ),
    formRow('바쁠까요?', 'Vajon elfoglalt?', text`találgatás, közös töprengés (${reference('2A-02-2')})`),
    formRow('바쁘니?', 'Elfoglalt vagy?', text`tegező, fiatalabbnak (${reference('3A-01-1')})`),
    formRow('바빠?', 'Elfoglalt vagy?', text`tegező (${reference('2B-11-1')})`),
  ]),
];

const questionFunctions: Content = [
  paragraph`Ezek a kérdések nem (csak) információt kérnek: megerősítést várnak, javasolnak, tanácsolnak vagy találgatnak.`,
  heading('Megerősítést, egyetértést várnak'),
  endingTable([
    endingRow(
      '-지요?/죠?',
      'feltételezem, hogy így van; megerősítést kérek',
      ['내일 시험이지요?', 'Holnap vizsga van, ugye?'],
      taught('2A-06-2')
    ),
    endingRow(
      '-지 않아요?',
      'szerintem így van, te is így látod?',
      ['이 옷 좀 크지 않아요?', 'Nem túl nagy ez a ruha?'],
      taught('4A-09-1')
    ),
    endingRow(
      '-다면서요?',
      'úgy hallottam, igaz?',
      ['다음 달에 결혼한다면서요?', 'Úgy hallottam, jövő hónapban megházasodsz, igaz?'],
      taught('4B-06-2')
    ),
  ]),
  heading('Javasolnak, kínálnak, tanácsolnak'),
  endingTable([
    endingRow(
      '-(으)ㄹ까요?',
      'javaslat: mit szólsz, csináljuk? felajánlás: csináljam?',
      ['창문을 열까요?', 'Kinyissam az ablakot?'],
      taught('1A-10-2')
    ),
    endingRow(
      '-(으)ㄹ래요?',
      'van kedved …? (a másik akaratát kérdezi)',
      ['커피 마실래요?', 'Kérsz kávét?'],
      taught('2B-01-1')
    ),
    endingRow(
      '-는 게 어때요?',
      'mi lenne, ha …? (óvatos javaslat)',
      ['좀 쉬는 게 어때요?', 'Mi lenne, ha pihennél egy kicsit?'],
      taught('2A-09-2')
    ),
    endingRow(
      '-지 그래요?',
      'miért nem …? (tanács, enyhe szemrehányás)',
      ['피곤하면 좀 쉬지 그래요?', 'Ha fáradt vagy, miért nem pihensz egy kicsit?'],
      taught('4B-03-2')
    ),
  ]),
  heading('Találgatnak, tépelődnek'),
  endingTable([
    endingRow(
      '-(으)ㄹ까요?',
      'vajon …? (egyikünk sem tudja biztosan)',
      ['내일 비가 올까요?', 'Vajon esni fog holnap?'],
      taught('2A-02-2')
    ),
    endingRow(
      '-(으)ㄹ까 -(으)ㄹ까',
      'tépelődés két lehetőség között',
      ['갈까 말까 고민이에요.', 'Gondolkodom, menjek-e vagy ne.'],
      taught('4B-03-1')
    ),
    endingRow(
      '-는지',
      'beágyazott kérdés: „tudod, hol …?”',
      ['어디에 사는지 알아요?', 'Tudod, hol lakik?'],
      taught('4B-06-1')
    ),
  ]),
  list(
    text`${warning('A -(으)ㄹ까요? két jelentése')}: ha a beszélő (vagy mi) cselekszünk, javaslat vagy felajánlás (${tagReference(TAG.suggestion)}); ha más vagy az időjárás, találgatás (${tagReference(TAG.supposition)}). A válasz is más: javaslatra ${korean('-아요/어요')} („menjünk”), találgatásra ${korean('-(으)ㄹ 거예요')} vagy ${korean('-(으)ㄹ 것 같아요')}.`,
    text`${bold('Felajánlás vagy kérés')}: ${korean('도와 줄까요?')} „Segítsek?” (én teszem), ${korean('도와 줄래요?')} „Segítenél?” (te teszed).`,
    text`A ${korean('-지요?')} biztos tényre kérdez rá, amit a másik is tud; a ${korean('-지 않아요?')} a saját véleményemhez kér egyetértést.`,
    text`A ${korean('-냐면')} (${reference('4A-05-1')}) a saját kérdésemet ismétli meg, mielőtt válaszolok: ${korean('왜 늦었냐면 길이 막혔거든요.')} „Hogy miért késtem? Mert dugó volt.”`
  ),
];

const command: Content = [
  paragraph`Felszólítás csak igével lehet (${tagReference(TAG.verb)}). Melléknévvel a ${korean('-(으)세요')} tiszteleti kijelentés: ${korean('예쁘세요')} „szép (Ön)”, nem „legyen szép!”. A táblázat a legudvariasabbtól halad a legközvetlenebbig.`,
  endingTable([
    endingRow(
      '-(으)십시오',
      'formális, hivatalos (bemondás, felirat, főnök)',
      ['안으로 들어오십시오.', 'Fáradjon beljebb.'],
      notTaught(reference('3A-10-1'))
    ),
    endingRow('-(으)세요', 'udvarias kérés, felszólítás', ['여기 앉으세요.', 'Üljön ide.'], taught('1A-06-2')),
    endingRow(
      '-아/어 주세요',
      'kérés a saját javamra: „legyen szíves …”',
      ['천천히 말해 주세요.', 'Kérem, beszéljen lassan.'],
      taught('2B-04-2')
    ),
    endingRow(
      '-도록 하세요',
      'határozott, mégis udvarias utasítás (orvos, tanár, főnök)',
      ['약을 꼭 먹도록 하세요.', 'Feltétlenül vegye be a gyógyszert.'],
      taught('3A-10-1')
    ),
    endingRow('-아/어', 'tegező, semleges', ['빨리 와.', 'Gyere gyorsan.'], taught('2B-11-1')),
    endingRow(
      '-아/어라',
      'tegező, utasító („szülői”); gyereknek, fiatalabbnak',
      ['빨리 와라.', 'Gyere gyorsan!'],
      [NOT_TAUGHT, '; ', reference('endings-ra', 'A 라 végződés')]
    ),
    endingRow(
      '-(으)라',
      'írott, személytelen: felirat, szlogen, újságcím',
      ['정부는 대책을 마련하라!', 'A kormány dolgozzon ki intézkedéseket!'],
      [NOT_TAUGHT, '; ', reference('endings-ra', 'A 라 végződés')]
    ),
  ]),
  heading('Tiltás: -지 말다'),
  formTable([
    formRow('가지 마십시오', 'Ne menjen!', 'formális'),
    formRow('가지 마세요', 'Ne menj(en)!', text`udvarias (${reference('2B-05-2')})`),
    formRow('가지 마', 'Ne menj!', 'tegező'),
    formRow('가지 마라', 'Ne menj!', 'utasító, „szülői”'),
    formRow('가지 말자', 'Ne menjünk!', 'tegező javaslat tagadása'),
  ]),
  list(
    text`${warning('A tiltás nem 안 + felszólítás')}: a ${korean('안 가세요?')} kérdés („nem megy?”), a tiltás ${korean('가지 마세요')}.`,
    text`A ${korean('-(으)세요')} udvarias, de mégis felszólítás. Idősebbnek, feljebbvalónak inkább kérdésként kérünk: ${korean('앉으시겠어요?')} „Leülne?”, ${korean('소개 좀 해 주시겠어요?')} „Bemutatná nekünk?” (${lessonText('3A', 12, 'hallgatás')}).`
  ),
];

const suggestion: Content = [
  paragraph`A javaslatok skálája: a másik véleményét kérdezem, vagy kijelentem, hogy csináljuk. A ${korean('같이')} „együtt” sokszor jelzi, hogy javaslatról van szó.`,
  formTable([
    formRow('같이 갈래요?', 'Van kedved együtt menni?', text`a másik kedvét kérdezi (${reference('2B-01-1')})`),
    formRow('같이 갈까요?', 'Menjünk együtt?', text`a közös döntést kérdezi (${reference('1A-10-2')})`),
    formRow(
      '같이 가는 게 어때요?',
      'Mi lenne, ha együtt mennénk?',
      text`óvatos javaslat, tanács (${reference('2A-09-2')})`
    ),
    formRow('같이 가요.', 'Menjünk együtt!', text`udvarias, kijelentő javaslat (${reference('1B-06-2')})`),
    formRow(
      '같이 갑시다.',
      'Menjünk együtt!',
      text`formális; csoportnak, egyenrangúnak, fiatalabbnak (${NOT_TAUGHT}, ${reference('1B-06-2')})`
    ),
    formRow('같이 가자.', 'Menjünk együtt!', text`tegező: barát, fiatalabb (${reference('3A-01-1')})`),
    formRow('같이 가. · 같이 갈까?', 'Menjünk együtt! · Menjünk együtt?', text`tegező (${reference('2B-11-1')})`),
    formRow(
      '한번 가 보세요.',
      'Menj el egyszer, próbáld ki.',
      text`tanács, nem közös cselekvés (${reference('2A-08-2')})`
    ),
  ]),
  list(
    text`${warning('A -(으)ㅂ시다 nem illik idősebbnek, feljebbvalónak')}: bár formális, felülről szól. Tanárnak inkább ${korean('같이 가실래요?')} „Lenne kedve velünk jönni?” vagy ${korean('같이 가시겠어요?')}`,
    text`Tagadva: ${korean('가지 말아요, 가지 맙시다, 가지 말자')} „ne menjünk” (${reference('2B-05-2')}).`,
    text`Idézve: ${korean('가자고 했어요')} „azt javasolta, menjünk” (${reference('3A-07-2')}), röviden ${korean('가재요')} (${reference('4A-03-2')}).`
  ),
];

const ra: Content = [
  paragraph`Két különböző 라 van: a ${bold('felszólító 라')} („csináld!”) és a ${bold('이다 / 아니다 utáni 라')} („… az”, „nem …”). A ${korean('-아/어라')} és az „${korean('N이/가 아니라')}” egyik könyvben sem önálló nyelvtani pont; a rokon pontok: ${taught('3A-01-1', '3A-02-1', '3A-07-2', '3A-12-2', '4A-03-2', '4A-06-1')}.`,
  heading('I. A felszólító 라: 해라 vs. 하자'),
  comparisonTable(
    ['해라 „csináld!” (te)', '하자 „csináljuk!” (mi)'],
    [
      [
        ['숙제 먼저 해라.', 'Előbb csináld meg a házit! (anya a gyereknek)'],
        ['숙제 먼저 하자.', 'Csináljuk meg előbb a házit! (barátok egymás közt)'],
      ],
      [
        ['밥 먹어라!', 'Gyere enni! / Edd meg a vacsorát!'],
        ['밥 먹자!', 'Együnk!'],
      ],
      [
        ['감기 걸리지 마라.', 'Vigyázz, nehogy megfázz!'],
        ['오늘은 싸우지 말자.', 'Ma ne veszekedjünk.'],
      ],
    ]
  ),
  list(
    text`${korean('해라')}: ${korean('-아/어라')}, utasító, „szülői” hangvételű; gyereknek, fiatalabbnak, közeli barátnak. Nincs külön leckéje.`,
    text`${korean('하자')}: ${korean('-자')} (${reference('3A-01-1')}), baráti, egyenrangú; a beszélő is részt vesz.`,
    text`Mindkettő a ${korean('해라체')} része, akárcsak a ${korean('-니?')} kérdés.`
  ),
  heading('Képzés'),
  list(
    text`${korean('-자')}: közvetlenül a szótőhöz járul, a tő ${bold('sosem változik')}.`,
    text`${korean('-아/어라')}: úgy képződik, mint a ${korean('-아/어요')} (a ${korean('요')} helyére ${korean('라')} kerül), ezért a rendhagyó igék töve változik (${reference('rule-5')}).`,
    text`${korean('-(으)라')} (idézett és írott felszólítás, ${tagReference(TAG.reportedSpeech)} ${tagReference(TAG.written)}): mássalhangzó után ${korean('-으라')}, magánhangzó és ㄹ után ${korean('-라')}.`
  ),
  simpleTable(
    ['Szótári alak', '-자 „-junk”', '-아/어라 „-d!”', '-(으)라고 „hogy -jak”'],
    [
      formCells(['가다', 'megy'], ['가자', 'menjünk'], ['가라', 'menj'], ['가라고', 'hogy menjek']),
      formCells(['먹다', 'eszik'], ['먹자', 'együnk'], ['먹어라', 'egyél'], ['먹으라고', 'hogy egyek']),
      formCells(['하다', 'csinál'], ['하자', 'csináljuk'], ['해라', 'csináld'], ['하라고', 'hogy csináljam']),
      formCells(['오다', 'jön'], ['오자', 'jöjjünk'], ['와라', 'gyere'], ['오라고', 'hogy jöjjek']),
      formCells(
        ['만들다', 'készít · ㄹ-tő'],
        ['만들자', 'készítsük el'],
        ['만들어라', 'készítsd el'],
        ['만들라고', 'hogy elkészítsem']
      ),
      formCells(
        ['듣다', 'hallgat · ㄷ-rendhagyó'],
        ['듣자', 'hallgassuk'],
        ['들어라', 'hallgasd'],
        ['들으라고', 'hogy hallgassam']
      ),
      formCells(
        ['돕다', 'segít · ㅂ-rendhagyó'],
        ['돕자', 'segítsünk'],
        ['도와라', 'segíts'],
        ['도우라고', 'hogy segítsek']
      ),
      formCells(
        ['짓다', 'épít · ㅅ-rendhagyó'],
        ['짓자', 'építsük'],
        ['지어라', 'építsd'],
        ['지으라고', 'hogy építsem']
      ),
      formCells(
        ['부르다', 'énekel · 르-rendhagyó'],
        ['부르자', 'énekeljük'],
        ['불러라', 'énekeld'],
        ['부르라고', 'hogy énekeljem']
      ),
      formCells(
        ['하지 말다', 'nem csinálja'],
        ['하지 말자', 'ne csináljuk'],
        ['하지 마라', 'ne csináld'],
        ['하지 말라고', 'hogy ne csináljam']
      ),
    ]
  ),
  paragraph`Helyesen ${korean('같이 음악 듣자.')} „Hallgassunk együtt zenét.” ${warning('Nem 들자 és nem 들으자.')}`,
  heading('Idézés: itt a legnagyobb a különbség'),
  simpleTable(
    ['Mondatfajta', 'Közvetlenül', 'Teljes idézet', 'Rövid idézet'],
    [
      [
        'kijelentés',
        formCell('한다', 'csinálja', taught('3A-12-1')),
        formCell('한다고 해요', 'azt mondja, csinálja', taught('3A-02-1')),
        formCell('한대요', 'azt mondja, csinálja', taught('4A-03-1')),
      ],
      [
        'kérdés',
        formCell('하니?', 'csinálod?', taught('3A-01-1')),
        formCell('하냐고 해요', 'azt kérdezi, csinálom-e', taught('4A-03-2')),
        formCell('하냬요', 'azt kérdezi, csinálom-e', taught('4A-03-2')),
      ],
      [
        'javaslat',
        formCell('하자', 'csináljuk', taught('3A-01-1')),
        formCell('하자고 해요', 'azt javasolja, csináljuk', taught('3A-07-2')),
        formCell('하재요', 'azt javasolja, csináljuk', taught('4A-03-2')),
      ],
      [
        'felszólítás',
        formCell('해라', 'csináld'),
        formCell('하라고 해요', 'azt mondja, csináljam', taught('3A-12-2')),
        formCell('하래요', 'azt mondja, csináljam', taught('4A-03-2')),
      ],
    ]
  ),
  paragraph`${bold('Szabály')}: a ${korean('하자')} idézve nem változik, csak ${korean('-고')} kerül utána: ${korean('하자 → 하자고')}. A ${korean('해라')} viszont megváltozik: ${korean('해라 → 하라고')}. ${warning('Nem 해라고.')}`,
  exampleList([
    ['친구가 주말에 같이 영화 보자고 했어요.', 'A barátom azt javasolta, hogy hétvégén nézzünk meg együtt egy filmet.'],
    ['엄마가 일찍 자라고 했어요.', 'Anya azt mondta, hogy feküdjek le korán.'],
    ['의사가 환자에게 운동하지 말고 쉬라고 했어요.', 'Az orvos azt mondta a betegnek, ne sportoljon, hanem pihenjen.'],
    ['선생님이 내일까지 숙제를 내래요.', 'A tanár azt mondta, holnapig adjuk be a házit.'],
  ]),
  heading('주라고 vs. 달라고'),
  paragraph`Ha a beszélő ${bold('magának')} kér valamit (${korean('-아/어 주세요')} „kérem, tegye meg nekem”), az idézetben a ${korean('주다')} helyett ${korean('달다')} áll (${reference('3A-12-2')}). Ha valaki egy ${bold('harmadik személynek')} kér, marad a ${korean('주라고')}.`,
  exampleList([
    ['손님이 점원에게 물을 달라고 했어요.', 'A vendég vizet kért az eladótól.', '물 좀 주세요 „Kérek vizet.”'],
    ['친구가 나에게 책을 빌려 달라고 했어요.', 'A barátom megkért, hogy adjam kölcsön neki a könyvet.'],
    ['동생에게 책을 주라고 했어요.', 'Azt mondta, adjam oda a könyvet az öcsémnek.', 'harmadik személynek: 주라고'],
  ]),
  heading('Írott, személytelen felszólítás: -(으)라'),
  paragraph`Ha a felszólítás nem egy konkrét embernek szól (felirat, szlogen, újságcím, tüntetés), a ${korean('-(으)라')} alakot használják, nem a ${korean('-아/어라')} alakot. Ez ugyanaz az alak, ami az idézésben is szerepel (${korean('하라고')}).`,
  exampleList([['정부는 대책을 마련하라!', 'A kormány dolgozzon ki intézkedéseket!']]),
  heading('II. A 이다 / 아니다 utáni 라'),
  paragraph`${bold('Általános szabály')}: ahol más szavak után ${korean('-다')} vagy ${korean('-어')} állna, ott a ${korean('이다')} („… az”) és az ${korean('아니다')} („nem …”) után gyakran ${korean('-라')} áll.`,
  simpleTable(
    ['Eredeti', 'Teljes idézet', 'Rövid idézet'],
    [
      [
        koreanWithTranslation('학생이다', 'diák'),
        koreanWithTranslation('학생이라고 해요', 'azt mondja, diák'),
        koreanWithTranslation('학생이래요', 'azt mondja, diák'),
      ],
      [
        koreanWithTranslation('친구다', 'barát (magánhangzó után)'),
        koreanWithTranslation('친구라고 해요', 'azt mondja, a barátja'),
        koreanWithTranslation('친구래요', 'azt mondja, a barátja'),
      ],
      [
        koreanWithTranslation('학생이 아니다', 'nem diák'),
        koreanWithTranslation('학생이 아니라고 해요', 'azt mondja, nem diák'),
        koreanWithTranslation('학생이 아니래요', 'azt mondja, nem diák'),
      ],
    ]
  ),
  paragraph`${warning('Nem 학생이다고 és nem 아니다고.')} Rokon pont az ${korean('(이)라고 하다')} „…-nak hívják” (${reference('2A-01-1')}):`,
  exampleList([
    ['이 음식은 비빔밥이라고 해요.', 'Ezt az ételt bibimbapnak hívják.'],
    ['의사 선생님이 뭐라고 하셨어?', 'Mit mondott az orvos?', '뭐 + 라고'],
  ]),
  heading('„Nem X, hanem Y”: N이/가 아니라 N'),
  paragraph`Ez a ${korean('이/가 아니에요')} „nem …” (${reference('1A-02-2')}) kötő alakja. Nincs külön leckéje.`,
  exampleList([
    ['저는 학생이 아니라 선생님이에요.', 'Nem diák vagyok, hanem tanár.'],
    ['오늘이 아니라 내일 가요.', 'Nem ma megyek, hanem holnap.'],
  ]),
  simpleTable(
    ['Alak', 'Jelentés'],
    [
      [koreanGlossedInRow('학생이 아니라 선생님이에요'), 'nem diák, hanem tanár'],
      [
        koreanGlossedInRow('학생이 아니고 선생님이에요'),
        text`ugyanaz, ${korean('-고')} kötővel (${reference('1B-07-2')}); beszédben gyakoribb`,
      ],
      [koreanGlossedInRow('학생이 아니라고 해요'), text`idézés: „azt mondja, hogy nem diák” (${reference('3A-02-1')})`],
    ]
  ),
  heading('„Nemcsak X, hanem Y is”: 뿐만 아니라'),
  paragraph`Itt a ${korean('아니라')} egy állandó kifejezés része (${reference('4A-06-1')}): ${korean('-(으)ㄹ 뿐만 아니라')} igével, melléknévvel, ${korean('N뿐만 아니라')} főnévvel. A második részben általában ${korean('도')} „is” áll.`,
  exampleList([
    ['이 식당은 음식이 맛있을 뿐만 아니라 값도 싸요.', 'Ebben az étteremben nemcsak finom az étel, hanem olcsó is.'],
    ['학생뿐만 아니라 선생님도 왔어요.', 'Nemcsak a diákok jöttek el, hanem a tanárok is.'],
  ]),
  simpleTable(
    ['Alak', 'Jelentés'],
    [
      [koreanGlossedInRow('학생이 아니라 선생님'), text`nem diák, hanem tanár: ${bold('kizárja')} az elsőt`],
      [
        koreanGlossedInRow('학생뿐만 아니라 선생님도'),
        text`nemcsak diák, hanem tanár ${bold('is')}: ${bold('hozzáadja')} a másodikat`,
      ],
    ]
  ),
  heading('Ne keverd össze'),
  list(
    text`${korean('가재요')} „azt javasolja, menjünk” ≠ ${korean('간대요')} „azt mondja, megy” (${taught('4A-03-2', '4A-03-1')})`,
    text`${korean('가래요')} „azt mondta, menjek” ≠ ${korean('갈래요?')} „mennél?” (${reference('2B-01-1')})`,
    text`${korean('-자마자')} „amint …” (${reference('3B-05-1')}) nem javaslat: ${korean('집에 오자마자 잤어요.')} „Amint hazaértem, lefeküdtem aludni.”`,
    text`${korean('아니라')} „nem …, hanem” ≠ ${korean('아니라고')} „azt mondja, hogy nem …”`
  ),
  heading('Röviden'),
  list(
    text`${korean('해라')} = „csináld (te)!”: ${korean('-아/어라')}, rendhagyó igéknél a tő változik; idézve ${korean('하라고 / 하래요')} (nem ${korean('해라고')}).`,
    text`${korean('하자')} = „csináljuk (mi)!”: ${korean('-자')} a szótőhöz, nem változik; idézve ${korean('하자고 / 하재요')}.`,
    text`${korean('아니라')} = ${korean('아니다 + 라')}: „nem X, hanem Y”; idézve ${korean('아니라고 / 아니래요')}; ${korean('뿐만 아니라')} = „nemcsak …, hanem … is”.`
  ),
];

const quoted: Content = [
  paragraph`A függő beszéd ${korean('-고 해요')} része a beszédben összevonódik, és a rövid alak mondatzáró végződésként áll. Tegezve ugyanígy: ${korean('-대, -래, -재, -냬')}. A teljes táblázat a rokon szerkezeteknél van: ${reference('3A-02-1')}.`,
  simpleTable(
    ['Rövid alak', 'Eredeti mondat', 'Teljes idézet', 'Lecke'],
    [
      [
        koreanWithTranslation('간대요', 'azt mondja, megy'),
        koreanWithTranslation('가요.', 'Megyek.'),
        koreanWithTranslation('간다고 해요', 'azt mondja, hogy megy'),
        taught('4A-03-1'),
      ],
      [
        koreanWithTranslation('학생이래요', 'azt mondja, diák'),
        koreanWithTranslation('학생이에요.', 'Diák vagyok.'),
        koreanWithTranslation('학생이라고 해요', 'azt mondja, hogy diák'),
        taught('4A-03-1'),
      ],
      [
        koreanWithTranslation('가냬요', 'azt kérdezi, megyek-e'),
        koreanWithTranslation('가요?', 'Mész?'),
        koreanWithTranslation('가냐고 해요', 'azt kérdezi, hogy megyek-e'),
        taught('4A-03-2'),
      ],
      [
        koreanWithTranslation('가래요', 'azt mondja, menjek'),
        koreanWithTranslation('가세요.', 'Menj!'),
        koreanWithTranslation('가라고 해요', 'azt mondja, hogy menjek'),
        taught('4A-03-2'),
      ],
      [
        koreanWithTranslation('가재요', 'azt javasolja, menjünk'),
        koreanWithTranslation('같이 가요.', 'Menjünk együtt!'),
        koreanWithTranslation('가자고 해요', 'azt javasolja, hogy menjünk'),
        taught('4A-03-2'),
      ],
    ]
  ),
  list(
    text`Kérdésként visszakérdez a hallottakra: ${korean('내일 비가 온대요?')} „Azt mondták, holnap esik?” Visszakérdezés, ha nem hallottam jól: ${korean('뭐라고요?')} „Mit mondtál?”`,
    text`${korean('결혼한대요?')} „Azt mondta, megházasodik?” (kérdezem, mit hallott a másik) ≠ ${korean('결혼한다면서요?')} „Úgy hallottam, megházasodsz, igaz?” (a hírt a hallgatóval erősíttetem meg, ${reference('4B-06-2')}).`,
    text`${korean('맛있대요')} „azt mondják, finom” (hallottam) ≠ ${korean('맛있데요')} „finom volt” (magam tapasztaltam, a ${korean('-더라고요')} rokona, ${reference('3A-11-2')}; ${NOT_TAUGHT}). Kiejtésben szinte egyformák, az írás dönt.`,
    text`A ${korean('-다니')} (${reference('4B-12-1')}) és az ${korean('얼마나 -다고요')} (${reference('4A-09-2')}) is idézett alakból lett: „hogy …!” és „mondom, hogy mennyire …!”.`
  ),
];

/** A row of the confusable pairs: two forms with their Hungarian and what tells them apart. */
const pairRow = (first: [string, string], second: [string, string], difference: Text): Text[] => [
  ...formCells(first, second),
  difference,
];

const confusables: Content = [
  simpleTable(
    ['Ez', 'Ez pedig', 'A különbség'],
    [
      pairRow(
        ['비가 오네요', 'esik (most látom)'],
        ['비가 오나요?', 'esik? (lágy kérdés)'],
        text`rácsodálkozás (${reference('2B-05-1')}) ≠ kérdés (${NOT_TAUGHT})`
      ),
      pairRow(
        ['좋지요?', 'jó, ugye?'],
        ['좋죠.', 'persze, jó.'],
        text`a ${korean('-죠')} a ${korean('-지요')} rövid alakja; kérdés és kijelentés is lehet (${reference('2A-06-2')})`
      ),
      pairRow(
        ['바쁘거든요', 'ugyanis elfoglalt vagyok'],
        ['바쁘잖아요', 'hiszen elfoglalt vagyok'],
        text`új információ (${reference('3B-03-1')}) ≠ amit a másik is tud (${reference('3A-06-1')})`
      ),
      pairRow(
        ['갈게요', 'majd megyek'],
        ['갈 거예요', 'menni fogok'],
        text`ígéret a hallgatónak (${reference('2B-01-2')}) ≠ terv (${reference('1B-03-2')})`
      ),
      pairRow(
        ['갈까요?', 'menjünk?'],
        ['갈래요?', 'van kedved menni?'],
        text`közös döntés (${reference('1A-10-2')}) ≠ a másik kedve (${reference('2B-01-1')})`
      ),
      pairRow(
        ['갈래요?', 'mennél?'],
        ['가래요', 'azt mondta, menjek'],
        text`kérdés (${reference('2B-01-1')}) ≠ idézett felszólítás (${reference('4A-03-2')})`
      ),
      pairRow(
        ['맛있대요', 'azt mondják, finom'],
        ['맛있데요', 'finom volt (tapasztaltam)'],
        text`hallottam (${reference('4A-03-1')}) ≠ láttam (${NOT_TAUGHT})`
      ),
      pairRow(
        ['맛있는데요!', 'de finom!'],
        ['맛있는데 비싸요', 'finom, de drága'],
        text`mondatzáró (${reference('2B-09-2')}) ≠ kötő végződés (${reference('2B-08-1')})`
      ),
      pairRow(
        ['가자', 'menjünk'],
        ['가자마자', 'amint megy'],
        text`javaslat (${reference('3A-01-1')}) ≠ kötő végződés (${reference('3B-05-1')})`
      ),
      pairRow(['공부해라', 'tanulj!'], ['공부하라고', 'hogy tanuljak'], reference('endings-ra', 'A 라 végződés')),
    ]
  ),
];

const cards: [id: EndingsCard['id'], title: string, content: Content, tags?: TagId[]][] = [
  ['endings-overview', 'Áttekintés: beszédszint és mondatfajta', overview, [TAG.speechLevel]],
  ['endings-statement', 'Kijelentés: az alapalakok', statement, [TAG.speechLevel, TAG.tense, TAG.written, TAG.spoken]],
  ['endings-surprise', 'Rácsodálkozás és felidézett tapasztalat', surprise, [TAG.discovery, TAG.experience]],
  ['endings-explanation', 'Magyarázat, ok és közös tudás', explanation, [TAG.reason]],
  ['endings-intention', 'Szándék, ígéret, elhatározás, megbánás', intention, [TAG.intention, TAG.firstPerson]],
  ['endings-question', 'Kérdések: alapalakok és a lágy kérdés', questions, [TAG.question]],
  [
    'endings-question-functions',
    'Kérdések, amelyek mást is tesznek',
    questionFunctions,
    [TAG.question, TAG.suggestion, TAG.supposition],
  ],
  ['endings-command', 'Felszólítás és tiltás', command, [TAG.suggestion, TAG.permission]],
  ['endings-suggestion', 'Javaslat: „csináljuk!”', suggestion, [TAG.suggestion]],
  ['endings-ra', 'A 라 végződés: 해라, 하자, 아니라', ra, [TAG.suggestion, TAG.reportedSpeech, TAG.negation]],
  ['endings-quoted', 'Idézett rövid végződések: -대요, -래요, -재요, -냬요', quoted, [TAG.reportedSpeech]],
  ['endings-confusables', 'Ne keverd össze: hasonló végződések', confusables],
];

export const endingsCards: EndingsCard[] = cards.map(([id, title, content, tags], index) => ({
  id,
  title: `${index + 1}. ${title}`,
  content,
  ...(tags && { tags }),
}));
