// The "Számok" chapter: the two number systems, the counters of each, and the words used with numbers.
// Every number form is a nativeNumber() or sinoNumber() element: it is shown in the colour of its system, and with its
// reading if it is written with digits (20대 [이십 대]).
import {
  bold,
  exampleList,
  korean,
  koreanGlossedInRow,
  koreanWithTranslation,
  lineBreak,
  list,
  nativeNumber,
  numberGlossedInRow,
  paragraph,
  reference,
  simpleTable,
  sinoNumber,
  text,
  type Content,
  type NumberElement,
  type Text,
} from '../lib/richText';
import type { NumbersCard } from './types';

const UNCHANGED = 'változatlan';
const NONE = '–';

/** Korean forms with their Hungarian lines, one under the other, e.g. a series of a regular pattern. */
const series = (...items: [korean: Text, hungarian: string][]): Text =>
  items.flatMap(([koreanText, hungarian]) => koreanWithTranslation(koreanText, hungarian));

/** Lines of a table cell. */
const lines = (...items: Text[]): Text => items.flatMap((item, index) => (index ? [lineBreak, item] : [item]));

/** The first cell of a row: a Korean word (or a number form) whose meaning stands in another column. */
const glossed = (word: string | NumberElement): Text =>
  typeof word === 'string' ? koreanGlossedInRow(word) : numberGlossedInRow(word);

/** A word with its examples and a note: [word, examples, note]. */
const wordRow = (word: string | NumberElement, examples: [Text, string][], note: Text): Text[] => [
  glossed(word),
  series(...examples),
  note,
];

/** A word with its meaning and examples: [word, meaning, examples]. */
const meaningRow = (word: string | NumberElement, hungarian: Text, ...examples: [Text, string][]): Text[] => [
  glossed(word),
  hungarian,
  lines(...examples.map(([koreanText, translationText]) => koreanWithTranslation(koreanText, translationText))),
];

/** A bold label and a table under it. */
const labelledTable = (label: string, headers: string[], rows: Text[][]): Content => [
  paragraph`${bold(label)}:`,
  simpleTable(headers, rows),
];

/** A number with its native form, the native form before a counter (if it is different) and the Sino-Korean form. */
const numberRow = (number: string, native: string | null, beforeCounter: string | null, sino: string): Text[] => [
  number,
  native ? koreanGlossedInRow(native) : NONE,
  beforeCounter ? koreanGlossedInRow(beforeCounter) : native ? UNCHANGED : NONE,
  koreanGlossedInRow(sino),
];

const numberRows = [
  numberRow('0', null, null, '영 / 공'),
  numberRow('1', '하나', '한', '일'),
  numberRow('2', '둘', '두', '이'),
  numberRow('3', '셋', '세', '삼'),
  numberRow('4', '넷', '네', '사'),
  numberRow('5', '다섯', null, '오'),
  numberRow('6', '여섯', null, '육'),
  numberRow('7', '일곱', null, '칠'),
  numberRow('8', '여덟', null, '팔'),
  numberRow('9', '아홉', null, '구'),
  numberRow('10', '열', null, '십'),
  numberRow('11', '열하나', '열한', '십일'),
  numberRow('20', '스물', '스무', '이십'),
  numberRow('30', '서른', null, '삼십'),
  numberRow('40', '마흔', null, '사십'),
  numberRow('50', '쉰', null, '오십'),
  numberRow('60', '예순', null, '육십'),
  numberRow('70', '일흔', null, '칠십'),
  numberRow('80', '여든', null, '팔십'),
  numberRow('90', '아흔', null, '구십'),
  numberRow('100', null, null, '백'),
];

const largeNumberRows: Text[][] = [
  ['1 000', koreanGlossedInRow('천'), 'ezer', NONE],
  ['10 000', koreanGlossedInRow('만'), 'tízezer', 'új egység'],
  ['100 000', koreanGlossedInRow('십만'), 'százezer', '10 × 10 000'],
  ['1 000 000', koreanGlossedInRow('백만'), 'egymillió', '100 × 10 000'],
  ['10 000 000', koreanGlossedInRow('천만'), 'tízmillió', '1 000 × 10 000'],
];

const counterRow = ([counter, meaning, example, translation]: [string, string, string, string]): Text[] => [
  koreanGlossedInRow(counter),
  meaning,
  koreanWithTranslation(example, translation),
];

const COUNTER_HEADERS = ['Számlálószó', 'Mit számol', 'Példa'];

const nativeCounterRows = (
  [
    ['개', 'darab (tárgy)', '사과 세 개', 'három alma'],
    ['명', 'fő', '학생 네 명', 'négy diák'],
    ['분', 'fő (tiszteleti)', '손님 두 분', 'két vendég'],
    ['마리', 'állat', '고양이 한 마리', 'egy macska'],
    ['병', 'üveg, palack', '콜라 두 병', 'két üveg kóla'],
    ['잔', 'pohár, csésze', '커피 한 잔', 'egy csésze kávé'],
    ['권', 'könyv, füzet', '책 다섯 권', 'öt könyv'],
    ['장', 'lapos dolog (papír, jegy, fénykép)', '표 세 장', 'három jegy'],
    ['대', 'jármű, gép', '차 두 대', 'két autó'],
    ['가지', 'fajta', '두 가지', 'kétféle'],
    ['살', 'életkor', '스무 살', 'húszéves'],
    ['시', 'óra (időpont)', '아홉 시', 'kilenc óra'],
    ['시간', 'óra (időtartam)', '두 시간', 'két óra hosszat'],
    ['번', 'alkalom', '한 번', 'egyszer'],
    ['달', 'hónap (időtartam)', '세 달', 'három hónap'],
  ] as [string, string, string, string][]
).map(counterRow);

const sinoCounterRows = (
  [
    ['년', 'év', '이천이십육 년', '2026 (kétezer-huszonhatodik év)'],
    ['월', 'hónap (naptári)', '삼월', 'március'],
    ['일', 'nap', '십오 일', 'tizenötödike; tizenöt nap'],
    ['분', 'perc', '삼십 분', 'harminc perc'],
    ['초', 'másodperc', '십 초', 'tíz másodperc'],
    ['원', 'von (pénz)', '오천 원', 'ötezer von'],
    ['층', 'szint, emelet', '이 층', 'második szint (nálunk első emelet)'],
    ['번', 'sorszám', '삼 번', 'hármas szám'],
    ['회', 'alkalom (hivatalosabb); rész, forduló', '이 회', 'kétszer; 2. rész'],
    ['호', 'szoba-, ajtószám', '백일 호', '101-es szoba'],
    ['쪽', 'oldal (könyvben)', '이십 쪽', 'huszadik oldal'],
    ['주년', 'évforduló', '일주년', 'első évforduló'],
    ['인분', 'adag', '이 인분', 'két adag'],
    ['개월', 'hónap (időtartam)', '육 개월', 'hat hónap'],
    ['주일', 'hét (időtartam)', '이 주일', 'két hét'],
    ['학년', 'évfolyam', '삼 학년', 'harmadik évfolyam'],
    ['세', 'életkor (hivatalos)', '이십 세', 'húszéves (hivatalos)'],
  ] as [string, string, string, string][]
).map(counterRow);

