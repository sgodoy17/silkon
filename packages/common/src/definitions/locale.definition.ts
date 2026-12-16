import { Country } from '../definitions';

export const Locale = { [Country.CL]: 'es-CL' } as const;

export type Locale = (typeof Locale)[keyof typeof Locale];
