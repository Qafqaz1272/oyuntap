const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const multer = require("multer");
const { createClient } = require("@supabase/supabase-js");

const ROOT = __dirname;
require("dotenv").config({ path: path.join(ROOT, ".env") });
const PORT = Number(process.env.PORT || 3000);
const IS_VERCEL = process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);
const APP_URL = String(process.env.APP_URL || "").trim().replace(/\/+$/, "");
const ADSENSE_PUBLISHER_ID = String(process.env.ADSENSE_PUBLISHER_ID || "ca-pub-1414063384359194").trim();
const ADSENSE_PUBLISHER_ID_PATTERN = /^ca-pub-\d{16}$/;
const locales = ["az", "en", "ru", "tr"];
const genreLabels = {
  Action: { az: "Fəaliyyət", en: "Action", ru: "Экшен", tr: "Aksiyon" },
  "Action Adventure": { az: "Fəaliyyət-macəra", en: "Action adventure", ru: "Приключенческий экшен", tr: "Aksiyon-macera" },
  "Action RPG": { az: "Fəaliyyət RPG-si", en: "Action RPG", ru: "Экшен-RPG", tr: "Aksiyon RPG" },
  Adventure: { az: "Macəra", en: "Adventure", ru: "Приключения", tr: "Macera" },
  Casual: { az: "Sadə oyun", en: "Casual", ru: "Казуальная игра", tr: "Gündelik" },
  Fighting: { az: "Döyüş", en: "Fighting", ru: "Файтинг", tr: "Dövüş" },
  Horror: { az: "Qorxu", en: "Horror", ru: "Ужасы", tr: "Korku" },
  "Open World": { az: "Açıq dünya", en: "Open world", ru: "Открытый мир", tr: "Açık dünya" },
  Platformer: { az: "Platformer", en: "Platformer", ru: "Платформер", tr: "Platform" },
  Puzzle: { az: "Tapmaca", en: "Puzzle", ru: "Головоломка", tr: "Bulmaca" },
  Racing: { az: "Yarış", en: "Racing", ru: "Гонки", tr: "Yarış" },
  Roguelike: { az: "Roguelike", en: "Roguelike", ru: "Рогалик", tr: "Roguelike" },
  RPG: { az: "RPG", en: "RPG", ru: "RPG", tr: "RPG" },
  Shooter: { az: "Atışma", en: "Shooter", ru: "Шутер", tr: "Nişancı" },
  Simulation: { az: "Simulyasiya", en: "Simulation", ru: "Симулятор", tr: "Simülasyon" },
  Sports: { az: "İdman", en: "Sports", ru: "Спорт", tr: "Spor" },
  Strategy: { az: "Strategiya", en: "Strategy", ru: "Стратегия", tr: "Strateji" },
  Metroidvania: { az: "Metroidvania", en: "Metroidvania", ru: "Метроидвания", tr: "Metroidvania" }
};
function localizedGenre(genre, locale) { return genreLabels[genre]?.[locale] || genre; }
function gameArtworkAlt(title, locale) {
  const alt = {
    az: `${title} oyununun təqdimat şəkli`,
    en: `${title} game artwork`,
    ru: `Изображение игры ${title}`,
    tr: `${title} oyun görseli`
  };
  return alt[locale] || alt.en;
}
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_EMAIL = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const CONTACT_EMAIL = String(process.env.CONTACT_EMAIL || "").trim();
const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "gamexora";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY || !ADMIN_EMAIL) {
  throw new Error("Set SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, and ADMIN_EMAIL before starting the server.");
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ADMIN_EMAIL)) {
  throw new Error("ADMIN_EMAIL must be a valid email address.");
}

const authClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false }
});
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false }
});

