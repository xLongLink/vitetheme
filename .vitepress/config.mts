import { defineConfig } from 'vitepress';
import preset from 'vitetheme/config';

export default defineConfig({
    extends: preset,
    title: 'Vitetheme',
    base: '/vitetheme/',
    srcDir: 'src',
    themeConfig: {
        socialLinks: [{ icon: 'github', link: 'https://github.com/xLongLink/vitetheme' }],
        sidebar: [
            {
                text: 'Guide',
                items: [
                    { text: 'Getting started', link: '/' },
                    { text: 'Components', link: '/components' }
                ]
            }
        ]
    }
});
