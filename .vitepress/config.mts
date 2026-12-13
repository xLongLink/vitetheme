import { BookOpen, Blocks } from '@lucide/vue';
import { defineConfig } from 'vitepress';
import preset, { sidebarLink } from 'vitetheme/config';

export default defineConfig({
    extends: preset,
    title: 'Vitetheme',
    base: '/vitetheme/',
    head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/vitetheme/mark.svg' }]],
    srcDir: 'src',
    lastUpdated: true,
    themeConfig: {
        logo: '/mark.svg',
        socialLinks: [{ icon: 'github', link: 'https://github.com/xLongLink/vitetheme' }],
        editLink: {
            pattern: 'https://github.com/xLongLink/vitetheme/edit/main/src/:path',
            text: 'Edit this page on GitHub'
        },
        lastUpdated: {
            text: 'Last updated',
            formatOptions: { dateStyle: 'medium' }
        },
        sidebar: [
            {
                text: 'Guide',
                items: [
                    await sidebarLink({ text: 'Getting started', link: '/getting-started', icon: BookOpen }),
                    await sidebarLink({ text: 'Components', link: '/components', icon: Blocks })
                ]
            }
        ]
    }
});
