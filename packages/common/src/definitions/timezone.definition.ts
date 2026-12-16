import { Country } from '../definitions';

export const Timezone = { [Country.CL]: 'America/Santiago' } as const;

export type Timezone = (typeof Timezone)[keyof typeof Timezone];
