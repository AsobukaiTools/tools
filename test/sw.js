/* 起動時に最新を確認する（ネットワーク優先）。
   - 通信できれば、毎回サーバーに「変更の有無」を問い合わせる（変更なしなら「304 変更なし」の短い応答だけで済み、本文は再送されない）。
   - 通信できない／3秒以内に応答がない場合は、端末に保存済みの版を表示する。
   96adae34 は build.py が内容に応じて自動で置き換える（古い保存領域の掃除に使う）。 */
const CACHE = 'scoresheet-96adae34';
const FILES = ['./', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
const WAIT_MS = 3000;

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('scoresheet-') && k !== CACHE).map(k => caches.delete(k))))));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // cache:'no-cache' = 毎回サーバーに変更の有無を確認（変更なしなら304で本文は再送されない）
  const net = fetch(req.url, { cache: 'no-cache' }).then(async res => {
    if (!res.ok) throw new Error('bad status');
    try { await (await caches.open(CACHE)).put(req, res.clone()); } catch (_) {}
    return res;
  });
  const saved = () => caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === 'navigate' ? caches.match('./') : undefined));
  e.waitUntil(net.catch(() => {}));   // 時間切れで保存版を出した後も、裏で最新を保存しておく
  e.respondWith(
    Promise.race([net, new Promise((_, rej) => setTimeout(rej, WAIT_MS))])
      .catch(async () => (await saved()) || net)   // 保存版がなければ通信の結果を待つ
  );
});
