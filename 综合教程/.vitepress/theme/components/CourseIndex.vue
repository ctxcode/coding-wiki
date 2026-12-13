<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import { sidebarOf, withExt, useGo } from "../composables/usePageInfo";

const props = defineProps<{ course: string }>();
const { theme } = useData();
const go = useGo();

interface Chapter {
  num: number;
  label: string;
  title: string;
  count: number;
  href: string;
}

const data = computed(() => {
  const items = sidebarOf(theme.value, props.course);
  const chapters: Chapter[] = [];
  const extras: { title: string; href: string }[] = [];

  for (const it of items) {
    if (it.items && it.items.length) {
      const m = it.text.match(/^第(\d+)章\s*(.*)$/);
      const link = it.items[0]?.link ?? "";
      if (!m || !link) continue;
      chapters.push({
        num: Number(m[1]),
        label: m[1].padStart(2, "0"),
        title: m[2],
        count: it.items.filter((x) => x.link && !/\/00-目录$/.test(x.link)).length,
        href: withExt(link),
      });
    } else if (it.link && !/\/00-总目录$/.test(it.link)) {
      extras.push({ title: it.text, href: withExt(it.link) });
    }
  }

  const total = chapters.reduce((s, c) => s + c.count, 0);
  const bands =
    chapters.length >= 9
      ? [
          { label: "入门 · 打基础", from: 0, to: 5 },
          { label: "进阶 · 独立写程序", from: 5, to: 10 },
          { label: "实战 · 工程与工具", from: 10, to: Infinity },
        ]
      : [{ label: "全部章节", from: 0, to: Infinity }];

  const groups = bands
    .map((b) => ({
      label: b.label,
      items: chapters.filter((c) => c.num > b.from && c.num <= b.to),
    }))
    .filter((g) => g.items.length);

  return {
    groups,
    chapterCount: chapters.length,
    sectionCount: total,
    extras,
  };
});
</script>

<template>
  <div class="ci">
    <div class="ci-overview">
      <div class="ci-stat"><b>{{ data.chapterCount }}</b><span>章</span></div>
      <div class="ci-stat"><b>{{ data.sectionCount }}</b><span>小节</span></div>
      <div class="ci-stat" v-if="data.extras.length">
        <b>{{ data.extras.length }}</b><span>阶段项目</span>
      </div>
    </div>

    <section v-for="g in data.groups" :key="g.label" class="ci-group">
      <h3 class="ci-group-title">{{ g.label }}</h3>
      <div class="ci-grid">
        <a
          v-for="c in g.items"
          :key="c.href"
          class="ci-card"
          :href="c.href"
          @click="go($event, c.href)"
        >
          <span class="ci-num">{{ c.label }}</span>
          <span class="ci-body">
            <span class="ci-title">{{ c.title }}</span>
            <span class="ci-meta">{{ c.count }} 节</span>
          </span>
        </a>
      </div>
    </section>

    <div v-if="data.extras.length" class="ci-extras">
      <a
        v-for="e in data.extras"
        :key="e.href"
        class="ci-extra"
        :href="e.href"
        @click="go($event, e.href)"
      >
        {{ e.title }} →
      </a>
    </div>
  </div>
</template>

<style scoped>
.ci-overview {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
  padding: 18px 20px;
  margin: 20px 0 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.ci-stat {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.ci-stat b {
  font-size: 24px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  letter-spacing: -0.02em;
}

.ci-stat span {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.ci-group + .ci-group {
  margin-top: 32px;
}

.ci-group-title {
  margin: 0 0 12px;
  padding: 0;
  border-top: none;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  letter-spacing: 0.04em;
}

.ci-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 10px;
}

.ci-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  color: inherit;
  font-weight: 400;
  text-decoration: none;
  transition: border-color 0.2s, transform 0.2s, background 0.2s;
}

.ci-card:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-soft);
  transform: translateY(-2px);
}

.ci-num {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.ci-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.ci-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.ci-meta {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.ci-extras {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 32px;
}

.ci-extra {
  padding: 10px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
}

.ci-extra:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
}
</style>