const bothRows: Text[][] = [
  [
    koreanGlossedInRow('번'),
    koreanWithTranslation(nativeNumber('한 번'), 'egyszer'),
    koreanWithTranslation(sinoNumber('일 번'), '1-es szám'),
    'alkalom, illetve sorszám',
  ],
  [
    koreanGlossedInRow('분'),
    koreanWithTranslation(nativeNumber('두 분'), 'két fő (tiszteleti)'),
    koreanWithTranslation(sinoNumber('이 분'), 'két perc'),
    'ember, illetve perc',
  ],
  [
    koreanGlossedInRow('살 / 세'),
    koreanWithTranslation(nativeNumber('스무 살'), 'húszéves'),
    koreanWithTranslation(sinoNumber('이십 세'), 'húszéves'),
    text`ugyanazt jelenti; a ${koreanGlossedInRow('살')} hétköznapi, a ${koreanGlossedInRow('세')} hivatalos, írott`,
  ],
];

// ---------- 7. durations ----------
const durationRows: Text[][] = [
  [
    'nap',
    koreanWithTranslation(nativeNumber('이틀'), 'két nap'),
    koreanWithTranslation(sinoNumber('이 일'), 'két nap'),
    text`a napoknak saját koreai szavuk van (lásd lent); a ${koreanGlossedInRow('일')} írottabb, és nagyjából 3 naptól a beszédben is gyakoribb`,
  ],
  [
    'hét',
    koreanWithTranslation(nativeNumber('두 주'), 'két hét'),
    lines(koreanWithTranslation(sinoNumber('일주일'), 'egy hét'), koreanWithTranslation(sinoNumber('2주'), 'két hét')),
    text`a leggyakoribb a ${koreanGlossedInRow('일주일')} (${reference('lesson-1B-1', '1B 1. lecke')}); két héttől ${koreanGlossedInRow('이 주')} vagy ${koreanGlossedInRow('이 주일')}`,
  ],
  [
    'hónap',
    koreanWithTranslation(nativeNumber('여섯 달'), 'hat hónap'),
    koreanWithTranslation(sinoNumber('육 개월'), 'hat hónap'),
    text`ugyanazt jelenti; a ${koreanGlossedInRow('달')} hétköznapi, a ${koreanGlossedInRow('개월')} hivatalosabb (szerződés, tanfolyam)`,
  ],
  [
    'év',
    koreanWithTranslation(nativeNumber('두 해'), 'két év'),
    koreanWithTranslation(sinoNumber('이 년'), 'két év'),
    text`a ${koreanGlossedInRow('해')} számmal választékos, ritkább; él viszont a ${koreanGlossedInRow('올해')} „idén” (${reference('lesson-2B-10', '2B 10. lecke')}) és a ${koreanGlossedInRow('해마다')} „évente” szóban`,
  ],
  [
    'óra',
    koreanWithTranslation(nativeNumber('두 시간'), 'két óra'),
    NONE,
    text`időtartamnál az óra csak koreai eredetű, a perc kínai: ${numberGlossedInRow(nativeNumber('두 시간'))} ${numberGlossedInRow(sinoNumber('삼십 분'))} „két és fél óra”`,
  ],
];

const dayWordRows: Text[][] = (
  [
    ['1', '하루', '일 일'],
    ['2', '이틀', '이 일'],
    ['3', '사흘', '삼 일'],
    ['4', '나흘', '사 일'],
    ['5', '닷새', '오 일'],
    ['6', '엿새', '육 일'],
    ['7', '이레', '칠 일'],
    ['8', '여드레', '팔 일'],
    ['9', '아흐레', '구 일'],
    ['10', '열흘', '십 일'],
    ['15', '보름', '십오 일'],
  ] as [string, string, string][]
).map(([days, native, sino]) => [
  `${days} nap`,
  numberGlossedInRow(nativeNumber(native)),
  numberGlossedInRow(sinoNumber(sino)),
]);

const timeRelationRows: Text[][] = [
  wordRow(
    '전(에)',
    [
      [sinoNumber('3일 전'), 'három nappal ezelőtt'],
      [sinoNumber('2주 전'), 'két hete'],
      [nativeNumber('한 달 전'), 'egy hónapja'],
      [sinoNumber('1년 전'), 'egy éve'],
    ],
    text`… ezelőtt, … előtt (${reference('1B-10-1')})`
  ),
  wordRow(
    '후(에) / 뒤(에)',
    [
      [sinoNumber('3일 후'), 'három nap múlva'],
      [sinoNumber('2주 후'), 'két hét múlva'],
      [nativeNumber('한 시간 뒤'), 'egy óra múlva'],
    ],
    text`… múlva, … után (${reference('1B-08-1')})`
  ),
  wordRow(
    '동안',
    [
      [nativeNumber('이틀 동안'), 'két napig'],
      [sinoNumber('일주일 동안'), 'egy hétig'],
      [nativeNumber('석 달 동안'), 'három hónapig'],
    ],
    text`… ideig, … alatt (${reference('2A-11-2')})`
  ),
  wordRow(
    '만에',
    [
      [sinoNumber('3일 만에'), 'három nap után'],
      [nativeNumber('두 달 만에'), 'két hónap után'],
      [sinoNumber('1년 만에'), 'egy év után (újra)'],
    ],
    '… után (újra), … elteltével'
  ),
  wordRow(
    '째',
    [
      [nativeNumber('이틀째'), 'második napja'],
      [nativeNumber('사흘째'), 'harmadik napja'],
      [sinoNumber('3년째'), 'harmadik éve'],
    ],
    'már a hányadik (napja, éve) tart'
  ),
];

// ---------- 8. ordinals and places ----------
const ordinalRows: Text[][] = [
  wordRow(
    '번째',
    [
      [nativeNumber('첫 번째'), 'első'],
      [nativeNumber('두 번째'), 'második'],
      [nativeNumber('세 번째'), 'harmadik'],
      [nativeNumber('열 번째'), 'tizedik'],
      [nativeNumber('스무 번째'), 'huszadik'],
    ],
    text`a sorszám általános alakja; az első ${numberGlossedInRow(nativeNumber('첫 번째'))}, nem ${koreanGlossedInRow('한 번째')}. Kérdés: ${koreanGlossedInRow('몇 번째예요?')} „hányadik?”`
  ),
  wordRow(
    '째',
    [
      [nativeNumber('첫째'), 'első'],
      [nativeNumber('둘째'), 'második'],
      [nativeNumber('셋째'), 'harmadik'],
    ],
    text`gyerekek sorrendje (${numberGlossedInRow(nativeNumber('첫째 딸'))} „a legidősebb lány”, a legkisebb: ${koreanGlossedInRow('막내')}) és felsorolás (${numberGlossedInRow(nativeNumber('첫째로'))} „először is”)`
  ),
  wordRow(
    '첫',
    [
      [nativeNumber('첫날'), 'az első nap'],
      [nativeNumber('첫눈'), 'az első hó; első látás'],
      [nativeNumber('첫사랑'), 'első szerelem'],
      [nativeNumber('첫 월급'), 'első fizetés'],
    ],
    text`csak az „első”-nek van ilyen előtagja; ${koreanGlossedInRow('첫날')} (${reference('lesson-3B-10', '3B 10. lecke')}), ${koreanGlossedInRow('첫눈에 반하다')} „első látásra beleszeret” (${reference('lesson-4A-10', '4A 10. lecke')})`
  ),
  wordRow(
    '제',
    [
      [sinoNumber('제1과'), '1. lecke'],
      [sinoNumber('제2회'), '2. alkalom (rendezvény)'],
      [sinoNumber('제3장'), '3. fejezet'],
    ],
    'hivatalos, írott számozás, kínai eredetű számmal'
  ),
];

