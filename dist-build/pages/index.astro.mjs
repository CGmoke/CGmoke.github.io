/* empty css                                   */
import { c as createAstro, a as createComponent, m as maybeRenderHead, r as renderComponent, b as renderTemplate, d as addAttribute } from '../chunks/astro/server_B3_TUemF.mjs';
import 'kleur/colors';
import { c as config, $ as $$Home } from '../chunks/Home_BxowLsTR.mjs';
import { $ as $$ArticleList, a as $$MobileArticleList } from '../chunks/MobileArticleList_DLLsG6Zw.mjs';
import 'clsx';
/* empty css                                 */
import fs from 'fs';
import fg from 'fast-glob';
import matter from 'gray-matter';
import _axios from 'axios';
import Agent, { HttpsAgent } from 'agentkeepalive';
export { renderers } from '../renderers.mjs';

const $$Astro$1 = createAstro("https://CGmoke.github.io");
const $$Recent = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Recent;
  const codingPosts = await Astro2.glob(/* #__PURE__ */ Object.assign({"../pages/coding/BLOG_ASTRO_OUTDIR_VERIFY.md": () => import('../chunks/BLOG_ASTRO_OUTDIR_VERIFY_Dmam3urc.mjs').then(n => n._),"../pages/coding/BLOG_DF_DU_DOCKER.md": () => import('../chunks/BLOG_DF_DU_DOCKER_CslRVCMT.mjs').then(n => n._),"../pages/coding/BLOG_ISAACSIM_CONTACT.md": () => import('../chunks/BLOG_ISAACSIM_CONTACT_-V62lh_r.mjs').then(n => n._),"../pages/coding/BLOG_OPENCV_MOT.md": () => import('../chunks/BLOG_OPENCV_MOT_DJTxVv8q.mjs').then(n => n._),"../pages/coding/BLOG_RAGU_VLA.md": () => import('../chunks/BLOG_RAGU_VLA_DIh1YisS.mjs').then(n => n._),"../pages/coding/BLOG_YOLO_CLASS_CONTRACT.md": () => import('../chunks/BLOG_YOLO_CLASS_CONTRACT_Be62MKhz.mjs').then(n => n._),"../pages/coding/Label Studio 数据标注完整教程.md": () => import('../chunks/Label Studio 数据标注完整教程_DrSjg2So.mjs').then(n => n._),"../pages/coding/MicroROS-V2环境配置实践.md": () => import('../chunks/MicroROS-V2环境配置实践_tGVuELdx.mjs').then(n => n._),"../pages/coding/Python算法刷题全攻略.md": () => import('../chunks/Python算法刷题全攻略_BHgw6glU.mjs').then(n => n._),"../pages/coding/linux-study-notes.md": () => import('../chunks/linux-study-notes_yuy8Wtm6.mjs').then(n => n._),"../pages/coding/天轶2.5迎宾机器人开发实录.md": () => import('../chunks/天轶2.5迎宾机器人开发实录_B6nTXyE8.mjs').then(n => n._)}), () => "../pages/coding/*.md");
  let blogPosts = [];
  try {
    blogPosts = await Astro2.glob(/* #__PURE__ */ Object.assign({}), () => "../pages/blog/*.md");
  } catch {
    blogPosts = [];
  }
  let reship = [];
  try {
    reship = await Astro2.glob(/* #__PURE__ */ Object.assign({}), () => "../pages/reship/*.md");
  } catch {
    reship = [];
  }
  const posts = [...codingPosts, ...blogPosts, ...reship];
  posts.sort((a, b) => {
    return new Date(b.frontmatter.date) - new Date(a.frontmatter.date);
  });
  return renderTemplate`${maybeRenderHead()}<div class="desktop"> ${renderComponent($$result, "ArticleList", $$ArticleList, { "posts": posts })} </div> <div class="mobile"> ${renderComponent($$result, "MobileArticleList", $$MobileArticleList, { "posts": posts })} </div>`;
}, "/home/moke/blog/src/components/Recent.astro", void 0);

