import { Text, tx } from './models';

/** Home-page sections in page order: the school day, period by period. */
export interface Section {
  readonly id: string;
  readonly nav: Text;
  readonly period: Text;
  readonly title: Text;
  readonly lede: Text;
  /** Guided-tour narration, written to be heard. */
  readonly narration: Text;
}

export const ASSEMBLY = {
  nav: tx('Assembly', 'അസംബ്ലി'),
  narration: tx(
    'Welcome home. This is Gokhale Government Higher Secondary School, Kalladathur, and its alumni group, G-SAG. Slide across the picture to move between a painted memory and a photograph. Then walk through the day with us.',
    'വീട്ടിലേക്ക് സ്വാഗതം. ഇത് കല്ലടത്തൂർ ഗോഖലെ ഗവൺമെന്റ് ഹയർ സെക്കന്ററി സ്കൂളും അതിന്റെ പൂർവ്വവിദ്യാർത്ഥി സംഘടനയായ ജി സാഗും. ചിത്രത്തിൽ വിരലോടിച്ചാൽ വരച്ച ഓർമ്മയിൽ നിന്ന് ഫോട്ടോയിലേക്ക് മാറാം. ഇനി ഒരു സ്കൂൾ ദിവസം ഒന്നിച്ചു നടക്കാം.',
  ),
};