const platforms = ["PC", "Android", "iOS", "PS1", "PS2", "PS3", "PS4", "PS5"];
const demoGames = [
  {
    id: "cyberpunk-2077", slug: "cyberpunk-2077", title: "Cyberpunk 2077",
    platforms: ["PC", "PS4", "PS5"], genre: "RPG", year: 2020, release_date: "2020-12-10",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
    screenshots: [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_2f649b68d579bf87011487d29bc4ccbfdd97d34f.1920x1080.jpg?t=1794474878",
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/900f9bda156599fcd235f08ffb64667f9baa1afe/ss_900f9bda156599fcd235f08ffb64667f9baa1afe.1920x1080.jpg?t=1794474878"
    ],
    descriptions: {
      en: "Explore Night City in a story-driven open-world RPG.",
      az: "Hekayə yönümlü açıq dünya RPG-sində Night City-ni kəşf edin.",
      ru: "Исследуйте Найт-Сити в сюжетной ролевой игре с открытым миром.",
      tr: "Hikâye odaklı açık dünya RPG'sinde Night City'yi keşfedin."
    },
    requirements: "Windows 10 64-bit · Intel Core i7-6700 / Ryzen 5 1600 · 12 GB RAM · GTX 1060 6 GB",
    featured: 1
  },
  {
    id: "elden-ring", slug: "elden-ring", title: "ELDEN RING",
    platforms: ["PC", "PS4", "PS5"], genre: "Action RPG", year: 2022, release_date: "2022-02-25",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Rise, Tarnished. Explore the vast Lands Between.",
      az: "Ayağa qalx, Söndürülmüş. Aradakı geniş Torpaqları kəşf et.",
      ru: "Восстань, Потускневший. Исследуй бескрайние Междуземья.",
      tr: "Yüksel, Lekelenmiş. Aradaki Diyarlar'ı keşfet."
    },
    requirements: "Windows 10 · Intel Core i5-8400 / Ryzen 3 3300X · 12 GB RAM · GTX 1060 3 GB",
    featured: 1
  },
  {
    id: "baldurs-gate-3", slug: "baldurs-gate-3", title: "Baldur's Gate 3",
    platforms: ["PC", "PS5"], genre: "RPG", year: 2023, release_date: "2023-08-03",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Gather your party and shape a story across the Forgotten Realms.",
      az: "Komandanı topla və Unudulmuş Aləmlərdə hekayəni özün yaz.",
      ru: "Собери отряд и создай свою историю в Забытых Королевствах.",
      tr: "Ekibini topla, Unutulmuş Diyarlar'da kendi hikâyeni yaz."
    },
    requirements: "Windows 10 · Intel i5-4690 / Ryzen 5 1500X · 8 GB RAM · GTX 970 / RX 480",
    featured: 1
  },
  {
    id: "hades", slug: "hades", title: "Hades",
    platforms: ["PC", "iOS", "PS4", "PS5"], genre: "Roguelike", year: 2020, release_date: "2020-09-17",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Defy the god of the dead in this stylish, fast-paced roguelike.",
      az: "Sürətli və rəngarəng roguelike oyununda ölülər tanrısına meydan oxu.",
      ru: "Брось вызов богу мёртвых в динамичном и стильном рогалике.",
      tr: "Hızlı ve stil sahibi roguelike'ta ölüler tanrısına meydan oku."
    },
    requirements: "Windows 7 · Dual Core 2.4 GHz · 4 GB RAM · 1 GB VRAM"
  },
  {
    id: "stardew-valley", slug: "stardew-valley", title: "Stardew Valley",
    platforms: ["PC", "Android", "iOS", "PS4"], genre: "Simulation", year: 2016, release_date: "2016-02-26",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Build a life, grow a farm, and make a home in the valley.",
      az: "Vadidə həyat qur, fermana qulluq et və öz evini yarat.",
      ru: "Начни новую жизнь, развивай ферму и создай дом в долине.",
      tr: "Vadide yeni bir hayat kur, çiftliğini büyüt ve evini yarat."
    },
    requirements: "Windows Vista · 2 GHz processor · 2 GB RAM · 256 MB video memory"
  },
  {
    id: "terraria", slug: "terraria", title: "Terraria",
    platforms: ["PC", "Android", "iOS", "PS3", "PS4"], genre: "Adventure", year: 2011, release_date: "2011-05-16",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Dig, fight, explore, and build in a world that's yours to shape.",
      az: "Qaz, döyüş, araşdır və istədiyin kimi quracağın dünyanı yarat.",
      ru: "Копай, сражайся, исследуй и строй в мире, который создаёшь сам.",
      tr: "Kaz, savaş, keşfet ve kendi dünyanı dilediğin gibi inşa et."
    },
    requirements: "Windows 7 · 2.0 GHz processor · 2.5 GB RAM · 128 MB video memory"
  },
  {
    id: "hollow-knight", slug: "hollow-knight", title: "Hollow Knight",
    platforms: ["PC", "PS4", "PS5"], genre: "Metroidvania", year: 2017, release_date: "2017-02-24",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Descend into Hallownest, a hauntingly beautiful underground kingdom.",
      az: "Kölgəli gözəlliyi olan Hallownest yeraltı səltənətinə en.",
      ru: "Спустись в мрачное и прекрасное подземное королевство Халлоунест.",
      tr: "Gizemli ve büyüleyici Hallownest yeraltı krallığına in."
    },
    requirements: "Windows 7 · Intel Core 2 Duo E5200 · 4 GB RAM · GeForce 9800GTX+"
  },
  {
    id: "genshin-impact", slug: "genshin-impact", title: "Genshin Impact",
    platforms: ["PC", "Android", "iOS", "PS4", "PS5"], genre: "Action RPG", year: 2020, release_date: "2020-09-28",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1658010/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1658010/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Journey through Teyvat and uncover the secrets of its seven nations.",
      az: "Teyvatı dolaş və onun yeddi ölkəsinin sirlərini aç.",
      ru: "Путешествуй по Тейвату и раскрывай тайны семи народов.",
      tr: "Teyvat'ta yolculuğa çık ve yedi ulusun sırlarını keşfet."
    },
    requirements: "Windows 10 · Intel Core i5 · 8 GB RAM · NVIDIA GT 1030"
  },
  {
    id: "god-of-war", slug: "god-of-war", title: "God of War",
    platforms: ["PC", "PS4"], genre: "Action", year: 2018, release_date: "2018-04-20",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Journey through a Norse world with Kratos and Atreus.",
      az: "Kratos və Atreus ilə Skandinaviya aləmlərində səyahət et.",
      ru: "Отправляйся в путешествие по скандинавским мирам с Кратосом и Атреем.",
      tr: "Kratos ve Atreus ile İskandinav diyarlarında yolculuğa çık."
    },
    requirements: "Windows 10 · Intel i5-2500K / Ryzen 3 1200 · 8 GB RAM · GTX 960"
  },
  {
    id: "dead-cells", slug: "dead-cells", title: "Dead Cells",
    platforms: ["PC", "Android", "iOS", "PS4"], genre: "Roguelike", year: 2018, release_date: "2018-08-07",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/588650/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/588650/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Fight through a sprawling, ever-changing island in a roguevania.",
      az: "Roguevania janrında daim dəyişən adada döyüşərək irəlilə.",
      ru: "Пробивайся через постоянно меняющийся остров в жанре roguevania.",
      tr: "Roguevania tarzında sürekli değişen adada savaşarak ilerle."
    },
    requirements: "Windows 7 · Intel i5+ · 2 GB RAM · Nvidia 450 GTS / Radeon HD 5750"
  },
  {
    id: "celeste", slug: "celeste", title: "Celeste",
    platforms: ["PC", "PS4"], genre: "Platformer", year: 2018, release_date: "2018-01-25",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Help Madeline survive her journey to the top of Celeste Mountain.",
      az: "Madeline-ə Celeste dağının zirvəsinə çatmaqda kömək et.",
      ru: "Помоги Мэдлин пройти путь к вершине горы Селеста.",
      tr: "Madeline'in Celeste Dağı'nın zirvesine ulaşmasına yardım et."
    },
    requirements: "Windows 7 · Intel Core i3 M380 · 2 GB RAM · Intel HD 4000"
  },
  {
    id: "portal-2", slug: "portal-2", title: "Portal 2",
    platforms: ["PC", "PS3"], genre: "Puzzle", year: 2011, release_date: "2011-04-18",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Solve mind-bending puzzles with portals, wit, and a little help from GLaDOS.",
      az: "Portal, zəka və GLaDOS-un köməyi ilə düşündürücü tapmacaları həll et.",
      ru: "Решай хитроумные головоломки с порталами, смекалкой и помощью GLaDOS.",
      tr: "Portallar, zekâ ve GLaDOS'un yardımıyla zihin açan bulmacaları çöz."
    },
    requirements: "Windows 7 · 3.0 GHz processor · 2 GB RAM · DirectX 9 graphics card"
  },
  {
    id: "tomb-raider-1", slug: "tomb-raider-1", title: "Tomb Raider I",
    platforms: ["PC", "PS1"], genre: "Adventure", year: 1996, release_date: "1996-11-14",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/224960/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/224960/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Explore ancient ruins and solve deadly puzzles in Lara Croft's first adventure.",
      az: "Lara Croftun ilk macərasında qədim xarabalıqları araşdır və təhlükəli tapmacaları həll et.",
      ru: "Исследуй древние руины и решай опасные головоломки в первом приключении Лары Крофт.",
      tr: "Lara Croft'un ilk macerasında antik kalıntıları keşfet ve tehlikeli bulmacaları çöz."
    }
  },
  {
    id: "soul-reaver", slug: "legacy-of-kain-soul-reaver", title: "Legacy of Kain: Soul Reaver",
    platforms: ["PC", "PS1"], genre: "Action Adventure", year: 1999, release_date: "1999-08-16",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/224920/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/224920/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Return to a dark fantasy world as Raziel, a wraith seeking vengeance.",
      az: "İntiqam axtaran ruh Raziel kimi qaranlıq fantastik dünyaya qayıt.",
      ru: "Вернись в мрачный фэнтезийный мир в роли призрака Разиэля, жаждущего мести.",
      tr: "İntikam arayan hayalet Raziel olarak karanlık fantastik dünyaya dön."
    }
  },
  {
    id: "grand-theft-auto-iii", slug: "grand-theft-auto-iii", title: "Grand Theft Auto III",
    platforms: ["PC", "PS2"], genre: "Action", year: 2001, release_date: "2001-10-22",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12100/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12100/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Shape your own path through the streets of Liberty City.",
      az: "Liberty City küçələrində öz yolunu seç və hekayəni yarat.",
      ru: "Выбери свой путь на улицах Либерти-Сити.",
      tr: "Liberty City sokaklarında kendi yolunu çiz."
    }
  },
  {
    id: "grand-theft-auto-vice-city", slug: "grand-theft-auto-vice-city", title: "Grand Theft Auto: Vice City",
    platforms: ["PC", "PS2"], genre: "Action", year: 2002, release_date: "2002-05-13",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12110/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12110/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "Find your place in a neon-soaked city inspired by 1980s Miami.",
      az: "1980-ci illərin Mayamisindən ilhamlanan neon şəhərdə öz yerini tap.",
      ru: "Найди своё место в неоновом городе, вдохновлённом Майами 1980-х.",
      tr: "1980'lerin Miami'sinden ilham alan neon şehirde kendi yerini bul."
    }
  },
  {
    id: "max-payne", slug: "max-payne", title: "Max Payne",
    platforms: ["PC", "PS2"], genre: "Action", year: 2001, release_date: "2001-07-23",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12140/library_600x900_2x.jpg",
    hero: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12140/library_hero.jpg",
    screenshots: [],
    descriptions: {
      en: "A New York detective fights through a noir story of betrayal and revenge.",
      az: "Nyu-York detektivi xəyanət və intiqam dolu noir hekayəsində mübarizə aparır.",
      ru: "Нью-йоркский детектив проходит сквозь нуарную историю предательства и мести.",
      tr: "New Yorklu bir dedektif, ihanet ve intikam dolu bir kara hikâyede mücadele ediyor."
    }
  }
];

const sectionsSeed = [
  ["new-releases", 0], ["popular", 1], ["pc", 2], ["android", 3],
  ["playstation", 4], ["ios", 5]
];
const settingSeeds = [
  { key: "logo", value: "OyunTap" },
  { key: "contact_email", value: "" },
  { key: "social_links", value: [] },
  { key: "review_admin_name", value: "" },
  { key: "review_admin_avatar", value: "" }
];
function parseJson(value, fallback = []) {
  if (value == null) return fallback;
  if (typeof value !== "string") return value;
  try { return JSON.parse(value); } catch { return fallback; }
}

async function queryData(query) {
  const { data, error } = await query;
  if (error) {
    const status = error.code === "23505" ? 409 : error.code === "23503" ? 400 : 500;
    const message = error.code === "23505" ? "That URL name is already in use." : error.message;
    throw Object.assign(new Error(message), { code: error.code, status });
  }
  return data;
}

async function seedInitialCatalog() {
  const { count, error } = await supabase.from("games").select("id", { count: "exact", head: true });
  if (error) throw Object.assign(new Error(error.message), { code: error.code });
  if (count) return;

  const games = demoGames.map((game) => ({
    ...game,
    platforms: game.platforms,
    descriptions: game.descriptions,
    screenshots: game.screenshots || [],
    downloads: game.downloads || [],
    trailer: game.trailer || "",
    requirements: game.requirements || "",
    featured: Boolean(game.featured),
    created_at: new Date().toISOString()
  }));
  await queryData(supabase.from("games").insert(games));

  const { count: bannerCount, error: bannerError } = await supabase.from("banners").select("id", { count: "exact", head: true });
  if (bannerError) throw Object.assign(new Error(bannerError.message), { code: bannerError.code });
  if (!bannerCount) {
    const banners = games.filter((game) => game.featured).map((game, index) => ({
      id: crypto.randomUUID(),
      title: game.title,
      description: game.descriptions.en || "",
      descriptions: game.descriptions,
      image: game.hero,
      game_id: game.id,
      sort_order: index
    }));
    await queryData(supabase.from("banners").insert(banners));
  }
}

function publicGame(row) {
  return {
    ...row,
    platforms: Array.isArray(row.platforms) ? row.platforms : [],
    descriptions: row.descriptions && typeof row.descriptions === "object" ? row.descriptions : {},
    screenshots: Array.isArray(row.screenshots) ? row.screenshots : [],
    downloads: Array.isArray(row.downloads) ? row.downloads : [],
    requirements: row.requirements || "",
    featured: Boolean(row.featured)
  };
}