const placeRows: Text[][] = [
  wordRow(
    '등',
    [
      [sinoNumber('1등', '일등'), 'első hely'],
      [sinoNumber('2등', '이등'), 'második hely'],
      [sinoNumber('3등', '삼등'), 'harmadik hely'],
    ],
    text`verseny, osztály, sorsolás: ${koreanGlossedInRow(text`${sinoNumber('1등', '일등')}을 하다`)} „első lesz” (${reference('lesson-3A-8', '3A 8. lecke')})`
  ),
  wordRow(
    '위',
    [
      [sinoNumber('1위'), 'első hely'],
      [sinoNumber('2위'), 'második hely'],
      [sinoNumber('10위'), 'tizedik hely'],
    ],
    text`rangsor, toplista, felmérés (${reference('lesson-2B-10', '2B 10. lecke')})`
  ),
  wordRow('꼴찌', [['꼴찌를 하다', 'utolsó lesz']], 'az utolsó helyezett, hétköznapi szó'),
  wordRow(
    '최고',
    [['최고예요!', 'Szuper! (a legjobb)']],
    text`a legjobb, csúcs (${reference('lesson-2B-4', '2B 4. lecke')})`
  ),
];

// ---------- 9. order ----------
const orderRows: Text[][] = [
  [
    'először, előbb (mint más)',
    koreanGlossedInRow('먼저'),
    text`egy másik dolog előtt (${reference('lesson-1B-8', '1B 8. lecke')})`,
  ],
  [
    'először (első alkalommal); eleinte',
    koreanGlossedInRow('처음, 처음에'),
    text`a dolog kezdete (${reference('lesson-1B-12', '1B 12. lecke')})`,
  ],
  ['legelőször', koreanGlossedInRow('맨 처음'), 'nyomatékos: a legelején'],
  [
    'először is, elsősorban',
    koreanGlossedInRow('우선'),
    text`ami a legfontosabb vagy legsürgősebb (${reference('lesson-3A-4', '3A 4. lecke')})`,
  ],
  [
    'először is, előbb (mielőtt mást); egyelőre',
    numberGlossedInRow(sinoNumber('일단')),
    text`ami most jön, a többi ráér; hétköznapibb, mint a ${koreanGlossedInRow('우선')}`,
  ],
  ['mindenekelőtt', koreanGlossedInRow('무엇보다(도)'), 'ami mindennél fontosabb'],
  [
    'először is, másodszor',
    lines(numberGlossedInRow(nativeNumber('첫째(로)')), numberGlossedInRow(nativeNumber('둘째(로)'))),
    'felsorolás, érvelés',
  ],
  ['azután, aztán', koreanGlossedInRow('그다음에'), 'a következő lépés'],
  [
    'sorrendben, sorban',
    koreanGlossedInRow('순서대로'),
    text`a megadott sorrend szerint (${reference('lesson-3A-10', '3A 10. lecke')})`,
  ],
  ['egymás után, sorra', koreanGlossedInRow('차례로'), 'egyik a másik után'],
  ['legelöl, leghátul', koreanGlossedInRow('맨 앞에, 맨 뒤에'), 'helyben: a sor elején, végén'],
  ['utolsó helyen', koreanGlossedInRow('꼴찌로, 맨 마지막에'), 'versenyben, illetve sorban'],
  ['utoljára (utolsó alkalommal)', koreanGlossedInRow('마지막으로'), 'az utolsó alkalom'],
  [
    'legutóbb, múltkor',
    koreanGlossedInRow('지난번(에)'),
    text`a legutóbbi alkalom (${reference('lesson-1B-8', '1B 8. lecke')})`,
  ],
  ['végül, végezetül', koreanGlossedInRow('마지막으로, 끝으로'), 'a felsorolás vagy a beszéd végén'],
  [
    'végül, végül is',
    koreanGlossedInRow('결국'),
    text`a dolgok kimenetele, gyakran nem a várt (${reference('lesson-3B-5', '3B 5. lecke')})`,
  ],
  [
    'végre, végül',
    koreanGlossedInRow('드디어, 마침내'),
    text`amire vártunk (${reference('lesson-2A-11', '2A 11. lecke')})`,
  ],
];

// ---------- 10. words used with numbers ----------
const decadeRows: Text[][] = [
  wordRow(
    '대',
    [
      [sinoNumber('10대'), 'tizenévesek'],
      [sinoNumber('20대'), 'huszonévesek, a húszas éveiben'],
      [sinoNumber('30대'), 'harmincasok'],
      [sinoNumber('20대 초반'), 'a húszas évei elején'],
    ],
    text`korosztály (${reference('lesson-2B-12', '2B 12. lecke')}); ${koreanGlossedInRow('초반, 중반, 후반')} „eleje, közepe, vége”`
  ),
  wordRow(
    '년대',
    [
      [sinoNumber('1920년대'), 'az 1920-as évek'],
      [sinoNumber('90년대'), 'a kilencvenes évek'],
      [sinoNumber('2000년대'), 'a 2000-es évek'],
    ],
    text`évtized; ${numberGlossedInRow(sinoNumber('20대'))} korosztály, ${numberGlossedInRow(sinoNumber('20년대'))} évtized`
  ),
  wordRow(
    '대 (számlálószó)',
    [
      [nativeNumber('차 한 대'), 'egy autó'],
      [nativeNumber('컴퓨터 두 대'), 'két számítógép'],
      [nativeNumber('자전거 세 대'), 'három kerékpár'],
    ],
    'járművek és gépek számlálószava, koreai eredetű számmal'
  ),
];

