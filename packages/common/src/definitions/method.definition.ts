export const Method = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  DELETE: 'delete',
  PATCH: 'patch',
  OPTIONS: 'options',
  HEAD: 'head',
  PURGE: 'purge',
  LINK: 'link',
  UNLINK: 'unlink',
} as const;

export type Method = (typeof Method)[keyof typeof Method];