const $$Roadmap = createComponent(($$result, $$props, $$slots) => {
  const statusMeta = {
    doing: {
      label: "\u8FDB\u884C\u4E2D",
      icon: "\u{1F680}",
      badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25",
      accent: "bg-blue-500",
      bar: "bg-gradient-to-r from-blue-500 to-cyan-400",
      text: "text-blue-600 dark:text-blue-400",
      dot: "bg-blue-500"
    },
    todo: {
      label: "\u89C4\u5212\u4E2D",
      icon: "\u{1F4C5}",
      badge: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25",
      accent: "bg-purple-500",
      bar: "bg-gradient-to-r from-purple-500 to-pink-400",
      text: "text-purple-600 dark:text-purple-400",
      dot: "bg-purple-500"
    },
    done: {
      label: "\u5DF2\u5B8C\u6210",
      icon: "\u2705",
      badge: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/25",
      accent: "bg-green-500",
      bar: "bg-green-500",
      text: "text-green-600 dark:text-green-400",
      dot: "bg-green-500"
    }
  };
  const statusOrder = ["doing", "todo", "done"];
  const items = [...config.roadmap].sort(
    (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status)
  );
  const groups = statusOrder.map((status) => ({
    status,
    meta: statusMeta[status],
    items: items.filter((item) => item.status === status)
  }));
  return renderTemplate`${maybeRenderHead()}<div class="roadmap-root" data-pagefind-ignore data-astro-cid-c3bnqtnr> ${groups.map((group) => {
    if (group.items.length === 0) return null;
    return renderTemplate`<div class="roadmap-group" data-astro-cid-c3bnqtnr> <div class="roadmap-group-header" data-astro-cid-c3bnqtnr> <span${addAttribute(`inline-flex items-center gap-1.5 text-sm font-bold ${group.meta.text}`, "class")} data-astro-cid-c3bnqtnr> <span${addAttribute(`inline-block w-2 h-2 rounded-full ${group.meta.dot}`, "class")} data-astro-cid-c3bnqtnr></span> ${group.meta.icon} ${group.meta.label} </span> <span class="text-xs text-gray-400 dark:text-gray-500" data-astro-cid-c3bnqtnr>${group.items.length} 项</span> </div> <div class="roadmap-grid" data-astro-cid-c3bnqtnr> ${group.items.map((item) => {
      const meta = statusMeta[item.status];
      const isDone = item.status === "done";
      return renderTemplate`<article${addAttribute(`roadmap-card surface-card ${isDone ? "is-done" : ""}`, "class")} data-astro-cid-c3bnqtnr> <span${addAttribute(`absolute left-0 top-0 bottom-0 w-[3px] rounded-l ${meta.accent}`, "class")} data-astro-cid-c3bnqtnr></span> <header class="roadmap-card-header" data-astro-cid-c3bnqtnr> <h3 class="roadmap-card-title defaultColor" data-astro-cid-c3bnqtnr> ${item.link ? renderTemplate`<a${addAttribute(item.link, "href")}${addAttribute(item.link.startsWith("http") ? "_blank" : void 0, "target")}${addAttribute(item.link.startsWith("http") ? "noopener" : void 0, "rel")} data-astro-cid-c3bnqtnr> ${item.title} </a>` : item.title} </h3> <span${addAttribute(`inline-flex items-center gap-1 flex-shrink-0 text-xs px-2 py-0.5 rounded-full border ${meta.badge}`, "class")} data-astro-cid-c3bnqtnr> ${meta.icon} ${meta.label} </span> </header> <p class="roadmap-card-desc" data-astro-cid-c3bnqtnr>${item.description}</p> ${item.status === "doing" && typeof item.progress === "number" ? renderTemplate`<div class="roadmap-progress" data-astro-cid-c3bnqtnr> <div class="roadmap-progress-meta" data-astro-cid-c3bnqtnr> <span data-astro-cid-c3bnqtnr>进度</span> <span${addAttribute(`font-bold ${meta.text}`, "class")} data-astro-cid-c3bnqtnr>${item.progress}%</span> </div> <div class="roadmap-progress-bar" data-astro-cid-c3bnqtnr> <div${addAttribute(`h-full rounded-full ${meta.bar}`, "class")}${addAttribute(`width: ${item.progress}%`, "style")} data-astro-cid-c3bnqtnr></div> </div> </div>` : renderTemplate`<div class="roadmap-progress roadmap-progress--placeholder" data-astro-cid-c3bnqtnr> <div class="roadmap-progress-meta" data-astro-cid-c3bnqtnr> <span data-astro-cid-c3bnqtnr>${item.status === "done" ? "\u5B8C\u6210\u65F6\u95F4" : "\u9884\u8BA1\u65F6\u95F4"}</span> <span${addAttribute(`font-bold ${meta.text}`, "class")} data-astro-cid-c3bnqtnr> ${item.date ?? (item.status === "done" ? "\u2014" : "\u5F85\u5B9A")} </span> </div> <div class="roadmap-progress-bar roadmap-progress-bar--placeholder" data-astro-cid-c3bnqtnr></div> </div>`} <footer class="roadmap-card-footer" data-astro-cid-c3bnqtnr> <div class="roadmap-card-tags" data-astro-cid-c3bnqtnr> ${item.tags?.map((tag) => renderTemplate`<span class="roadmap-card-tag" data-astro-cid-c3bnqtnr>#${tag}</span>`)} </div> ${item.date && item.status !== "doing" && renderTemplate`<span class="roadmap-card-date" data-astro-cid-c3bnqtnr>${item.date}</span>`} </footer> </article>`;
    })} </div> </div>`;
  })} </div> `;
}, "/home/moke/blog/src/components/Roadmap.astro", void 0);

