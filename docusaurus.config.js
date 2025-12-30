// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  // ======================
  // 站点基础信息（中文）
  // ======================
  title: '回归算法展示平台',
  tagline: '团队介绍与算法方法库',
  favicon: 'img/favicon.ico',

  url: 'https://your-site.vercel.app', // Vercel 域名，部署后可改
  baseUrl: '/',

  // ======================
  // 断链策略（开发期严格，部署期也安全）
  // ======================
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  // ======================
  // 全中文站点设置
  // ======================
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // ======================
  // 核心：Classic preset
  // ======================
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/', // 打开网站就是文档
        },

        // 🔴 关键：彻底关闭 Blog
        blog: false,

        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  // ======================
  // 主题与导航配置
  // ======================
  themeConfig: {
    navbar: {
      title: '回归算法展示平台',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'teamSidebar',
          label: '团队介绍',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'algorithmSidebar',
          label: '算法库',
          position: 'left',
        },
      ],
    },

    // 👉 页脚也极简化，避免隐藏雷区
    footer: {
      style: 'dark',
      copyright: `© ${new Date().getFullYear()} 回归算法展示平台`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
