import DefaultTheme from 'vitepress/theme-without-fonts';
import { useData, type Theme } from 'vitepress';
import type { ThemeConfig } from './config.js';
import { h } from 'vue';
import AccentPicker from './AccentPicker.vue';
import Flow from './Flow.vue';
import Landing from './Landing.vue';
import Diagram from './Diagram.vue';
import DiagramArrow from './DiagramArrow.vue';
import DiagramNode from './DiagramNode.vue';
import DiagramBranches from './DiagramBranches.vue';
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
        app.component('Flow', Flow);
        app.component('Landing', Landing);
        app.component('Diagram', Diagram);
        app.component('DiagramArrow', DiagramArrow);
        app.component('DiagramNode', DiagramNode);
        app.component('DiagramBranches', DiagramBranches);
        app.component('Principle', Principle);
        app.component('SectionIntro', SectionIntro);
    }
} satisfies Theme;