async function storeData() {
  const [gameRows, banners, sections, settings, reviewStats] = await Promise.all([
    queryData(supabase.from("games").select("*").order("created_at", { ascending: false })),
    queryData(supabase.from("banners").select("*").order("sort_order").order("id")),
    queryData(supabase.from("sections").select("*").order("sort_order")),
    queryData(supabase.from("settings").select("key,value")),
    queryData(supabase.from("game_rating_summary").select("game_id,rating_count,rating_average"))
  ]);
  const config = Object.fromEntries(settingSeeds.map(({ key, value }) => [key, value]));
  settings.forEach(({ key, value }) => { config[key] = value; });
  const ratingByGame = new Map(reviewStats.map((stats) => [stats.game_id, stats]));
  const games = gameRows.map((row) => {
    const stats = ratingByGame.get(row.id);
    return {
      ...publicGame(row),
      ratingCount: Number(stats?.rating_count || 0),
      ratingAverage: Number(stats?.rating_average || 0)
    };
  });
  const configuredLogo = typeof config.logo === "string" ? config.logo : "OyunTap";
  const logo = ["oyuntap", "gamexora"].includes(configuredLogo.toLowerCase()) ? "OyunTap" : configuredLogo;
  const contactEmail = typeof config.contact_email === "string" && config.contact_email
    ? config.contact_email
    : CONTACT_EMAIL;
  const socialLinks = Array.isArray(config.social_links) ? config.social_links : [];
  const reviewAdminName = typeof config.review_admin_name === "string" ? config.review_admin_name : "";
  const reviewAdminAvatar = typeof config.review_admin_avatar === "string" ? config.review_admin_avatar : "";
  return { games, banners, sections, platforms, logo, contactEmail, socialLinks, reviewAdminName, reviewAdminAvatar };
}

function slugify(value) {
  const slug = String(value || "").normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug.slice(0, 80);
}

function listOf(value) {
  return Array.isArray(value) ? value : String(value || "").split(/[\n,]+/);
}

function requireObjectBody(req, res, next) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ error: "Request body must be a JSON object." });
  }
  next();
}

function requireArrayBody(req, res, next) {
  if (!Array.isArray(req.body)) return res.status(400).json({ error: "Request body must be an array." });
  next();
}

function validHttpUrl(value) {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function validImageSource(value) {
  return validHttpUrl(value);
}

function sessionToken(req) {
  const token = (req.headers.cookie || "").match(/(?:^|;\s*)gx_session=([a-f0-9]{64})(?:;|$)/)?.[1];
  return token || null;
}

async function ensureUniqueSlug(slug, id = null) {
  const existing = await queryData(supabase.from("games").select("id").eq("slug", slug).maybeSingle());
  if (existing && existing.id !== id) {
    throw Object.assign(new Error("That URL name is already in use."), { status: 409 });
  }
}

function cleanGame(input, id) {
  const title = String(input.title || "").trim();
  const slug = slugify(input.slug || title);
  if (!title || !slug) throw Object.assign(new Error("A game title is required."), { status: 400 });
  const requestedPlatforms = listOf(input.platforms).map((x) => String(x).trim()).filter(Boolean);
  if (requestedPlatforms.some((platform) => !platforms.includes(platform))) {
    throw Object.assign(new Error("Select at least one valid platform."), { status: 400 });
  }
  const selectedPlatforms = [...new Set(requestedPlatforms)];
  if (!selectedPlatforms.length) throw Object.assign(new Error("Select at least one valid platform."), { status: 400 });
  const rawDescriptions = typeof input.descriptions === "object" && input.descriptions !== null
    ? input.descriptions
    : { en: String(input.description || "") };
  const rawSections = rawDescriptions._sections && typeof rawDescriptions._sections === "object"
    ? rawDescriptions._sections
    : {};
  const descriptions = Object.fromEntries(locales.map((locale) => [
    locale,
    String(rawDescriptions[locale] || "").trim().slice(0, 2000)
  ]));
  descriptions._sections = Object.fromEntries(locales.map((locale) => {
    const section = rawSections[locale] && typeof rawSections[locale] === "object" ? rawSections[locale] : {};
    const faqs = Array.isArray(section.faqs) ? section.faqs.slice(0, 10).flatMap((faq) => {
      if (!faq || typeof faq !== "object") return [];
      const question = String(faq.question || "").trim().slice(0, 200);
      const answer = String(faq.answer || "").trim().slice(0, 2000);
      return question && answer ? [{ question, answer }] : [];
    }) : [];
    return [locale, {
      overview: String(section.overview || "").trim().slice(0, 12000),
      gameplay: String(section.gameplay || "").trim().slice(0, 12000),
      installation: String(section.installation || "").trim().slice(0, 8000),
      faqs
    }];
  }));
  const rawMetadata = rawDescriptions._metadata && typeof rawDescriptions._metadata === "object"
    ? rawDescriptions._metadata
    : {};
  descriptions._metadata = {
    developer: String(rawMetadata.developer || "").trim().slice(0, 120),
    publisher: String(rawMetadata.publisher || "").trim().slice(0, 120),
    minimumRequirements: String(rawMetadata.minimumRequirements || input.requirements || "").trim().slice(0, 800),
    recommendedRequirements: String(rawMetadata.recommendedRequirements || "").trim().slice(0, 800),
    fileSize: String(rawMetadata.fileSize || "").trim().slice(0, 40),
    version: String(rawMetadata.version || "").trim().slice(0, 60)
  };
  const downloadEntries = Array.isArray(input.downloads)
    ? input.downloads
    : String(input.downloads || "").split(/\r?\n/);
  const downloads = downloadEntries.flatMap((item) => {
    if (typeof item === "string") {
      const value = item.trim();
      if (!value) return [];
      if (value.includes("|")) {
        const [label, url, platform] = value.split("|").map((part) => part.trim());
        return [{ label: label || "", url: url || "", platform: platform || "" }];
      }
      return [{ label: "", url: value, platform: "" }];
    }
    if (item && typeof item === "object") {
      return [{
        label: String(item.label || ""),
        url: String(item.url || "").trim(),
        platform: String(item.platform || "")
      }];
    }
    return [];
  });
  if (downloads.some((item) => !validHttpUrl(item.url) || (item.platform && !platforms.includes(item.platform)))) {
    throw Object.assign(new Error("Each download link must be a valid HTTP(S) URL."), { status: 400 });
  }
  const screenshotUrls = listOf(input.screenshots).map((x) => String(x).trim()).filter(Boolean);
  if (screenshotUrls.some((url) => !validImageSource(url))) {
    throw Object.assign(new Error("Add a valid URL for every screenshot."), { status: 400 });
  }
  const screenshots = [...new Set(screenshotUrls)];
  const cover = String(input.cover || "").trim();
  const hero = String(input.hero || cover).trim();
  if (!validImageSource(cover)) {
    throw Object.assign(new Error("Add a valid cover image URL or upload an image."), { status: 400 });
  }
  if (!validImageSource(hero)) {
    throw Object.assign(new Error("Add a valid banner image URL or upload an image."), { status: 400 });
  }
  const trailer = String(input.trailer || "").trim();
  if (trailer) {
    let videoUrl;
    try { videoUrl = new URL(trailer); } catch {}
    const host = videoUrl?.hostname.toLowerCase().replace(/^www\./, "") || "";
    const isYoutube = host === "youtube.com" || host === "youtu.be" || host === "youtube-nocookie.com";
    const isDirectVideo = videoUrl?.protocol === "https:" && /\.(mp4|webm|m4v)$/i.test(videoUrl.pathname);
    if (!isYoutube && !isDirectVideo) {
      throw Object.assign(new Error("Video must be a YouTube URL or an HTTPS MP4, WebM, or M4V URL."), { status: 400 });
    }
  }
  return {
    id, slug, title, platforms: selectedPlatforms,
    genre: String(input.genre || "Adventure").trim().slice(0, 40),
    year: Number(input.year) || null, release_date: String(input.release_date || ""),
    descriptions, cover, hero,
    screenshots, trailer,
    requirements: String(input.requirements || "").slice(0, 800),
    downloads,
    featured: input.featured === true || input.featured === "true" || input.featured === 1
  };
}

const app = express();
if (IS_VERCEL) app.set("trust proxy", 1);
const storeEventClients = new Set();
const storeHeartbeat = IS_VERCEL ? null : setInterval(() => {
  for (const client of storeEventClients) {
    if (client.destroyed || client.writableEnded) {
      storeEventClients.delete(client);
    } else {
      client.write(": keepalive\n\n");
    }
  }
}, 25000);
storeHeartbeat?.unref();

function broadcastStoreChange() {
  for (const client of storeEventClients) {
    if (client.destroyed || client.writableEnded) {
      storeEventClients.delete(client);
    } else {
      client.write("event: store-change\ndata: {}\n\n");
    }
  }
}

function subscribeToStoreChanges() {
  const channel = supabase.channel("store-catalog-changes");
  for (const table of ["games", "banners", "sections", "settings"]) {
    channel.on("postgres_changes", { event: "*", schema: "public", table }, broadcastStoreChange);
  }
  channel.on("postgres_changes", { event: "*", schema: "public", table: "game_reviews" }, (payload) => {
    if (payload.eventType !== "INSERT" || payload.new?.status === "approved") broadcastStoreChange();
  });
  channel.subscribe((status, error) => {
    if (status === "SUBSCRIBED") {
      console.log("Supabase Realtime connected for store updates.");
    } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
      console.error(`Supabase Realtime subscription failed (${status}):`, error?.message || "Unknown error");
    }
  });
}

