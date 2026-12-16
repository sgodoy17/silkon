export const Country = { CL: 'CL' } as const;

export type Country = (typeof Country)[keyof typeof Country];
