<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import { sidebarOf, withExt, useGo } from "../composables/usePageInfo";

const props = defineProps<{ course: string; chapter: string }>();
const { theme } = useData();
const go = useGo();

type Kind = "goal" | "lesson" | "case" | "practice" | "answer" | "summary";

const LABELS: Record<Kind, string> = {
  goal: "学习目标",
  lesson: "分节讲解",
  case: "实战小例",
  practice: "本章练习",
  answer: "参考答案",
  summary: "小结与预告",
};

function classify(text: string): Kind {
  if (/目标/.test(text)) return "goal";
  if (/练习|习题|作业/.test(text)) return "practice";
  if (/答案|解析/.test(text)) return "answer";
  if (/小结|总结|预告/.test(text)) return "summary";
  if (/实战|小例|项目/.test(text)) return "case";
  return "lesson";
}

interface Row {
  idx: string;
  title: string;
  href: string;
  kind: Kind;
}

const data = computed(() => {
  const self = `/${props.course}/${props.chapter}/00-目录`;
  const chapter = sidebarOf(theme.value, props.course).find(
    (i) => i.items?.[0]?.link === self
  );

  const rows: Row[] = (chapter?.items ?? [])
    .filter((i) => i.link && i.link !== self)
    .map((i) => {
      const m = i.text.match(/^(\d+)\.(\d+)\s*(.*)$/);
      const title = m ? m[3] : i.text;
      return {
        idx: m ? `${m[1]}.${m[2]}` : "",
        title,
        href: withExt(i.link!),
        kind: classify(title),
      };
    });

  // 按原始顺序把连续同类型的项归成一段，不打乱阅读顺序
  const groups: { kind: Kind; label: string; rows: Row[] }[] = [];
  for (const r of rows) {
    const last = groups[groups.length - 1];
    if (last && last.kind === r.kind) last.rows.push(r);
    else groups.push({ kind: r.kind, label: LABELS[r.kind], rows: [r] });
  }

  return { groups, total: rows.length, title: chapter?.text ?? "" };
});
</script>

<template>
  <div class="chi">
    <p class="chi-summary" v-if="data.total">共 {{ data.total }} 节 · 建议按顺序阅读，练习与答案放在章末。</p>

    <div v-for="(g, gi) in data.groups" :key="gi" class="chi-group">
      <div class="chi-label" :data-kind="g.kind">{{ g.label }}</div>
      <a
        v-for="r in g.rows"
        :key="r.href"
        class="chi-row"
        :data-kind="g.kind"
        :href="r.href"
        @click="go($event, r.href)"
      >
        <span class="chi-idx">{{ r.idx }}</span>
        <span class="chi-title">{{ r.title }}</span>
        <span class="chi-arrow">→</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.chi-summary {
  margin: 8px 0 20px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.chi-group + .chi-group {
  margin-top: 24px;
}

.chi-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.03em;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.chi-label[data-kind="practice"] {
  background: rgba(245, 158, 11, 0.14);
  color: #b7791f;
}

.chi-label[data-kind="answer"] {
  background: rgba(20, 184, 166, 0.14);
  color: #0f8f84;
}

.chi-label[data-kind="summary"] {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}

.chi-label[data-kind="case"] {
  background: rgba(139, 92, 246, 0.14);
  color: #7c4dff;
}

.chi-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  margin-bottom: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-weight: 400;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}

.chi-row:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-soft);
  transform: translateX(2px);
}

.chi-idx {
  flex: none;
  min-width: 34px;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-brand-1);
}

.chi-title {
  flex: 1;
  font-size: 15px;
  line-height: 1.5;
}

.chi-arrow {
  flex: none;
  font-size: 13px;
  color: var(--vp-c-text-3);
  opacity: 0;
  transition: opacity 0.2s;
}

.chi-row:hover .chi-arrow {
  opacity: 1;
}

.chi-row[data-kind="practice"] {
  border-left: 3px solid rgba(245, 158, 11, 0.6);
}

.chi-row[data-kind="answer"] {
  border-left: 3px solid rgba(20, 184, 166, 0.6);
}

.chi-row[data-kind="case"] {
  border-left: 3px solid rgba(139, 92, 246, 0.6);
}

.chi-row[data-kind="summary"] {
  border-left: 3px solid var(--vp-c-divider);
}
</style>
