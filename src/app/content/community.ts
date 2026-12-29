import { Facet, Text, tx } from './models';

export interface CircleNode {
  readonly id: string;
  readonly label: Text;
  readonly detail: Text;
  /** Position on the map, in percent. */
  readonly x: number;
  readonly y: number;
  readonly links: readonly string[];
  readonly story: string;
}

export const CIRCLE: readonly CircleNode[] = [
  {
    id: 'students',
    label: tx('Students', 'വിദ്യാർത്ഥികൾ'),
    detail: tx(
      'The reason for everything here. This year they brought home the Kalolsavam championship.',
      'എല്ലാത്തിന്റെയും കാരണം. ഇത്തവണ കലോത്സവ കിരീടം വീട്ടിലെത്തിച്ചവർ.',
    ),
    x: 50,
    y: 50,
    links: ['teachers', 'pta', 'smc', 'mpta', 'gsag'],
    story: 'kalolsavam',
  },
  {
    id: 'teachers',
    label: tx('Teachers', 'അധ്യാപകർ'),
    detail: tx(
      'They lead the arts work that runs alongside study.',
      'പഠനത്തോടൊപ്പമുള്ള കലാപ്രവർത്തനങ്ങൾക്ക് നേതൃത്വം നൽകുന്നവർ.',
    ),
    x: 82,
    y: 10,
    links: ['students'],
    story: 'kalolsavam',
  },
  {
    id: 'pta',
    label: tx('PTA', 'പി ടി എ'),
    detail: tx(
      'The Parent–Teacher Association supports every school activity; its president opened the G-SAG membership drive.',
      'സ്കൂളിന്റെ എല്ലാ പ്രവർത്തനങ്ങൾക്കും പിന്തുണ; പി ടി എ പ്രസിഡന്റാണ് ജി-സാഗ് അംഗത്വ വിതരണം ഉദ്ഘാടനം ചെയ്തത്.',
    ),
    x: 86,
    y: 34,
    links: ['students', 'gsag'],
    story: 'gsag-membership',
  },
  {
    id: 'smc',
    label: tx('SMC', 'എസ് എം സി'),
    detail: tx(
      'The School Management Committee, part of the support system behind the school.',
      'സ്കൂൾ മാനേജ്മെന്റ് കമ്മിറ്റി — വിദ്യാലയത്തിന്റെ സംഘടനാ കരുത്ത്.',
    ),
    x: 76,
    y: 84,
    links: ['students'],
    story: 'model-school',
  },
  {
    id: 'mpta',
    label: tx('MPTA', 'എം പി ടി എ'),
    detail: tx(
      'The mothers’ association, standing with the school’s work.',
      'മാതൃസംഘടന — സ്കൂൾ പ്രവർത്തനങ്ങൾക്കൊപ്പം.',
    ),
    x: 24,
    y: 84,
    links: ['students'],
    story: 'model-school',
  },
  {
    id: 'gsag',
    label: tx('G-SAG', 'ജി-സാഗ്'),
    detail: tx(
      'The alumni group that brings the batches together and stands with the school.',
      'ബാച്ച് കൂട്ടായ്മകളെ ഒന്നിപ്പിച്ച് വിദ്യാലയത്തിനൊപ്പം നിൽക്കുന്ന പൂർവ്വവിദ്യാർത്ഥി സംഘടന.',
    ),
    x: 14,
    y: 34,
    links: ['students', 'pta', 'batches'],
    story: 'gsag-membership',
  },
  {
    id: 'batches',
    label: tx('Batches', 'ബാച്ചുകൾ'),
    detail: tx(
      'Year-wise alumni circles, such as the 2001–02 batch behind Thirike.',
      '“തിരികെ” ഒരുക്കിയ 2001–02 ബാച്ച് പോലുള്ള കൂട്ടായ്മകൾ.',
    ),
    x: 14,
    y: 10,
    links: ['gsag'],
    story: 'thirike',
  },
];

export interface Person {
  readonly name: Text;
  readonly role: Text;
}

