import { defineConfig } from "vitepress";
import sidebar from "./sidebar.mjs";

export default defineConfig({
  lang: "zh-CN",
  title: "Coding Wiki",
  description: "17 门编程语言与开发主题的渐进式中文教程，238 章、3438 个小节",
  head: [["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }]],
  srcExclude: ["**/README.md"],
  cleanUrls: false,
  metaChunk: true,
  markdown: {
    lineNumbers: true,
    image: { lazyLoading: true },
  },
  themeConfig: {
    logo: "/logo.svg",
    outline: { level: [2, 3], label: "本页目录" },
    nav: [
      { text: "首页", link: "/" },
      {
        text: "课程",
        items: [
          {
            text: "语言基础",
            items: [
              { text: "Python", link: "/Python/00-总目录" },
              { text: "JavaScript", link: "/JavaScript/00-总目录" },
              { text: "TypeScript", link: "/TypeScript/00-总目录" },
              { text: "Java", link: "/Java/00-总目录" },
              { text: "C#", link: "/CSharp/00-总目录" },
              { text: "C++", link: "/CPlusPlus/00-总目录" },
              { text: "C", link: "/C/00-总目录" },
              { text: "Go", link: "/Go/00-总目录" },
              { text: "Rust", link: "/Rust/00-总目录" },
              { text: "Kotlin", link: "/Kotlin/00-总目录" },
              { text: "Swift", link: "/Swift/00-总目录" },
              { text: "PHP", link: "/PHP/00-总目录" },
            ],
          },
          {
            text: "Web 与数据",
            items: [
              { text: "HTML 与 CSS", link: "/HTML与CSS/00-总目录" },
              { text: "SQL 数据库", link: "/SQL数据库/00-总目录" },
            ],
          },
          {
            text: "计算机基础与工具",
            items: [
              { text: "数据结构与算法", link: "/数据结构与算法/00-总目录" },
              { text: "Linux 与 Shell", link: "/Linux与Shell/00-总目录" },
              { text: "Git 与版本控制", link: "/Git与版本控制/00-总目录" },
            ],
          },
        ],
      },
      { text: "总索引", link: "/00-总索引" },
      { text: "GitHub", link: "https://github.com/ctxcode/coding-wiki" },
    ],
    sidebar,
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索", buttonAriaLabel: "搜索课程、小节" },
          modal: {
            noResultsText: "没有找到结果",
            resetButtonTitle: "清除",
            displayDetails: "展开详情",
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
