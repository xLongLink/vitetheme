import type { DefaultTheme, UserConfig } from 'vitepress';
import type { Component } from 'vue';

type Link = { text: string; link: string; icon: Component };
type Accent = 'Purple' | 'Teal';

export function sidebarLink(item: Link): Promise<DefaultTheme.SidebarItem>;
export function sidebar(groups: readonly { text: string; items: readonly Link[] }[]): Promise<DefaultTheme.SidebarItem[]>;

export interface ThemeConfig extends DefaultTheme.Config {
    accent?: Accent;
    defaultAccent?: Accent;
}

declare const config: UserConfig<ThemeConfig>;
export default config;
