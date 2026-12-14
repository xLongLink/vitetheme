import type { DefaultTheme, UserConfig } from 'vitepress';
import type { Component } from 'vue';
import type { Accent } from './accents.js';

type Link = { text: string; link: string; icon: Component };

export function sidebar(groups: readonly { text: string; items: readonly Link[] }[]): Promise<DefaultTheme.SidebarItem[]>;

export interface ThemeConfig extends DefaultTheme.Config {
    accent?: Accent;
    defaultAccent?: Accent;
}

declare const config: UserConfig<ThemeConfig>;
export default config;