const proportionRows: Text[][] = [
  wordRow(
    '반',
    [
      [nativeNumber('한 시 반'), 'fél kettő (1:30)'],
      [nativeNumber('두 시간 반'), 'két és fél óra'],
    ],
    text`fél; egész dolog fele: ${koreanGlossedInRow('절반')} (${reference('lesson-3B-6', '3B 6. lecke')})`
  ),
  wordRow(
    '배',
    [
      [nativeNumber('두 배'), 'kétszeres, kétszer annyi'],
      [nativeNumber('세 배'), 'háromszoros'],
      [nativeNumber('열 배'), 'tízszeres'],
    ],
    'koreai eredetű számmal'
  ),
  wordRow(
    '분의',
    [
      [sinoNumber('2분의 1', '이분의 일'), 'egyketted, fele'],
      [sinoNumber('3분의 1', '삼분의 일'), 'egyharmad'],
      [sinoNumber('4분의 3', '사분의 삼'), 'háromnegyed'],
    ],
    'előbb a nevező: „3-ból 1”'
  ),
  wordRow(
    '점',
    [
      [sinoNumber('2.5'), '2,5'],
      [sinoNumber('0.5'), '0,5'],
      [sinoNumber('36.5도'), '36,5 fok'],
    ],
    'tizedesvessző helyett pont; a tizedesjegyeket egyenként mondjuk'
  ),
  wordRow(
    '퍼센트 / 프로',
    [
      [sinoNumber('30%', '삼십 퍼센트'), '30 százalék'],
      [sinoNumber('50%', '오십 프로'), '50 százalék'],
    ],
    text`a ${koreanGlossedInRow('프로')} hétköznapi`
  ),
];

const distributionRows: Text[][] = [
  wordRow(
    '씩',
    [
      [nativeNumber('하나씩'), 'egyenként'],
      [nativeNumber('두 개씩'), 'kettesével'],
      [nativeNumber('세 명씩'), 'hármasával (emberek)'],
    ],
    'egyforma részekre osztva, fejenként'
  ),
  wordRow(
    '더하기, 빼기, 곱하기, 나누기',
    [
      [sinoNumber('1 더하기 2는 3', '일 더하기 이는 삼'), '1 + 2 = 3'],
      [sinoNumber('10 빼기 4는 6', '십 빼기 사는 육'), '10 − 4 = 6'],
      [sinoNumber('3 곱하기 3은 9', '삼 곱하기 삼은 구'), '3 × 3 = 9'],
      [sinoNumber('8 나누기 2는 4', '팔 나누기 이는 사'), '8 : 2 = 4'],
    ],
    text`a négy alapművelet, kínai eredetű számmal; a ${koreanGlossedInRow('나누기')} „felosztás” is (${reference('lesson-3A-4', '3A 4. lecke')})`
  ),
  wordRow(
    '짝수 / 홀수',
    [
      ['짝수', 'páros szám'],
      ['홀수', 'páratlan szám'],
    ],
    NONE
  ),
];

const hiddenNumberRows: Text[][] = [
  meaningRow(sinoNumber('일단'), '(一旦) először is; egyelőre; ha egyszer', [
    text`${sinoNumber('일단')} 시작하면 끝까지 해야 해요.`,
    'Ha egyszer belekezdtél, végig kell csinálnod.',
  ]),
  meaningRow(sinoNumber('제일'), text`(第一) leg- (${reference('numbers-ordinals', '8. Sorszám')})`, [
    text`${sinoNumber('제일')} 좋아요.`,
    'Ez a legjobb.',
  ]),
  meaningRow(sinoNumber('유일하다'), '(唯一) egyetlen', [
    text`${sinoNumber('유일한')} 방법이에요.`,
    'Ez az egyetlen megoldás.',
  ]),
  meaningRow(sinoNumber('일부'), '(一部) egy része', [text`${sinoNumber('일부')} 학생들`, 'a diákok egy része']),
  meaningRow(sinoNumber('동일하다'), '(同一) azonos', [text`${sinoNumber('동일한')} 조건`, 'azonos feltételek']),
  meaningRow(sinoNumber('일생'), text`(一生) egész élet (${reference('lesson-4B-8', '4B 8. lecke')})`, [
    text`${sinoNumber('일생')}을 바치다`,
    'egész életét szenteli (valaminek)',
  ]),
  meaningRow(sinoNumber('만일'), '(萬一, „tízezerből egy”) ha netán', [
    text`${sinoNumber('만일')} 늦으면 연락하세요.`,
    'Ha netán késnél, szólj.',
  ]),
  meaningRow(
    nativeNumber('한번'),
    text`egyszer csak; próbáld meg (${reference('lesson-1B-12', '1B 12. lecke')}); egybeírva próba, külön írva (${numberGlossedInRow(nativeNumber('한 번'))}) a szám: „egy alkalom”`,
    [text`${nativeNumber('한번')} 먹어 보세요.`, 'Kóstold meg.']
  ),
  meaningRow(nativeNumber('한때'), 'egykor, valamikor', [
    text`${nativeNumber('한때')} 가수였어요.`,
    'Egykor énekes volt.',
  ]),
  meaningRow(nativeNumber('한동안'), 'egy darabig, egy ideig', [
    text`${nativeNumber('한동안')} 바빴어요.`,
    'Egy ideig sok dolgom volt.',
  ]),
  meaningRow(nativeNumber('한꺼번에'), 'egyszerre, egy csapásra', [
    text`${nativeNumber('한꺼번에')} 다 샀어요.`,
    'Mindet egyszerre vettem meg.',
  ]),
  meaningRow(nativeNumber('하나도'), 'tagadással: egyáltalán nem', [
    text`${nativeNumber('하나도')} 안 매워요.`,
    'Egyáltalán nem csípős.',
  ]),
];

// ---------- 11. frequency ----------
const COUNTS: Record<string, string> = { '한 번': 'egyszer', '두 번': 'kétszer', '세 번': 'háromszor' };

/**
 * "period + 에" and a native count ("한 번"). A Sino-Korean period and the count are two forms in their own colours;
 * with a native period the whole phrase is one native form.
 */
const periodCount = (period: NumberElement, count: string): Text =>
  period.system === 'native'
    ? numberGlossedInRow(nativeNumber(`${period.content} ${count}`))
    : [numberGlossedInRow(period), ' ', numberGlossedInRow(nativeNumber(count))];

/** "hetente kétszer" */
const frequencyLabel = (hungarianPeriod: string, count: string) => `${hungarianPeriod} ${COUNTS[count]}`;

/** One row per step: "hetente egyszer", "hetente kétszer" … */
const frequencyRows = (hungarianPeriod: string, period: NumberElement, ...counts: string[]): Text[][] =>
  counts.map(count => [frequencyLabel(hungarianPeriod, count), periodCount(period, count)]);

const frequencyTableRows: Text[][] = [
  ...frequencyRows('naponta', nativeNumber('하루에'), '한 번', '두 번', '세 번'),
  ...frequencyRows('hetente', sinoNumber('일주일에'), '한 번', '두 번', '세 번'),
  ...frequencyRows('két hetente', sinoNumber('2주에'), '한 번', '두 번'),
  ...frequencyRows('három hetente', sinoNumber('3주에'), '한 번'),
  ...frequencyRows('havonta', nativeNumber('한 달에'), '한 번', '두 번', '세 번'),
  ...frequencyRows('két havonta', nativeNumber('두 달에'), '한 번', '두 번'),
  ...frequencyRows('három havonta', nativeNumber('석 달에'), '한 번'),
  ...frequencyRows('évente', sinoNumber('1년에'), '한 번', '두 번'),
  ...frequencyRows('két évente', sinoNumber('2년에'), '한 번'),
];

