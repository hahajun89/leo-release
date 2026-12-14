// 레오 모바일 서비스 워커: 알림 받기 · 알림을 누르면 앱 열기
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "레오", {
    body: d.body || "새 소식이 있어요",
    icon: "icon-192.png", badge: "icon-192.png",
    tag: d.id || "leo", renotify: !!d.important, requireInteraction: !!d.important,
    data: { id: d.id || "" }
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const id = (e.notification.data || {}).id || "";
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) { if ("focus" in c) { c.postMessage({ open: id }); return c.focus(); } }
    return self.clients.openWindow("./" + (id ? "#p=" + id : ""));
  })());
});