app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Content-Security-Policy", "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; img-src 'self' data: https:; media-src 'self' https: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.tawk.to; font-src 'self' https://fonts.gstatic.com https://*.tawk.to https://*.tawk.link data:; script-src 'self' https://*.tawk.to https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googletagservices.com; connect-src 'self' https://*.tawk.to https://*.tawk.link wss://*.tawk.to wss://*.tawk.link https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net; frame-src https://www.youtube-nocookie.com https://tawk.to https://*.tawk.to https://*.tawk.link https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://*.googlesyndication.com; form-action 'self' mailto:");
  next();
});
app.use(express.json({ limit: "1mb" }));
app.get("/health", (_req, res) => res.json({ ok: true, service: "oyuntap" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, done) => {
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.mimetype)) {
      return done(Object.assign(new Error("Upload a JPG, PNG, WebP, or AVIF image."), { status: 400 }));
    }
    done(null, true);
  }
});

app.get("/api/store", async (_req, res) => res.json(await storeData()));
app.head("/api/store/events", (_req, res) => {
  if (IS_VERCEL) return res.status(204).end();
  res.type("text/event-stream").end();
});
app.get("/api/store/events", (_req, res) => {
  if (IS_VERCEL) return res.status(204).end();
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no"
  });
  res.write("retry: 5000\n\n");
  storeEventClients.add(res);
  res.on("close", () => storeEventClients.delete(res));
});
app.get("/api/game/:slug", async (req, res) => {
  const game = await queryData(supabase.from("games").select("*").eq("slug", req.params.slug).maybeSingle());
  if (!game) return res.status(404).json({ error: "Game not found." });
  const stats = await queryData(supabase.from("game_rating_summary")
    .select("rating_count,rating_average").eq("game_id", game.id).maybeSingle());
  res.json({
    ...publicGame(game),
    ratingCount: Number(stats?.rating_count || 0),
    ratingAverage: Number(stats?.rating_average || 0)
  });
});

const requestAttempts = new Map();
function allowAttempt(key, limit = 8) {
  const now = Date.now();
  const attempt = requestAttempts.get(key);
  if (attempt && now - attempt.first < 10 * 60 * 1000 && attempt.count >= limit) return false;
  if (!attempt || now - attempt.first >= 10 * 60 * 1000) requestAttempts.set(key, { count: 1, first: now });
  else attempt.count++;
  return true;
}

app.get("/api/game/:slug/reviews", async (req, res) => {
  const game = await queryData(supabase.from("games").select("id").eq("slug", req.params.slug).maybeSingle());
  if (!game) return res.status(404).json({ error: "Game not found." });
  const reviews = await queryData(supabase.from("game_reviews")
    .select("id,display_name,rating,body,admin_reply,admin_reply_name,admin_reply_avatar,created_at")
    .eq("game_id", game.id)
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(50));
  res.json(reviews);
});

app.post("/api/game/:slug/reviews", requireObjectBody, async (req, res) => {
  const game = await queryData(supabase.from("games").select("id").eq("slug", req.params.slug).maybeSingle());
  if (!game) return res.status(404).json({ error: "Game not found." });
  const displayName = typeof req.body.display_name === "string" ? req.body.display_name.trim() : "";
  const body = typeof req.body.body === "string" ? req.body.body.trim() : "";
  const rating = Number(req.body.rating);
  if (displayName.length < 2 || displayName.length > 40 ||
      !Number.isInteger(rating) || rating < 1 || rating > 5 ||
      body.length < 10 || body.length > 1500) {
    return res.status(400).json({ error: "Enter a name, a rating, and a review of 10 to 1500 characters." });
  }
  if (!allowAttempt(`${req.ip}:game-review`, 3)) {
    return res.status(429).json({ error: "Too many reviews. Try again in a few minutes." });
  }
  const review = await queryData(supabase.from("game_reviews").insert({
    game_id: game.id,
    display_name: displayName,
    rating,
    body,
    status: "pending"
  }).select("id").single());
  res.status(201).json({ ok: true, id: review.id });
});

app.post("/api/download-link-reports", requireObjectBody, async (req, res) => {
  const slug = String(req.body.slug || "").trim();
  const url = String(req.body.url || "").trim();
  if (!slug || slug.length > 80 || !url || url.length > 2048 || !validHttpUrl(url)) {
    return res.status(400).json({ error: "Provide a valid game and download link." });
  }

  const game = await queryData(supabase.from("games").select("id,downloads").eq("slug", slug).maybeSingle());
  if (!game) return res.status(404).json({ error: "Game not found." });
  const download = (Array.isArray(game.downloads) ? game.downloads : [])
    .find((item) => item && typeof item === "object" && item.url === url);
  if (!download) return res.status(409).json({ error: "That download link is no longer available." });

  if (!allowAttempt(`${req.ip}:download-link-report`, 5)) {
    return res.status(429).json({ error: "Too many link reports. Try again in a few minutes." });
  }

  const { error } = await supabase.from("download_link_reports").insert({
    game_id: game.id,
    download_url: download.url,
    download_label: String(download.label || "").slice(0, 100),
    platform: String(download.platform || "").slice(0, 30)
  });
  if (error?.code === "23505") return res.json({ ok: true, duplicate: true });
  if (error) throw Object.assign(new Error(error.message), { code: error.code });
  res.status(201).json({ ok: true, duplicate: false });
});

function cookieOptions(maxAge) {
  return { httpOnly: true, secure: process.env.NODE_ENV === "production" || IS_VERCEL, sameSite: "strict", path: "/", maxAge };
}
async function requireAdmin(req, res, next) {
  const token = sessionToken(req);
  if (!token) return res.status(401).json({ error: "Sign in to continue." });
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const session = await queryData(supabase.from("admin_sessions").select("csrf,expires_at")
    .eq("token_hash", tokenHash).maybeSingle());
  if (!session || Date.parse(session.expires_at) < Date.now()) {
    if (session) await queryData(supabase.from("admin_sessions").delete().eq("token_hash", tokenHash));
    return res.status(401).json({ error: "Your session has expired. Sign in again." });
  }
  if (req.method !== "GET" && req.headers["x-csrf-token"] !== session.csrf) {
    return res.status(403).json({ error: "The security token is missing or expired. Sign in again." });
  }
  req.csrf = session.csrf;
  next();
}

app.post("/api/admin/login", requireObjectBody, async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = typeof req.body.password === "string" ? req.body.password : "";
  const attemptKey = `${req.ip}:password`;
  if (!allowAttempt(attemptKey)) {
    return res.status(429).json({ error: "Too many attempts. Try again in a few minutes." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email !== ADMIN_EMAIL) {
    return res.status(403).json({ error: "This email is not authorized for admin access." });
  }
  if (!password || password.length > 256) {
    return res.status(400).json({ error: "Enter a valid password." });
  }

  const { data, error } = await authClient.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.status >= 500) {
      console.error("Supabase password sign-in failed:", error.message);
      return res.status(502).json({ error: "Could not verify your login. Try again later." });
    }
    return res.status(401).json({ error: "Email or password is incorrect." });
  }
  if (data.user?.email?.toLowerCase() !== ADMIN_EMAIL) {
    return res.status(403).json({ error: "This email is not authorized for admin access." });
  }
  requestAttempts.delete(attemptKey);
  const token = crypto.randomBytes(32).toString("hex");
  const csrf = crypto.randomBytes(24).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString();
  await queryData(supabase.from("admin_sessions").delete().lt("expires_at", new Date().toISOString()));
  await queryData(supabase.from("admin_sessions").insert({ token_hash: tokenHash, csrf, expires_at: expiresAt }));
  res.cookie("gx_session", token, cookieOptions(8 * 60 * 60 * 1000)).json({ ok: true, csrf });
});

