import { defineConfig } from "vitepress";
import sidebar from "./sidebar.mjs";

export default defineConfig({
  lang: "zh-CN",
  title: "Coding Wiki",
  description: "17 门编程语言与开发主题的渐进式中文教程，238 章、3438 个小节",
  srcExclude: ["**/README.md"],
  cleanUrls: false,
  metaChunk: true,
  markdown: {
    lineNumbers: true,
    image: { lazyLoading: true },
  },
  vue: {
    template: {
      compilerOptions: {
        // 教程大量出现 {{ }}（模板字符串、Blade），改用不易冲突的插值定界符
        delimiters: ["<%", "%>"],
      },
    },
  },
  themeConfig: {
    outline: { level: [2, 3], label: "本页目录" },
    nav: [
      { text: "首页", link: "/" },
      { text: "总索引", link: "/00-总索引" },
      { text: "GitHub", link: "https://github.com/ctxcode/coding-wiki" },
    ],
    sidebar,
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索", buttonAriaLabel: "搜索文档" },
          modal: {
            noResultsText: "没有找到结果",
            resetButtonTitle: "清除",
            footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
          },
        },
      },
    },
    docFooter: { prev: "上一节", next: "下一节" },
    darkModeSwitchLabel: "主题",
    sidebarMenuLabel: "目录",
    returnToTopLabel: "回到顶部",
    lastUpdated: { text: "最后更新" },
  },
});
