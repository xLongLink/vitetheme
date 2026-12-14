import DefaultTheme from 'vitepress/theme-without-fonts';
import { useData, type Theme } from 'vitepress';
import type { ThemeConfig } from './config.js';
import { h } from 'vue';
import AccentPicker from './AccentPicker.vue';
import Landing from './Landing.vue';
import MermaidDiagram from './MermaidDiagram.vue';
import Principle from './Principle.vue';
import SectionIntro from './SectionIntro.vue';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './style.css';

export default {
    extends: DefaultTheme,
    Layout() {
        const { accent } = useData<ThemeConfig>().theme.value;
        return h(DefaultTheme.Layout, { 'data-accent': accent }, accent ? {} : {
            'nav-bar-content-after': () => h(AccentPicker)
        });
    },
    enhanceApp({ app }) {
        app.component('Landing', Landing);
        app.component('MermaidDiagram', MermaidDiagram);
        app.component('Principle', Principle);
        app.component('SectionIntro', SectionIntro);
    }
} satisfies Theme;
