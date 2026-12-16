export const Request = { SQS: 'SQS', HTTP: 'HTTP' } as const;

export type Request = (typeof Request)[keyof typeof Request];
