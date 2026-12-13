import { BookOpen, Blocks, type LucideIcon } from '@lucide/vue';
import { defineConfig } from 'vitepress';
import preset from 'vitetheme/config';
import { h } from 'vue';
import { renderToString } from 'vue/server-renderer';

async function sidebarLink(text: string, link: string, icon: LucideIcon) {
    const svg = await renderToString(h(icon, { size: 16, strokeWidth: 1.75, 'aria-hidden': 'true' }));
    return { text: svg + text, link, docFooterText: text };
}

export default defineConfig({
    extends: preset,
    title: 'Vitetheme',
    base: '/vitetheme/',
    head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/vitetheme/mark.svg' }]],
    srcDir: 'src',
    themeConfig: {
        logo: '/mark.svg',
        socialLinks: [{ icon: 'github', link: 'https://github.com/xLongLink/vitetheme' }],
        sidebar: [
            {
                text: 'Guide',
                items: [
                    await sidebarLink('Getting started', '/getting-started', BookOpen),
                    await sidebarLink('Components', '/components', Blocks)
                ]
            }
        ]
    }
});
