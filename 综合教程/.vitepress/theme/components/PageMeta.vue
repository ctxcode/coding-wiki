<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from "vue";
import { useRoute } from "vitepress";
import { usePageInfo, useGo } from "../composables/usePageInfo";

const info = usePageInfo();
const go = useGo();
const route = useRoute();
const minutes = ref(0);

function measure() {
  const el = document.querySelector(".vp-doc");
  if (!el) return;
  const text = (el as HTMLElement).innerText.replace(/\s+/g, "");
  minutes.value = Math.max(1, Math.round(text.length / 420));
}

onMounted(() => nextTick(measure));
watch(
  () => route.path,
  () => {
    minutes.value = 0;
    setTimeout(measure, 80);
  }
);
</script>

<template>
  <div v-if="info" class="pm">
    <a
      class="pm-course"
      :href="info.courseLink"
      @click="go($event, info.courseLink)"
    >{{ info.courseTitle }}</a>
    <span class="pm-sep">›</span>
    <a
      class="pm-chapter"
      :href="info.chapterLink"
      @click="go($event, info.chapterLink)"
    >{{ info.chapterTitle }}</a>
    <template v-if="info.sectionTitle">
      <span class="pm-sep">›</span>
      <span class="pm-section">{{ info.sectionTitle }}</span>
    </template>
    <span class="pm-tail">
      <span v-if="info.sectionIndex > 0" class="pm-pos">
        第 {{ info.sectionIndex }} / {{ info.sectionTotal }} 节
      </span>
      <span v-if="minutes" class="pm-time">约 {{ minutes }} 分钟</span>
    </span>
  </div>
</template>

<style scoped>
.pm {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 20px;
  padding: 8px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  line-height: 1.6;
}

.pm-course,
.pm-chapter,
.pm-section {
  text-decoration: none;
}

.pm-course {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.pm-chapter {
  color: var(--vp-c-text-2);
}

.pm-chapter:hover {
  color: var(--vp-c-brand-1);
}

.pm-section {
  color: var(--vp-c-text-1);
  font-weight: 500;
}

.pm-sep {
  color: var(--vp-c-text-3);
}

.pm-tail {
  display: flex;
  gap: 12px;
  margin-left: auto;
  padding-left: 8px;
  font-size: 12px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}
</style>
