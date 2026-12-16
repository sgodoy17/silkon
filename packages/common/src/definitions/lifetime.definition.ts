export const Lifetime = { SINGLETON: 'singleton', TRANSIENT: 'transient' } as const;

export type Lifetime = (typeof Lifetime)[keyof typeof Lifetime];
