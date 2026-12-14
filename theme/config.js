import { defineConfig } from 'vitepress';
import { h } from 'vue';
import { renderToString } from 'vue/server-renderer';

/** Render the same icon for sidebar links and chapter headings. */
async function sidebarLink({ text, link, icon }) {
    const chapterIcon = await renderToString(h(icon, { size: 16, strokeWidth: 1.75, 'aria-hidden': 'true' }));
    return { text: chapterIcon + text, link, docFooterText: text, chapterIcon };
}

/** Build sidebar groups while keeping icon components out of the client config. */
export function sidebar(groups) {
    return Promise.all(groups.map(async ({ text, items }) => ({
        text,
        items: await Promise.all(items.map(sidebarLink))
    })));
}

export default defineConfig({
    appearance: 'dark',
    markdown: {
        config(md) {
            const fence = md.renderer.rules.fence;
            md.renderer.rules.fence = (tokens, index, ...args) => {
                const { info, content } = tokens[index];
                if (info.trim() !== 'mermaid') return fence(tokens, index, ...args);
                return `<MermaidDiagram source="${md.utils.escapeHtml(content)}" />\n`;
            };

            md.renderer.rules.table_open = () => '<div class="table-frame"><div class="table-scroll"><table>\n';
            md.renderer.rules.table_close = () => '</table></div></div>\n';

            md.core.ruler.push('chapter-intro', ({ env, tokens, Token }) => {
                if (env.frontmatter?.sidebar === false || (env.frontmatter?.layout ?? 'doc') !== 'doc') return;
                const start = tokens.findIndex(t => t.type === 'heading_open' && t.tag === 'h1' && t.level === 0);
                if (start < 0) return;
                const end = tokens.findIndex((t, i) => i > start && t.type === 'heading_close');
                const open = new Token('html_block', '', 0);
                const close = new Token('html_block', '', 0);
                open.content = '<SectionIntro>';
                close.content = '</SectionIntro>';
                tokens.splice(end + 1, 0, close);
                tokens.splice(start, 0, open);
            });
        }
    },
    vite: {
        optimizeDeps: { exclude: ['vitetheme'] },
        ssr: { noExternal: ['vitetheme'] }
    },
    themeConfig: {
        aside: false,
        lastUpdated: { formatOptions: { dateStyle: 'medium' } },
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
                miniSearch: { searchOptions: { fuzzy: 0.15, boost: { title: 5, titles: 2 } } }
            }
        }
    }
});
