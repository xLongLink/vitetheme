export const accents = ['Purple', 'Teal'] as const;
export type Accent = (typeof accents)[number];
