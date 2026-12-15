import { _ as __vite_glob_1_0 } from '../chunks/BLOG_ASTRO_OUTDIR_VERIFY_Dmam3urc.mjs';
import { _ as __vite_glob_1_1 } from '../chunks/BLOG_DF_DU_DOCKER_CslRVCMT.mjs';
import { _ as __vite_glob_1_2 } from '../chunks/BLOG_ISAACSIM_CONTACT_-V62lh_r.mjs';
import { _ as __vite_glob_1_3 } from '../chunks/BLOG_OPENCV_MOT_DJTxVv8q.mjs';
import { _ as __vite_glob_1_4 } from '../chunks/BLOG_RAGU_VLA_DIh1YisS.mjs';
import { _ as __vite_glob_1_5 } from '../chunks/BLOG_YOLO_CLASS_CONTRACT_Be62MKhz.mjs';
import { _ as __vite_glob_1_6 } from '../chunks/Label Studio 数据标注完整教程_DrSjg2So.mjs';
import { _ as __vite_glob_1_7 } from '../chunks/MicroROS-V2环境配置实践_tGVuELdx.mjs';
import { _ as __vite_glob_1_8 } from '../chunks/Python算法刷题全攻略_BHgw6glU.mjs';
import { _ as __vite_glob_1_9 } from '../chunks/linux-study-notes_yuy8Wtm6.mjs';
import { _ as __vite_glob_1_10 } from '../chunks/天轶2.5迎宾机器人开发实录_B6nTXyE8.mjs';
import rss from '@astrojs/rss';
import { c as config } from '../chunks/Home_BxowLsTR.mjs';
export { renderers } from '../renderers.mjs';

async function GET(context) {
  const posts = /* #__PURE__ */ Object.assign({

});
  
  const otherPosts = /* #__PURE__ */ Object.assign({"./coding/BLOG_ASTRO_OUTDIR_VERIFY.md": __vite_glob_1_0,"./coding/BLOG_DF_DU_DOCKER.md": __vite_glob_1_1,"./coding/BLOG_ISAACSIM_CONTACT.md": __vite_glob_1_2,"./coding/BLOG_OPENCV_MOT.md": __vite_glob_1_3,"./coding/BLOG_RAGU_VLA.md": __vite_glob_1_4,"./coding/BLOG_YOLO_CLASS_CONTRACT.md": __vite_glob_1_5,"./coding/Label Studio 数据标注完整教程.md": __vite_glob_1_6,"./coding/MicroROS-V2环境配置实践.md": __vite_glob_1_7,"./coding/Python算法刷题全攻略.md": __vite_glob_1_8,"./coding/linux-study-notes.md": __vite_glob_1_9,"./coding/天轶2.5迎宾机器人开发实录.md": __vite_glob_1_10

});

  const reship = /* #__PURE__ */ Object.assign({

});

  const allPosts = { ...posts, ...otherPosts,...reship };
  return rss({
    title: config.title,
    description: `沧歌的博客 —— 记录学习、生活与思考。`,
    site: context.site,
    items: Object.values(allPosts).map(allPosts => ({
      title: allPosts.frontmatter.title,
      link: allPosts.url,
      pubDate: allPosts.frontmatter.date,
    }))
  });
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
