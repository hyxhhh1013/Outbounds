#!/usr/bin/env node
/**
 * Outbounds Daily Signal Curator
 *
 * Fetches top technical / AI / creative-coding stories from Hacker News
 * and formats them into Outbounds `hacker` universe cards.
 *
 * Usage:
 *   node scripts/curate-daily.mjs            # dry-run preview (default)
 *   node scripts/curate-daily.mjs --apply    # upsert directly into dev.db
 *   node scripts/curate-daily.mjs --limit=3 --apply
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HN_API = 'https://hacker-news.firebaseio.com/v0';
const DEFAULT_LIMIT = 3;

const args = process.argv.slice(2);
const shouldApply = args.includes('--apply');
const limitArg = args.find((a) => a.startsWith('--limit='));
const limit = Math.max(1, Math.min(8, Number(limitArg?.split('=')[1] || DEFAULT_LIMIT)));

const DEFAULT_COVER_IMAGES = [
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
];

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function curateHackerNews() {
  const topIds = await fetchJson(`${HN_API}/topstories.json`);
  const candidates = topIds.slice(0, 25);

  const stories = [];
  for (const id of candidates) {
    if (stories.length >= limit) break;
    try {
      const item = await fetchJson(`${HN_API}/item/${id}.json`);
      if (!item || item.type !== 'story' || !item.title || !item.url) continue;
      if ((item.score ?? 0) < 80) continue;
      stories.push(item);
    } catch {
      // skip transient item errors
    }
  }

  return stories.map((story, idx) => {
    const host = (() => {
      try {
        return new URL(story.url).hostname.replace(/^www\./, '');
      } catch {
        return 'news.ycombinator.com';
      }
    })();

    return {
      id: `hn-${story.id}`,
      type: 'knowledge',
      universeId: 'hacker',
      title: `[HN 热议] ${story.title}`,
      preview: `来自 ${host} 的极客前沿信号（HN 热度 ${story.score} 分 · ${story.descendants ?? 0} 条讨论）。点击「AI 跨界翻译」可将这篇工程议题转译为艺术或二次元视角。`,
      content: `原文链接：${story.url}\nHacker News 讨论：https://news.ycombinator.com/item?id=${story.id}\n提交者：@${story.by || 'hn_curator'}\n当前热度：${story.score} points / ${story.descendants ?? 0} comments。\n\n由 Outbounds Daily Curator 自动采集，欢迎使用右下角「神经翻译官」将其跨界转译并展开讨论。`,
      author: story.by || 'HN_Curator',
      price: 20,
      image: DEFAULT_COVER_IMAGES[idx % DEFAULT_COVER_IMAGES.length],
    };
  });
}

async function applyToDatabase(cards) {
  const { default: Database } = await import('better-sqlite3');
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const dbPath = path.resolve(__dirname, '..', 'dev.db');
  const db = new Database(dbPath);

  const now = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO Card (id, type, universeId, title, preview, content, author, price, image, createdAt, updatedAt)
    VALUES (@id, @type, @universeId, @title, @preview, @content, @author, @price, @image, @createdAt, @updatedAt)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      preview = excluded.preview,
      content = excluded.content,
      updatedAt = excluded.updatedAt
  `);

  const upsertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run({ ...item, createdAt: now, updatedAt: now });
    }
  });

  upsertMany(cards);
  db.close();
  console.log(`[curate-daily] Upserted ${cards.length} HN signal cards into ${dbPath}`);
}

async function main() {
  console.log(`[curate-daily] Fetching top ${limit} Hacker News signals...`);
  const cards = await curateHackerNews();

  if (cards.length === 0) {
    console.log('[curate-daily] No qualifying stories found.');
    return;
  }

  if (shouldApply) {
    await applyToDatabase(cards);
  } else {
    console.log('[curate-daily] Dry-run preview (pass --apply to write into dev.db):');
    console.log(JSON.stringify(cards, null, 2));
  }
}

main().catch((err) => {
  console.error('[curate-daily] Failed:', err.message);
  process.exit(1);
});
