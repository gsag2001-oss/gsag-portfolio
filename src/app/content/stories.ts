import { Facet, Story, Text, tx } from './models';
import { PHOTOS } from './photos';

export const FACETS: Readonly<Record<Facet, Text>> = {
  arts: tx('Arts', 'കല'),
  academics: tx('Academics', 'പഠനം'),
  community: tx('Community', 'കൂട്ടായ്മ'),
  heritage: tx('Heritage', 'പൈതൃകം'),
};

export const STORIES: readonly Story[] = [
  {
    slug: 'kalolsavam',
    title: tx('The year the stage was ours', 'അരങ്ങ് നമ്മുടേതായ വർഷം'),
    tagline: tx(
      'Gokhale won the overall first place at the Thrithala sub-district Kalolsavam, and topped the maths fair too.',
      'തൃത്താല ഉപജില്ലാ കലോത്സവത്തിൽ ഗോഖലെ ഓവറോൾ ഒന്നാം സ്ഥാനം നേടി; ഗണിതശാസ്ത്രമേളയിലും ഒന്നാമത്.',
    ),
    when: tx('2026', '2026'),
    facets: ['arts', 'academics'],
    accent: '#b4492a',
    cover: PHOTOS.champions,
    gallery: [PHOTOS.trophy],
    figure: {
      kind: 'flow',
      caption: tx('How the trophy was made', 'വിജയത്തിന്റെ വഴി'),
      steps: [
        tx('Training in dance, music and drama', 'നൃത്തം, സംഗീതം, നാടകം പരിശീലനം'),
        tx('Led by teachers', 'അധ്യാപകരുടെ നേതൃത്വം'),
        tx('Backed by parents', 'രക്ഷിതാക്കളുടെ സഹകരണം'),
        tx('Overall first', 'ഓവറോൾ ഒന്നാം സ്ഥാനം'),
      ],
    },
    blocks: [
      {
        id: 'moment',
        title: tx('The moment', 'ആ നിമിഷം'),
        paragraphs: [
          tx(
            'A school with 112 years behind it lifted the overall championship of the Thrithala sub-district Kalolsavam. The same season, Gokhale also came first in the sub-district mathematics fair.',
            '112 വർഷത്തെ പെരുമയുള്ള വിദ്യാലയം തൃത്താല ഉപജില്ലാ കലോത്സവത്തിലെ ഓവറോൾ ചാമ്പ്യൻഷിപ്പ് ഉയർത്തി. ഇത്തവണ ഗണിതശാസ്ത്രമേളയിലും ഗോഖലെ ഉപജില്ലയിൽ ഒന്നാം സ്ഥാനം കരസ്ഥമാക്കി.',
          ),
        ],
      },
      {
        id: 'behind',
        title: tx('Behind the win', 'വിജയത്തിനു പിന്നിൽ'),
        paragraphs: [
          tx(
            'Arts work runs alongside study here. Teachers lead it and parents join in, and the school offers solid training in dance, music and theatre.',
            'പഠനപ്രവർത്തനങ്ങളോടൊപ്പം അധ്യാപകരുടെ നേതൃത്വത്തിൽ രക്ഷിതാക്കളുടെ സഹകരണത്തോടെ നടപ്പിലാക്കുന്ന കലാപ്രവർത്തനങ്ങളാണ് ഒന്നാം സ്ഥാനം നേടാൻ ഗോഖലെയെ സഹായിച്ചത്. നൃത്തം, സംഗീതം, നാടകം തുടങ്ങിയവയിൽ മികച്ച പരിശീലനം സ്കൂളിൽ ഒരുക്കിയിട്ടുണ്ട്.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'model-school',
    title: tx('Palakkad’s one model school', 'ജില്ലയിലെ ഏക മാതൃകാവിദ്യാലയം'),
    tagline: tx(
      'The state government chose Gokhale as the only model school in Palakkad district.',
      'പാലക്കാട് ജില്ലയിലെ ഏക മാതൃകാവിദ്യാലയമായി സംസ്ഥാന സർക്കാർ തെരഞ്ഞെടുത്തത് ഗോഖലെയെ.',
    ),
    when: tx('23 November 2026', '2026 നവംബർ 23'),
    facets: ['academics', 'heritage'],
    accent: '#1f3fbf',
    cover: PHOTOS.modelSchool,
    gallery: [PHOTOS.roofs],
    figure: {
      kind: 'chips',
      caption: tx('The people who stand behind the school', 'വിദ്യാലയത്തിനു പിന്നിലെ കരുത്ത്'),
      hub: tx('Model school', 'മാതൃകാവിദ്യാലയം'),
      chips: [
        tx('PTA', 'പി ടി എ'),
        tx('SMC', 'എസ് എം സി'),
        tx('MPTA', 'എം പി ടി എ'),
        tx('G-SAG', 'ജി-സാഗ്'),
        tx('Alumni batches', 'പൂർവ്വവിദ്യാർത്ഥി കൂട്ടായ്മകൾ'),
      ],
    },
    blocks: [
      {
        id: 'honour',
        title: tx('The honour', 'ആ അംഗീകാരം'),
        paragraphs: [
          tx(
            'Of all the schools in Palakkad district, the state government selected this one as its model school.',
            'പാലക്കാട് ജില്ലയിലെ ഏക മാതൃകാവിദ്യാലയമായി സംസ്ഥാന സർക്കാർ തെരഞ്ഞെടുത്തത് ഈ വിദ്യാലയത്തെയാണ്.',
          ),
        ],
      },
      {
        id: 'declaration',
        title: tx('The declaration', 'പ്രഖ്യാപനം'),
        paragraphs: [
          tx(
            'The declaration was set for 23 November 2026 at 2:00 PM.',
            '2026 നവംബർ 23 ഉച്ചയ്ക്ക് 2:00 മണിക്കാണ് പ്രഖ്യാപനം നിശ്ചയിച്ചത്.',
          ),
        ],
        points: [
          tx(
            'Inauguration: Sri V. T. Balram, MLA, Thrithala',
            'ഉദ്ഘാടനം: ശ്രീ വി ടി ബൽറാം, ബഹു. എം എൽ എ, തൃത്താല',
          ),
          tx(
            'Chair: Smt. N. Saritha, Vice President, Palakkad District Panchayat',
            'അധ്യക്ഷ: ശ്രീമതി എൻ സരിത, വൈസ് പ്രസിഡന്റ്, പാലക്കാട് ജില്ലാ പഞ്ചായത്ത്',
          ),
          tx(
            'Chief guest: Sri P. R. Kunhunni, President, Thrithala Block Panchayat',
            'മുഖ്യാതിഥി: ശ്രീ പി ആർ കുഞ്ഞുണ്ണി, തൃത്താല ബ്ലോക്ക് പഞ്ചായത്ത് പ്രസിഡന്റ്',
          ),
        ],
      },
    ],
  },
  {
    slug: 'gsag-membership',
    title: tx('One receipt at a time', 'ഓരോ രസീതിലൂടെ ഒരു കൂട്ടായ്മ'),
    tagline: tx(
      'G-SAG opened its membership drive with a member of the school’s founding family.',
      'സ്കൂൾ സ്ഥാപക കുടുംബാംഗത്തിന് അംഗത്വം നൽകി ജി-സാഗ് മെമ്പർഷിപ്പ് വിതരണം ആരംഭിച്ചു.',
    ),
    when: tx('2026', '2026'),
    facets: ['community'],
    accent: '#2f6b3c',
    cover: PHOTOS.launch,
    gallery: [
      PHOTOS.form,
      PHOTOS.receiptYard,
      PHOTOS.receiptHome,
      PHOTOS.receiptOffice,
      PHOTOS.receiptShop,
      PHOTOS.receiptRoad,
    ],
    figure: {
      kind: 'flow',
      caption: tx('The inauguration, as it went', 'ഉദ്ഘാടനച്ചടങ്ങ്'),
      steps: [
        tx('Welcome', 'സ്വാഗതം'),
        tx('Secretary’s report', 'റിപ്പോർട്ട് അവതരണം'),
        tx('First membership', 'ആദ്യ അംഗത്വം'),
        tx('Good wishes', 'ആശംസകൾ'),
        tx('Vote of thanks', 'നന്ദി'),
      ],
    },
    blocks: [
      {
        id: 'first',
        title: tx('The first membership', 'ആദ്യ അംഗത്വം'),
        paragraphs: [
          tx(
            'PTA President Sri Pramodchandran inaugurated the drive by giving membership to Sri Satheesan Padinjareppattu, a member of the school’s founding family and an alumnus.',
            'സ്കൂൾ സ്ഥാപക കുടുംബാംഗവും പൂർവ്വവിദ്യാർത്ഥിയുമായ ശ്രീ സതീശൻ പടിഞ്ഞാറെപ്പാട്ടിന് അംഗത്വം നൽകിക്കൊണ്ട് സ്കൂൾ പി ടി എ പ്രസിഡന്റ് ശ്രീ പ്രമോദ്ചന്ദ്രൻ ഉദ്ഘാടനം നിർവ്വഹിച്ചു.',
          ),
        ],
      },
      {
        id: 'room',
        title: tx('In the room', 'ചടങ്ങിൽ'),
        paragraphs: [
          tx(
            'G-SAG President M. Nasser chaired and Secretary Ravi Kokkattil presented the report. Coordinator Tajish Master welcomed everyone and Treasurer Basheer gave the vote of thanks.',
            'ജി-സാഗ് പ്രസിഡന്റ് എം നാസർ അധ്യക്ഷത വഹിച്ചു. സെക്രട്ടറി രവി കോക്കാട്ടിൽ റിപ്പോർട്ട് അവതരിപ്പിച്ചു. കോർഡിനേറ്റർ ശ്രീ താജീഷ് മാസ്റ്റർ സ്വാഗതവും ട്രഷറർ ബഷീർ നന്ദിയും പറഞ്ഞു.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'thirike',
    title: tx('Thirike: twenty years later', 'തിരികെ: 20 വർഷങ്ങൾക്ക് ശേഷം'),
    tagline: tx(
      'The 2001–2002 SSLC batch came back to the courtyard of their memories.',
      '2001–2002 എസ്.എസ്.എൽ.സി ബാച്ച് ഓർമ്മകളുടെ തിരുമുറ്റത്ത് ഒരുവട്ടം കൂടി.',
    ),
    when: tx('9 October 2022', '2022 ഒക്ടോബർ 9'),
    facets: ['community', 'heritage'],
    accent: '#6d3fb0',
    cover: PHOTOS.thirike,
    gallery: [PHOTOS.corridor],
    blocks: [
      {
        id: 'return',
        title: tx('Coming back', 'ഒരു തിരിച്ചുവരവ്'),
        paragraphs: [
          tx(
            '“After twenty years, a gathering once again.” On Sunday, 9 October 2022 at 2 PM, the batch met at school under the name Thirike — “back”.',
            '“20 വർഷങ്ങൾക്ക് ശേഷം വീണ്ടും ഒരു ഒത്തുകൂടൽ…” 2022 ഒക്ടോബർ 9 ഞായറാഴ്ച 2 മണിക്ക് “തിരികെ” എന്ന പേരിൽ ബാച്ച് സ്കൂളിൽ ഒത്തുചേർന്നു.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'centenary',
    title: tx('A hundred years at the gate', 'കവാടത്തിലെ നൂറ് വർഷം'),
    tagline: tx(
      'From a newspaper report at eighty to the Centenary Gate of 2014.',
      'എൺപതാം വർഷത്തെ പത്രവാർത്ത മുതൽ 2014-ലെ ശതാബ്ദി കവാടം വരെ.',
    ),
    when: tx('2014', '2014'),
    facets: ['heritage'],
    accent: '#8a5a12',
    cover: PHOTOS.centenary,
    gallery: [PHOTOS.gate, PHOTOS.newspaper, PHOTOS.painting],
    blocks: [
      {
        id: 'eighty',
        title: tx('At eighty', 'എൺപതിൽ'),
        paragraphs: [
          tx(
            'A newspaper marked the school’s eightieth year with a photograph of the yard: white walls, tiled roofs, pupils crossing the red earth.',
            '“ഗോഖലെ ഗവൺമെന്റ് ഹൈസ്കൂളിന് എൺപത് തികയുന്നു” — വെള്ളച്ചുമരും ഓട്ടുമേൽക്കൂരയും ചെമ്മണ്ണ് താണ്ടുന്ന കുട്ടികളുമുള്ള മുറ്റത്തിന്റെ ചിത്രവുമായി ഒരു പത്രം ആ വർഷം അടയാളപ്പെടുത്തി.',
          ),
        ],
      },
      {
        id: 'gate',
        title: tx('The Centenary Gate', 'ശതാബ്ദി കവാടം'),
        paragraphs: [
          tx(
            'The Centenary Gate of 2014 stands in memory of Sri V. V. Appa, dedicated by his sons and daughters.',
            'ശ്രീ വി വി അപ്പയുടെ സ്മരണയ്ക്കായി അദ്ദേഹത്തിന്റെ മക്കൾ സമർപ്പിച്ചതാണ് 2014-ലെ ശതാബ്ദി കവാടം.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'memory-film',
    title: tx('I left myself here', 'ഞാനിവിടെ എന്നെ മറന്നു വെച്ചിരുന്നു'),
    tagline: tx(
      'A memory film by alumnus and writer Manikandan Panamkavil.',
      'പൂർവ്വവിദ്യാർത്ഥിയും എഴുത്തുകാരനുമായ മണികണ്ഠൻ പനങ്കാവിലിന്റെ ഒരു ഓർമ്മച്ചിത്രം.',
    ),
    when: tx('A memory', 'ഒരോർമ്മ'),
    facets: ['heritage', 'arts'],
    accent: '#a3300f',
    cover: PHOTOS.corridor,
    gallery: [PHOTOS.gate, PHOTOS.roofs],
    blocks: [
      {
        id: 'film',
        title: tx('The film', 'ചിത്രം'),
        paragraphs: [
          tx(
            'Rain on tiled roofs, the long verandah, the painted walls of the reading corner — and a dedication to Sarojini Teacher.',
            'ഓട്ടുമേൽക്കൂരയിലെ മഴ, നീണ്ട വരാന്ത, വായനാമൂലയിലെ ചിത്രച്ചുമരുകൾ — പിന്നെ പ്രിയപ്പെട്ട സരോജിനി ടീച്ചർക്ക് ഒരു സമർപ്പണം.',
          ),
          tx(
            '“Golden campus days may fade from time, but they will forever glow in the gallery of our memories.”',
            '“ഓർമ്മകൾക്കില്ല ചാവും ചിതകളും ഊന്നുകോലും ജരാനരദുഃഖവും.”',
          ),
        ],
      },
    ],
  },
];

export const findStory = (slug: string): Story | undefined => STORIES.find((s) => s.slug === slug);

export const nextStory = (slug: string): Story =>
  STORIES[(STORIES.findIndex((s) => s.slug === slug) + 1) % STORIES.length];
