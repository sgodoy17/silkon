export const Status = { SUCCESS: 'SUCCESS', ERROR: 'ERROR' } as const;

export type Status = (typeof Status)[keyof typeof Status];
