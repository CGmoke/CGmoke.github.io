import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, r as renderComponent, f as renderSlot } from './astro/server_B3_TUemF.mjs';
import 'kleur/colors';
import { c as config, a as $$BaseLayout, $ as $$Home } from './Home_BxowLsTR.mjs';
import 'clsx';
/* empty css                                            */
import dayjs from 'dayjs';

const $$Astro$2 = createAstro("https://CGmoke.github.io");
const $$ListRelatedPosts = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$ListRelatedPosts;
  const { posts } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section class="related-body markdown-width font-monda break-words mt-5 leading-7 font-normal text-base overflow-x-hidden" data-astro-cid-2oq4tqwl> <div class="relative overflow-hidden" data-astro-cid-2oq4tqwl> <div data-astro-cid-2oq4tqwl> <ul class="grid mobile-articles gap-4 p-0 m-0 list-none" data-astro-cid-2oq4tqwl> ${posts.length > 0 ? posts.map(
    (post) => renderTemplate`<li class="list-item dark:hover:bg-lightGray w-auto transition-colors duration-200 rounded overflow-hidden bg-frostedGlass dark:bg-markerShadow" data-astro-cid-2oq4tqwl> <a class="item-article block"${addAttribute(post.url, "href")} data-astro-cid-2oq4tqwl> <picture class="thumbnail list-item block w-full h-22 opacity-90 bg-module-bg-darker-2 transition-all duration-100" data-astro-cid-2oq4tqwl> <img class="w-full h-full object-cover object-center"${addAttribute(post.frontmatter.image, "src")} alt="" loading="lazy" decoding="async" data-astro-cid-2oq4tqwl> </picture> <div class="title defaultColor dark:text-snowfallWhite" data-astro-cid-2oq4tqwl> ${post.frontmatter.title} </div> <div class=" defaultColor description dark:text-secondary  w-full px-2 transition-colors duration-100 overflow-hidden overflow-ellipsis whitespace-nowrap" data-astro-cid-2oq4tqwl> ${post.frontmatter.description} </div> </a> </li>`
  ) : (
    // 暂时还没有相关的文章
    renderTemplate`<span class="text-gray-500" data-astro-cid-2oq4tqwl></span>`
  )} </ul> </div> </div> </section> `;
}, "/home/moke/blog/src/components/ListRelatedPosts.astro", void 0);

const $$Astro$1 = createAstro("https://CGmoke.github.io");
const $$TOC = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$TOC;
  const { headings } = Astro2.props;
  const { frontmatter } = Astro2.props;
  const { minutesRead } = Astro2.props.frontmatter;
  function getIcon(depth) {
    switch (depth) {
      case 1:
        return "icon-h-1";
      case 2:
        return "icon-h-2";
      case 3:
        return "icon-h-3";
      case 4:
        return "icon-h-4";
      default:
        return "icon-h-5";
    }
  }
  function convertToChineseTime(timeString) {
    const timePattern = /(\d+)\s*(min|minute|min\s+read|分钟\s+阅读|hr|hour|hour\s+read|小时\s+阅读|day|天|week|周|month|月|year|年)\s*(read)?/i;
    const match = timeString.match(timePattern);
    if (match) {
      const value = parseInt(match[1]);
      const unit = match[2].toLowerCase();
      let chineseUnit;
      switch (unit) {
        case "min":
        case "minute":
          chineseUnit = "\u5206\u949F";
          break;
        case "hr":
        case "hour":
          chineseUnit = "\u5C0F\u65F6";
          break;
        case "day":
          chineseUnit = "\u5929";
          break;
        case "week":
          chineseUnit = "\u5468";
          break;
        case "month":
          chineseUnit = "\u6708";
          break;
        case "year":
          chineseUnit = "\u5E74";
          break;
        default:
          chineseUnit = "\u65E0\u6CD5\u8BC6\u522B\u7684\u5355\u4F4D";
      }
      return `${value} ${chineseUnit}`;
    }
    return "\u65E0\u6CD5\u8BC6\u522B\u7684\u65F6\u95F4\u683C\u5F0F";
  }
  return renderTemplate`${headings.length ? renderTemplate`${maybeRenderHead()}<div class="anchor sticky-module fixed sm:px-10 anchor-catalogue lg:inline-block w-60 catalogue" data-pagefind-ignore data-astro-cid-obewoz47><button class="header" title="高高山上走" data-pagefind-ignore data-astro-cid-obewoz47><div class="title truncate" data-astro-cid-obewoz47>${frontmatter.title}</div>${frontmatter.title && frontmatter.language ? renderTemplate`<div class="read" data-pagefind-ignore data-astro-cid-obewoz47>${frontmatter.language}，共 ${minutesRead.words} 字，需阅读 ${convertToChineseTime(minutesRead.text)}</div>` : null}</button><ol class="catalogue " data-pagefind-ignore data-astro-cid-obewoz47>${headings.map((heading, index) => renderTemplate`<li data-astro-cid-obewoz47><a${addAttribute(`toc-link text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 text-sm mb-2 ${heading.depth > 2 ? "ml-4" : ""}`, "class")}${addAttribute(`#${heading.slug}`, "href")} data-astro-cid-obewoz47><i${addAttribute(`toc-icon iconfont ${getIcon(heading.depth)}`, "class")} data-astro-cid-obewoz47></i><span class="truncated-title text" data-astro-cid-obewoz47>${heading.text}</span></a></li>`)}</ol></div>` : null}`;
}, "/home/moke/blog/src/components/TOC.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Giscus = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", '<section id="giscus-comments" aria-label="\u8BC4\u8BBA\u533A" data-astro-cid-an2nl7ar> <h2 class="comment-title" data-astro-cid-an2nl7ar>\u8BC4\u8BBA\u533A</h2> <div class="giscus" data-astro-cid-an2nl7ar></div> <script src="https://giscus.app/client.js" data-repo="CGmoke/CGmoke.github.io" data-repo-id="R_kgDOUSY9Ag" data-category="Announcements" data-category-id="DIC_kwDOUSY9As4DFcs4" data-mapping="pathname" data-strict="0" data-reactions-enabled="1" data-emit-metadata="0" data-input-position="bottom" data-theme="preferred_color_scheme" data-lang="zh-CN" crossorigin="anonymous" async><\/script> </section>  '])), maybeRenderHead());
}, "/home/moke/blog/src/components/Giscus.astro", void 0);

const $$Astro = createAstro("https://CGmoke.github.io");
const $$Post = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Post;
  const { frontmatter, headings } = Astro2.props;
  const codingPosts = await Astro2.glob(/* #__PURE__ */ Object.assign({"../pages/coding/BLOG_ASTRO_OUTDIR_VERIFY.md": () => import('./BLOG_ASTRO_OUTDIR_VERIFY_Dmam3urc.mjs').then(n => n._),"../pages/coding/BLOG_DF_DU_DOCKER.md": () => import('./BLOG_DF_DU_DOCKER_CslRVCMT.mjs').then(n => n._),"../pages/coding/BLOG_ISAACSIM_CONTACT.md": () => import('./BLOG_ISAACSIM_CONTACT_-V62lh_r.mjs').then(n => n._),"../pages/coding/BLOG_OPENCV_MOT.md": () => import('./BLOG_OPENCV_MOT_DJTxVv8q.mjs').then(n => n._),"../pages/coding/BLOG_RAGU_VLA.md": () => import('./BLOG_RAGU_VLA_DIh1YisS.mjs').then(n => n._),"../pages/coding/BLOG_YOLO_CLASS_CONTRACT.md": () => import('./BLOG_YOLO_CLASS_CONTRACT_Be62MKhz.mjs').then(n => n._),"../pages/coding/Label Studio 数据标注完整教程.md": () => import('./Label Studio 数据标注完整教程_DrSjg2So.mjs').then(n => n._),"../pages/coding/MicroROS-V2环境配置实践.md": () => import('./MicroROS-V2环境配置实践_tGVuELdx.mjs').then(n => n._),"../pages/coding/Python算法刷题全攻略.md": () => import('./Python算法刷题全攻略_BHgw6glU.mjs').then(n => n._),"../pages/coding/linux-study-notes.md": () => import('./linux-study-notes_yuy8Wtm6.mjs').then(n => n._),"../pages/coding/天轶2.5迎宾机器人开发实录.md": () => import('./天轶2.5迎宾机器人开发实录_B6nTXyE8.mjs').then(n => n._)}), () => "../pages/coding/*.md");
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
  const filteredPosts = posts.filter((post) => post.frontmatter.categories.join(",") === frontmatter.categories.join(",") && post.frontmatter.title !== frontmatter.title);
  filteredPosts.sort(() => Math.random() - 0.5);
  const relatedPosts = filteredPosts.slice(0, 4);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": `${frontmatter.title} | ${config.title}`, "ogType": "article", "ogDescription": frontmatter.ogDescription, "ogImage": frontmatter.ogImage }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Home", $$Home, { "title": `${frontmatter.title}` }, { "catalogue": async ($$result3) => renderTemplate`${maybeRenderHead()}<div>${renderComponent($$result3, "TOC", $$TOC, { "headings": headings, "frontmatter": frontmatter })}</div>`, "default": async ($$result3) => renderTemplate` <div id="markdown-body" class="markdown-body markdown-width surface-card surface-card--static p-6 dark:text-snowfallWhite"> <h1>${frontmatter.title}</h1> <div class="text-slate-500 dark:text-slate-400 text-sm mt-2 mb-6 flex flex-wrap items-center gap-3"> <span class="inline-flex items-center gap-1"> <i class="iconfont icon-clock-outlined"></i> <span>${dayjs(frontmatter.date).format("YYYY/MM/DD")}</span> </span> <span class="inline-flex items-center gap-1"> <i class="iconfont icon-category"></i> <span>${frontmatter.categories}</span> </span> </div> ${renderSlot($$result3, $$slots["default"])} </div> ${renderComponent($$result3, "Giscus", $$Giscus, {})} <div class="mt-8"> ${renderComponent($$result3, "ListRelatedPosts", $$ListRelatedPosts, { "posts": relatedPosts })} </div>  ` })} ` })}`;
}, "/home/moke/blog/src/layouts/Post.astro", void 0);

export { $$Post as $ };
