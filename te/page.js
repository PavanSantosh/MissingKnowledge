/* Missing Knowledge Telugu article page: switches between the article, wikitext and history views (#slug, #slug-source, #slug-history). */
(function(){
  var slug=document.body.getAttribute('data-slug');
  var secs=[].slice.call(document.querySelectorAll('section[data-view]'));
  var cur=null;
  function show(n){ secs.forEach(function(s){s.hidden=(s.getAttribute('data-view')!==n);}); cur=n; }
  function route(){
    var h=decodeURIComponent((location.hash||'').slice(1));
    if(h && secs.some(function(s){return s.getAttribute('data-view')===h;})){ if(cur!==h){show(h);window.scrollTo(0,0);} return; }
    var el=h&&document.getElementById(h);
    if(el){ var s=el.closest('section[data-view]'); if(s){ var n=s.getAttribute('data-view'); if(cur!==n) show(n); el.scrollIntoView(); return; } }
    if(!cur) show(slug);
  }
  window.addEventListener('hashchange',route); route();
  [].forEach.call(document.querySelectorAll('button[id^="cp"]'),function(b){
    var k=b.id.slice(2), w=document.getElementById('wt'+k), m=document.getElementById('cpm'+k);
    if(!w||!m) return;
    b.addEventListener('click',function(){
      function sel(){var r=document.createRange();r.selectNodeContents(w);var s=getSelection();s.removeAllRanges();s.addRange(r);m.textContent='ఎంచుకున్నాం, Ctrl/Cmd+C నొక్కండి';}
      try{navigator.clipboard.writeText(w.textContent).then(function(){m.textContent='కాపీ అయింది';},sel);}catch(e){sel();}
    });
  });
})();
