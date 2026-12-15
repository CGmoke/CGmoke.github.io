import { c as createAstro, a as createComponent, m as maybeRenderHead, b as renderTemplate, d as addAttribute } from './astro/server_B3_TUemF.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                           */

const $$Astro$1 = createAstro("https://CGmoke.github.io");
const $$ArticleList = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$ArticleList;
  const { posts } = Astro2.props;
  function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-col gap-2" style="overflow: hidden" data-astro-cid-shu4jsu4> ${posts.length === 0 && renderTemplate`<p class="text-gray-500 dark:text-snowfallWhite text-sm py-8 text-center" data-astro-cid-shu4jsu4>✨ 暂无文章，敬请期待</p>`} ${posts.map(
    (post) => {
      const formattedDate = formatDate(post.frontmatter.date);
      const isRepost = post.frontmatter.label == "\u8F6C\u8F7D";
      return renderTemplate`<div class="article-item list-item" data-astro-cid-shu4jsu4> <div class="item-background"${addAttribute(`background-image: url('${post.frontmatter.image}');`, "style")} data-astro-cid-shu4jsu4></div> <div class="item-content dark:hover:bg-lightGray hover:bg-crystalClear bg-frostedGlass  dark:bg-markerShadow" data-astro-cid-shu4jsu4> <a${addAttribute(post.url, "href")} class="item-thumbnail" data-astro-cid-shu4jsu4> <span${addAttribute(`item-oirigin  ${isRepost ? "repost" : "original"}`, "class")} data-astro-cid-shu4jsu4> ${post.frontmatter.label} </span> <img${addAttribute(post.frontmatter.image, "src")} class="image" alt="Article topic Picture" loading="lazy" decoding="async" width="200" height="120" data-astro-cid-shu4jsu4> </a> <div class="item-body" data-astro-cid-shu4jsu4> <div data-astro-cid-shu4jsu4> <h5 class="title" data-astro-cid-shu4jsu4> <a class="link defaultColor"${addAttribute(post.url, "href")} data-astro-cid-shu4jsu4> ${post.frontmatter.title} </a> <span class="language  text-dullGrey  dark:text-snowfallWhite" data-astro-cid-shu4jsu4> ${post.frontmatter.language} </span> </h5> <p class="description defaultColor" data-astro-cid-shu4jsu4>${post.frontmatter.description}</p> </div> <div class="item-meta" data-astro-cid-shu4jsu4> <span data-astro-cid-shu4jsu4> <i class="iconfont icon-clock-outlined" data-astro-cid-shu4jsu4></i> ${formattedDate} <i class="iconfont icon-category" style="margin-left:25px" data-astro-cid-shu4jsu4></i> <span style="margin-left:5px" data-astro-cid-shu4jsu4>${post.frontmatter.categories}</span> </span> </div> </div> </div> </div>`;
    }
  )} </div> `;
}, "/home/moke/blog/src/components/ArticleList.astro", void 0);

const $$Astro = createAstro("https://CGmoke.github.io");
const $$MobileArticleList = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MobileArticleList;
  const { posts } = Astro2.props;
  function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-col gap-2" style="overflow: hidden" data-astro-cid-3cmzch3w> ${posts.length === 0 && renderTemplate`<p class="text-gray-500 dark:text-snowfallWhite text-sm py-8 text-center" data-astro-cid-3cmzch3w>✨ 暂无文章，敬请期待</p>`} ${posts.map(
    (post) => {
      const formattedDate = formatDate(post.frontmatter.date);
      const isRepost = post.frontmatter.label == "\u8F6C\u8F7D";
      return renderTemplate`<div class="article-item list-item " data-astro-cid-3cmzch3w> <a class="link"${addAttribute(post.url, "href")} data-astro-cid-3cmzch3w> <div class=" dark:hover:bg-lightGray hover:bg-crystalClear bg-frostedGlass  dark:bg-markerShadow" data-astro-cid-3cmzch3w> <div class="thumbnail" data-astro-cid-3cmzch3w> <span${addAttribute(`original ${isRepost ? "reprint" : "oirigin"}`, "class")} data-astro-cid-3cmzch3w> ${post.frontmatter.label} </span> <img${addAttribute(post.frontmatter.image, "src")} class="image" alt="Article topic Picture" loading="lazy" decoding="async" data-astro-cid-3cmzch3w> </div> <div class="content" data-astro-cid-3cmzch3w> <div class="body" data-astro-cid-3cmzch3w> <h5 class="title" data-astro-cid-3cmzch3w> <p class="link defaultColor" data-astro-cid-3cmzch3w>${post.frontmatter.title}</p> <span class="language" data-astro-cid-3cmzch3w>${post.frontmatter.language}</span> </h5> <p class="description defaultColor" data-astro-cid-3cmzch3w>${post.frontmatter.description}</p> </div> <div class="meta" data-astro-cid-3cmzch3w> <span data-astro-cid-3cmzch3w> <i class="iconfont icon-clock-outlined" data-astro-cid-3cmzch3w></i> ${formattedDate} </span> <span data-astro-cid-3cmzch3w> <i class="iconfont icon-category" data-astro-cid-3cmzch3w></i> <span style="margin-left:5px" data-astro-cid-3cmzch3w>${post.frontmatter.categories}</span> </span> </div> </div> </div> </a> </div>`;
    }
  )} </div> `;
}, "/home/moke/blog/src/components/MobileArticleList.astro", void 0);

export { $$ArticleList as $, $$MobileArticleList as a };