export const ROLL: readonly Person[] = [
  { name: tx('M. Nasser', 'എം നാസർ'), role: tx('President, G-SAG', 'പ്രസിഡന്റ്, ജി-സാഗ്') },
  {
    name: tx('Ravi Kokkattil', 'രവി കോക്കാട്ടിൽ'),
    role: tx('Secretary, G-SAG', 'സെക്രട്ടറി, ജി-സാഗ്'),
  },
  { name: tx('Basheer', 'ബഷീർ'), role: tx('Treasurer, G-SAG', 'ട്രഷറർ, ജി-സാഗ്') },
  { name: tx('Tajish Master', 'താജീഷ് മാസ്റ്റർ'), role: tx('Coordinator', 'കോർഡിനേറ്റർ') },
  {
    name: tx('Pramodchandran', 'പ്രമോദ്ചന്ദ്രൻ'),
    role: tx('President, school PTA', 'പ്രസിഡന്റ്, സ്കൂൾ പി ടി എ'),
  },
  {
    name: tx('Manikandan Karimbanakkunnu', 'മണികണ്ഠൻ കരിമ്പനക്കുന്ന്'),
    role: tx('Vice President, PTA', 'വൈസ് പ്രസിഡന്റ്, പി ടി എ'),
  },
  {
    name: tx('Satheesan Padinjareppattu', 'സതീശൻ പടിഞ്ഞാറെപ്പാട്ട്'),
    role: tx('Founding family · first member', 'സ്ഥാപക കുടുംബാംഗം · ആദ്യ അംഗം'),
  },
  { name: tx('Kabeer Moosa Kumbidi', 'കബീർ മൂസ കുമ്പിടി'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('C. P. Mohanan Master', 'സി പി മോഹനൻ മാസ്റ്റർ'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Shafi Thangal', 'ഷാഫി തങ്ങൾ'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Krishnankutty', 'കൃഷ്ണൻകുട്ടി'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Shameer Vaikkath', 'ഷമീർ വൈക്കത്ത്'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Krishnan Arikkad', 'കൃഷ്ണൻ അരിക്കാട്'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Unnikrishnan Master', 'ഉണ്ണികൃഷ്ണൻ മാസ്റ്റർ'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Divakaran Master', 'ദിവാകരൻ മാസ്റ്റർ'), role: tx('Well-wisher', 'ആശംസകൾ') },
  { name: tx('Usha', 'ഉഷ'), role: tx('Well-wisher', 'ആശംസകൾ') },
];

export interface Pillar {
  readonly id: string;
  readonly label: Text;
  readonly title: Text;
  readonly text: Text;
  readonly points: readonly Text[];
  readonly story: string;
}

export const PILLARS: readonly Pillar[] = [
  {
    id: 'gather',
    label: tx('Gather', 'ഒത്തുചേരൽ'),
    title: tx('Bringing the batches home', 'ബാച്ചുകളെ വീട്ടിലേക്ക്'),
    text: tx(
      'Batch circles meet again, and G-SAG gives them one common roof.',
      'ബാച്ച് കൂട്ടായ്മകൾ വീണ്ടും ഒത്തുചേരുന്നു; അവർക്കെല്ലാം ഒരൊറ്റ മേൽക്കൂരയായി ജി-സാഗ്.',
    ),
    points: [
      tx('Reunions such as Thirike', '“തിരികെ” പോലുള്ള സംഗമങ്ങൾ'),
      tx('Membership open to former pupils', 'പൂർവ്വവിദ്യാർത്ഥികൾക്ക് അംഗത്വം'),
    ],
    story: 'thirike',
  },
  {
    id: 'stand',
    label: tx('Support', 'പിന്തുണ'),
    title: tx('Standing with the school', 'വിദ്യാലയത്തിനൊപ്പം'),
    text: tx(
      'Alumni work alongside the PTA, SMC and MPTA on the school’s activities.',
      'പി ടി എ, എസ് എം സി, എം പി ടി എ എന്നിവയ്ക്കൊപ്പം സ്കൂൾ പ്രവർത്തനങ്ങളിൽ സഹകരിക്കുന്നു.',
    ),
    points: [
      tx('School events and celebrations', 'സ്കൂൾ ചടങ്ങുകളും ആഘോഷങ്ങളും'),
      tx('A voice at the school opening day', 'പ്രവേശനോത്സവത്തിലെ സാന്നിധ്യം'),
    ],
    story: 'model-school',
  },
  {
    id: 'keep',
    label: tx('Remember', 'ഓർമ്മ'),
    title: tx('Keeping the memory', 'ഓർമ്മ സൂക്ഷിക്കൽ'),
    text: tx(
      'Cuttings, paintings, films and photographs, kept where every batch can find them.',
      'പത്രത്താളുകളും ചിത്രങ്ങളും ചലച്ചിത്രങ്ങളും എല്ലാ ബാച്ചിനും കണ്ടെത്താവുന്ന ഇടത്ത്.',
    ),
    points: [
      tx('A shared album', 'പൊതു ആൽബം'),
      tx('Stories told by alumni', 'പൂർവ്വവിദ്യാർത്ഥികളുടെ കഥകൾ'),
    ],
    story: 'memory-film',
  },
];

export const JOIN_STEPS: readonly { readonly label: Text; readonly detail: Text }[] = [
  {
    label: tx('Fill in', 'പൂരിപ്പിക്കൂ'),
    detail: tx(
      'Complete the form below, or print the membership form and fill it by hand.',
      'താഴെയുള്ള ഫോം പൂരിപ്പിക്കൂ, അല്ലെങ്കിൽ അംഗത്വ ഫോം പ്രിന്റ് ചെയ്ത് എഴുതൂ.',
    ),
  },
  {
    label: tx('Send', 'അയക്കൂ'),
    detail: tx(
      'Share your details with a G-SAG office bearer, on WhatsApp or in person.',
      'വിവരങ്ങൾ ജി-സാഗ് ഭാരവാഹികൾക്ക് വാട്സ്ആപ്പിലോ നേരിട്ടോ നൽകൂ.',
    ),
  },
  {
    label: tx('Receipt', 'രസീത്'),
    detail: tx(
      'Collect your membership receipt, as members have done at homes, shops and the school yard.',
      'അംഗത്വ രസീത് കൈപ്പറ്റൂ — വീടുകളിലും കടകളിലും സ്കൂൾ മുറ്റത്തും അംഗങ്ങൾ ചെയ്തതുപോലെ.',
    ),
  },
  {
    label: tx('Come back', 'തിരികെ വരൂ'),
    detail: tx(
      'Join the gatherings and stand with the school.',
      'സംഗമങ്ങളിൽ പങ്കുചേരൂ, വിദ്യാലയത്തിനൊപ്പം നിൽക്കൂ.',
    ),
  },
];

/** Strengths of the school, joined on the report card to the stories that show them. */
export const STRENGTHS: readonly {
  readonly facet: Facet;
  readonly title: Text;
  readonly summary: Text;
}[] = [
  {
    facet: 'arts',
    title: tx('Art and performance', 'കലയും അവതരണവും'),
    summary: tx(
      'Dance, music and drama, trained in school.',
      'സ്കൂളിൽത്തന്നെ നൃത്തം, സംഗീതം, നാടകം പരിശീലനം.',
    ),
  },
  {
    facet: 'academics',
    title: tx('Learning', 'പഠനമികവ്'),
    summary: tx(
      'First in the maths fair; chosen as a model school.',
      'ഗണിതമേളയിൽ ഒന്നാമത്; മാതൃകാവിദ്യാലയം.',
    ),
  },
  {
    facet: 'community',
    title: tx('Togetherness', 'കൂട്ടായ്മ'),
    summary: tx(
      'Parents, teachers and alumni pulling the same way.',
      'രക്ഷിതാക്കളും അധ്യാപകരും പൂർവ്വവിദ്യാർത്ഥികളും ഒരേ ദിശയിൽ.',
    ),
  },
  {
    facet: 'heritage',
    title: tx('Heritage', 'പൈതൃകം'),
    summary: tx('112 years, one courtyard.', '112 വർഷം, ഒരൊറ്റ തിരുമുറ്റം.'),
  },
];
