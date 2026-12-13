<script setup lang="ts">
const courses = [
  { name: "Python", href: "/Python/00-总目录.html" },
  { name: "JavaScript", href: "/JavaScript/00-总目录.html" },
  { name: "Java", href: "/Java/00-总目录.html" },
  { name: "C++", href: "/CPlusPlus/00-总目录.html" },
  { name: "Go", href: "/Go/00-总目录.html" },
  { name: "Rust", href: "/Rust/00-总目录.html" },
];
</script>

<template>
  <div class="nf">
    <p class="nf-code">404</p>
    <h1 class="nf-title">没有找到这个页面</h1>
    <p class="nf-desc">
      链接可能拼写有误，或者这个页面已经按「每节一个文件」的体例拆分到了新的位置。
    </p>
    <div class="nf-actions">
      <a class="nf-btn nf-primary" href="/">返回首页</a>
      <a class="nf-btn" href="/00-总索引.html">浏览总索引</a>
    </div>
    <div class="nf-courses">
      <a v-for="c in courses" :key="c.href" :href="c.href">{{ c.name }}</a>
    </div>
  </div>
</template>

<style scoped>
.nf {
  max-width: 640px;
  margin: 0 auto;
  padding: 80px 24px;
  text-align: center;
}

.nf-code {
  margin: 0;
  font-size: 72px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  background: linear-gradient(120deg, #2f6fed, #14b8a6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nf-title {
  margin: 16px 0 10px;
  padding: 0;
  border: none;
  font-size: 22px;
  font-weight: 600;
}

.nf-desc {
  margin: 0 0 28px;
  font-size: 14px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.nf-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.nf-btn {
  padding: 10px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
}

.nf-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.nf-primary {
  border-color: transparent;
  background: var(--vp-c-brand-1);
  color: #fff;
}

.nf-primary:hover {
  background: var(--vp-c-brand-2);
}

.nf-courses {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 36px;
}

.nf-courses a {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  text-decoration: none;
}

.nf-courses a:hover {
  background: var(--vp-c-brand-1);
  color: #fff;
}
</style>
