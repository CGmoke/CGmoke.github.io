import { a as createComponent, m as maybeRenderHead, b as renderTemplate, c as createAstro, d as addAttribute, r as renderComponent, e as renderHead, f as renderSlot } from './astro/server_B3_TUemF.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                                            */

const $$ToggleTheme = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<button id="theme-toggle-btn" class="relative h-9 w-9 rounded-lg bg-white/50 dark:bg-black/30 hover:bg-white/70 dark:hover:bg-black/50 transition-all duration-300 flex items-center justify-center border border-white/20 dark:border-white/10 shadow-sm hover:shadow-md group" aria-label="切换主题" title="切换主题" data-astro-cid-cp4oi4cm> <span class="sun-icon absolute transition-all duration-300 text-yellow-500 group-hover:rotate-180" data-astro-cid-cp4oi4cm> <i class="iconfont icon-sun text-lg" data-astro-cid-cp4oi4cm></i> </span> <span class="moon-icon absolute transition-all duration-300 text-blue-300 group-hover:-rotate-12" data-astro-cid-cp4oi4cm> <i class="iconfont icon-moon text-lg" data-astro-cid-cp4oi4cm></i> </span> </button>  `;
}, "/home/moke/blog/src/components/ToggleTheme.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$ProviderTheme = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["<script>\n  (function() {\n    function getTheme() {\n      const storedTheme = typeof localStorage !== 'undefined' && localStorage.getItem('theme')\n      if (storedTheme) return storedTheme\n      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'\n    }\n\n    function setTheme(newTheme) {\n      const html = document.documentElement\n      const isDark = newTheme === 'dark'\n      html.classList.toggle('dark', isDark)\n      if (typeof localStorage !== 'undefined') {\n        localStorage.setItem('theme', newTheme)\n      }\n    }\n\n    window.__setTheme = setTheme\n    window.__getTheme = getTheme\n\n    setTheme(getTheme())\n    document.addEventListener('astro:after-swap', () => setTheme(getTheme()))\n\n    document.addEventListener('theme-change', (e) => {\n      setTheme(e.detail.theme)\n    })\n  })()\n<\/script>"])));
}, "/home/moke/blog/src/components/ProviderTheme.astro", void 0);

const $$FixedText = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate``;
}, "/home/moke/blog/src/components/FixedText.astro", void 0);

const $$StarryBackground = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<canvas id="starry-canvas"></canvas>  `;
}, "/home/moke/blog/src/components/StarryBackground.astro", void 0);

const $$Astro$2 = createAstro("https://CGmoke.github.io");
const $$ViewTransitions = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$ViewTransitions;
  const { fallback = "animate" } = Astro2.props;
  return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>`;
}, "/home/moke/blog/node_modules/astro/components/ViewTransitions.astro", void 0);

const $$Astro$1 = createAstro("https://CGmoke.github.io");
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  return renderTemplate`<html lang="zh-CN" class="scroll-smooth"> <head><meta charset="utf-8"><meta name="description" content="沧歌的博客 —— 记录学习、生活与思考的个人博客"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#dedede" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0a0a0f" media="(prefers-color-scheme: dark)"><meta name="generator"${addAttribute(Astro2.generator, "content")}><link rel="preconnect" href="https://avatars.githubusercontent.com" crossorigin><link rel="preconnect" href="https://at.alicdn.com" crossorigin><title>${Astro2.props.title}</title><meta property="og:site_name"${addAttribute("\u6CA7\u6B4C\u7684\u535A\u5BA2", "content")}><meta property="og:title"${addAttribute(Astro2.props.title, "content")}><meta property="og:url"${addAttribute(new URL(Astro2.url.pathname, Astro2.site), "content")}><meta property="og:image"${addAttribute(Astro2.props.ogImage || new URL("/ogImage.jpg", Astro2.site), "content")}><meta property="og:description"${addAttribute(Astro2.props.ogDescription || "\u6CA7\u6B4C\u7684\u535A\u5BA2 \u2014\u2014 \u8BB0\u5F55\u5B66\u4E60\u3001\u751F\u6D3B\u4E0E\u601D\u8003\u3002", "content")}><meta property="og:type"${addAttribute(Astro2.props.ogType || "website", "content")}>${renderComponent($$result, "ProviderTheme", $$ProviderTheme, {})}${renderComponent($$result, "ViewTransitions", $$ViewTransitions, {})}${renderHead()}</head> <body class="bg-snowfallWhite text-stone-950 dark:bg-[#0a0a0f] dark:text-snowfallWhite w-full h-full transition-colors duration-500"> ${renderComponent($$result, "StarryBackground", $$StarryBackground, {})} ${renderSlot($$result, $$slots["default"])} ${renderComponent($$result, "FixedText", $$FixedText, {})} <button id="back-to-top" aria-label="返回顶部" class="back-to-top" type="button"> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M18 15l-6-6-6 6"></path> </svg> </button>  </body></html>`;
}, "/home/moke/blog/src/layouts/BaseLayout.astro", void 0);

