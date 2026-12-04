const CACHE_NAME="ailat-data-sub-shell-v11";
const APP_SHELL=["/","/index.html","/login.html","/register.html","/dashboard.html","/cashback.html","/airtime.html","/airtime_order_summary.html","/airtime_to_cash.html","/airtime_to_cash_summary.html","/alpha.html","/alpha_numbers.html","/borrowers.html","/bulk_sms.html","/data.html","/data_card_printing.html","/electricity.html","/electricity_order_summary.html","/esim.html","/exam_order_summary.html","/exam_result.html","/faqs.html","/fund_wallet.html","/gift_card.html","/giftcards.html","/kirani.html","/kirani_numbers.html","/order_summary.html","/profile.html","/recharge_card_printing.html","/referral.html","/referral_guide.html","/sak_numbers.html","/settings.html","/smile.html","/smile_numbers.html","/support.html","/transaction_history.html","/transaction_security.html","/tv.html","/tv_order_summary.html","/vitel.html","/withdrawal.html","/manifest.webmanifest?v=4","/assets/ailat-logo.svg?v=20261130","/assets/ailat-mark.svg?v=20261130","/assets/ailat-logo.svg?v=20261129","/assets/ailat-theme.css?v=6"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
 const request=event.request;if(request.method!=="GET")return;
 const url=new URL(request.url);if(url.origin!==self.location.origin)return;
 if(request.mode==="navigate"){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE_NAME);
   const cached=await cache.match(request);
   const update=fetch(request).then(response=>{
    if(response.ok)cache.put(request,response.clone());
    return response;
   }).catch(()=>null);
   if(cached){event.waitUntil(update);return cached;}
   const fresh=await update;
   return fresh||await cache.match("/login.html")||Response.error();
  })());
  return;
 }
 event.respondWith(caches.match(request).then(cached=>{const network=fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;}).catch(()=>cached);return cached||network;}));
});