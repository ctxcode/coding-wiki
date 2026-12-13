#!/usr/bin/env node
// 把各课程的「总目录」与各章「00-目录」重写为组件调用页，
// 由主题里的 CourseIndex / ChapterIndex 组件在运行时读取 sidebar 渲染。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docs = path.join(root, "综合教程");

const NAME_MAP = { CSharp: "C#", CPlusPlus: "C++" };

const courses = fs
  .readdirSync(docs, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== ".vitepress")
  .map((d) => d.name)
  .sort();

let coursePages = 0;
let chapterPages = 0;

for (const course of courses) {
  const dir = path.join(docs, course);

  // 课程总目录
  const courseIndex = path.join(dir, "00-总目录.md");
  if (fs.existsSync(courseIndex)) {
    const old = fs.readFileSync(courseIndex, "utf-8");
    const h1 = (old.match(/^#\s+(.+)$/m) || [])[1] || `${NAME_MAP[course] ?? course} 教程`;
    fs.writeFileSync(
      courseIndex,
      `# ${h1}

按小节拆分，每节一个文件；建议按顺序阅读，每章结束做练习。

<CourseIndex course="${course}" />
`,
      "utf-8"
    );
    coursePages++;
  }

  // 各章目录
  const chapters = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith("第"))
    .map((d) => d.name);

  for (const chapter of chapters) {
    const file = path.join(dir, chapter, "00-目录.md");
    if (!fs.existsSync(file)) continue;
    const old = fs.readFileSync(file, "utf-8");
    const h1 = (old.match(/^#\s+(.+)$/m) || [])[1] || chapter;
    fs.writeFileSync(
      file,
      `# ${h1}

<ChapterIndex course="${course}" chapter="${chapter}" />
`,
      "utf-8"
    );
    chapterPages++;
  }
}

console.log(`rewritten: ${coursePages} course indexes, ${chapterPages} chapter indexes`);
