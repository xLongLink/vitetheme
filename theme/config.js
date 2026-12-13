import { defineConfig } from 'vitepress';

export default defineConfig({
    appearance: 'dark',
    vite: {
        optimizeDeps: { exclude: ['vitetheme'] },
        ssr: { noExternal: ['vitetheme'] }
    },
    themeConfig: {
        aside: false,
        docFooter: {
            prev: '<span class="vpi-arrow-left" aria-hidden="true"></span>Previous page',
            next: 'Next page<span class="vpi-arrow-right" aria-hidden="true"></span>'
        },
        sidebarMenuLabel: 'Browse docs',
        search: {
            provider: 'local',
            options: {
                detailedView: true,
                translations: { button: { buttonText: 'Search docs', buttonAriaLabel: 'Search documentation' } },
                miniSearch: { searchOptions: { prefix: true, fuzzy: 0.15, boost: { title: 5, titles: 2 } } }
            }
        }
    }
});
