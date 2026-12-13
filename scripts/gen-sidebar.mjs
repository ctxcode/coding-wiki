#!/usr/bin/env node
// 扫描 综合教程/ 目录，生成 VitePress 侧边栏配置
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docs = path.join(root, "综合教程");
const out = path.join(docs, ".vitepress", "sidebar.mjs");

const isMd = (f) => f.endsWith(".md");
const sortKey = (s) => s.replace(/^(\d+)\.0(\d)/, "$1.$2");

const clean = (name) =>
  name
    .replace(/\.md$/, "")
    .replace(/^(\d+)\.0(\d)/, "$1.$2")
    .replace(/^\d{2}-/, "")
    .replace(/-/g, " ")
    .trim();

const chaptersOf = (courseDir, course) => {
  const dirs = fs
    .readdirSync(courseDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith("第"))
    .map((d) => d.name)
    .sort();
  return dirs.map((d) => {
    const files = fs
      .readdirSync(path.join(courseDir, d))
      .filter((f) => isMd(f) && f !== "00-目录.md")
      .sort();
    return {
      text: d.replace(/^第(\d+)章-/, "第$1章 ").replace(/-/g, " "),
      collapsed: true,
      items: [
        { text: "本章目录", link: `/${course}/${d}/00-目录` },
        ...files.map((f) => ({
          text: clean(sortKey(f)),
          link: `/${course}/${d}/${f.replace(/\.md$/, "")}`,
        })),
      ],
    };
  });
};

const courses = fs
  .readdirSync(docs, { withFileTypes: true })
  .filter(
    (d) =>
      d.isDirectory() && d.name !== ".vitepress" && d.name !== "public"
  )
  .map((d) => d.name)
  .sort();

const sidebar = {};
for (const c of courses) {
  const dir = path.join(docs, c);
  const items = chaptersOf(dir, c);
  if (fs.existsSync(path.join(dir, "阶段项目.md"))) {
    items.push({ text: "阶段项目", link: `/${c}/阶段项目` });
  }
  sidebar[`/${c}/`] = [{ text: `${c} 教程`, items: [{ text: "总目录", link: `/${c}/00-总目录` }, ...items] }];
}

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(
  out,
  `// 自动生成，请勿手改\nexport default ${JSON.stringify(sidebar, null, 2)};\n`,
  "utf-8"
);
console.log(`sidebar generated: ${courses.length} courses`);
