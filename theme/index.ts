import DefaultTheme, { VPImage } from 'vitepress/theme-without-fonts';
import { useData, type Theme } from 'vitepress';
import type { ThemeConfig } from './config.js';
import { h } from 'vue';
import AccentPicker from './AccentPicker.vue';
import Landing from './Landing.vue';
import MermaidDiagram from './MermaidDiagram.vue';
import Principle from './Principle.vue';
import SectionIntro from './SectionIntro.vue';
import SketchTable from './SketchTable.vue';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './style.css';
import './frames.css';

export default {
    extends: DefaultTheme,
    Layout() {
        const { site, theme } = useData<ThemeConfig>();
        const { accent, logo, logoLink, siteTitle } = theme.value;
        const link = typeof logoLink === 'string' ? { link: logoLink } : logoLink;
        return h(DefaultTheme.Layout, { 'data-accent': accent }, {
            'nav-bar-content-after': () => accent ? null : h(AccentPicker),
            'sidebar-nav-before': () => h('a', {
                class: 'sidebar-brand',
                href: link?.link ?? site.value.base,
                target: link?.target,
                rel: link?.rel,
                'aria-label': site.value.title
            }, [logo && h(VPImage, { image: logo }), siteTitle ?? site.value.title])
        });
    },
    enhanceApp({ app }) {
        app.component('Landing', Landing);
        app.component('MermaidDiagram', MermaidDiagram);
        app.component('Principle', Principle);
        app.component('SectionIntro', SectionIntro);
        app.component('SketchTable', SketchTable);
    }
} satisfies Theme;