async function getArticleData() {
  const codingPosts = await fg("src/pages/coding/**/*.md");
  const blogPosts = await fg("src/pages/blog/**/*.md");
  const reship = await fg("src/pages/reship/**/*.md");
  const modifiedDates = [...codingPosts, ...blogPosts, ...reship].map((file) => {
    const content = fs.readFileSync(file, "utf-8");
    const result = matter(content);
    const date = result.data.date;
    const parsedDate = date instanceof Date ? date : new Date(String(date));
    if (Number.isNaN(parsedDate.getTime())) {
      throw new Error(`Invalid or missing article date in ${file}: ${String(date)}`);
    }
    return parsedDate.toISOString().split("T")[0];
  });
  const article = {
    totalContributions: modifiedDates.length,
    weeks: [
      {
        contributionDays: modifiedDates.map((date) => ({
          weekday: 0,
          date,
          contributionCount: 1,
          color: "#FCC580"
        }))
      }
    ]
  };
  return article;
}

_axios.create({
  httpAgent: new Agent({
    keepAlive: true,
    maxSockets: 160,
    maxFreeSockets: 160,
    timeout: 6e4,
    freeSocketTimeout: 3e4,
    keepAliveMsecs: 6e4
  }),
  httpsAgent: new HttpsAgent({
    keepAlive: true,
    maxSockets: 160,
    maxFreeSockets: 160,
    timeout: 6e4,
    freeSocketTimeout: 3e4,
    keepAliveMsecs: 6e4
  })
});

const EMPTY_CONTRIBUTION = {
  totalContributions: 0,
  weeks: []
};
const isISODateString = (dateString) => {
  if (!/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/.test(dateString)) return false;
  return new Date(dateString).toISOString() === dateString;
};
const getGitHubContributions = async (from, to) => {
  if (!isISODateString(from) || !isISODateString(to)) {
    return Promise.reject("Invalid date string!");
  }
  {
    return EMPTY_CONTRIBUTION;
  }
};

const $$Astro = createAstro("https://CGmoke.github.io");
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const articleData = await getArticleData();
  const buildNow = /* @__PURE__ */ new Date();
  const buildYear = buildNow.getFullYear();
  const githubStartYear = Number(config.since) || buildYear;
  const githubDays = [];
  for (let y = githubStartYear; y <= buildYear; y++) {
    const from = new Date(Date.UTC(y, 0, 1)).toISOString();
    const to = (y === buildYear ? buildNow : new Date(Date.UTC(y, 11, 31, 23, 59, 59))).toISOString();
    try {
      const calendar = await getGitHubContributions(from, to);
      for (const week of calendar?.weeks ?? []) {
        for (const day of week?.contributionDays ?? []) {
          if (day?.contributionCount > 0) {
            githubDays.push({ date: day.date, count: day.contributionCount });
          }
        }
      }
    } catch {
    }
  }
  const codingPosts = await Astro2.glob(/* #__PURE__ */ Object.assign({"./coding/BLOG_ASTRO_OUTDIR_VERIFY.md": () => import('../chunks/BLOG_ASTRO_OUTDIR_VERIFY_Dmam3urc.mjs').then(n => n._),"./coding/BLOG_DF_DU_DOCKER.md": () => import('../chunks/BLOG_DF_DU_DOCKER_CslRVCMT.mjs').then(n => n._),"./coding/BLOG_ISAACSIM_CONTACT.md": () => import('../chunks/BLOG_ISAACSIM_CONTACT_-V62lh_r.mjs').then(n => n._),"./coding/BLOG_OPENCV_MOT.md": () => import('../chunks/BLOG_OPENCV_MOT_DJTxVv8q.mjs').then(n => n._),"./coding/BLOG_RAGU_VLA.md": () => import('../chunks/BLOG_RAGU_VLA_DIh1YisS.mjs').then(n => n._),"./coding/BLOG_YOLO_CLASS_CONTRACT.md": () => import('../chunks/BLOG_YOLO_CLASS_CONTRACT_Be62MKhz.mjs').then(n => n._),"./coding/Label Studio 数据标注完整教程.md": () => import('../chunks/Label Studio 数据标注完整教程_DrSjg2So.mjs').then(n => n._),"./coding/MicroROS-V2环境配置实践.md": () => import('../chunks/MicroROS-V2环境配置实践_tGVuELdx.mjs').then(n => n._),"./coding/Python算法刷题全攻略.md": () => import('../chunks/Python算法刷题全攻略_BHgw6glU.mjs').then(n => n._),"./coding/linux-study-notes.md": () => import('../chunks/linux-study-notes_yuy8Wtm6.mjs').then(n => n._),"./coding/天轶2.5迎宾机器人开发实录.md": () => import('../chunks/天轶2.5迎宾机器人开发实录_B6nTXyE8.mjs').then(n => n._)}), () => "../pages/coding/*.md");
  let blogPosts = [];
  try {
    blogPosts = await Astro2.glob(/* #__PURE__ */ Object.assign({}), () => "../pages/blog/*.md");
  } catch {
    blogPosts = [];
  }
  let reshipPosts = [];
  try {
    reshipPosts = await Astro2.glob(/* #__PURE__ */ Object.assign({}), () => "../pages/reship/*.md");
  } catch {
    reshipPosts = [];
  }
  const totalPosts = codingPosts.length + blogPosts.length + reshipPosts.length;
  const roadmap = config.roadmap;
  const roadmapCount = {
    doing: roadmap.filter((item) => item.status === "doing").length,
    todo: roadmap.filter((item) => item.status === "todo").length,
    done: roadmap.filter((item) => item.status === "done").length
  };
  const stats = [
    { value: totalPosts, label: "\u603B\u6587\u7AE0\u6570", icon: "\u{1F4DA}", color: "text-blue-500", bg: "bg-blue-500/10" },
    { value: codingPosts.length, label: "\u7F16\u7A0B\u6280\u672F", icon: "\u{1F4BB}", color: "text-green-500", bg: "bg-green-500/10" },
    { value: blogPosts.length, label: "\u751F\u6D3B\u968F\u7B14", icon: "\u{1F338}", color: "text-purple-500", bg: "bg-purple-500/10" },
    { value: reshipPosts.length, label: "\u8F6C\u8F7D\u6587\u7AE0", icon: "\u{1F4F0}", color: "text-orange-500", bg: "bg-orange-500/10" }
  ];
  return renderTemplate`${renderComponent($$result, "Home", $$Home, {}, { "catalogue": async ($$result2) => renderTemplate`${maybeRenderHead()}<div> <div class="anchor catalogue sm:px-10 lg:mt-28 lg:inline-block desktop"> <div class="title font-bold text-md"># 首页导航</div> <a href="#trends" class="category-button rounded-lg mt-2 text-md block py-1 hover:bg-slate-400">
