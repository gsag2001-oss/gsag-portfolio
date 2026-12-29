import { tx } from './models';

export const SCHOOL = {
  brand: 'G-SAG',
  groupName: tx('Gokhale School Alumni Group', 'ഗോഖലെ സ്കൂൾ അലുമിനി ഗ്രൂപ്പ്'),
  name: tx('Gokhale Government Higher Secondary School', 'ഗോഖലെ ഗവ: ഹയർ സെക്കന്ററി സ്കൂൾ'),
  place: tx('Kalladathur, Palakkad, Kerala', 'കല്ലടത്തൂർ, പാലക്കാട്, കേരളം'),
  /** Derived from the 2014 Centenary Gate and the “112 years” report of 2026. */
  founded: 1914,
  /** The year the “112 years” figure was reported. */
  asOf: 2026,
} as const;

/**
 * How visitors reach the group. Both are empty until the committee chooses the
 * public address and number; the join form then offers copy and WhatsApp share.
 */
export const CONTACT: { readonly email: string; readonly whatsapp: string } = {
  email: '',
  /** Digits only, with country code, e.g. 9198xxxxxxxx. */
  whatsapp: '',
};

export const age = (year: number): number => year - SCHOOL.founded;

export const HIGHLIGHTS = [
  { value: '112', label: tx('years of learning', 'വർഷത്തെ പെരുമ') },
  {
    value: '1st',
    label: tx('overall, Thrithala sub-district Kalolsavam', 'തൃത്താല ഉപജില്ലാ കലോത്സവം ഓവറോൾ'),
  },
  {
    value: '1',
    label: tx(
      'model school chosen in all of Palakkad district',
      'പാലക്കാട് ജില്ലയിലെ ഏക മാതൃകാവിദ്യാലയം',
    ),
  },
] as const;
