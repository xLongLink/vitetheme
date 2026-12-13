import { defineConfig } from 'vitepress';
import preset from 'vitetheme/config';

export default defineConfig({
    extends: preset,
    title: 'Vitetheme',
    srcDir: 'src',
    themeConfig: {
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
