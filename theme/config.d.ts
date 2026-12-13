import type { DefaultTheme, UserConfig } from 'vitepress';
import type { Component } from 'vue';

export function sidebarLink(item: { text: string; link: string; icon: Component }): Promise<DefaultTheme.SidebarItem>;

export interface ThemeConfig extends DefaultTheme.Config {
    defaultAccent?: 'Purple' | 'Teal';
}

declare const config: UserConfig<ThemeConfig>;
export default config;
