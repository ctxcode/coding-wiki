import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import { h } from "vue";
import "./custom.css";

import CourseIndex from "./components/CourseIndex.vue";
import ChapterIndex from "./components/ChapterIndex.vue";
import PageMeta from "./components/PageMeta.vue";
import SectionNav from "./components/SectionNav.vue";
import SiteFooter from "./components/SiteFooter.vue";
import NotFound from "./components/NotFound.vue";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "doc-before": () => h(PageMeta),
      "doc-after": () => h(SectionNav),
      "layout-bottom": () => h(SiteFooter),
      "not-found": () => h(NotFound),
    }),
  enhanceApp({ app }) {
    app.component("CourseIndex", CourseIndex);
    app.component("ChapterIndex", ChapterIndex);
  },
} satisfies Theme;
