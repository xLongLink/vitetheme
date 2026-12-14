export const accents = ['Purple', 'Blue', 'Emerald', 'Slate'] as const;
export type Accent = (typeof accents)[number];
