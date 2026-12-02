/* Shared AILAT mobile bottom navigation for customer pages */
(()=> {
 const path=location.pathname.split("/").pop()||"dashboard.html";
 const excluded=["login.html","register.html","index.html","admin_profit.html","admin_support.html","admin_withdrawals.html","support-admin.html","support_admin.html"];
 if(excluded.includes(path)||document.getElementById("ailatBottomNav")) return;
 const nav=document.createElement("nav"); nav.className="ailat-bottom-nav"; nav.setAttribute("aria-label","Main navigation");
 const items=[
  ["dashboard.html","house","Home"],["dashboard.html#services","grid-2x2","Services"],
  ["dashboard.html#wallet","wallet","Wallet"],["profile.html","user-round","Profile"]
 ];
 nav.innerHTML=items.map(([href,icon,label],i)=>'<a href="'+href+'" '+((i===0&&path==="dashboard.html")||(i===3&&path==="profile.html")?'class="active" aria-current="page"':'')+'><i data-lucide="'+icon+'"></i><span>'+label+'</span></a>').join("");
 document.body.appendChild(nav);
 if(window.lucide&&typeof window.lucide.createIcons==="function") window.lucide.createIcons();
})();