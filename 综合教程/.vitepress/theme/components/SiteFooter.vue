<template>
  <footer class="site-footer">
    <div class="sf-inner">
      <p class="sf-line">
        Coding Wiki · 渐进式中文编程教程
      </p>
      <p class="sf-line sf-dim">
        内容以
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a>
        许可发布，转载请注明出处。
      </p>
      <p class="sf-line sf-links">
        <a href="https://github.com/ctxcode/coding-wiki" target="_blank" rel="noreferrer">GitHub 仓库</a>
        <span>·</span>
        <a href="/00-总索引.html">课程总索引</a>
        <span>·</span>
        <a href="https://github.com/ctxcode/coding-wiki/issues" target="_blank" rel="noreferrer">反馈问题</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 48px;
  padding: 28px 24px 40px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.sf-inner {
  max-width: 1140px;
  margin: 0 auto;
  text-align: center;
}

.sf-line {
  margin: 0 0 6px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.sf-dim {
  color: var(--vp-c-text-3);
}

.sf-links {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}

.sf-links span {
  color: var(--vp-c-text-3);
}

.site-footer a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.site-footer a:hover {
  text-decoration: underline;
}
</style>