const everyFewDaysRows: Text[][] = (
  [
    ['kétnaponta', '이틀에', '2일에', ''],
    ['háromnaponta', '사흘에', '3일에', ''],
    ['négynaponta', '나흘에', '4일에', ''],
    ['ötnaponta', '닷새에', '5일에', ' (ritka, választékos)'],
    ['tíznaponta', '열흘에', '10일에', ''],
  ] as [string, string, string, string][]
).map(([hungarian, native, sino, note]) => [
  hungarian,
  [periodCount(nativeNumber(native), '한 번'), note],
  periodCount(sinoNumber(sino), '한 번'),
]);

/** The compact form with 회 beside the everyday one: "주 2회" ↔ "일주일에 두 번". */
const compactFrequencyRows: Text[][] = (
  [
    ['hetente', '주 2회', sinoNumber('일주일에'), '두 번', ''],
    ['havonta', '월 1회', nativeNumber('한 달에'), '한 번', ''],
    ['évente', '연 2회', sinoNumber('1년에'), '두 번', ''],
    ['naponta', '1일 3회', nativeNumber('하루에'), '세 번', ' (gyógyszeren)'],
  ] as [string, string, NumberElement, string, string][]
).map(([hungarianPeriod, compact, period, count, note]) => [
  [frequencyLabel(hungarianPeriod, count), note],
  numberGlossedInRow(sinoNumber(compact)),
  periodCount(period, count),
]);

// ---------- 12. quantity ----------
const QUANTITY_HEADERS = ['Koreaiul', 'Magyarul', 'Példa'];

const approximationRows: Text[][] = [
  meaningRow('쯤', text`körülbelül, … körül (${reference('lesson-1B-5', '1B 5. lecke')})`, [
    text`${nativeNumber('세 시')}쯤`,
    'három óra körül',
  ]),
  meaningRow('정도', text`nagyjából, körülbelül (${reference('lesson-3A-9', '3A 9. lecke')})`, [
    text`${sinoNumber('30분')} 정도`,
    'nagyjából fél óra',
  ]),
  meaningRow('약', 'kb. (szám előtt, írottabb)', [text`약 ${sinoNumber('100명')}`, 'kb. száz fő']),
  meaningRow(
    '거의',
    text`majdnem; tagadással: alig (${reference('lesson-3A-1', '3A 1. lecke')})`,
    ['거의 다 왔어요.', 'Majdnem odaértünk.'],
    ['거의 안 먹어요.', 'Alig eszik.']
  ),
  meaningRow(
    nativeNumber('한두, 두세, 서너, 대여섯'),
    'egy-két, két-három, három-négy, öt-hat',
    [nativeNumber('두세 명'), 'két-három ember'],
    [nativeNumber('서너 시간'), 'három-négy óra']
  ),
];

const limitRows: Text[][] = [
  meaningRow('이상', text`legalább, … vagy több (${reference('lesson-2B-6', '2B 6. lecke')})`, [
    text`${sinoNumber('30분')} 이상`,
    'legalább fél óra',
  ]),
  meaningRow('이하', '… vagy kevesebb, legfeljebb', [text`${nativeNumber('세 살')} 이하`, 'hároméves vagy fiatalabb']),
  meaningRow('미만', 'kevesebb mint (a határ nincs benne)', [text`${sinoNumber('19세')} 미만`, '19 év alatti']),
  meaningRow('이내', text`… belül (${reference('lesson-3A-5', '3A 5. lecke')})`, [
    text`${sinoNumber('7일')} 이내`,
    '7 napon belül',
  ]),
  meaningRow('넘다 / 넘게', text`túllép / több mint (${reference('lesson-2B-6', '2B 6. lecke')})`, [
    text`${nativeNumber('한 시간')} 넘게`,
    'több mint egy órán át',
  ]),
  meaningRow('남짓', 'valamivel több mint', [text`${sinoNumber('10년')} 남짓`, 'valamivel több mint tíz év']),
  meaningRow('적어도 / 최소한', 'legalább', [text`적어도 ${nativeNumber('두 번')}`, 'legalább kétszer']),
  meaningRow('많아야 / 최대', 'legfeljebb', [text`많아야 ${nativeNumber('세 개')}`, 'legfeljebb három (darab)']),
];

const enoughRows: Text[][] = [
  meaningRow('충분하다', text`elég, elegendő (${reference('lesson-3A-3', '3A 3. lecke')})`, [
    '시간이 충분해요.',
    'Van elég idő.',
  ]),
  meaningRow('넉넉하다', 'bőven elég', ['돈이 넉넉해요.', 'Bőven van pénz.']),
  meaningRow('모자라다', text`nem elég, kevés, hiányzik (${reference('lesson-3A-2', '3A 2. lecke')})`, [
    text`${sinoNumber('천 원')}이 모자라요.`,
    'Hiányzik ezer von.',
  ]),
  meaningRow('부족하다', text`hiányos, kevés, nincs elég (${reference('lesson-2B-11', '2B 11. lecke')})`, [
    '잠이 부족해요.',
    'Keveset alszom.',
  ]),
  meaningRow('남다', text`marad (${reference('lesson-2B-8', '2B 8. lecke')})`, [
    text`${nativeNumber('두 개')} 남았어요.`,
    'Kettő maradt.',
  ]),
];

const onlyRows: Text[][] = [
  meaningRow('밖에 + tagadás', text`csak (a kevés hangsúlyos) (${reference('2B-08-2')})`, [
    text`${nativeNumber('하나')}밖에 없어요.`,
    'Csak egy van.',
  ]),
  meaningRow('만', 'csak', [text`${nativeNumber('한 번')}만 더 해 보세요.`, 'Próbáld meg még csak egyszer.']),
  meaningRow('겨우', 'mindössze, épp hogy', [text`겨우 ${nativeNumber('열 명')} 왔어요.`, 'Mindössze tízen jöttek.']),
  meaningRow('모두 / 전부', text`összesen; mind (${reference('lesson-1A-6', '1A 6. lecke')})`, [
    text`모두 ${sinoNumber('삼만 원')}이에요.`,
    'Összesen harmincezer von.',
  ]),
  meaningRow(
    '몇',
    'hány?; néhány',
    ['몇 명이에요?', 'Hányan vannak?'],
    ['친구 몇 명이 왔어요.', 'Eljött néhány barát.']
  ),
  meaningRow(
    '여러',
    'több, számos (darab, alkalom, ember)',
    ['여러 번', 'többször, sokszor'],
    ['여러 나라에 가 봤어요.', 'Több országban jártam már.']
  ),
  meaningRow(
    '여러 가지',
    text`sokféle, különféle (fajta) (${reference('lesson-2B-7', '2B 7. lecke')})`,
    ['여러 가지 음식', 'sokféle étel'],
    ['여러 가지 행사를 해요.', 'Különféle rendezvényeket tartanak.']
  ),
  meaningRow('여러분', 'mindannyian; kedves … (megszólítás)', [
    '여러분, 안녕하세요?',
    'Jó napot mindenkinek! (így szólítja meg a tanár az osztályt)',
  ]),
  meaningRow(sinoNumber('수십, 수백, 수천'), 'több tíz, több száz, több ezer', [
    sinoNumber('수십 명'),
    'több tucat ember',
  ]),
  meaningRow('대부분', text`a legtöbb, többség (${reference('lesson-3B-9', '3B 9. lecke')})`, [
    '대부분의 학생',
    'a legtöbb diák',
  ]),
];

