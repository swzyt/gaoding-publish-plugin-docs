import { defineConfig } from 'vitepress';

export default defineConfig({
  title: '稿定创作者助手',
  description: '作品管理、流量统计和激励数据使用指南',
  lang: 'zh-CN',
  base: '/gaoding-publish-plugin-docs/',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '开始使用', link: '/guide/getting-started' },
      { text: '功能介绍', link: '/guide/works' },
    ],
    sidebar: [
      {
        text: '使用指南',
        items: [
          { text: '安装与开始使用', link: '/guide/getting-started' },
          { text: '作品助手', link: '/guide/works' },
          { text: '浏览与下载统计', link: '/guide/traffic' },
          { text: '激励中心', link: '/guide/rewards' },
          { text: '常见问题', link: '/guide/faq' },
        ],
      },
    ],
    outline: { label: '本页内容' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '更新于' },
    search: { provider: 'local' },
    footer: { message: '稿定创作者助手使用指南' },
  },
});
