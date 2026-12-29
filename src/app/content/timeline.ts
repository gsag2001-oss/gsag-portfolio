import { Text, tx } from './models';

export interface Milestone {
  readonly year: number;
  readonly title: Text;
  readonly detail: Text;
  readonly story?: string;
}

export const MILESTONES: readonly Milestone[] = [
  {
    year: 1914,
    title: tx('The first bell', 'ആദ്യത്തെ മണി'),
    detail: tx(
      'A school begins at Kalladathur. More than a century later, a member of its founding family would take G-SAG’s first membership.',
      'കല്ലടത്തൂരിൽ ഒരു വിദ്യാലയം പിറക്കുന്നു. ഒരു നൂറ്റാണ്ടിനിപ്പുറം, സ്ഥാപക കുടുംബത്തിലെ ഒരംഗം ജി-സാഗിന്റെ ആദ്യ അംഗത്വം സ്വീകരിക്കും.',
    ),
  },
  {
    year: 1994,
    title: tx('Eighty years', 'എൺപത് തികയുന്നു'),
    detail: tx(
      'A newspaper marks the school’s eightieth year.',
      'സ്കൂളിന്റെ എൺപതാം വർഷം പത്രത്താളിൽ.',
    ),
    story: 'centenary',
  },
  {
    year: 2014,
    title: tx('Centenary', 'ശതാബ്ദി'),
    detail: tx(
      'Celebrations begin and the Centenary Gate rises.',
      'ആഘോഷങ്ങൾ ആരംഭിക്കുന്നു; ശതാബ്ദി കവാടം ഉയരുന്നു.',
    ),
    story: 'centenary',
  },
  {
    year: 2022,
    title: tx('Thirike', 'തിരികെ'),
    detail: tx(
      'The 2001–02 SSLC batch returns after twenty years.',
      '2001–02 എസ്.എസ്.എൽ.സി ബാച്ച് 20 വർഷങ്ങൾക്ക് ശേഷം തിരിച്ചെത്തുന്നു.',
    ),
    story: 'thirike',
  },
  {
    year: 2026,
    title: tx('A year of firsts', 'ഒന്നാമതെത്തിയ വർഷം'),
    detail: tx(
      'Kalolsavam champions, maths fair winners, the district’s only model school — and G-SAG begins enrolling members.',
      'കലോത്സവ ചാമ്പ്യന്മാർ, ഗണിതമേളയിൽ ഒന്നാമത്, ജില്ലയിലെ ഏക മാതൃകാവിദ്യാലയം — ജി-സാഗ് അംഗത്വ വിതരണവും.',
    ),
    story: 'kalolsavam',
  },
];