const config = {
  title: `沧歌的博客`,
  name: `沧歌`,
  since: "2026",
  signature: "行而不辍，未来可期",
  roadmap: [
    {
      title: "ROS2 Nav2 导航实战系列",
      description: "系统整理 Nav2 导航栈教程，覆盖成本地图、行为树、路径规划与避障实战。",
      status: "doing",
      progress: 60,
      date: "2026 Q3",
      tags: ["ROS2", "Nav2", "机器人"]
    },
    {
      title: "博客体验持续优化",
      description: "重构首页布局、优化移动端体验，规划评论系统与文章统计增强。",
      status: "doing",
      progress: 45,
      date: "2026 Q3",
      tags: ["Astro", "TailwindCSS"]
    },
    {
      title: "MoveIt2 机械臂教程系列",
      description: "从运动学基础到 MoveIt2 实战规划，输出机械臂入门与进阶内容。",
      status: "todo",
      date: "2026 Q4",
      tags: ["ROS2", "MoveIt2"]
    },
    {
      title: "Gazebo 仿真专题",
      description: "整理 Gazebo 仿真环境搭建与传感器仿真的实践经验。",
      status: "todo",
      date: "2027 Q1",
      tags: ["Gazebo", "仿真"]
    },
    {
      title: "博客上线 & 主题搭建",
      description: "基于 Astro + Vue3 完成个人博客搭建，支持 RSS、全文搜索与暗色主题。",
      status: "done",
      date: "2026",
      tags: ["Astro", "Vue3"]
    },
    {
      title: "ROS2 入门系列文章",
      description: "完成 ROS2 核心概念与通信机制系列的撰写与发布。",
      status: "done",
      date: "2026",
      tags: ["ROS2"]
    }
  ],
  navs: [
    {
      title: "主页",
      url: "/",
      icon: "🏠"
    },
    {
      title: "文章归档",
      url: "/article",
      icon: "📚"
    },
    {
      title: "订阅中心",
      url: "/subscribe",
      icon: "📡"
    },
    {
      title: "关于我",
      url: "/aboutme",
      icon: "👤"
    }
  ]};

