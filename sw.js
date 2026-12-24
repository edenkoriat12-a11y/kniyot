// shows the alerts of the shopping app. Keeps no files and touches no page
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={}; try{ d=e.data.json(); }catch(_){}
  e.waitUntil(self.registration.showNotification(String(d.t||'הקניות שלנו'),{body:String(d.b||''),icon:'icon-192.png',badge:'icon-192.png',lang:'he',dir:'rtl',...(d.g?{tag:String(d.g),renotify:true}:{})}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')));
});
