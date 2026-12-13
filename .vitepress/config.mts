import { BookOpen, Blocks } from '@lucide/vue';
import { defineConfig } from 'vitepress';
import preset, { sidebar, type ThemeConfig } from 'vitetheme/config';

export default defineConfig<ThemeConfig>({
    extends: preset,
    title: 'Vitetheme',
    base: '/vitetheme/',
    head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/vitetheme/mark.svg' }]],
    srcDir: 'src',
    lastUpdated: true,
    themeConfig: {
        accent: 'Purple',
        logo: '/mark.svg',
        socialLinks: [{ icon: 'github', link: 'https://github.com/xLongLink/vitetheme' }],
        editLink: {
            pattern: 'https://github.com/xLongLink/vitetheme/edit/main/src/:path',
            text: 'Edit this page on GitHub'
        },
        sidebar: await sidebar([
            {
                text: 'Guide',
                items: [
                    { text: 'Getting started', link: '/getting-started', icon: BookOpen },
                    { text: 'Components', link: '/components', icon: Blocks }
                ]
            }
        ])
    }
});