const $$Astro = createAstro("https://CGmoke.github.io");
const $$Home = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Home;
  let avatar = "https://avatars.githubusercontent.com/u/202474769?v=4";
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": Astro2.props.title ? `${Astro2.props.title} | ${config.title}` : config.title }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="relative min-h-screen w-full"> <div class="flex w-full"> <aside id="sidebar-desktop" class="hidden lg:flex lg:flex-col fixed top-0 left-0 h-screen w-80 px-8 py-12 overflow-y-auto z-30"> <div class="flex flex-col gap-5 items-center w-full"> <div class="relative group"> <img class="w-28 h-28 rounded-full border-4 border-white/20 dark:border-white/10 shadow-lg transition-transform duration-300 group-hover:scale-105"${addAttribute(avatar, "src")} alt="头像" width="112" height="112" decoding="async"> <div class="absolute -bottom-1 -right-1"> ${renderComponent($$result2, "ToggleTheme", $$ToggleTheme, {})} </div> </div> <div class="mediate w-full text-center" data-pagefind-ignore> <p class="font-bold text-2xl defaultColor">${config.name}</p> <div class="text-gray-500 dark:text-gray-400 text-sm font-light my-2"> <p class="italic">「 ${config.signature} 」</p> </div> </div> <nav class="flex flex-col gap-1.5 w-full nav-webfont" data-pagefind-ignore> ${config.navs.map((nav) => {
    const { pathname } = Astro2.url;
    const trimmedPathname = pathname === "/" ? pathname : pathname.replace(/\/$/, "");
    const isActive = trimmedPathname === nav.url;
    return renderTemplate`<a${addAttribute(nav.url, "href")}${addAttribute(isActive ? "active" : "", "class:list")}${addAttribute(nav.url.startsWith("http") ? "noopener" : void 0, "rel")}> <span class="nav-icon">${nav.icon}</span> <span class="nav-label">${nav.title}</span> </a>`;
  })} </nav> <div class="text-slate-500 dark:text-slate-400 text-xs mediate text-center mt-2" data-pagefind-ignore> <p class="mb-1">✨ Blog since ${config.since}</p> <p>Made with ❤️ by Astro</p> </div> </div> </aside> <div id="mobile-navbar" class="fixed top-0 left-0 w-full z-40 lg:hidden"> <div class="toggle bg-frostedGlass/90 dark:bg-markerShadow/90 backdrop-blur-md header-navbar" data-pagefind-ignore> <div class="toggle-menu" id="toggle"> <i class="iconfont icon-menu"></i> </div> <div class="header-slogan" data-pagefind-ignore>${config.title}</div> <div class="toggle-menu pr-2"> ${renderComponent($$result2, "ToggleTheme", $$ToggleTheme, {})} </div> </div> </div> <aside id="sidebar-mobile" class="fixed top-0 left-0 h-full w-3/4 max-w-sm z-50 lg:hidden -translate-x-full transition-transform duration-300 mobile-menu"> <div class="h-full w-full bg-slate-900/95 dark:bg-slate-900/95 backdrop-blur-lg overflow-y-auto"> <div class="flex flex-col gap-5 items-start p-8 pt-20"> <div class="flex items-center gap-4 w-full"> <div class="relative flex-shrink-0"> <img class="w-16 h-16 rounded-full border-2 border-white/20 dark:border-white/10 shadow-lg"${addAttribute(avatar, "src")} alt="头像"> </div> <div class="text-left flex-1 min-w-0"> <p class="font-bold text-xl font-name text-white">${config.name}</p> <div class="text-gray-400 text-sm font-light truncate"> <p class="italic">「 ${config.signature} 」</p> </div> </div> </div> <nav class="flex flex-wrap gap-3 w-full nav-webfont justify-start" data-pagefind-ignore> ${config.navs.map((nav) => {
    const { pathname } = Astro2.url;
    const trimmedPathname = pathname === "/" ? pathname : pathname.replace(/\/$/, "");
    const isActive = trimmedPathname === nav.url;
    return renderTemplate`<a${addAttribute(nav.url, "href")}${addAttribute(isActive ? "active" : "", "class:list")}${addAttribute(isActive ? "page" : void 0, "aria-current")}${addAttribute(nav.url.startsWith("http") ? "noopener" : void 0, "rel")}> <span class="nav-icon">${nav.icon}</span> <span class="nav-label">${nav.title}</span> </a>`;
  })} </nav> <div class="text-slate-400 text-xs mediate text-left mt-2" data-pagefind-ignore>
Blog since ${config.since} </div> </div> </div> </aside> <div id="sidebar-mask" class="fixed inset-0 z-40 bg-black/40 hidden lg:hidden backdrop-blur-sm"></div> <div class="flex-1 min-w-0 w-full lg:ml-80 flex justify-center"> <main class="w-auto max-w-6xl min-w-0"> <div class="px-4 lg:px-8 pt-20 lg:pt-28 pb-16 lg:pb-28 relative"> ${renderSlot($$result2, $$slots["default"])} </div> </main> <aside class="hidden xl:block w-64 shrink-0 sticky top-0 h-screen z-20 pl-1 pr-2 pt-28 overflow-y-auto desktop-only"> <div class="anchor catalogue w-full"> ${renderSlot($$result2, $$slots["catalogue"])} </div> </aside> </div> </div> </div> ` })} `;
}, "/home/moke/blog/src/layouts/Home.astro", void 0);

export { $$Home as $, $$BaseLayout as a, config as c };