export const SECTIONS: readonly Section[] = [
  {
    id: 'history',
    nav: tx('History', 'ചരിത്രം'),
    period: tx('First period · History', 'ഒന്നാം പിരീഡ് · ചരിത്രം'),
    title: tx('A century under one roof', 'ഒരേ മേൽക്കൂരയ്ക്കു കീഴിൽ ഒരു നൂറ്റാണ്ട്'),
    lede: tx(
      'Follow the milestones, then find your own batch on the same line.',
      'നാഴികക്കല്ലുകളിലൂടെ നടക്കാം; അതേ വരയിൽ സ്വന്തം ബാച്ചും കണ്ടെത്താം.',
    ),
    narration: tx(
      'The school has stood here for more than a century. It turned eighty in the newspapers, built its Centenary Gate in 2014, and this year was named a model school. Move the slider to find your own batch.',
      'ഒരു നൂറ്റാണ്ടിലേറെയായി ഈ വിദ്യാലയം ഇവിടെയുണ്ട്. എൺപതാം വർഷം പത്രത്താളിൽ വന്നു. 2014 ൽ ശതാബ്ദി കവാടം ഉയർന്നു. ഈ വർഷം മാതൃകാവിദ്യാലയമായി. സ്ലൈഡർ നീക്കി സ്വന്തം ബാച്ച് കണ്ടെത്തൂ.',
    ),
  },
  {
    id: 'stories',
    nav: tx('Stories', 'കഥകൾ'),
    period: tx('Second period · Stories', 'രണ്ടാം പിരീഡ് · കഥകൾ'),
    title: tx('Stories from the courtyard', 'തിരുമുറ്റത്തെ കഥകൾ'),
    lede: tx(
      'Search them, filter them, and open any one in full.',
      'തിരയാം, തരംതിരിക്കാം, ഓരോന്നും വിശദമായി വായിക്കാം.',
    ),
    narration: tx(
      'These are our stories: a championship, a model school, a reunion, a memory film. Search or filter them, and open any one to read it in full.',
      'ഇവയാണ് നമ്മുടെ കഥകൾ. ഒരു ചാമ്പ്യൻഷിപ്പ്, ഒരു മാതൃകാവിദ്യാലയം, ഒരു സംഗമം, ഒരു ഓർമ്മച്ചിത്രം. തിരഞ്ഞോ തരംതിരിച്ചോ ഏതും തുറന്നു വായിക്കാം.',
    ),
  },
  {
    id: 'memories',
    nav: tx('Memories', 'ഓർമ്മകൾ'),
    period: tx('Third period · Memories', 'മൂന്നാം പിരീഡ് · ഓർമ്മകൾ'),
    title: tx('Memories do not grow old', 'ഓർമ്മകൾക്കില്ല ജരാനര'),
    lede: tx(
      'A film from an alumnus, and prints pinned to the wall.',
      'ഒരു പൂർവ്വവിദ്യാർത്ഥിയുടെ ചലച്ചിത്രവും ചുമരിൽ പതിച്ച ചിത്രങ്ങളും.',
    ),
    narration: tx(
      'Here is the film, and a wall of photographs. Tap any picture to see it larger.',
      'ഇവിടെ ഒരു ചലച്ചിത്രവും ചിത്രങ്ങളുടെ ചുമരുമുണ്ട്. വലുതായി കാണാൻ ചിത്രത്തിൽ തൊടൂ.',
    ),
  },
  {
    id: 'gsag',
    nav: tx('G-SAG', 'ജി-സാഗ്'),
    period: tx('Fourth period · Civics', 'നാലാം പിരീഡ് · സാമൂഹ്യപാഠം'),
    title: tx('What G-SAG is for', 'ജി-സാഗ് എന്തിന്'),
    lede: tx('Three things, done together.', 'മൂന്ന് കാര്യങ്ങൾ, ഒരുമിച്ച്.'),
    narration: tx(
      'G-SAG exists to gather the batches, to stand with the school, and to keep its memory.',
      'ബാച്ചുകളെ ഒന്നിപ്പിക്കുക, വിദ്യാലയത്തിനൊപ്പം നിൽക്കുക, ഓർമ്മകൾ സൂക്ഷിക്കുക. ഇതിനാണ് ജി സാഗ്.',
    ),
  },
  {
    id: 'people',
    nav: tx('People', 'ആളുകൾ'),
    period: tx('Fifth period · Attendance', 'അഞ്ചാം പിരീഡ് · ഹാജർ'),
    title: tx('Present, sir. Present, teacher.', 'ഹാജർ സാർ. ഹാജർ ടീച്ചർ.'),
    lede: tx(
      'The circle around the school, and those who answered the roll as G-SAG began.',
      'വിദ്യാലയത്തെ ചുറ്റിയ വലയവും, ജി-സാഗിന്റെ തുടക്കത്തിൽ ഹാജരായവരും.',
    ),
    narration: tx(
      'A school is its people. Select any part of the circle to see how it connects. Below is the attendance register.',
      'ആളുകളാണ് വിദ്യാലയം. വലയത്തിലെ ഏതെങ്കിലും ഭാഗം തിരഞ്ഞെടുത്താൽ ബന്ധങ്ങൾ കാണാം. താഴെ ഹാജർ പട്ടിക.',
    ),
  },
  {
    id: 'report',
    nav: tx('Report card', 'പ്രോഗ്രസ് കാർഡ്'),
    period: tx('Sixth period · Results', 'ആറാം പിരീഡ് · ഫലം'),
    title: tx('The progress report', 'പ്രോഗ്രസ് റിപ്പോർട്ട്'),
    lede: tx(
      'What the school is good at, and the stories that prove it.',
      'വിദ്യാലയത്തിന്റെ മികവുകളും അവ തെളിയിക്കുന്ന കഥകളും.',
    ),
    narration: tx(
      'This is our report card. Choose a strength, or a story, and follow the lines between them.',
      'ഇത് നമ്മുടെ പ്രോഗ്രസ് കാർഡ്. ഒരു മികവോ കഥയോ തിരഞ്ഞെടുത്ത് അവ തമ്മിലുള്ള വരകൾ പിന്തുടരൂ.',
    ),
  },
  {
    id: 'join',
    nav: tx('Join', 'അംഗമാകൂ'),
    period: tx('The long bell', 'ലോങ് ബെൽ'),
    title: tx('The bell rings, but don’t go home yet', 'മണിയടിച്ചു. പക്ഷേ പോകല്ലേ.'),
    lede: tx(
      'The next chapter needs you. Join G-SAG.',
      'അടുത്ത അധ്യായത്തിന് നിങ്ങൾ വേണം. ജി-സാഗിൽ അംഗമാകൂ.',
    ),
    narration: tx(
      'The long bell has rung, but the story goes on. If you studied here, join G-SAG. Fill in the form, and come back. Thank you for walking with us.',
      'ലോങ് ബെൽ അടിച്ചു. പക്ഷേ കഥ തുടരുന്നു. ഇവിടെ പഠിച്ചവരാണെങ്കിൽ ജി സാഗിൽ അംഗമാകൂ. ഫോം പൂരിപ്പിക്കൂ, തിരികെ വരൂ. ഒപ്പം നടന്നതിന് നന്ദി.',
    ),
  },
];

export const section = (id: string): Section => SECTIONS.find((s) => s.id === id) ?? SECTIONS[0];
