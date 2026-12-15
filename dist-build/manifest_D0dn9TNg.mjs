import '@astrojs/internal-helpers/path';
import 'cookie';
import 'kleur/colors';
import 'es-module-lexer';
import { N as NOOP_MIDDLEWARE_HEADER, g as decodeKey } from './chunks/astro/server_B3_TUemF.mjs';
import 'clsx';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from tRPC error code table
  // https://trpc.io/docs/server/error-handling#error-codes
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TIMEOUT: 405,
  CONFLICT: 409,
  PRECONDITION_FAILED: 412,
  PAYLOAD_TOO_LARGE: 413,
  UNSUPPORTED_MEDIA_TYPE: 415,
  UNPROCESSABLE_CONTENT: 422,
  TOO_MANY_REQUESTS: 429,
  CLIENT_CLOSED_REQUEST: 499,
  INTERNAL_SERVER_ERROR: 500
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///home/moke/blog/","adapterName":"","routes":[{"file":"file:///home/moke/blog/dist-build/aboutme/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/aboutme","isIndex":false,"type":"page","pattern":"^\\/aboutme\\/?$","segments":[[{"content":"aboutme","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/aboutme.astro","pathname":"/aboutme","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/article/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/article","isIndex":false,"type":"page","pattern":"^\\/article\\/?$","segments":[[{"content":"article","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/article.astro","pathname":"/article","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/%E5%A4%A9%E8%BD%B62.5%E8%BF%8E%E5%AE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E5%AE%9E%E5%BD%95/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/天轶2.5迎宾机器人开发实录","isIndex":false,"type":"page","pattern":"^\\/coding\\/天轶2\\.5迎宾机器人开发实录\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"天轶2.5迎宾机器人开发实录","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/天轶2.5迎宾机器人开发实录.md","pathname":"/coding/天轶2.5迎宾机器人开发实录","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/BLOG_ASTRO_OUTDIR_VERIFY/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/blog_astro_outdir_verify","isIndex":false,"type":"page","pattern":"^\\/coding\\/BLOG_ASTRO_OUTDIR_VERIFY\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"BLOG_ASTRO_OUTDIR_VERIFY","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/BLOG_ASTRO_OUTDIR_VERIFY.md","pathname":"/coding/BLOG_ASTRO_OUTDIR_VERIFY","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/BLOG_DF_DU_DOCKER/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/blog_df_du_docker","isIndex":false,"type":"page","pattern":"^\\/coding\\/BLOG_DF_DU_DOCKER\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"BLOG_DF_DU_DOCKER","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/BLOG_DF_DU_DOCKER.md","pathname":"/coding/BLOG_DF_DU_DOCKER","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/BLOG_ISAACSIM_CONTACT/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/blog_isaacsim_contact","isIndex":false,"type":"page","pattern":"^\\/coding\\/BLOG_ISAACSIM_CONTACT\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"BLOG_ISAACSIM_CONTACT","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/BLOG_ISAACSIM_CONTACT.md","pathname":"/coding/BLOG_ISAACSIM_CONTACT","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/BLOG_OPENCV_MOT/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/blog_opencv_mot","isIndex":false,"type":"page","pattern":"^\\/coding\\/BLOG_OPENCV_MOT\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"BLOG_OPENCV_MOT","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/BLOG_OPENCV_MOT.md","pathname":"/coding/BLOG_OPENCV_MOT","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/BLOG_RAGU_VLA/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/blog_ragu_vla","isIndex":false,"type":"page","pattern":"^\\/coding\\/BLOG_RAGU_VLA\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"BLOG_RAGU_VLA","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/BLOG_RAGU_VLA.md","pathname":"/coding/BLOG_RAGU_VLA","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/BLOG_YOLO_CLASS_CONTRACT/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/blog_yolo_class_contract","isIndex":false,"type":"page","pattern":"^\\/coding\\/BLOG_YOLO_CLASS_CONTRACT\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"BLOG_YOLO_CLASS_CONTRACT","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/BLOG_YOLO_CLASS_CONTRACT.md","pathname":"/coding/BLOG_YOLO_CLASS_CONTRACT","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/Label%20Studio%20%E6%95%B0%E6%8D%AE%E6%A0%87%E6%B3%A8%E5%AE%8C%E6%95%B4%E6%95%99%E7%A8%8B/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/label studio 数据标注完整教程","isIndex":false,"type":"page","pattern":"^\\/coding\\/Label Studio 数据标注完整教程\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"Label Studio 数据标注完整教程","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/Label Studio 数据标注完整教程.md","pathname":"/coding/Label Studio 数据标注完整教程","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/linux-study-notes/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/linux-study-notes","isIndex":false,"type":"page","pattern":"^\\/coding\\/linux-study-notes\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"linux-study-notes","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/linux-study-notes.md","pathname":"/coding/linux-study-notes","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/MicroROS-V2%E7%8E%AF%E5%A2%83%E9%85%8D%E7%BD%AE%E5%AE%9E%E8%B7%B5/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/microros-v2环境配置实践","isIndex":false,"type":"page","pattern":"^\\/coding\\/MicroROS-V2环境配置实践\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"MicroROS-V2环境配置实践","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/MicroROS-V2环境配置实践.md","pathname":"/coding/MicroROS-V2环境配置实践","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/coding/Python%E7%AE%97%E6%B3%95%E5%88%B7%E9%A2%98%E5%85%A8%E6%94%BB%E7%95%A5/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/coding/python算法刷题全攻略","isIndex":false,"type":"page","pattern":"^\\/coding\\/Python算法刷题全攻略\\/?$","segments":[[{"content":"coding","dynamic":false,"spread":false}],[{"content":"Python算法刷题全攻略","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/coding/Python算法刷题全攻略.md","pathname":"/coding/Python算法刷题全攻略","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/rss.xml","links":[],"scripts":[],"styles":[],"routeData":{"route":"/rss.xml","isIndex":false,"type":"endpoint","pattern":"^\\/rss\\.xml\\/?$","segments":[[{"content":"rss.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/rss.xml.js","pathname":"/rss.xml","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/subscribe/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/subscribe","isIndex":false,"type":"page","pattern":"^\\/subscribe\\/?$","segments":[[{"content":"subscribe","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/subscribe.astro","pathname":"/subscribe","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"file:///home/moke/blog/dist-build/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}}],"site":"https://CGmoke.github.io","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/moke/blog/src/pages/coding/BLOG_ASTRO_OUTDIR_VERIFY.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/rss.xml.js",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/article.astro",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/index.astro",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/BLOG_DF_DU_DOCKER.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/BLOG_ISAACSIM_CONTACT.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/BLOG_OPENCV_MOT.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/BLOG_RAGU_VLA.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/BLOG_YOLO_CLASS_CONTRACT.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/Label Studio 数据标注完整教程.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/MicroROS-V2环境配置实践.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/Python算法刷题全攻略.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/linux-study-notes.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/coding/天轶2.5迎宾机器人开发实录.md",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/aboutme.astro",{"propagation":"none","containsHead":true}],["/home/moke/blog/src/pages/subscribe.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(o,t)=>{let i=async()=>{await(await o())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var s=(i,t)=>{let a=async()=>{await(await i())()};if(t.value){let e=matchMedia(t.value);e.matches?a():e.addEventListener(\"change\",a,{once:!0})}};(self.Astro||(self.Astro={})).media=s;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var l=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let a of e)if(a.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=l;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/aboutme@_@astro":"pages/aboutme.astro.mjs","\u0000@astro-page:src/pages/article@_@astro":"pages/article.astro.mjs","\u0000@astro-page:src/pages/coding/BLOG_ASTRO_OUTDIR_VERIFY@_@md":"pages/coding/blog_astro_outdir_verify.astro.mjs","\u0000@astro-page:src/pages/coding/BLOG_DF_DU_DOCKER@_@md":"pages/coding/blog_df_du_docker.astro.mjs","\u0000@astro-page:src/pages/coding/BLOG_ISAACSIM_CONTACT@_@md":"pages/coding/blog_isaacsim_contact.astro.mjs","\u0000@astro-page:src/pages/coding/BLOG_OPENCV_MOT@_@md":"pages/coding/blog_opencv_mot.astro.mjs","\u0000@astro-page:src/pages/coding/BLOG_RAGU_VLA@_@md":"pages/coding/blog_ragu_vla.astro.mjs","\u0000@astro-page:src/pages/coding/BLOG_YOLO_CLASS_CONTRACT@_@md":"pages/coding/blog_yolo_class_contract.astro.mjs","\u0000@astro-page:src/pages/coding/Label Studio 数据标注完整教程@_@md":"pages/coding/label studio 数据标注完整教程.astro.mjs","\u0000@astro-page:src/pages/coding/MicroROS-V2环境配置实践@_@md":"pages/coding/microros-v2环境配置实践.astro.mjs","\u0000@astro-page:src/pages/coding/Python算法刷题全攻略@_@md":"pages/coding/python算法刷题全攻略.astro.mjs","\u0000@astro-page:src/pages/coding/linux-study-notes@_@md":"pages/coding/linux-study-notes.astro.mjs","\u0000@astro-page:src/pages/coding/天轶2.5迎宾机器人开发实录@_@md":"pages/coding/天轶2.5迎宾机器人开发实录.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/rss.xml@_@js":"pages/rss.xml.astro.mjs","\u0000@astro-page:src/pages/subscribe@_@astro":"pages/subscribe.astro.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astrojs-manifest":"manifest_D0dn9TNg.mjs","/astro/hoisted.js?q=0":"_astro/hoisted.CbK9PhQB.js","/astro/hoisted.js?q=1":"_astro/hoisted.CHwXmBhf.js","@astrojs/vue/client.js":"_astro/client.BZD7NVxI.js","@/components/vue/ActivityCalendar":"_astro/ActivityCalendar.DX0AIkoj.js","/astro/hoisted.js?q=2":"_astro/hoisted.DZNXrTQE.js","/astro/hoisted.js?q=3":"_astro/hoisted.fLK5ZHPR.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/file:///home/moke/blog/dist-build/aboutme/index.html","/file:///home/moke/blog/dist-build/article/index.html","/file:///home/moke/blog/dist-build/coding/%E5%A4%A9%E8%BD%B62.5%E8%BF%8E%E5%AE%BE%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%BC%80%E5%8F%91%E5%AE%9E%E5%BD%95/index.html","/file:///home/moke/blog/dist-build/coding/BLOG_ASTRO_OUTDIR_VERIFY/index.html","/file:///home/moke/blog/dist-build/coding/BLOG_DF_DU_DOCKER/index.html","/file:///home/moke/blog/dist-build/coding/BLOG_ISAACSIM_CONTACT/index.html","/file:///home/moke/blog/dist-build/coding/BLOG_OPENCV_MOT/index.html","/file:///home/moke/blog/dist-build/coding/BLOG_RAGU_VLA/index.html","/file:///home/moke/blog/dist-build/coding/BLOG_YOLO_CLASS_CONTRACT/index.html","/file:///home/moke/blog/dist-build/coding/Label%20Studio%20%E6%95%B0%E6%8D%AE%E6%A0%87%E6%B3%A8%E5%AE%8C%E6%95%B4%E6%95%99%E7%A8%8B/index.html","/file:///home/moke/blog/dist-build/coding/linux-study-notes/index.html","/file:///home/moke/blog/dist-build/coding/MicroROS-V2%E7%8E%AF%E5%A2%83%E9%85%8D%E7%BD%AE%E5%AE%9E%E8%B7%B5/index.html","/file:///home/moke/blog/dist-build/coding/Python%E7%AE%97%E6%B3%95%E5%88%B7%E9%A2%98%E5%85%A8%E6%94%BB%E7%95%A5/index.html","/file:///home/moke/blog/dist-build/rss.xml","/file:///home/moke/blog/dist-build/subscribe/index.html","/file:///home/moke/blog/dist-build/index.html"],"buildFormat":"directory","checkOrigin":false,"serverIslandNameMap":[],"key":"qvVEUENvBaH5gyHQT6PA6uRNUzMaO/EmFvel25UcWmY=","experimentalEnvGetSecretEnabled":false});

export { manifest };
