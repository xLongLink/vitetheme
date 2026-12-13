import DefaultTheme from 'vitepress/theme-without-fonts';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import AccentPicker from './AccentPicker.vue';
import CodeExample from './CodeExample.vue';
import Flow from './Flow.vue';
import Principle from './Principle.vue';
import SectionIntro from './SectionIntro.vue';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './style.css';

export default {
    extends: DefaultTheme,
    Layout: () => h(DefaultTheme.Layout, null, {
        'nav-bar-content-after': () => h(AccentPicker)
    }),
    enhanceApp({ app }) {
        app.component('CodeExample', CodeExample);
        app.component('Flow', Flow);
        app.component('Principle', Principle);
        app.component('SectionIntro', SectionIntro);
    }
} satisfies Theme;
