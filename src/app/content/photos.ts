import { Photo, Text, tx } from './models';

const photo = (name: string, width: number, height: number, alt: Text): Photo => ({
  name,
  width,
  height,
  alt,
});

export const PHOTOS = {
  painting: photo(
    'painting',
    960,
    630,
    tx(
      'Watercolour of the old tiled school building beside a red-earth path',
      'ചെമ്മൺ വഴിയരികിലെ ഓടിട്ട പഴയ സ്കൂൾ കെട്ടിടത്തിന്റെ ജലച്ചായ ചിത്രം',
    ),
  ),
  centenary: photo(
    'centenary',
    960,
    476,
    tx(
      'The blue and white tiled school building, with the words “Centenary celebration begins”',
      'നീലയും വെള്ളയും പൂശിയ ഓടിട്ട സ്കൂൾ കെട്ടിടം — “ശതാബ്ദി ആഘോഷം ആരംഭിക്കുന്നു”',
    ),
  ),
  thirike: photo(
    'thirike',
    1024,
    1280,
    tx(
      'Poster of “Thirike”, the 2001–2002 SSLC batch reunion',
      '2001–2002 എസ്.എസ്.എൽ.സി ബാച്ചിന്റെ “തിരികെ” സംഗമ പോസ്റ്റർ',
    ),
  ),
  committee: photo(
    'committee',
    1280,
    960,
    tx(
      'Four members seated at a committee table',
      'കമ്മിറ്റി മേശയ്ക്കരികിൽ ഇരിക്കുന്ന നാല് അംഗങ്ങൾ',
    ),
  ),
  meeting: photo(
    'meeting',
    1280,
    960,
    tx(
      'A member addressing a meeting in a classroom',
      'ക്ലാസ് മുറിയിലെ യോഗത്തിൽ സംസാരിക്കുന്ന ഒരു അംഗം',
    ),
  ),
  receiptRoad: photo(
    'receipt-road',
    960,
    1280,
    tx(
      'A membership receipt being handed over on a village road',
      'നാട്ടുവഴിയിൽ വെച്ച് അംഗത്വ രസീത് കൈമാറുന്നു',
    ),
  ),
  receiptShop: photo(
    'receipt-shop',
    1280,
    960,
    tx('A membership receipt being handed over in a shop', 'കടയിൽ വെച്ച് അംഗത്വ രസീത് കൈമാറുന്നു'),
  ),
  receiptOffice: photo(
    'receipt-office',
    1280,
    960,
    tx(
      'A membership receipt being handed over in an office',
      'ഓഫീസിൽ വെച്ച് അംഗത്വ രസീത് കൈമാറുന്നു',
    ),
  ),
  receiptYard: photo(
    'receipt-yard',
    1280,
    960,
    tx(
      'A membership receipt being handed over under a tree',
      'മരത്തണലിൽ വെച്ച് അംഗത്വ രസീത് കൈമാറുന്നു',
    ),
  ),
  receiptHome: photo(
    'receipt-home',
    1280,
    960,
    tx(
      'A membership receipt being handed over at a home',
      'വീട്ടിൽ വെച്ച് അംഗത്വ രസീത് കൈമാറുന്നു',
    ),
  ),
  launch: photo(
    'gsag-launch',
    1280,
    960,
    tx(
      'The inauguration of G-SAG membership distribution in the school yard',
      'സ്കൂൾ മുറ്റത്ത് ജി-സാഗ് മെമ്പർഷിപ്പ് വിതരണ ഉദ്ഘാടനം',
    ),
  ),
  form: photo(
    'membership-form',
    1280,
    576,
    tx(
      'A filled membership form being handed over in a classroom',
      'ക്ലാസ് മുറിയിൽ പൂരിപ്പിച്ച അംഗത്വ ഫോം കൈമാറുന്നു',
    ),
  ),
  opening: photo(
    'opening-day',
    1280,
    960,
    tx('The stage at the 2026 school opening day ceremony', '2026 സ്കൂൾ പ്രവേശനോത്സവ വേദി'),
  ),
  modelSchool: photo(
    'model-school',
    1131,
    1600,
    tx(
      'Poster announcing the model school declaration on 23 November 2026',
      '2026 നവംബർ 23-ലെ മാതൃകാവിദ്യാലയ പ്രഖ്യാപന പോസ്റ്റർ',
    ),
  ),
  newspaper: photo(
    'newspaper',
    1280,
    1040,
    tx(
      'Old newspaper cutting: “Gokhale Government High School turns eighty”',
      'പഴയ പത്രവാർത്ത: “ഗോഖലെ ഗവൺമെന്റ് ഹൈസ്കൂളിന് എൺപത് തികയുന്നു”',
    ),
  ),
  trophy: photo(
    'trophy',
    1280,
    960,
    tx(
      'Pupils, parents and teachers holding a trophy on stage',
      'വേദിയിൽ ട്രോഫി ഏറ്റുവാങ്ങുന്ന വിദ്യാർത്ഥികളും രക്ഷിതാക്കളും അധ്യാപകരും',
    ),
  ),
  champions: photo(
    'champions',
    1280,
    574,
    tx(
      'A crowd of pupils and teachers celebrating with trophies (photo: Baby Krishnakumar)',
      'ട്രോഫികളുമായി ആഘോഷിക്കുന്ന വിദ്യാർത്ഥികളും അധ്യാപകരും (ചിത്രം: ബേബി കൃഷ്ണകുമാർ)',
    ),
  ),
  school: photo(
    'school',
    566,
    372,
    tx('The blue and white tiled school building', 'നീലയും വെള്ളയും പൂശിയ ഓടിട്ട സ്കൂൾ കെട്ടിടം'),
  ),
  gate: photo(
    'gate',
    480,
    192,
    tx('The school’s Centenary Gate, 2014', 'സ്കൂളിന്റെ ശതാബ്ദി കവാടം, 2014'),
  ),
  corridor: photo(
    'corridor',
    480,
    360,
    tx(
      'A painted verandah with a blue wall and tiled roof',
      'നീല ചുമരും ഓടിട്ട മേൽക്കൂരയുമുള്ള ചിത്രം വരച്ച വരാന്ത',
    ),
  ),
  roofs: photo(
    'roofs',
    480,
    380,
    tx(
      'Tiled roofs beside the newer white block',
      'പുതിയ വെള്ള കെട്ടിടത്തിനരികിലെ ഓട്ടുമേൽക്കൂരകൾ',
    ),
  ),
} as const;
