import type { DefaultTheme, UserConfig } from 'vitepress';

export interface ThemeConfig extends DefaultTheme.Config {
    defaultAccent?: 'Purple' | 'Teal';
}

declare const config: UserConfig<ThemeConfig>;
export default config;
