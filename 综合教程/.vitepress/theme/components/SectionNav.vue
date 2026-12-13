<script setup lang="ts">
import { usePageInfo, useGo } from "../composables/usePageInfo";

const info = usePageInfo();
const go = useGo();
</script>

<template>
  <div v-if="info && !info.isChapterIndex" class="sn">
    <div class="sn-text">
      本节属于
      <strong>{{ info.courseTitle }}</strong>
      ›
      <a :href="info.chapterLink" @click="go($event, info.chapterLink)">{{
        info.chapterTitle
      }}</a>
    </div>
    <div class="sn-links">
      <a :href="info.chapterLink" @click="go($event, info.chapterLink)">本章目录</a>
      <a :href="info.courseLink" @click="go($event, info.courseLink)">
        {{ info.courseTitle }} 总目录
      </a>
      <a
        href="https://github.com/ctxcode/coding-wiki/issues"
        target="_blank"
        rel="noreferrer"
        >报告错误</a
      >
    </div>
  </div>
</template>

<style scoped>
.sn {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 40px 0 8px;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-divider);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.sn-text strong {
  margin: 0 2px;
  color: var(--vp-c-text-1);
}

.sn-text a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.sn-text a:hover {
  color: var(--vp-c-brand-1);
}

.sn-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-left: auto;
}

.sn-links a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: none;
}

.sn-links a:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .sn-links {
    margin-left: 0;
  }
}
</style>