app.post("/api/admin/logout", requireAdmin, async (req, res) => {
  const token = sessionToken(req);
  if (token) await queryData(supabase.from("admin_sessions").delete()
    .eq("token_hash", crypto.createHash("sha256").update(token).digest("hex")));
  res.clearCookie("gx_session", cookieOptions(0)).json({ ok: true });
});
app.get("/api/admin/session", requireAdmin, (req, res) => res.json({ ok: true, csrf: req.csrf }));
app.get("/api/admin/download-link-reports", requireAdmin, async (_req, res) => {
  const reports = await queryData(supabase.from("download_link_reports")
    .select("id,download_url,download_label,platform,created_at,game:games(title,slug)")
    .eq("status", "open")
    .order("created_at", { ascending: false }));
  res.json(reports);
});
app.patch("/api/admin/download-link-reports/:id", requireAdmin, async (req, res) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(req.params.id)) {
    return res.status(404).json({ error: "Link report not found." });
  }
  const updated = await queryData(supabase.from("download_link_reports")
    .update({ status: "resolved", resolved_at: new Date().toISOString() })
    .eq("id", req.params.id)
    .eq("status", "open")
    .select("id")
    .maybeSingle());
  if (!updated) return res.status(404).json({ error: "Link report not found." });
  res.json({ ok: true });
});
app.get("/api/admin/reviews", requireAdmin, async (_req, res) => {
  const reviews = await queryData(supabase.from("game_reviews")
    .select("id,game_id,display_name,rating,body,status,admin_reply,admin_reply_name,admin_reply_avatar,created_at,reviewed_at,game:games(title,slug)")
    .order("created_at", { ascending: false })
    .limit(500));
  res.json(reviews);
});
app.patch("/api/admin/reviews/:id", requireAdmin, requireObjectBody, async (req, res) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(req.params.id)) {
    return res.status(404).json({ error: "Review not found." });
  }
  const updates = {};
  if (req.body.status !== undefined) {
    if (!["pending", "approved", "rejected"].includes(req.body.status)) {
      return res.status(400).json({ error: "Choose a valid review status." });
    }
    updates.status = req.body.status;
    updates.reviewed_at = req.body.status === "pending" ? null : new Date().toISOString();
  }
  if (req.body.reply !== undefined) {
    if (typeof req.body.reply !== "string" || req.body.reply.trim().length > 1500) {
      return res.status(400).json({ error: "The admin reply must be 1500 characters or fewer." });
    }
    const reply = req.body.reply.trim();
    updates.admin_reply = reply;
    if (reply) {
      const settings = await queryData(supabase.from("settings").select("key,value")
        .in("key", ["review_admin_name", "review_admin_avatar"]));
      const config = Object.fromEntries(settings.map(({ key, value }) => [key, value]));
      const adminName = typeof config.review_admin_name === "string" ? config.review_admin_name.trim() : "";
      if (!adminName) {
        return res.status(400).json({ error: "Set an admin display name before replying." });
      }
      updates.admin_reply_name = adminName.slice(0, 60);
      updates.admin_reply_avatar = typeof config.review_admin_avatar === "string" ? config.review_admin_avatar : "";
    } else {
      updates.admin_reply_name = "";
      updates.admin_reply_avatar = "";
    }
  }
  if (!Object.keys(updates).length) return res.status(400).json({ error: "Choose a review update." });
  const updated = await queryData(supabase.from("game_reviews").update(updates)
    .eq("id", req.params.id).select("id").maybeSingle());
  if (!updated) return res.status(404).json({ error: "Review not found." });
  res.json({ ok: true });
});
app.delete("/api/admin/reviews/:id", requireAdmin, async (req, res) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(req.params.id)) {
    return res.status(404).json({ error: "Review not found." });
  }
  const deleted = await queryData(supabase.from("game_reviews").delete()
    .eq("id", req.params.id).select("id").maybeSingle());
  if (!deleted) return res.status(404).json({ error: "Review not found." });
  res.json({ ok: true });
});

app.post("/api/admin/upload", requireAdmin, upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Choose an image to upload." });
  const extensions = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/avif": ".avif" };
  const objectPath = `${crypto.randomUUID()}${extensions[req.file.mimetype]}`;
  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(objectPath, req.file.buffer, {
    contentType: req.file.mimetype,
    cacheControl: "31536000",
    upsert: false
  });
  if (error) throw new Error(`Supabase Storage upload failed: ${error.message}`);
  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
  res.json({ url: data.publicUrl });
});

app.get("/api/admin/games", requireAdmin, async (_req, res) => {
  const games = await queryData(supabase.from("games").select("*").order("created_at", { ascending: false }));
  res.json(games.map(publicGame));
});
app.post("/api/admin/games", requireAdmin, requireObjectBody, async (req, res) => {
  const game = cleanGame(req.body, crypto.randomUUID());
  await ensureUniqueSlug(game.slug);
  const created = await queryData(supabase.from("games").insert(game).select("*").single());
  res.status(201).json(publicGame(created));
});
app.put("/api/admin/games/:id", requireAdmin, requireObjectBody, async (req, res) => {
  const current = await queryData(supabase.from("games").select("id").eq("id", req.params.id).maybeSingle());
  if (!current) return res.status(404).json({ error: "Game not found." });
  const game = cleanGame(req.body, current.id);
  await ensureUniqueSlug(game.slug, current.id);
  const updated = await queryData(supabase.from("games").update(game)
    .eq("id", current.id).select("*").single());
  res.json(publicGame(updated));
});
app.delete("/api/admin/games/:id", requireAdmin, async (req, res) => {
  const deleted = await queryData(supabase.from("games").delete()
    .eq("id", req.params.id).select("id").maybeSingle());
  if (!deleted) return res.status(404).json({ error: "Game not found." });
  res.json({ ok: true });
});
app.put("/api/admin/banners/:id", requireAdmin, requireObjectBody, async (req, res) => {
  const title = String(req.body.title || "").trim();
  const description = String(req.body.description || "").trim();
  const image = String(req.body.image || "").trim();
  const descriptions = req.body.descriptions && typeof req.body.descriptions === "object"
    ? req.body.descriptions
    : { en: description };
  const gameId = req.body.game_id || null;
  if (!title || !validImageSource(image)) {
    return res.status(400).json({ error: "Banner title and a valid image are required." });
  }
  if (gameId && !await queryData(supabase.from("games").select("id").eq("id", gameId).maybeSingle())) {
    return res.status(400).json({ error: "Choose an existing featured game." });
  }
  const updated = await queryData(supabase.from("banners").update({
    title, description, descriptions, image, game_id: gameId, sort_order: Number(req.body.sort_order) || 0
  }).eq("id", req.params.id).select("id").maybeSingle());
  if (!updated) return res.status(404).json({ error: "Banner not found." });
  res.json({ ok: true });
});
app.post("/api/admin/banners", requireAdmin, requireObjectBody, async (req, res) => {
  const title = String(req.body.title || "").trim();
  const image = String(req.body.image || "").trim();
  const description = String(req.body.description || "").trim();
  const descriptions = req.body.descriptions && typeof req.body.descriptions === "object"
    ? req.body.descriptions
    : { en: description };
  const gameId = req.body.game_id || null;
  if (!title || !validImageSource(image)) {
    return res.status(400).json({ error: "Banner title and a valid image are required." });
  }
  if (gameId && !await queryData(supabase.from("games").select("id").eq("id", gameId).maybeSingle())) {
    return res.status(400).json({ error: "Choose an existing featured game." });
  }
  const banner = await queryData(supabase.from("banners").insert({
    id: crypto.randomUUID(), title, description, descriptions, image, game_id: gameId,
    sort_order: Number(req.body.sort_order) || 0
  }).select("id").single());
  res.status(201).json(banner);
});
app.delete("/api/admin/banners/:id", requireAdmin, async (req, res) => {
  const deleted = await queryData(supabase.from("banners").delete()
    .eq("id", req.params.id).select("id").maybeSingle());
  if (!deleted) return res.status(404).json({ error: "Banner not found." });
  res.json({ ok: true });
});
app.put("/api/admin/sections", requireAdmin, requireArrayBody, async (req, res) => {
  const sections = req.body
    .filter((section) => sectionsSeed.some(([id]) => id === section.id))
    .map((section, index) => ({ id: section.id, visible: Boolean(section.visible), sort_order: index }));
  if (sections.length) await queryData(supabase.from("sections").upsert(sections, { onConflict: "id" }));
  res.json({ ok: true });
});
app.put("/api/admin/settings", requireAdmin, requireObjectBody, async (req, res) => {
  const logo = String(req.body.logo || "").trim().slice(0, 24) || "OyunTap";
  const contactEmail = String(req.body.contactEmail || "").trim();
  if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    return res.status(400).json({ error: "Enter a valid contact email address." });
  }
  const reviewAdminName = String(req.body.reviewAdminName || "").trim();
  const reviewAdminAvatar = String(req.body.reviewAdminAvatar || "").trim();
  if (reviewAdminName.length > 60) {
    return res.status(400).json({ error: "Admin display name must be 60 characters or fewer." });
  }
  if (reviewAdminAvatar.length > 2048 || (reviewAdminAvatar && (!validImageSource(reviewAdminAvatar) || !reviewAdminAvatar.toLowerCase().startsWith("https://")))) {
    return res.status(400).json({ error: "Admin avatar must be a valid HTTPS image URL." });
  }
  const socialLinks = listOf(req.body.socialLinks).map((value) => {
    const [label, url] = String(value).split("|").map((part) => part.trim());
    if (!label && !url) return null;
    if (!label || !validHttpUrl(url) || !url.toLowerCase().startsWith("https://")) {
      throw Object.assign(new Error("Each social link must include a label and an HTTPS URL."), { status: 400 });
    }
    return { label: label.slice(0, 30), url };
  }).filter(Boolean);
  await queryData(supabase.from("settings").upsert([
    { key: "logo", value: logo },
    { key: "contact_email", value: contactEmail },
    { key: "social_links", value: socialLinks },
    { key: "review_admin_name", value: reviewAdminName },
    { key: "review_admin_avatar", value: reviewAdminAvatar }
  ], { onConflict: "key" }));
  res.json({ ok: true });
});

