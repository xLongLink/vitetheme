export const accents = ['Purple', 'Blue', 'Emerald'] as const;
export type Accent = (typeof accents)[number];
