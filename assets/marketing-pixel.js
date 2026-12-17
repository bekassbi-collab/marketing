(function(){
'use strict';if(window.marketingPixels)return;
// Пиксели TikTok и Meta запускаются сразу при открытии страницы, без плашки согласия.
let started=false,leadSent=false;
try{localStorage.removeItem('marketing_consent_v1')}catch(_){}
function start(){if(started)return;started=true;
!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie','holdConsent','revokeConsent','grantConsent'];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r='https://analytics.tiktok.com/i18n/pixel/events.js';ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement('script');n.type='text/javascript';n.async=true;n.src=r+'?sdkid='+e+'&lib='+t;d.head.appendChild(n)};ttq.load('DBVB753C77UB463C8ON0');ttq.page()}(window,document,'ttq');
if(typeof window.startMetaPixel==='function')window.startMetaPixel()}
window.marketingPixels={allowed:()=>true,submitForm(){if(!started||leadSent)return;leadSent=true;window.ttq.track('SubmitForm')}};
start();})();