function xmlEscape(value) {
  return String(value || "").replace(/[<>&'"]/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;"
  })[character]);
}
function requestOrigin(req) {
  if (process.env.NODE_ENV !== "production") return `${req.protocol}://${req.get("host")}`;
  if (APP_URL) return APP_URL;
  const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (deploymentHost) return `https://${deploymentHost}`;
  const host = (req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
  const protocol = (req.get("x-forwarded-proto") || req.protocol).split(",")[0].trim();
  return `${protocol}://${host}`;
}
function absoluteUrl(value, origin) {
  try { return new URL(value, origin).href; }
  catch { return ""; }
}
function platformSlug(platform) {
  return platform === "PlayStation" ? "playstation" : String(platform).toLowerCase();
}
function gameMetaDescription(title, gamePlatforms, description, genre, locale) {
  const suffix = {
    az: "Ekran görüntüləri, sistem tələbləri və yükləmə məlumatları.",
    en: "Screenshots, system requirements, download details, and game overview.",
    ru: "Скриншоты, системные требования и сведения о загрузке.",
    tr: "Ekran görüntüleri, sistem gereksinimleri ve indirme bilgileri."
  }[locale];
  const padding = {
    az: "Oyun məlumatları.",
    en: "Game details.",
    ru: "Описание игры.",
    tr: "Oyun bilgileri."
  }[locale];
  const prefix = `${title} (${gamePlatforms.join(", ")}): `;
  const tail = ` ${genre}. ${suffix} ${padding}`;
  const completionWords = {
    az: ["Ətraflı", "məlumat"],
    en: ["More", "details"],
    ru: ["Подробнее", "об игре"],
    tr: ["Daha", "fazla"]
  }[locale];
  let summary = String(description || "").replace(/\s+/g, " ").trim();
  let result = `${prefix}${summary}${tail}`;
  if (result.length > 160) {
    const maxSummaryLength = Math.max(0, 160 - prefix.length - tail.length);
    const summaryStart = summary.slice(0, maxSummaryLength);
    const wordBoundary = summaryStart.lastIndexOf(" ");
    summary = wordBoundary > 0 ? summaryStart.slice(0, wordBoundary) : summaryStart;
    result = `${prefix}${summary}${tail}`;
  }
  for (const word of completionWords) {
    if (result.length >= 150) break;
    if (result.length + word.length + 1 <= 160) result = `${result} ${word}`;
  }
  return result.length > 160 ? result.slice(0, 160) : result;
}
app.get("/sitemap.xml", async (req, res) => {
  const origin = requestOrigin(req);
  const games = await queryData(supabase.from("games")
    .select("slug,title,cover,hero,screenshots,platforms,created_at")
    .order("created_at", { ascending: false }));
  const platforms = new Set(games.flatMap((game) => parseJson(game.platforms, [])));
  if ([...platforms].some((platform) => /^PS[1-5]$/.test(platform))) platforms.add("PlayStation");
  const staticRoutes = [
    { path: "", priority: "1.0", changefreq: "daily" },
    ...["news", "about", "contact", "privacy-policy", "terms", "dmca", "cookie-policy"].map((path) => ({ path: `/${path}`, priority: path === "news" ? "0.6" : "0.3", changefreq: path === "news" ? "monthly" : "yearly" })),
    ...[...platforms].map((platform) => ({ path: `/platform/${platformSlug(platform)}`, priority: "0.7", changefreq: "weekly" }))
  ];
  const staticEntries = staticRoutes.flatMap((route) => locales.map((locale) => {
    const loc = `${origin}/${locale}${route.path}`;
    return `<url><loc>${xmlEscape(loc)}</loc><changefreq>${route.changefreq}</changefreq><priority>${route.priority}</priority></url>`;
  }));
  const gameEntries = games.flatMap((game) => locales.map((locale) => {
    const loc = `${origin}/${locale}/game/${encodeURIComponent(game.slug)}`;
    const lastmod = game.created_at ? `<lastmod>${xmlEscape(new Date(game.created_at).toISOString())}</lastmod>` : "";
    const imageUrls = [...new Set([game.hero, game.cover, ...parseJson(game.screenshots, [])].filter(Boolean))]
      .map((image) => absoluteUrl(image, origin))
      .filter(Boolean)
      .map((image) => `<image:image><image:loc>${xmlEscape(image)}</image:loc><image:title>${xmlEscape(game.title)}</image:title><image:caption>${xmlEscape(`${game.title} game artwork`)}</image:caption></image:image>`)
      .join("");
    return `<url><loc>${xmlEscape(loc)}</loc>${lastmod}<changefreq>weekly</changefreq><priority>0.8</priority>${imageUrls}</url>`;
  }));
  res.type("application/xml").send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${[...staticEntries, ...gameEntries].join("")}</urlset>`);
});
app.get("/robots.txt", (req, res) => res.type("text/plain").send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /*/admin\nSitemap: ${requestOrigin(req)}/sitemap.xml\n`));
app.get("/ads.txt", (_req, res) => {
  const publisherId = ADSENSE_PUBLISHER_ID_PATTERN.test(ADSENSE_PUBLISHER_ID)
    ? ADSENSE_PUBLISHER_ID.replace(/^ca-/, "")
    : "pub-0000000000000000";
  res.type("text/plain").send(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`);
});
app.get("/", (_req, res) => res.redirect(302, "/az"));
app.get(["/about", "/contact", "/privacy", "/privacy-policy", "/terms", "/dmca", "/cookie-policy"], (req, res) => {
  const destination = req.path === "/privacy" ? "/az/privacy-policy" : `/az${req.path}`;
  res.redirect(301, destination);
});

const platformNamesBySlug = {
  pc: "PC", android: "Android", ios: "iOS", playstation: "PlayStation",
  ps1: "PS1", ps2: "PS2", ps3: "PS3", ps4: "PS4", ps5: "PS5"
};
async function serveLocalizedPage(req, res, next) {
  const locale = req.params.locale || req.path.split("/").filter(Boolean)[0];
  if (!locales.includes(locale)) return next();
  const file = path.join(ROOT, "public", "index.html");
  const routeParts = req.path.split("/").filter(Boolean).slice(1);
  const origin = requestOrigin(req);
  const routeName = routeParts[0] || "";
  const canonicalParts = [...routeParts];
  if (canonicalParts[0] === "privacy") canonicalParts[0] = "privacy-policy";
  const canonicalPath = `/${locale}${canonicalParts.length ? `/${canonicalParts.map(encodeURIComponent).join("/")}` : ""}`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const pageSeo = {
    az: {
      home: ["OyunTap — yeni oyunun səni gözləyir", "Oyun kataloqunu gözdən keçir, platformanı seç, oyunçu rəylərini və bələdçiləri oxu."],
      news: ["Xəbərlər, bələdçilər və icmallar | OyunTap", "Oyun seçimini asanlaşdıran kataloq qeydləri, praktik məsləhətlər və oyunçu rəylərini anlamaq üçün qısa icmallar."],
      about: ["Haqqımızda | OyunTap", "OyunTap-ın oyun kataloqu, platforma əhatəsi və məlumatların təqdim olunması prinsipləri."],
      contact: ["Əlaqə | OyunTap", "OyunTap komandası ilə oyun kataloqu, müəllif hüquqları və sayt barədə əlaqə saxla."],
      privacy: ["Məxfilik siyasəti | OyunTap", "OyunTap kukilər, Google AdSense reklamları, üçüncü tərəf xidmətləri və şəxsi məlumatlardan necə istifadə edir."],
      terms: ["İstifadə şərtləri | OyunTap", "OyunTap oyun kataloqundan, xarici keçidlərdən və müəllif hüquqları sorğularından istifadə şərtləri."],
      dmca: ["DMCA / Müəllif hüquqları | OyunTap", "OyunTap kataloqunda müəllif hüquqları ilə bağlı müraciət və materialın araşdırılması qaydası."],
      "cookie-policy": ["Kuki siyasəti | OyunTap", "OyunTap və qoşulu xidmətlərdə kuki və oxşar yaddaş texnologiyalarının mümkün istifadəsi."],
      notFound: ["Səhifə tapılmadı | OyunTap", "Axtarılan səhifə mövcud deyil."]
    },
    en: {
      home: ["OyunTap — discover your next game", "Browse the game catalog, choose a platform, and explore player reviews and guides."],
      news: ["News, guides, and reviews | OyunTap", "Catalog notes, practical tips, and short explainers to help you choose a game with confidence."],
      about: ["About Us | OyunTap", "Learn about OyunTap's game catalog, platform coverage, and information standards."],
      contact: ["Contact Us | OyunTap", "Contact OyunTap about the game catalog, copyright requests, or the website."],
      privacy: ["Privacy Policy | OyunTap", "How OyunTap handles cookies, Google AdSense advertising, third-party services, and personal data."],
      terms: ["Terms of Service | OyunTap", "Terms for using the OyunTap catalog, external links, and copyright notices."],
      dmca: ["DMCA / Copyright | OyunTap", "How to submit a copyright notice for OyunTap catalog material and how requests are reviewed."],
      "cookie-policy": ["Cookie Policy | OyunTap", "How OyunTap and connected services may use cookies and similar storage technologies."],
      notFound: ["Page not found | OyunTap", "The requested page could not be found."]
    },
    ru: {
      home: ["OyunTap — найди свою следующую игру", "Изучайте каталог игр, выбирайте платформу и читайте отзывы игроков и гайды."],
      news: ["Новости, гайды и обзоры | OyunTap", "Заметки о каталоге, практические советы и короткие обзоры, которые помогут выбрать игру."],
      about: ["О нас | OyunTap", "Каталог игр OyunTap, поддерживаемые платформы и принципы публикации информации."],
      contact: ["Контакты | OyunTap", "Свяжитесь с OyunTap по вопросам каталога, авторских прав или сайта."],
      privacy: ["Политика конфиденциальности | OyunTap", "Как OyunTap использует файлы cookie, рекламу Google AdSense и сторонние сервисы."],
      terms: ["Условия использования | OyunTap", "Условия каталога OyunTap, внешних ссылок и обращений по авторским правам."],
      dmca: ["DMCA / Авторские права | OyunTap", "Как подать уведомление об авторских правах на материалы каталога OyunTap и как рассматриваются обращения."],
      "cookie-policy": ["Политика cookie | OyunTap", "Как OyunTap и подключённые сервисы могут использовать cookie и похожие технологии хранения."],
      notFound: ["Страница не найдена | OyunTap", "Запрошенная страница не найдена."]
    },
    tr: {
      home: ["OyunTap — sıradaki oyununu keşfet", "Oyun kataloğunu incele, platformunu seç, oyuncu yorumlarını ve rehberleri oku."],
      news: ["Haberler, rehberler ve incelemeler | OyunTap", "Oyun seçimini kolaylaştıran katalog notları, pratik ipuçları ve kısa değerlendirmeler."],
      about: ["Hakkımızda | OyunTap", "OyunTap oyun kataloğu, platform kapsamı ve bilgi yayınlama ilkeleri."],
      contact: ["İletişim | OyunTap", "Oyun kataloğu, telif hakkı bildirimleri veya web sitesi için OyunTap ile iletişime geçin."],
      privacy: ["Gizlilik Politikası | OyunTap", "OyunTap çerezleri, Google AdSense reklamlarını ve üçüncü taraf hizmetlerini nasıl kullanır."],
      terms: ["Kullanım Şartları | OyunTap", "OyunTap kataloğu, harici bağlantılar ve telif hakkı bildirimleri için kullanım şartları."],
      dmca: ["DMCA / Telif Hakkı | OyunTap", "OyunTap kataloğundaki materyaller için telif hakkı bildirimi gönderme ve inceleme süreci."],
      "cookie-policy": ["Çerez Politikası | OyunTap", "OyunTap ve bağlı hizmetlerin çerezleri ve benzer depolama teknolojilerini kullanma biçimi."],
      notFound: ["Sayfa bulunamadı | OyunTap", "İstenen sayfa bulunamadı."]
    }
  };
  const addStructuredData = (html, data) => data
    ? html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script></head>`)
    : html;
  const addPublisherScript = (html) => {
    if (!ADSENSE_PUBLISHER_ID_PATTERN.test(ADSENSE_PUBLISHER_ID)) return html;
    const publisher = escapeHtml(ADSENSE_PUBLISHER_ID);
    return html.replace("</head>", `<meta name="adsense-publisher-id" content="${publisher}"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}" crossorigin="anonymous"></script></head>`);
  };
  const sendIndex = ({ title, description, image = "", noindex = false, status = 200, structuredData } = {}) => {
    const defaultSeo = pageSeo[locale].home;
    const pageTitle = title || defaultSeo[0];
    const pageDescription = description || defaultSeo[1];
    const ogImage = absoluteUrl(image || "/images/oyuntap-logo.png", origin);
    const prerenderedPage = `<main class="content-shell seo-prerender"><article><h1>${escapeHtml(pageTitle)}</h1><p>${escapeHtml(pageDescription)}</p></article></main>`;
    let html = fs.readFileSync(file, "utf8")
      .replace(/(<div id="app">)[\s\S]*?(<\/div>\s*<script type="module")/, (_match, prefix, suffix) => `${prefix}${prerenderedPage}${suffix}`)
      .replace("<html lang=\"az\">", `<html lang="${locale}">`)
      .replace(/(<title>)[\s\S]*?(<\/title>)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(pageTitle)}${suffix}`)
      .replace(/(<meta name="description" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(pageDescription.slice(0, 160))}${suffix}`)
      .replace(/(<meta property="og:title" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(pageTitle)}${suffix}`)
      .replace(/(<meta property="og:description" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(pageDescription.slice(0, 160))}${suffix}`)
      .replace(/(<meta property="og:image" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(ogImage)}${suffix}`)
      .replace(/(<meta property="og:url" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(`${origin}${canonicalPath}`)}${suffix}`)
      .replace(/(<meta name="twitter:title" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(pageTitle)}${suffix}`)
      .replace(/(<meta name="twitter:description" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(pageDescription.slice(0, 160))}${suffix}`)
      .replace(/(<meta name="twitter:image" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(ogImage)}${suffix}`)
      .replace(/(<link rel="canonical" href=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(`${origin}${canonicalPath}`)}${suffix}`)
      .replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-image-preview:large"}">`);
    if (!noindex) {
      for (const alternateLocale of locales) {
        const alternatePath = `/${alternateLocale}${canonicalParts.length ? `/${canonicalParts.map(encodeURIComponent).join("/")}` : ""}`;
        html = html.replace("</head>", `<link rel="alternate" hreflang="${alternateLocale}" href="${escapeHtml(`${origin}${alternatePath}`)}"></head>`);
      }
      const defaultPath = `/az${canonicalParts.length ? `/${canonicalParts.map(encodeURIComponent).join("/")}` : ""}`;
      html = html.replace("</head>", `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}${defaultPath}`)}"></head>`);
    }
    html = addStructuredData(html, structuredData);
    html = addPublisherScript(html);
    if (status !== 200) res.status(status);
    return res.type("html").send(html);
  };

  if (routeName === "privacy") return res.redirect(301, `/${locale}/privacy-policy`);
  const notFound = pageSeo[locale].notFound;
  if (routeName === "game" && !routeParts[1]) return sendIndex({ title: notFound[0], description: notFound[1], noindex: true, status: 404 });
  if (routeName !== "game") {
    const staticKey = routeName === "" ? "home" : routeName === "privacy-policy" ? "privacy" : routeName;
    const staticSeo = pageSeo[locale][staticKey];
    if (routeName && !["search", "admin", "news", "about", "contact", "privacy-policy", "terms", "dmca", "cookie-policy", "platform"].includes(routeName)) {
      return sendIndex({ title: notFound[0], description: notFound[1], noindex: true, status: 404 });
    }
    if (routeName === "platform") {
      const platform = platformNamesBySlug[routeParts[1]];
      if (!platform) return sendIndex({ title: notFound[0], description: notFound[1], noindex: true, status: 404 });
      const rows = await queryData(supabase.from("games").select("platforms"));
      const hasGames = rows.some((row) => {
        const gamePlatforms = parseJson(row.platforms, []);
        return platform === "PlayStation" ? gamePlatforms.some((name) => /^PS[1-5]$/.test(name)) : gamePlatforms.includes(platform);
      });
      if (!hasGames) return sendIndex({ title: notFound[0], description: notFound[1], noindex: true, status: 404 });
      const platformLabel = platform === "PlayStation" ? "PlayStation" : platform;
      const categoryTitle = locale === "az" ? `${platformLabel} oyunları | OyunTap`
        : locale === "ru" ? `Игры ${platformLabel} | OyunTap`
          : locale === "tr" ? `${platformLabel} oyunları | OyunTap`
            : `${platformLabel} games | OyunTap`;
      const categoryDescription = locale === "az" ? `${platformLabel} platformu üçün oyunları kəşf et, janr və yeniliklərə görə nəzərdən keçir.`
        : locale === "ru" ? `Откройте игры для платформы ${platformLabel} и просматривайте каталог по жанрам и новизне.`
          : locale === "tr" ? `${platformLabel} platformundaki oyunları keşfedin, tür ve yeniliğe göre inceleyin.`
            : `Discover games for ${platformLabel} and browse the catalog by genre and release date.`;
      return sendIndex({ title: categoryTitle, description: categoryDescription });
    }
    const seo = staticSeo || (routeName === "search"
      ? [locale === "az" ? "Oyun axtarışı | OyunTap" : "Game search | OyunTap", pageSeo[locale].home[1]]
      : routeName === "admin"
        ? [locale === "az" ? "Admin | OyunTap" : "Admin | OyunTap", pageSeo[locale].home[1]]
        : notFound);
    return sendIndex({ title: seo[0], description: seo[1], noindex: routeName === "search" || routeName === "admin" });
  }

  const slug = routeParts[1];
  const game = slug ? await queryData(supabase.from("games").select("*").eq("slug", slug).maybeSingle()) : null;
  if (!game) return sendIndex({ title: notFound[0], description: notFound[1], noindex: true, status: 404 });
  const descriptions = parseJson(game.descriptions, {});
  const missingDescription = {
    az: "Bu oyun üçün qısa təsvir mövcud deyil.",
    en: "A short description is not available yet.",
    ru: "Краткое описание пока недоступно.",
    tr: "Henüz kısa bir açıklama yok."
  };
  const description = descriptions[locale] || missingDescription[locale] || game.title;
  const sectionContent = descriptions._sections?.[locale] || {};
  const gameMetadata = descriptions._metadata || {};
  const platforms = parseJson(game.platforms, []);
  const minimumRequirements = gameMetadata.minimumRequirements || game.requirements || "";
  const recommendedRequirements = gameMetadata.recommendedRequirements || "";
  const requirementsText = [minimumRequirements, recommendedRequirements].filter(Boolean).join(" · ");
  const canonical = `${origin}/${locale}/game/${encodeURIComponent(game.slug)}`;
  const metaDescription = gameMetaDescription(game.title, platforms, description, localizedGenre(game.genre, locale), locale);
  const localizedTitle = locale === "az"
    ? `${game.title} (${platforms.join(", ")}) – Oyun məlumatı və sistem tələbləri | OyunTap`
    : locale === "ru"
      ? `${game.title} (${platforms.join(", ")}) — описание и требования | OyunTap`
      : locale === "tr"
        ? `${game.title} (${platforms.join(", ")}) – Oyun bilgileri ve sistem gereksinimleri | OyunTap`
        : `${game.title} (${platforms.join(", ")}) – Gameplay, System Requirements & Details | OyunTap`;
  const defaultFaq = locale === "az" ? [
    [`${game.title} hansı platformalarda var?`, `${platforms.join(", ")}.`],
    [`${game.title} üçün sistem tələbləri nədir?`, game.requirements || "Sistem tələbləri administrator tərəfindən əlavə edilməyib."],
    [`${game.title} üçün yükləmə linki mövcuddur?`, parseJson(game.downloads, []).length ? "Yükləmə linkləri oyun səhifəsində göstərilir." : "Hazırda yükləmə linki əlavə edilməyib."]
  ] : locale === "ru" ? [
    [`На каких платформах доступна ${game.title}?`, `${platforms.join(", ")}.`],
    [`Каковы системные требования ${game.title}?`, game.requirements || "Системные требования не предоставлены."],
    [`Доступна ли ссылка для загрузки ${game.title}?`, parseJson(game.downloads, []).length ? "Ссылки указаны на странице игры." : "Ссылка для загрузки не добавлена."]
  ] : locale === "tr" ? [
    [`${game.title} hangi platformlarda mevcut?`, `${platforms.join(", ")}.`],
    [`${game.title} sistem gereksinimleri nelerdir?`, game.requirements || "Sistem gereksinimleri sağlanmamıştır."],
    [`${game.title} için indirme bağlantısı var mı?`, parseJson(game.downloads, []).length ? "Bağlantılar oyun sayfasında listelenir." : "İndirme bağlantısı eklenmemiş."]
  ] : [
    [`Which platforms support ${game.title}?`, `${platforms.join(", ")}.`],
    [`What are the system requirements for ${game.title}?`, game.requirements || "System requirements have not been provided."],
    [`Is a download link available for ${game.title}?`, parseJson(game.downloads, []).length ? "Available links are listed on this game page." : "No download link has been added."]
  ];
  const faqItems = [
    ...(Array.isArray(sectionContent.faqs) ? sectionContent.faqs.map((faq) => [faq.question, faq.answer]) : []),
    ...defaultFaq
  ].slice(0, 10);
  const htmlText = (value) => escapeHtml(value || "");
  const copy = {
    az: ["Oyuna ümumi baxış", "Oyun prosesi və xüsusiyyətlər", "Platforma və quraşdırma", "Sistem tələbləri", "Tez-tez verilən suallar", "Məlumat təqdim edilməyib."],
    en: ["Game overview", "Gameplay and features", "Platform and installation", "System requirements", "Frequently asked questions", "Information has not been provided."],
    ru: ["Об игре", "Игровой процесс и особенности", "Платформы и установка", "Системные требования", "Часто задаваемые вопросы", "Информация не предоставлена."],
    tr: ["Oyun hakkında", "Oynanış ve özellikler", "Platformlar ve kurulum", "Sistem gereksinimleri", "Sık sorulan sorular", "Bu bilgi sağlanmamıştır."]
  }[locale];
  const requirementLabels = {
    az: ["Minimum tələblər", "Tövsiyə olunan tələblər"],
    en: ["Minimum requirements", "Recommended requirements"],
    ru: ["Минимальные требования", "Рекомендуемые требования"],
    tr: ["Minimum gereksinimler", "Önerilen gereksinimler"]
  }[locale];
  const requirementsMarkup = [
    minimumRequirements ? `<p><strong>${htmlText(requirementLabels[0])}:</strong> ${htmlText(minimumRequirements)}</p>` : "",
    recommendedRequirements ? `<p><strong>${htmlText(requirementLabels[1])}:</strong> ${htmlText(recommendedRequirements)}</p>` : ""
  ].join("") || `<p>${htmlText(copy[5])}</p>`;
  const imageUrls = [...new Set([game.hero, game.cover, ...parseJson(game.screenshots, [])].filter(Boolean))];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoGame",
        name: game.title,
        description,
        image: imageUrls.map((image) => absoluteUrl(image, origin)),
        genre: game.genre,
        gamePlatform: platforms,
        operatingSystem: platforms.join(", "),
        applicationCategory: "Game",
        datePublished: game.release_date || undefined,
        ...(gameMetadata.developer ? { author: { "@type": "Organization", name: gameMetadata.developer } } : {}),
        ...(gameMetadata.publisher ? { publisher: { "@type": "Organization", name: gameMetadata.publisher } } : {}),
        url: canonical
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "OyunTap", item: `${origin}/${locale}` },
          { "@type": "ListItem", position: 2, name: platforms[0] || game.genre, item: `${origin}/${locale}/platform/${platformSlug(platforms[0] || "pc")}` },
          { "@type": "ListItem", position: 3, name: game.title, item: canonical }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map(([question, answer]) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer }
        }))
      }
    ]
  };
  const prerenderedGame = `<main class="content-shell game-prerender"><article><header><img src="${htmlText(absoluteUrl(game.hero || game.cover, origin))}" alt="${htmlText(gameArtworkAlt(game.title, locale))}" width="1600" height="900" fetchpriority="high"><p>${htmlText(platforms.join(" · "))} · ${htmlText(localizedGenre(game.genre, locale))}</p><h1>${htmlText(game.title)}</h1></header><section><h2>${htmlText(copy[0])}</h2><p>${htmlText(sectionContent.overview || description)}</p></section><section><h2>${htmlText(copy[1])}</h2><p>${htmlText(sectionContent.gameplay || copy[5])}</p></section>${platforms.includes("PC") ? `<section><h2>${htmlText(copy[3])}</h2><p>${htmlText(game.requirements || copy[5])}</p></section>` : ""}<section><h2>${htmlText(copy[2])}</h2><p>${htmlText(sectionContent.installation || platforms.join(", "))}</p></section><section><h2>${htmlText(copy[4])}</h2>${faqItems.map(([question, answer]) => `<h3>${htmlText(question)}</h3><p>${htmlText(answer)}</p>`).join("")}</section></article></main>`;
  const prerenderedGameWithRequirements = platforms.includes("PC")
    ? prerenderedGame.replace(`<p>${htmlText(game.requirements || copy[5])}</p>`, requirementsMarkup)
    : prerenderedGame;
  let html = fs.readFileSync(file, "utf8")
    .replace(/(<div id="app">)[\s\S]*?(<\/div>\s*<script type="module")/, (_match, prefix, suffix) => `${prefix}${prerenderedGameWithRequirements}${suffix}`)
    .replace("<html lang=\"az\">", `<html lang="${locale}">`)
    .replace(/(<title>)[\s\S]*?(<\/title>)/, (_match, prefix, suffix) => `${prefix}${htmlText(localizedTitle)}${suffix}`)
    .replace(/(<meta name="description" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(metaDescription)}${suffix}`)
    .replace(/(<meta property="og:title" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(localizedTitle)}${suffix}`)
    .replace(/(<meta property="og:description" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(metaDescription)}${suffix}`)
    .replace(/(<meta property="og:image" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(absoluteUrl(game.hero || game.cover, origin))}${suffix}`)
    .replace(/(<meta property="og:url" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(canonical)}${suffix}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(localizedTitle)}${suffix}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(metaDescription)}${suffix}`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(absoluteUrl(game.hero || game.cover, origin))}${suffix}`)
    .replace(/(<link rel="canonical" href=")[^"]*(">)/, (_match, prefix, suffix) => `${prefix}${htmlText(canonical)}${suffix}`)
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="index,follow,max-image-preview:large">')
    .replace("</head>", `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script></head>`);
  for (const alternateLocale of locales) {
    const alternate = `${origin}/${alternateLocale}/game/${encodeURIComponent(game.slug)}`;
    html = html.replace("</head>", `<link rel="alternate" hreflang="${alternateLocale}" href="${htmlText(alternate)}"></head>`);
  }
  html = html.replace("</head>", `<link rel="alternate" hreflang="x-default" href="${htmlText(`${origin}/az/game/${encodeURIComponent(game.slug)}`)}"></head>`);
  if (ADSENSE_PUBLISHER_ID_PATTERN.test(ADSENSE_PUBLISHER_ID)) {
    const publisher = htmlText(ADSENSE_PUBLISHER_ID);
    html = html.replace("</head>", `<meta name="adsense-publisher-id" content="${publisher}"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}" crossorigin="anonymous"></script></head>`);
  }
  return res.type("html").send(html);
}
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  if (!locales.includes(req.path.split("/").filter(Boolean)[0])) return next();
  return serveLocalizedPage(req, res, next);
});
app.use(express.static(path.join(ROOT, "public"), { maxAge: process.env.NODE_ENV === "production" ? "1h" : 0 }));
app.use((error, _req, res, _next) => {
  console.error(error);
  const status = error.status || (error instanceof multer.MulterError ? 400 : 500);
  res.status(status).json({ error: status === 500 ? "Something went wrong. Please try again." : error.message });
});

const startup = seedInitialCatalog().then(() => {
  if (!IS_VERCEL) subscribeToStoreChanges();
  if (!IS_VERCEL) app.listen(PORT, () => console.log(`OyunTap is running on port ${PORT}`));
});

startup.catch((error) => {
  console.error("Could not initialize Supabase data:", error.message);
  if (!IS_VERCEL) process.exitCode = 1;
});

module.exports = app;
