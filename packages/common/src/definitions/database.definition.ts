export const Database = { DYNAMO: 'dynamo', MONGO: 'mongo' } as const;

export type Database = (typeof Database)[keyof typeof Database];