export const numbersIntro: Content = [
  paragraph`A koreaiban ${bold('két számsor')} van, és a számlálószó (vagy a helyzet) dönti el, melyik kell:`,
  list(
    text`a ${bold('koreai eredetű')} számokkal ${bold('megszámolunk')}: darabot, embert, alkalmat; ezzel mondjuk az órát és hétköznapian az életkort is;`,
    text`a ${bold('kínai eredetű')} számokkal ${bold('számozunk és mérünk')}: dátum, perc, pénz, emelet, telefonszám.`
  ),
  paragraph`A számok színe mutatja a számsort: a koreai eredetűek kékek (${nativeNumber('여섯 달')}), a kínai eredetűek rózsaszínek (${sinoNumber('육 개월')}); rámutatva a nevét is kiírja. A számjeggyel írt alakok után a hangul olvasat is ott van: ${sinoNumber('20대')}.`,
];

const cards: [id: NumbersCard['id'], title: string, content: Content][] = [
  [
    'numbers-numerals',
    'Koreai és kínai eredetű számok',
    [
      paragraph`A kínai eredetű számokat az ${reference('lesson-1A-2', '1A 2. lecke')}, a koreai eredetűeket az ${reference('lesson-1A-6', '1A 6. lecke')} szókincse hozza. Koreai eredetű szám csak 1-től 99-ig van.`,
      simpleTable(['Szám', 'Koreai eredetű', 'Számlálószó előtt', 'Kínai eredetű'], numberRows),
      list(
        text`${bold('Nulla')}: ${sinoNumber('영')} a számtanban, hőmérsékletnél, eredményben; ${sinoNumber('공')} telefon- és szobaszámban, számjegyenként mondva: ${sinoNumber('공일공')} „010”.`,
        text`${bold('Összetett számok')}: tízes + egyes, mindkét sorban: ${nativeNumber('스물하나')}, illetve ${sinoNumber('이십일')} „21”.`,
        text`${bold('Rövid alak')} számlálószó előtt: az utolsó tag rövidül, ${nativeNumber('열두 명')} „tizenkét fő”, ${nativeNumber('서른세 살')} „harminchárom éves”. A ${nativeNumber('스무')} csak a kerek 20: ${nativeNumber('스무 개')} „húsz darab”, de ${nativeNumber('스물한 개')} „huszonegy darab”.`,
        text`${bold('100-tól')} a százas mindig kínai eredetű, a maradék lehet koreai: ${korean('백다섯 개')} „százöt darab” (${sinoNumber('백')} + ${nativeNumber('다섯')}). Nagyobb mennyiségnél már 100 alatt is gyakori a kínai: ${sinoNumber('오십 명')} „ötven fő”.`,
        text`${bold('Kiejtés')}: ${nativeNumber('여덟')} [여덜] (${reference('pronunciation-double-final-consonant', 'Kiejtés 3.')}), ${sinoNumber('십육')} [심뉵] (${reference('pronunciation-n-insertion', 'Kiejtés 8.')}).`
      ),
    ],
  ],
  [
    'numbers-large',
    'Nagy számok',
    [
      paragraph`Csak kínai eredetűek. A koreai ${bold('tízezresével')} csoportosít: az ezer után a ${sinoNumber('만')} (10 000) az új egység, ezért a számjegyeket hátulról ${bold('négyesével')} érdemes tagolni: 35 000 = 3|5000 → ${sinoNumber('삼만 오천')}, 128 000 = 12|8000 → ${sinoNumber('십이만 팔천')}.`,
      simpleTable(['Szám', 'Kínai eredetű', 'Magyarul', 'Felépítés'], largeNumberRows),
      paragraph`Az elöl álló 1-et nem mondjuk: ${sinoNumber('백 원')} „száz von”, ${sinoNumber('천 원')} „ezer von”, ${sinoNumber('만 원')} „tízezer von” (nem ${korean('일만 원')}). Kiejtés: ${sinoNumber('십만')} [심만], ${sinoNumber('백만')} [뱅만] (${reference('pronunciation-nasalization', 'Kiejtés 6.')}).`,
      exampleList([
        [text`이 가방은 ${sinoNumber('삼만 오천 원')}이에요.`, 'Ez a táska harmincötezer von.'],
        [text`비행기표가 ${sinoNumber('백이십만 원')}이에요.`, 'A repülőjegy egymillió-kétszázezer von.'],
      ]),
    ],
  ],
  [
    'numbers-native-counters',
    'Számlálószavak koreai eredetű számmal',
    [
      paragraph`Sorrend: ${bold('főnév + szám + számlálószó')} (${reference('1A-06-1')}). Az 1–4 és a 20 rövid alakot kap: ${nativeNumber('한, 두, 세, 네, 스무')}.`,
      simpleTable(COUNTER_HEADERS, nativeCounterRows),
    ],
  ],
  [
    'numbers-sino-counters',
    'Számlálószavak kínai eredetű számmal',
    [
      paragraph`A szám alakja mindig ugyanaz, nincs rövid alakja.`,
      simpleTable(COUNTER_HEADERS, sinoCounterRows),
      paragraph`Eltelt időnél is a számlálószó dönt (${reference('3A-07-1')}): ${korean(text`한국에 온 지 ${sinoNumber('육 개월')} 됐어요`)} „hat hónapja jöttem Koreába”, de ${korean(text`한국에 온 지 ${nativeNumber('여섯 달')} 됐어요`)} ugyanezzel a jelentéssel (${reference('numbers-durations', '7. Időtartam')}).`,
    ],
  ],
  [
    'numbers-both',
    'Ugyanaz, két számsorral',
    [
      paragraph`Van, ahol a számsor változtatja meg a jelentést, és van, ahol két számlálószó jelenti ugyanazt:`,
      simpleTable(['Szó', 'Koreai eredetű számmal', 'Kínai eredetű számmal', 'Különbség'], bothRows),
      paragraph`Az időtartamok párjai (${nativeNumber('여섯 달')} / ${sinoNumber('육 개월')}, ${nativeNumber('이틀')} / ${sinoNumber('이 일')}) a ${reference('numbers-durations', '7. Időtartam')} kártyán vannak.`,
    ],
  ],
  [
    'numbers-date-and-time',
    'Dátum és idő',
    [
      list(
        text`${bold('Dátum')}: az év, a hónap és a nap is kínai eredetű szám: ${sinoNumber('이천이십육 년 삼월 십오 일')} „2026. március 15.” (${reference('lesson-1A-7', '1A 7. lecke')}). Két hónapnév rendhagyó: ${sinoNumber('유월')} „június” (nem ${korean('육월')}) és ${sinoNumber('시월')} „október” (nem ${korean('십월')}). Kérdés: ${korean('몇 월 며칠이에요?')} „Hányadika van?”`,
        text`${bold('Időpont')}: az óra koreai, a perc kínai eredetű: ${nativeNumber('세 시')} ${sinoNumber('이십오 분')} „3 óra 25 perc” (${reference('1A-07-2')}).`,
        text`${bold('Menetrend, hivatalos idő')}: a 24 órás időben az óra is kínai eredetű: ${sinoNumber('십오 시 삼십 분')} „15:30”.`,
        text`${bold('Időtartam')}: az óra koreai, a perc kínai eredetű: ${nativeNumber('두 시간')} ${sinoNumber('삼십 분')} „két és fél óra”.`
      ),
      exampleList([
        [text`오늘은 ${sinoNumber('유월 십 일')}이에요.`, 'Ma június 10. van.'],
        [text`기차가 ${sinoNumber('십오 시 삼십 분')}에 출발해요.`, 'A vonat 15:30-kor indul.'],
        [
          text`집에서 회사까지 ${nativeNumber('한 시간')} ${sinoNumber('이십 분')} 걸려요.`,
          'Otthonról a munkahelyig egy óra húsz perc az út.',
        ],
      ]),
    ],
  ],
  [
    'numbers-durations',
    'Időtartam: nap, hét, hónap, év',
    [
      paragraph`Az időtartamnál a számlálószó dönti el a számsort, és több mértékhez két számlálószó is van, egy koreai és egy kínai eredetű számmal:`,
      simpleTable(['Mit mér', 'Koreai eredetű számmal', 'Kínai eredetű számmal', 'Megjegyzés'], durationRows),
      paragraph`${bold('A napok koreai szavai')}: minden napszámnak saját szava van. A ${nativeNumber('하루')} (${reference('lesson-1A-7', '1A 7. lecke')}), ${nativeNumber('이틀')} és ${nativeNumber('사흘')} mindennapos; ${nativeNumber('나흘')}-tól a beszédben inkább a kínai eredetű ${sinoNumber('4일')}, ${sinoNumber('5일')} a gyakori.`,
      simpleTable(['Hány nap', 'Koreai szó', 'Kínai eredetű számmal'], dayWordRows),
      list(
        text`${bold('며칠')}: „hányadika?” (${reference('lesson-1A-7', '1A 7. lecke')}), és „hány nap?, néhány nap”: ${korean('며칠 동안 있었어요?')} „Hány napig voltál ott?”`,
        text`${bold('날 vagy 일?')} A ${korean('일')} számlálószó, kínai eredetű számmal: ${sinoNumber('십오 일')} „15-e” vagy „15 nap”. A ${korean('날')} főnév („nap”), számmal nem számolunk vele (nem ${korean('두 날')}), hanem szavakban áll: ${nativeNumber('첫날')} „az első nap” (${reference('lesson-3B-10', '3B 10. lecke')}), ${korean('다음 날')} „másnap”, ${korean('마지막 날')} „az utolsó nap”, ${korean('그날')} „azon a napon”, ${korean('생일날')} „a születésnap napja”, ${nativeNumber('이튿날')} „a második nap, másnap”.`
      ),
      paragraph`${bold('Előtte, utána, óta')}: a minta minden időtartammal ugyanaz, a számsort az időtartam számlálószava adja.`,
      simpleTable(['Szó', 'Példák', 'Jelentés'], timeRelationRows),
      exampleList([
        [text`한국에 온 지 ${sinoNumber('3년')}이 됐어요.`, 'Három éve jöttem Koreába.'],
        [text`${nativeNumber('이틀')} 동안 비가 왔어요.`, 'Két napig esett az eső.'],
        [text`고향에 ${sinoNumber('1년')} 만에 갔어요.`, 'Egy év után mentem haza újra.'],
      ]),
    ],
  ],
  [
    'numbers-ordinals',
    'Sorszám és helyezés',
    [
      paragraph`A sorszám se nem tisztán koreai, se nem tisztán kínai eredetű: a koreai eredetű számhoz a ${korean('번째')} vagy a ${korean('째')} járul, az elsőnek pedig saját alakja van, a ${nativeNumber('첫')}. Hivatalos, írott számozásban a kínai eredetű szám elé ${korean('제')} kerül.`,
      simpleTable(['Alak', 'Példák', 'Mikor'], ordinalRows),
      list(
        text`${bold('번 ↔ 번째')}: ${nativeNumber('두 번')} „kétszer”, ${nativeNumber('두 번째')} „második”; kínai eredetű számmal ${sinoNumber('이 번')} „2-es (szám)”.`,
        text`${bold('제일 = „első” és „leg-”')}: a ${sinoNumber('제1과')} „1. lecke” ugyanaz a 第一 („első”), mint a ${sinoNumber('제일')} határozószó (${reference('lesson-1B-10', '1B 10. lecke')}), amely felsőfokot képez: „leg-, a leginkább” (${reference('1B-08-2', '1B 8. lecke')}). Szinonimája a ${korean('가장')} (${reference('lesson-1B-1', '1B 1. lecke')}), amely kicsit írottabb; a beszédben a ${sinoNumber('제일')} a gyakoribb.`
      ),
      paragraph`${bold('Helyezés')} versenyben, rangsorban: kínai eredetű számmal.`,
      simpleTable(['Szó', 'Példák', 'Mikor'], placeRows),
      exampleList([
        [
          text`이번 시험에서 반에서 ${sinoNumber('1등', '일등')}을 했어요.`,
          'Ezen a vizsgán első lettem az osztályban.',
        ],
        [text`이 노래가 ${sinoNumber('1위')}예요.`, 'Ez a dal az első helyen áll.'],
        [text`${nativeNumber('두 번째')} 사거리에서 왼쪽으로 가세요.`, 'A második kereszteződésnél menjen balra.'],
        [text`${sinoNumber('제일')} 좋아하는 음식이 뭐예요?`, 'Mi a kedvenc ételed? (amit a legjobban szeretsz)'],
        [text`우리 반에서 민수 씨가 키가 ${sinoNumber('제일')} 커요.`, 'Az osztályunkban Minszu a legmagasabb.'],
      ]),
    ],
  ],
  [
    'numbers-order',
    'Sorrend kifejezései',
    [
      paragraph`A magyar „először” és „végül” több koreai szónak felel meg; az dönt, hogy sorrendről, első alkalomról vagy kimenetelről van-e szó.`,
      simpleTable(['Magyarul', 'Koreaiul', 'Mikor'], orderRows),
      exampleList([
        ['먼저 손을 씻으세요.', 'Előbb moss kezet.'],
        ['처음에는 한국어가 어려웠어요.', 'Eleinte nehéz volt a koreai.'],
        ['우선 집부터 구해야 해요.', 'Először is lakást kell találnom.'],
        [text`${sinoNumber('일단')} 밥부터 먹고 얘기해요.`, 'Először együnk, aztán beszéljünk.'],
        ['마지막으로 본 게 언제예요?', 'Mikor láttad utoljára?'],
        ['마지막으로 한 가지만 더 말할게요.', 'Végül még egy dolgot mondok.'],
        ['결국 여행을 못 갔어요.', 'Végül nem tudtunk elutazni.'],
        ['드디어 시험이 끝났어요!', 'Végre vége a vizsgának!'],
      ]),
    ],
  ],
  [
    'numbers-related-words',
    'Számokkal használt szavak',
    [
      ...labelledTable('Évtized, korosztály', ['Szó', 'Példák', 'Mikor'], decadeRows),
      ...labelledTable('Rész, arány', ['Szó', 'Példák', 'Mikor'], proportionRows),
      ...labelledTable('Elosztás, számolás', ['Szó', 'Példák', 'Mikor'], distributionRows),
      exampleList([
        [text`우리 언니는 ${sinoNumber('20대 후반')}이에요.`, 'A nővérem a húszas évei végén jár.'],
        [text`이 가방은 저것보다 ${nativeNumber('두 배')} 비싸요.`, 'Ez a táska kétszer olyan drága, mint az.'],
        [text`사탕을 ${nativeNumber('두 개씩')} 나눠 주세요.`, 'Osszon ki fejenként két cukrot.'],
      ]),
      paragraph`${bold('Számot rejtő szavak')}: ezekben a szavakban egy szám rejtőzik, de már nem számolnak vele.`,
      simpleTable(['Szó', 'Jelentés', 'Példa'], hiddenNumberRows),
    ],
  ],
  [
    'numbers-frequency',
    'Gyakoriság: hetente kétszer, két havonta',
    [
      paragraph`Szabály: ${bold('időszak + 에 + szám + 번')}. Az időszak a saját számlálószava szerinti számsorral megy (${korean('주')}, ${korean('년')}: kínai eredetű, ${korean('달')}: koreai eredetű), a ${korean('번')} („-szor”) mindig koreai eredetű.`,
      simpleTable(['Magyarul', 'Koreaiul'], frequencyTableRows),
      paragraph`${bold('Néhány naponta')} két út van: minden napszámnak saját koreai szava van (${nativeNumber('이틀')}, ${nativeNumber('사흘')} …), de nagyjából 3 naptól a beszédben a kínai eredetű alak (${sinoNumber('3일')}, ${sinoNumber('4일')} …) a gyakoribb. Külön szó: ${korean('격일로')} „minden második nap”.`,
      simpleTable(['Magyarul', 'Koreai eredetű napszóval', 'Kínai eredetű számmal'], everyFewDaysRows),
      paragraph`${bold('Tömör, hivatalosabb alak')}: időszak + kínai eredetű szám + ${korean('회')} („alkalom”), ${korean('에')} nélkül. Írásban (órarend, hirdetés, gyógyszer, űrlap) és formálisabb beszédben (interjú, hír, munkahely, orvos) egyaránt él. Hétköznapi beszédben gyakoribb a ${korean('번')}-os alak; a kettő keveredhet is: ${sinoNumber('일주일에 2회')}.`,
      simpleTable(['Magyarul', 'Tömör alak', 'Hétköznapi alak'], compactFrequencyRows),
      paragraph`A ${korean('회')} a ${korean('번')} kínai eredetű párja, ezért kínai eredetű számmal áll: ${sinoNumber('2회')}, nem ${korean('두 회')}. Napokat számolva ${korean('일')} jár: ${sinoNumber('주 5일 근무')} „heti ötnapos munka”. Ugyanez a ${korean('회')} van a sorozatok részeiben (${sinoNumber('드라마 1회')} „a sorozat 1. része”) és a ${sinoNumber('일회용')} „eldobható” szóban.`,
      list(
        text`${bold('마다')} (${reference('2A-03-1')}): ${sinoNumber('2주마다')} „két hetente”, ${nativeNumber('세 시간마다')} „háromóránként”, ${sinoNumber('10분마다')} „tízpercenként”.`,
        text`${bold('매')} + időszak: ${korean('매일')} „minden nap” (${reference('lesson-1A-7', '1A 7. lecke')}), ${korean('매주')} „minden héten”, ${korean('매달')} „minden hónapban”, ${korean('매년')} „minden évben”; ${korean('격주로')} „minden második héten”.`,
        text`${bold('Kérdés')}: ${korean('얼마나 자주 …?')} „Milyen gyakran …?”, ${korean(text`${sinoNumber('일주일에')} 몇 번 …?`)} „Hetente hányszor …?”`
      ),
      exampleList([
        [text`${sinoNumber('일주일에')} 몇 번 운동해요?`, 'Hetente hányszor edzel?'],
        [text`${sinoNumber('2주에')} ${nativeNumber('한 번')} 머리를 잘라요.`, 'Kéthetente vágatok hajat.'],
        [text`부모님께 ${nativeNumber('한 달에 두 번')}쯤 전화해요.`, 'A szüleimet havonta nagyjából kétszer hívom.'],
        [text`버스가 ${sinoNumber('10분마다')} 와요.`, 'A busz tízpercenként jön.'],
        [text`저는 ${sinoNumber('주 2회')} 정도 운동합니다.`, 'Hetente nagyjából kétszer sportolok.'],
        [
          text`이 약은 ${sinoNumber('1일 3회')} 식후에 드세요.`,
          'Ezt a gyógyszert naponta háromszor, étkezés után vegye be.',
        ],
      ]),
    ],
  ],
  [
    'numbers-quantity',
    'Mennyiség: elég, kevés, körülbelül',
    [
      ...labelledTable('Körülbelül, majdnem', QUANTITY_HEADERS, approximationRows),
      ...labelledTable('Határok', QUANTITY_HEADERS, limitRows),
      ...labelledTable('Elég vagy kevés', QUANTITY_HEADERS, enoughRows),
      list(
        text`${bold('모자라다 ↔ 부족하다')}: a ${korean('모자라다')} hétköznapibb, konkrét, megszámolható hiány (${korean('돈이 모자라요')} „nem elég a pénz”); a ${korean('부족하다')} általánosabb és írottabb, főnévként is él (${korean('부족')} „hiány”). Mindkettő a ${reference('lesson-3A-6', '3A 6. lecke')} jegyzeteiben is szerepel.`
      ),
      ...labelledTable('Csak, mindössze, összesen', QUANTITY_HEADERS, onlyRows),
      list(
        text`${bold('여러 ↔ 여러 가지')}: a ${korean('여러')} a darabot számolja (${korean('여러 사람')} „sok ember”), a ${korean('여러 가지')} a fajtát (${korean('여러 가지 사람')} „mindenféle ember”). A ${korean('가지')} számlálószó: ${nativeNumber('한 가지')} „egyféle”, ${nativeNumber('두 가지')} „kétféle”, kérdés: ${korean('몇 가지')} „hányféle?”`,
        text`${bold('여러분 ↔ 여러 번')}: szinte egyformán hangzanak, az írás dönt. Az egybeírt ${korean('여러분')} „mindannyian”: a ${korean('분')} az ember tiszteleti számlálószava, mint a ${nativeNumber('손님 두 분')} „két vendég”. A külön írt ${korean('여러 번')} „többször”: a ${korean('번')} az alkalom, mint a ${nativeNumber('한 번')} „egyszer”.`
      ),
    ],
  ],
];

export const numbersCards: NumbersCard[] = cards.map(([id, title, content], index) => ({
  id,
  title: `${index + 1}. ${title}`,
  content,
}));
