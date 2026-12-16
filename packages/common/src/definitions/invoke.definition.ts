export const Invoke = {
  EVENT: 'Event',
  REQUEST_RESPONSE: 'RequestResponse',
  DRY_RUN: 'DryRun',
} as const;

export type Invoke = (typeof Invoke)[keyof typeof Invoke];
