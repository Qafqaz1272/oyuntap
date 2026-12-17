require("dotenv").config();

const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const { createClient } = require("@supabase/supabase-js");

const ROOT = path.join(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const SQLITE_PATH = path.join(DATA_DIR, "gamexora.sqlite");
const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "gamexora";
const extensions = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif"
};
const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before importing the SQLite catalog.");
}
if (!fs.existsSync(SQLITE_PATH)) {
  throw new Error(`SQLite migration source not found: ${SQLITE_PATH}`);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false }
});
const db = new DatabaseSync(SQLITE_PATH);

function parseJson(value, fallback) {
  if (value == null) return fallback;
  if (typeof value !== "string") return value;
  try { return JSON.parse(value); } catch { return fallback; }
}

async function uploadImage(value) {
  const match = /^\/uploads\/([a-zA-Z0-9._-]+)$/.exec(String(value || ""));
  if (!match) return value;

  const filename = match[1];
  const type = extensions[path.extname(filename).toLowerCase()];
  if (!type) throw new Error(`Unsupported stored image type: ${filename}`);
  const candidates = [
    path.join(DATA_DIR, "uploads", filename),
    path.join(ROOT, "uploads", filename)
  ];
  const localPath = candidates.find((candidate) => fs.existsSync(candidate));
  if (!localPath) throw new Error(`Stored image is missing: ${filename}`);

  const { error } = await supabase.storage.from(BUCKET).upload(filename, fs.readFileSync(localPath), {
    contentType: type,
    cacheControl: "31536000",
    upsert: true
  });
  if (error) throw new Error(`Could not migrate ${filename}: ${error.message}`);
  return supabase.storage.from(BUCKET).getPublicUrl(filename).data.publicUrl;
}

async function migrate() {
  const games = db.prepare("SELECT * FROM games ORDER BY created_at").all();
  const banners = db.prepare("SELECT * FROM banners ORDER BY sort_order").all();
  const sections = db.prepare("SELECT * FROM sections ORDER BY sort_order").all();
  const settings = db.prepare("SELECT key,value FROM settings").all();

  const gameRows = [];
  for (const game of games) {
    gameRows.push({
      ...game,
      platforms: parseJson(game.platforms, []),
      descriptions: parseJson(game.descriptions, {}),
      cover: await uploadImage(game.cover),
      hero: await uploadImage(game.hero),
      screenshots: await Promise.all(parseJson(game.screenshots, []).map(uploadImage)),
      downloads: parseJson(game.downloads, []),
      featured: Boolean(game.featured)
    });
  }
  if (gameRows.length) {
    const { error } = await supabase.from("games").upsert(gameRows, { onConflict: "id" });
    if (error) throw new Error(`Could not migrate games: ${error.message}`);
  }

  if (sections.length) {
    const sectionRows = sections.map((section) => ({
      id: section.id,
      visible: Boolean(section.visible),
      sort_order: section.sort_order
    }));
    const { error } = await supabase.from("sections").upsert(sectionRows, { onConflict: "id" });
    if (error) throw new Error(`Could not migrate homepage sections: ${error.message}`);
  }

  if (settings.length) {
    const settingRows = settings.map(({ key, value }) => ({
      key,
      value: key === "social_links" ? parseJson(value, []) : value
    }));
    const { error } = await supabase.from("settings").upsert(settingRows, { onConflict: "key" });
    if (error) throw new Error(`Could not migrate site settings: ${error.message}`);
  }

  const bannerRows = [];
  for (const banner of banners) {
    bannerRows.push({
      ...banner,
      descriptions: parseJson(banner.descriptions, {}),
      image: await uploadImage(banner.image)
    });
  }
  if (bannerRows.length) {
    const { error } = await supabase.from("banners").upsert(bannerRows, { onConflict: "id" });
    if (error) throw new Error(`Could not migrate banners: ${error.message}`);
  }

  console.log(`Migrated ${gameRows.length} games, ${bannerRows.length} banners, ${sections.length} sections, and ${settings.length} settings.`);
  console.log("Admin password accounts and sessions were not imported; sign-in uses the configured Gmail OTP.");
}

migrate().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
}).finally(() => db.close());