「 近期动态 」
</a> <a href="#roadmap" class="category-button rounded-lg mt-2 text-md block py-1 hover:bg-slate-400">
「 近期规划 」
</a> <a href="#articles" class="category-button rounded-lg mt-2 text-md block py-1 hover:bg-slate-400">
「 近期文章 」
</a> <div class="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700"> <div class="text-xs text-gray-500 dark:text-gray-400 mb-2">🧭 规划速览</div> <div class="flex justify-between items-center py-1 text-sm defaultColor"> <span>🚀 进行中</span> <span class="text-xs bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 px-2 py-0.5 rounded"> ${roadmapCount.doing} </span> </div> <div class="flex justify-between items-center py-1 text-sm defaultColor"> <span>📅 规划中</span> <span class="text-xs bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400 px-2 py-0.5 rounded"> ${roadmapCount.todo} </span> </div> <div class="flex justify-between items-center py-1 text-sm defaultColor"> <span>✅ 已完成</span> <span class="text-xs bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400 px-2 py-0.5 rounded"> ${roadmapCount.done} </span> </div> </div> </div> </div>`, "default": async ($$result2) => renderTemplate`  <div id="calendar" class="mb-10"> ${renderComponent($$result2, "ActivityCalendar", null, { "client:only": "vue", "article": articleData, "githubDays": githubDays, "client:component-hydration": "only", "client:component-path": "@/components/vue/ActivityCalendar", "client:component-export": "default" })} </div>  <section id="trends" class="mb-10 scroll-mt-24" data-pagefind-ignore> <h2 class="section-title defaultColor"> <span>📊</span> 近期动态
</h2> <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"> ${stats.map((stat) => renderTemplate`<div class="surface-card p-4 text-center"> <div${addAttribute(`inline-flex w-10 h-10 items-center justify-center rounded-full ${stat.bg} text-xl mb-2`, "class")}> ${stat.icon} </div> <div${addAttribute(`text-2xl font-bold ${stat.color}`, "class")}>${stat.value}</div> <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">${stat.label}</div> </div>`)} </div> </section>  <section id="roadmap" class="mb-10 scroll-mt-24" data-pagefind-ignore> <h2 class="section-title defaultColor"> <span>🧭</span> 近期规划
</h2> ${renderComponent($$result2, "Roadmap", $$Roadmap, {})} </section>  <section id="articles" class="scroll-mt-24" data-pagefind-ignore> <h2 class="section-title defaultColor"> <span>📝</span> 近期文章
</h2> <div> ${renderComponent($$result2, "RecentList", $$Recent, {})} </div> </section>  ` })}`;
}, "/home/moke/blog/src/pages/index.astro", void 0);

const $$file = "/home/moke/blog/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
