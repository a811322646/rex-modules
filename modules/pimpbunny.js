/**
 * AV-PimpBunny 自建 Rex 模块 v1.1.0（播放走中转 /play 同请求取流；演员 peoples 可点跳作品；模特板块）
 * 站点：PimpBunny（/zh/ 中文版）。板块照站点导航：最新/观看最多/评分最高/独家/
 * 分类（29 类枚举）+ 搜索。
 * 列表副标题：时长 · 观看次数 · 点赞 · 发布时间 · 模特。
 * 详情：简介顶部发布时间/观看/点赞/时长，分类/标签/模特，剧照 backdropPaths
 * （videos_screenshots 序号图 1..10，经中转出图），相关推荐（相似视频卡）。
 * 站点有 Bunny Shield（Argon2 工作量证明）：直连被挡时走 pb-relay 中转
 * （中转解 PoW 后取 HTML/图片/流）。播放线：直连 mp4 各清晰度 + 中转流备选。
 * 注意：请求不带 Referer（带 Referer 会触发 Shield，实测）。
 * 链接格式：<详情URL>||<enc 封面>||<enc JSON{时长,观看,点赞,时间,模特}>
 */
WidgetMetadata = {
  id: "forward.pimpbunny.xhs",
  title: "AV-PimpBunny",
  version: "1.2.1",
  requiredVersion: "0.0.7",
  continuousPlay: true,
  description: "PimpBunny · 最新/观看最多/评分最高/独家/分类 + 搜索 · 副标题带时长/观看次数/点赞/发布时间，详情带剧照与相关推荐",
  author: "小花生",
  site: "https://pimpbunny.com",
  iconurl: "https://xhs-icons.hsf134520.workers.dev/pimpbunny.png",
  icon: "https://xhs-icons.hsf134520.workers.dev/pimpbunny.png",
  detailCacheDuration: 300,
  globalParams: [
    {
      name: "relayUrl",
      title: "中转地址",
      type: "input",
      value: "https://pb-relay.hsf134520.workers.dev",
      description: "pb-relay 根地址（不带尾斜杠）；直连被 Shield 挡时走中转取页/图/流，留空只直连"
    },
    {
      name: "siteBase",
      title: "站点地址",
      type: "input",
      value: "https://pimpbunny.com",
      description: "站点换域名时改这里，不带尾斜杠"
    }
  ],
  modules: [
    { id: "loadFavorites", title: "我的收藏", functionName: "loadFavorites", type: "video", cacheDuration: 30, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadFeatured", title: "精选视频", functionName: "loadFeatured", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadLatest", title: "最新视频", functionName: "loadLatest", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    {
      id: "loadModels", title: "模特", functionName: "loadModels", type: "video", cacheDuration: 600,
      params: [
        { name: "peopleId", title: "模特", type: "input" },
        { name: "section", title: "分区", type: "enumeration", value: "works", enumOptions: [{ title: "作品", value: "works" }, { title: "资料", value: "profile" }] },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    { id: "loadViewed", title: "观看最多", functionName: "loadViewed", type: "video", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadRated", title: "评分最高", functionName: "loadRated", type: "video", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadExclusive", title: "独家", functionName: "loadExclusive", type: "video", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    {
      id: "loadCategory", title: "分类", functionName: "loadCategory", type: "video", cacheDuration: 600,
      params: [
        {
          name: "cat", title: "分类", type: "enumeration", value: "4k",
          enumOptions: [
            { value: "4k", title: "4K" }, { value: "blowjob", title: "口交" },
            { value: "sex", title: "性爱" }, { value: "anal", title: "肛交" },
            { value: "asian", title: "亚洲" }, { value: "big-boobs", title: "巨乳" },
            { value: "bbc", title: "BBC" }, { value: "bwc", title: "大白鸡巴" },
            { value: "deep-throat", title: "深喉" }, { value: "bdsm", title: "BDSM" },
            { value: "bizarre-porn", title: "猎奇" }, { value: "double-penetration", title: "双插" },
            { value: "feet", title: "恋足" }, { value: "fetish", title: "恋物" },
            { value: "gang-bang", title: "群交" }, { value: "lesbian", title: "女同" },
            { value: "outdoor", title: "户外" }, { value: "masturbation", title: "自慰" },
            { value: "threesome", title: "3P" }, { value: "striptease", title: "脱衣舞" },
            { value: "seduction", title: "诱惑" }, { value: "pawg", title: "PAWG" },
            { value: "bunnies", title: "兔女郎" }, { value: "petite", title: "娇小" },
            { value: "latina", title: "拉丁" }, { value: "teen", title: "青少年" },
            { value: "cosplay", title: "Cosplay" }, { value: "milf", title: "MILF" },
            { value: "exclusive", title: "独家" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "actors", title: "演员", functionName: "loadModels", type: "person", cacheDuration: 600,
      params: [
        { name: "peopleId", title: "演员", type: "input" },
        { name: "section", title: "分区", type: "enumeration", value: "works", enumOptions: [{ title: "作品", value: "works" }, { title: "资料", value: "profile" }] },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: {
    id: "search",
    title: "搜索",
    functionName: "search",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DEFAULT_RELAY = "https://pb-relay.hsf134520.workers.dev";
var DEFAULT_BASE = "https://pimpbunny.com";

function t(s) { return s == null ? "" : String(s).trim(); }
function relayOf(params) {
  params = params || {};
  var r = t(params.relayUrl);
  if (r === "") r = DEFAULT_RELAY;
  return r.replace(/\/+$/, "");
}
function baseOf(params) {
  params = params || {};
  var b = t(params.siteBase) || DEFAULT_BASE;
  return b.replace(/\/+$/, "");
}
function decodeHtml(s) {
  return t(s)
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}
function stripTags(s) { return decodeHtml(t(s).replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim(); }
function absUrl(base, u) {
  u = decodeHtml(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  return base + (u.charAt(0) === "/" ? u : "/" + u);
}
function imgUrl(relay, u) {
  if (!u) return "";
  if (!relay) return u;
  return relay + "/img?u=" + encodeURIComponent(u);
}
function durToSec(d) {
  var parts = t(d).split(":").map(function (x) { return parseInt(x, 10) || 0; });
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

async function httpGet(url) {
  var resp = await Widget.http.request({
    url: url, method: "GET", timeout: 25,
    headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml", "Accept-Language": "zh-CN,zh;q=0.9" }
  });
  return resp && typeof resp.data === "string" ? resp.data : "";
}
function isShield(html) {
  return !html || html.indexOf("data-pow=") >= 0 || html.indexOf("Establishing a secure connection") >= 0;
}
async function fetchPage(url, params) {
  // 中转优先：直连必撞 Shield 页（白等一趟），中转已解 PoW 且有源缓存
  var relay = relayOf(params);
  var html = "";
  if (relay) {
    for (var i = 0; i < 2; i++) {
      try {
        var rhtml = await httpGet(relay + "/html?u=" + encodeURIComponent(url));
        if (!isShield(rhtml) && rhtml.length > 5000) return rhtml;
      } catch (e) {}
    }
  }
  try { html = await httpGet(url); } catch (e) { html = ""; }
  return html;
}

// ---------- 收藏（模块 storage，长按条目加入/取消） ----------
function getFavs() {
  try { var v = Widget.storage.get("pb:favs"); var a = typeof v === "string" ? JSON.parse(v) : v; return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function setFavs(a) { try { Widget.storage.set("pb:favs", JSON.stringify(a.slice(0, 500))); } catch (e) {} }
function favAction(isFav) {
  return [{ id: "toggleFavorite", title: isFav ? "取消收藏" : "加入收藏", functionName: "toggleFavorite" }];
}
async function toggleFavorite(params) {
  params = params || {};
  var pageUrl = t(params.itemId);
  if (!pageUrl) return { message: "没拿到条目" };
  var favs = getFavs();
  for (var i = 0; i < favs.length; i++) {
    if (favs[i].link === pageUrl) { favs.splice(i, 1); setFavs(favs); return { message: "已取消收藏", refresh: true }; }
  }
  var title = t(params.title), cover = "", sub = "";
  try {
    var html = await fetchPage(pageUrl, params);
    var d = parseDetail(html, baseOf(params));
    title = title || d.title; cover = d.cover || "";
    if (d.release) sub = d.release;
  } catch (e) {}
  favs.unshift({ link: pageUrl, t: title || pageUrl, c: cover, sub: sub, at: Date.now() });
  setFavs(favs);
  return { message: "已加入收藏", refresh: true };
}
async function loadFavorites(params) {
  params = params || {};
  if (params.peopleId) return loadModelWorks(params, t(params.peopleId));
  var relay = relayOf(params);
  var favs = getFavs();
  if (!favs.length) {
    return [{ id: "pb:fav-empty", type: "url", mediaType: "movie", title: "还没有收藏", subtitle: "在任意视频上长按，选「加入收藏」", description: "在任意视频上长按，选「加入收藏」，这里就会出现", link: "pb:fav-empty" }];
  }
  return favs.map(function (f) {
    var coverShown = imgUrl(relay, f.c || "");
    var link = f.link + "||" + encodeURIComponent(f.c || "") + "||" + encodeURIComponent(JSON.stringify({}));
    return {
      id: f.link, type: "url", mediaType: "movie", title: f.t || f.link,
      subtitle: f.sub || "", description: f.sub || "",
      coverUrl: coverShown, posterPath: coverShown, backdropPath: coverShown, posterUrl: coverShown, image: coverShown,
      link: link, actions: favAction(true), customHeaders: { "User-Agent": UA }
    };
  });
}

function parseCards(html, params) {
  var base = baseOf(params);
  var relay = relayOf(params);
  var out = [];
  var seen = {};
  var favSet = {};
  getFavs().forEach(function (f) { favSet[f.link] = 1; });
  if (!html) return out;
  var re = /<a[^>]*class="[^"]*b6m-video"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(html))) {
    var href = absUrl(base, m[1]);
    if (href.indexOf("/zh/videos/") < 0) continue;
    if (seen[href]) continue;
    var inner = m[2];
    var imgM = inner.match(/<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"/) || inner.match(/<img[^>]+alt="([^"]*)"[^>]+src="([^"]+)"/);
    var cover = "", title = "";
    if (imgM) {
      if (/^https?:/.test(decodeHtml(imgM[1]))) { cover = decodeHtml(imgM[1]); title = decodeHtml(imgM[2]); }
      else { title = decodeHtml(imgM[1]); cover = decodeHtml(imgM[2]); }
    }
    if (!title) {
      var titleM = inner.match(/title="([^"]+)"/);
      if (titleM) title = decodeHtml(titleM[1]);
    }
    if (!title) continue;
    var durM = inner.match(/_duration_[^"]*"[^>]*>([^<]+)</) || inner.match(/>(\d{1,2}:\d{2}(?::\d{2})?)</);
    var duration = durM ? t(durM[1]) : "";
    var is4k = />4K</.test(inner) || /\b4K\b/.test(stripTags(inner).replace(title, ""));
    // 卡片后的信息区：模特链接 + 观看/点赞 span + 相对时间
    var tail = html.slice(re.lastIndex, re.lastIndex + 3500);
    var models = [];
    var modelObjs = [];
    var modelRe = /href="(\/zh\/(?:onlyfans-creators|models)\/[^"]+)"[^>]*>(?:<[^>]+>)*([^<]{1,60})/g;
    var mm;
    var tailHead = tail.split(/_stats_/)[0];
    while ((mm = modelRe.exec(tailHead))) {
      var name = decodeHtml(mm[2]);
      if (name && models.indexOf(name) < 0) { models.push(name); modelObjs.push({ name: name, href: absUrl(base, mm[1]) }); }
    }
    var views = "", likes = "", when = "";
    var statsIdx = tail.indexOf("_stats_");
    var statsHtml = statsIdx >= 0 ? tail.slice(statsIdx, statsIdx + 2500) : tail.slice(0, 2000);
    var spans = [];
    var spanRe = /<span>([^<]+)<\/span>/g;
    var sm;
    while ((sm = spanRe.exec(statsHtml))) spans.push(t(sm[1]));
    if (spans.length >= 1) views = spans[0];
    if (spans.length >= 2) likes = spans[1];
    var whenM = statsHtml.match(/<div>([^<]*(?:分钟前|小时前|天前|周前|个月前|年前|刚刚)[^<]*)<\/div>/);
    if (whenM) when = t(whenM[1]);
    seen[href] = 1;
    var coverShown = imgUrl(relay, cover);
    var meta = { d: duration, v: views, l: likes, w: when, m: models.join(", "), models: modelObjs, k: is4k ? 1 : 0 };
    var subParts = [];
    if (duration) subParts.push(duration);
    if (is4k) subParts.push("4K");
    if (views) subParts.push("👁 " + views);
    if (likes) subParts.push("♥ " + likes);
    if (when) subParts.push(when);
    if (models.length) subParts.push(models.join(", "));
    var link = href + "||" + encodeURIComponent(cover) + "||" + encodeURIComponent(JSON.stringify(meta));
    var item = {
      id: href,
      type: "url",
      title: title,
      subtitle: subParts.join(" · "),
      description: subParts.join(" · "),
      coverUrl: coverShown,
      posterPath: coverShown,
      backdropPath: coverShown,
      posterUrl: coverShown,
      image: coverShown,
      duration: durToSec(duration),
      durationText: duration,
      mediaType: "movie",
      link: link,
      actions: favAction(!!favSet[href]),
      customHeaders: { "User-Agent": UA }
    };
    if (modelObjs.length) item.peoples = peoplesOf(modelObjs, relay);
    out.push(item);
  }
  return out;
}

function peoplesOf(modelObjs, relay) {
  return (modelObjs || []).map(function (mo) {
    var pid = mo.href || mo.name;
    var person = { id: pid, type: "person", mediaType: "person", title: mo.name, role: "演员", link: pid };
    if (mo.avatar) { person.avatar = imgUrl(relay, mo.avatar); person.coverUrl = person.avatar; person.posterPath = person.avatar; }
    return person;
  });
}

function paged(base, path, page, query) {
  page = Number(page || 1) || 1;
  var url = base + path + (page > 1 ? page + "/" : "");
  if (query) url += "?" + query;
  return url;
}
async function loadList(params, path, query) {
  params = params || {};
  if (params.peopleId) return loadModelWorks(params, t(params.peopleId));
  var html = await fetchPage(paged(baseOf(params), path, params.page, query), params);
  return parseCards(html, params);
}
async function loadFeatured(params) { return loadList(params, "/zh/", ""); }
async function loadLatest(params) { return loadList(params, "/zh/videos/", ""); }
async function loadViewed(params) { return loadList(params, "/zh/videos/", "sort_by=video_viewed"); }
async function loadRated(params) { return loadList(params, "/zh/videos/", "sort_by=rating"); }
async function loadExclusive(params) { return loadList(params, "/zh/categories/exclusive/", ""); }
async function loadCategory(params) {
  params = params || {};
  var cat = t(params.cat) || "4k";
  return loadList(params, "/zh/categories/" + encodeURIComponent(cat) + "/", "");
}
async function search(params) {
  params = params || {};
  if (params.peopleId) return loadModelWorks(params, t(params.peopleId));
  var kw = t(params.keyword || params.wd || params.q || "");
  if (!kw) return [];
  var page = Number(params.page || 1) || 1;
  var slug = kw.replace(/\s+/g, "-");
  var url = baseOf(params) + "/zh/search/" + encodeURIComponent(slug) + "/" +
    (page > 1 ? "?videos_page=" + page : "");
  var html = await fetchPage(url, params);
  return parseCards(html, params);
}

function splitLink(link) {
  var raw = "";
  if (link && typeof link === "object") raw = t(link.link || link.id || link.url || "");
  else raw = t(link);
  var parts = raw.split("||");
  var pageUrl = t(parts[0]);
  var cover = "", meta = {};
  if (parts.length > 1) { try { cover = decodeURIComponent(parts[1]); } catch (e) {} }
  if (parts.length > 2) { try { meta = JSON.parse(decodeURIComponent(parts.slice(2).join("||"))); } catch (e) {} }
  return { pageUrl: pageUrl, cover: cover, meta: meta };
}

function parseDetail(html, base) {
  var d = { title: "", cover: "", desc: "", release: "", sources: [], cats: [], tags: [], models: [], relatedHtml: html };
  if (!html) return d;
  var ogT = html.match(/property="og:title" content="([^"]+)"/);
  if (ogT) d.title = decodeHtml(ogT[1]).replace(/\s*\|\s*PimpBunny\s*$/, "");
  var ogI = html.match(/property="og:image" content="([^"]+)"/);
  if (ogI) d.cover = decodeHtml(ogI[1]);
  var ogD = html.match(/property="og:description" content="([^"]*)"/);
  if (ogD) d.desc = decodeHtml(ogD[1]);
  var rel = html.match(/property="video:release_date" content="([^"]+)"/);
  if (rel) d.release = t(rel[1]);
  var un = decodeHtml(html);
  var srcRe = /"name":\[0,"(\d+p)"\][\s\S]{0,200}?"src":\[0,"([^"]+)"\]/g;
  var sm;
  var seenSrc = {};
  while ((sm = srcRe.exec(un))) {
    if (seenSrc[sm[2]]) continue;
    seenSrc[sm[2]] = 1;
    d.sources.push({ name: sm[1], url: sm[2] });
  }
  if (!d.sources.length) {
    var anyRe = /https:\/\/[^"\s]+get_video\/[^"\s]+_(\d+p)\.mp4\/\?v-acctoken=[^"\s]+/g;
    var am;
    while ((am = anyRe.exec(un))) {
      if (seenSrc[am[0]] || /_preview\.mp4/.test(am[0])) continue;
      seenSrc[am[0]] = 1;
      d.sources.push({ name: am[1], url: am[0] });
    }
  }
  function listAfter(label, kind) {
    var re = new RegExp(">" + label + "<\\/div>((?:<a href=\"\\/zh\\/" + kind + "\\/[^\"]+\">[^<]+<\\/a>)+)");
    var m = un.match(re);
    if (!m) return [];
    var out = [];
    var aRe = /<a href="([^"]+)">([^<]+)<\/a>/g;
    var a;
    while ((a = aRe.exec(m[1]))) out.push({ href: absUrl(base, a[1]), name: decodeHtml(a[2]) });
    return out;
  }
  var modelRe = /<a[^>]+href="(\/zh\/(?:onlyfans-creators|models)\/[^"]+)"[^>]*>\s*<div[^>]*>\s*<img src="([^"]+)" alt="([^"]+)"/g;
  var modm;
  var seenModel = {};
  while ((modm = modelRe.exec(un))) {
    if (seenModel[modm[1]]) continue;
    seenModel[modm[1]] = 1;
    d.models.push({ href: absUrl(base, modm[1]), avatar: decodeHtml(modm[2]), name: decodeHtml(modm[3]) });
    if (d.models.length >= 4) break;
  }
  d.cats = listAfter("分类", "categories");
  d.tags = listAfter("标签", "tags");
  return d;
}

function stillsOf(cover, relay) {
  var out = [];
  var m = t(cover).match(/^(https?:\/\/[^/]+\/contents\/videos_screenshots\/\d+\/\d+\/800x450\/)\d+\.jpg/);
  if (!m) return out;
  for (var i = 1; i <= 10; i++) out.push(imgUrl(relay, m[1] + i + ".jpg"));
  return out;
}

async function loadDetail(link, params) {
  var parsed = splitLink(link);
  var pageUrl = parsed.pageUrl;
  if (!pageUrl) throw new Error("空链接");
  params = params || {};
  var base = baseOf(params);
  var relay = relayOf(params);
  if (!/^https?:\/\//i.test(pageUrl)) pageUrl = absUrl(base, pageUrl);
  var html = await fetchPage(pageUrl, params);
  var d = parseDetail(html, base);
  var meta = parsed.meta || {};
  var coverRaw = parsed.cover || d.cover;
  var coverShown = imgUrl(relay, coverRaw);
  var head = [];
  if (d.release) head.push("发布时间：" + d.release);
  else if (meta.w) head.push("发布时间：" + meta.w);
  if (meta.v) head.push("观看次数：" + meta.v);
  if (meta.l) head.push("点赞：" + meta.l);
  if (meta.d) head.push("时长：" + meta.d + (meta.k ? " · 4K" : ""));
  if (meta.m) head.push("模特：" + meta.m);
  if (d.cats.length) head.push("分类：" + d.cats.map(function (c) { return c.name; }).join(" / "));
  if (d.tags.length) head.push("标签：" + d.tags.map(function (c) { return c.name; }).join(" / "));
  var desc = head.join("\n") + (d.desc ? "\n\n" + d.desc : "");
  var detail = {
    id: pageUrl,
    type: "url",
    title: d.title || pageUrl,
    subtitle: [meta.d, meta.v ? "👁 " + meta.v : "", meta.w].filter(Boolean).join(" · "),
    description: desc,
    coverUrl: coverShown,
    posterPath: coverShown,
    backdropPath: coverShown,
    posterUrl: coverShown,
    image: coverShown,
    duration: durToSec(meta.d),
    durationText: meta.d || "",
    mediaType: "movie",
    link: pageUrl + "||" + encodeURIComponent(coverRaw) + "||" + encodeURIComponent(JSON.stringify(meta)),
    customHeaders: { "User-Agent": UA }
  };
  var stills = stillsOf(coverRaw, relay);
  if (stills.length) detail.backdropPaths = stills;
  var modelObjs = d.models.length ? d.models : (meta.models || []);
  if (modelObjs.length) detail.peoples = peoplesOf(modelObjs, relay);
  if (d.sources.length) {
    meta.qs = d.sources.map(function (s) { return s.name; });
    detail.link = pageUrl + "||" + encodeURIComponent(coverRaw) + "||" + encodeURIComponent(JSON.stringify(meta));
    try { Widget.storage.set("pb:qs:" + pageUrl, JSON.stringify(meta.qs)); } catch (e) {}
    detail.actions = favAction(getFavs().some(function (f) { return f.link === pageUrl; }));
    // 不设 videoUrl/分集：Rex 才会调 loadResource 并按画质分组展示资源页签
    // （模特分集点进去就是这条已验证路径；设了 videoUrl 只剩单个「其他」资源）
  } else if (/\/(?:onlyfans-creators|models)\//.test(pageUrl)) {
    // 模特页：她的全部视频作分集。中转聚合一次拿全（真机逐页抓十几页要一分钟），失败回退逐页
    var works = null;
    if (relay) {
      try {
        var mraw = await httpGet(relay + "/model?u=" + encodeURIComponent(pageUrl));
        var mdata = JSON.parse(mraw);
        if (mdata && Array.isArray(mdata.works) && mdata.works.length) {
          var favSet2 = {};
          getFavs().forEach(function (f) { favSet2[f.link] = 1; });
          works = mdata.works.map(function (w) {
            var meta2 = { d: w.d || "", v: w.v || "", l: w.l || "", w: w.w || "", m: (w.models || []).map(function (x) { return x.name; }).join(", "), models: w.models || [], k: w.k || 0 };
            var sub2 = [w.d, w.k ? "4K" : "", w.v ? "👁 " + w.v : "", w.l ? "♥ " + w.l : "", w.w, meta2.m].filter(Boolean).join(" · ");
            var cov2 = imgUrl(relay, w.cover || "");
            return {
              id: w.href, type: "url", mediaType: "movie", title: w.title, subtitle: sub2, description: sub2,
              coverUrl: cov2, posterPath: cov2, backdropPath: cov2, posterUrl: cov2, image: cov2,
              duration: durToSec(w.d), durationText: w.d || "",
              link: w.href + "||" + encodeURIComponent(w.cover || "") + "||" + encodeURIComponent(JSON.stringify(meta2)),
              actions: favAction(!!favSet2[w.href]), customHeaders: { "User-Agent": UA }
            };
          });
        }
      } catch (e) { works = null; }
    }
    if (!works) {
    works = parseCards(html, params);
    var totalM = html.match(/(\d[\d,]*)\s*个视频/);
    var total = totalM ? parseInt(totalM[1].replace(/,/g, ""), 10) : works.length;
    var pages = Math.min(20, Math.ceil(total / 32));
    if (pages > 1) {
      var seenW = {};
      works.forEach(function (w) { seenW[w.id] = 1; });
      var pageUrls = [];
      for (var pi = 2; pi <= pages; pi++) pageUrls.push(pageUrl.replace(/\/?$/, "/") + pi + "/");
      var pageHtmls = await Promise.all(pageUrls.map(function (u) {
        return fetchPage(u, params).catch(function () { return ""; });
      }));
      pageHtmls.forEach(function (ph) {
        parseCards(ph, params).forEach(function (w) {
          if (!seenW[w.id]) { seenW[w.id] = 1; works.push(w); }
        });
      });
    }
    }
    if (works.length) {
      detail.mediaType = "tv";
      detail.episodeItems = works.map(function (w, idx) {
        return {
          id: w.id,
          type: "url",
          title: w.title,
          episode: idx + 1,
          mediaType: "movie",
          coverUrl: w.coverUrl,
          posterPath: w.posterPath || w.coverUrl,
          backdropPath: w.backdropPath || w.coverUrl,
          subtitle: w.subtitle || "",
          duration: w.duration || 0,
          durationText: w.durationText || "",
          link: w.link,
          customHeaders: { "User-Agent": UA }
        };
      });
    }
  }
  // 相关推荐：详情页相似视频卡（同列表卡结构），排除自己
  var related = parseCards(html, params).filter(function (it) { return it.id !== pageUrl; });
  if (related.length) detail.relatedItems = related.slice(0, 20);
  return detail;
}

async function loadResource(params) {
  params = params || {};
  var raw = t(params.link || params.id || "");
  if (!raw && params.item) raw = t(params.item.link || params.item.id || "");
  var parsed = splitLink(raw);
  var pageUrl = parsed.pageUrl;
  if (!pageUrl) return [];
  var base = baseOf(params);
  var relay = relayOf(params);
  if (!/^https?:\/\//i.test(pageUrl)) pageUrl = absUrl(base, pageUrl);
  var cachedQs = (parsed.meta && parsed.meta.qs) || null;
  if (!cachedQs) { try { var sv = Widget.storage.get("pb:qs:" + pageUrl); cachedQs = typeof sv === "string" ? JSON.parse(sv) : sv; } catch (e) {} }
  var d;
  if (cachedQs && cachedQs.length && relay) {
    // 详情已解析过画质：跳过再抓一遍详情页，直接给中转线（起播省一趟）
    d = { sources: cachedQs.map(function (q) { return { name: q, url: "" }; }) };
  } else {
    var html = await fetchPage(pageUrl, params);
    d = parseDetail(html, base);
  }
  var order = { "720p": 0, "1080p": 1, "480p": 2, "360p": 3, "1440p": 4, "2160p": 5 };
  var wantQ = parsed.meta && parsed.meta.q;
  d.sources.sort(function (a, b) {
    if (wantQ) { if (a.name === wantQ) return -1; if (b.name === wantQ) return 1; }
    return (order[a.name] == null ? 9 : order[a.name]) - (order[b.name] == null ? 9 : order[b.name]);
  });
  var list = [];
  d.sources.forEach(function (s) {
    if (relay) {
      list.push({
        name: s.name + " 中转",
        description: "MP4 中转",
        url: relay + "/play?q=" + encodeURIComponent(s.name) + "&u=" + encodeURIComponent(pageUrl),
        customHeaders: { "User-Agent": UA }
      });
    }
    if (s.url) list.push({
      name: s.name + " 直连",
      description: "MP4",
      url: s.url,
      customHeaders: { "User-Agent": UA }
    });
  });
  return list;
}

function parseModels(html, params) {
  var base = baseOf(params);
  var relay = relayOf(params);
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<a href="(\/zh\/(?:onlyfans-creators|models)\/[^"]+)" class="[^"]*_link_[^"]*">([\s\S]*?)<\/a>([\s\S]{0,1200}?)(?=<div class="col">|$)/g;
  var m;
  while ((m = re.exec(html))) {
    var href = absUrl(base, m[1]);
    if (seen[href]) continue;
    var inner = m[2];
    var imgM = inner.match(/<img src="([^"]+)" alt="([^"]+)"/);
    if (!imgM) continue;
    var avatar = decodeHtml(imgM[1]);
    var name = decodeHtml(imgM[2]);
    var tail = m[3] || "";
    var countM = tail.match(/(\d[\d,]*)\s*个视频/);
    var viewsM = tail.match(/<span>([\d.]+[KM]?)<\/span>/);
    var rankM = inner.match(/>(#\d+)</);
    var sub = [];
    if (rankM) sub.push(rankM[1]);
    if (countM) sub.push(countM[1] + " 个视频");
    if (viewsM) sub.push("👁 " + viewsM[1]);
    seen[href] = 1;
    var shown = imgUrl(relay, avatar);
    out.push({
      id: href,
      type: "url",
      mediaType: "tv",
      title: name,
      subtitle: sub.join(" · "),
      description: sub.join(" · "),
      avatar: shown,
      coverUrl: shown,
      posterPath: shown,
      backdropPath: shown,
      link: href
    });
  }
  return out;
}

async function loadModelWorks(params, peopleId) {
  params = params || {};
  var base = baseOf(params);
  var url = /^https?:\/\//i.test(peopleId) ? peopleId : absUrl(base, peopleId);
  var page = Number(params.page || 1) || 1;
  var pageUrl = url.replace(/\/?$/, "/") + (page > 1 ? page + "/" : "");
  var html = await fetchPage(pageUrl, params);
  return parseCards(html, params);
}

async function loadModels(params) {
  params = params || {};
  var peopleId = t(params.peopleId);
  if (peopleId) {
    if (t(params.section) === "profile") {
      var base = baseOf(params);
      var url = /^https?:\/\//i.test(peopleId) ? peopleId : absUrl(base, peopleId);
      var html = await fetchPage(url, params);
      var titleM = html.match(/<title>([^<|]+)/);
      var ogI = html.match(/property="og:image" content="([^"]+)"/);
      var avatar = ogI ? imgUrl(relayOf(params), decodeHtml(ogI[1])) : "";
      return [{
        id: url, type: "person", mediaType: "person",
        title: titleM ? decodeHtml(titleM[1]).replace(/\s*OnlyFans.*$/, "") : url,
        avatar: avatar, coverUrl: avatar, posterPath: avatar, link: url
      }];
    }
    return loadModelWorks(params, peopleId);
  }
  var page = Number(params.page || 1) || 1;
  var listUrl = baseOf(params) + "/zh/onlyfans-creators/" + (page > 1 ? page + "/" : "");
  var listHtml = await fetchPage(listUrl, params);
  return parseModels(listHtml, params);
}
