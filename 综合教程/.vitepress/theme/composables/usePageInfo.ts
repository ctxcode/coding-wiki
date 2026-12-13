import { computed } from "vue";
import { useData, useRouter } from "vitepress";

export interface SidebarItem {
  text: string;
  link?: string;
  items?: SidebarItem[];
}

export interface PageInfo {
  course: string;
  courseTitle: string;
  courseLink: string;
  chapterDir: string;
  chapterTitle: string;
  chapterLink: string;
  sectionTitle: string;
  sectionIndex: number;
  sectionTotal: number;
  isChapterIndex: boolean;
}

const NAME_MAP: Record<string, string> = {
  CSharp: "C#",
  CPlusPlus: "C++",
  HTML与CSS: "HTML 与 CSS",
  SQL数据库: "SQL 数据库",
  数据结构与算法: "数据结构与算法",
  Linux与Shell: "Linux 与 Shell",
  Git与版本控制: "Git 与版本控制",
};

export function courseDisplayName(dir: string): string {
  return NAME_MAP[dir] ?? dir;
}

/** 站内链接补全 .html（本站 cleanUrls 为 false） */
export function withExt(link: string): string {
  if (/^https?:\/\//.test(link)) return link;
  return /\.html$/.test(link) ? link : `${link.replace(/\.md$/, "")}.html`;
}

/** 取某门课程在 sidebar 中的顶层条目（总目录 + 各章 + 阶段项目） */
export function sidebarOf(theme: unknown, course: string): SidebarItem[] {
  const map = (theme as { sidebar?: Record<string, SidebarItem[]> } | null)?.sidebar;
  return map?.[`/${course}/`]?.[0]?.items ?? [];
}

/** 章节组内部的真实小节（去掉「本章目录」自身） */
export function sectionsOf(items: SidebarItem[], course: string, chapterDir: string) {
  const self = `/${course}/${chapterDir}/00-目录`;
  return items.filter((i) => i.link && i.link !== self);
}

export function usePageInfo() {
  const { page, theme } = useData();

  return computed<PageInfo | null>(() => {
    const rel = (page.value.relativePath ?? "").replace(/\.md$/, "");
    const seg = rel.split("/");
    if (seg.length !== 3) return null;

    const [course, chapterDir, file] = seg;
    // 只处理已拆分到章目录下的页面
    if (!chapterDir.startsWith("第")) return null;

    const target = `/${course}/${chapterDir}/${file}`;
    const chapters = sidebarOf(theme.value, course).filter((i) => i.items);

    for (const ch of chapters) {
      const items = ch.items ?? [];
      const hit = items.find((i) => i.link === target);
      if (!hit) continue;

      const sections = sectionsOf(items, course, chapterDir);
      return {
        course,
        courseTitle: courseDisplayName(course),
        courseLink: withExt(`/${course}/00-总目录`),
        chapterDir,
        chapterTitle: ch.text,
        chapterLink: withExt(`/${course}/${chapterDir}/00-目录`),
        sectionTitle: file === "00-目录" ? "" : hit.text,
        sectionIndex: sections.findIndex((i) => i.link === target) + 1,
        sectionTotal: sections.length,
        isChapterIndex: file === "00-目录",
      };
    }
    return null;
  });
}

/** 站内跳转：按住修饰键或中键时交给浏览器 */
export function useGo() {
  const router = useRouter();
  return (e: MouseEvent, href: string) => {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    router.go(href);
  };
}
