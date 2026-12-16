/* Cookie-ruta och Microsoft Clarity.
   Clarity laddas bara om besökaren klickar Godkänn. Valet sparas i webbläsaren.
   Länkar eller knappar med attributet data-cookieval öppnar rutan igen. */
(function(){
  var CLARITY_ID = 'zsyecsr9d4';
  var NYCKEL = 'fenstro-cookies';
  var laddad = false;

  function las(){ try { return localStorage.getItem(NYCKEL); } catch(e){ return null; } }
  function spara(v){ try { localStorage.setItem(NYCKEL, v); } catch(e){} }

  function laddaClarity(){
    if (laddad) return;
    laddad = true;
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", CLARITY_ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }

  function tabortClarity(){
    if (window.clarity) window.clarity('consent', false);
    ['_clck', '_clsk'].forEach(function(n){
      document.cookie = n + '=; Max-Age=0; path=/';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
    });
  }

  var stil = '' +
    '.ck-bg{position:fixed;inset:0;z-index:70;background:rgba(15,42,74,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);' +
    'display:grid;place-items:center;padding:20px;font-family:Montserrat,system-ui,sans-serif}' +
    '.ck{background:#fff;color:#0F2A4A;border-radius:24px;padding:36px 32px 28px;max-width:460px;width:100%;text-align:center;' +
    'box-shadow:0 40px 80px -20px rgba(0,0,0,.5);font-size:16px;line-height:1.55}' +
    '.ck__ikon{width:64px;height:64px;margin:0 auto 18px;border-radius:50%;background:#F3F6F9;display:grid;place-items:center;font-size:30px}' +
    '.ck b{display:block;font-size:22px;font-weight:800;letter-spacing:-.01em;margin-bottom:10px}' +
    '.ck p{margin:0;color:#5A6B7C}' +
    '.ck a{color:#3a87b8;font-weight:600}' +
    '.ck__btns{display:flex;gap:10px;margin-top:26px}' +
    '.ck__btns button{flex:1;font:inherit;font-weight:700;font-size:16px;padding:15px 18px;border-radius:999px;cursor:pointer;' +
    'border:2px solid #0F2A4A;background:#fff;color:#0F2A4A}' +
    '.ck__btns button:hover{background:#F3F6F9}' +
    '.ck__btns button:focus-visible{outline:3px solid #5FA8D3;outline-offset:2px}' +
    'html.ck-las{overflow:hidden}' +
    '@media(max-width:420px){.ck{padding:30px 22px 22px}.ck__btns{flex-direction:column-reverse}}';

  function visaRuta(){
    if (document.querySelector('.ck-bg')) return;
    if (!document.getElementById('ck-stil')) {
      var s = document.createElement('style'); s.id = 'ck-stil'; s.textContent = stil;
      document.head.appendChild(s);
    }
    var bg = document.createElement('div');
    bg.className = 'ck-bg';
    var ruta = document.createElement('div');
    ruta.className = 'ck';
    bg.appendChild(ruta);
    document.documentElement.classList.add('ck-las');
    ruta.setAttribute('role', 'dialog'); ruta.setAttribute('aria-modal', 'true');
    ruta.setAttribute('aria-label', 'Cookies');
    ruta.innerHTML =
      '<div class="ck__ikon" aria-hidden="true">🍪</div>' +
      '<b>Får vi använda cookies?</b>' +
      '<p>Vi vill se hur sidan används så att vi kan göra den bättre. Det gör vi med Microsoft Clarity, som använder cookies. ' +
      '<a href="integritet.html#cookies">Läs mer</a></p>' +
      '<div class="ck__btns"><button type="button" data-val="nej">Neka</button>' +
      '<button type="button" data-val="ja">Godkänn</button></div>';
    ruta.addEventListener('click', function(e){
      var v = e.target.getAttribute && e.target.getAttribute('data-val');
      if (!v) return;
      spara(v);
      if (v === 'ja') laddaClarity(); else tabortClarity();
      bg.remove(); document.documentElement.classList.remove('ck-las');
    });
    document.body.appendChild(bg);
  }

  document.addEventListener('click', function(e){
    var el = e.target.closest && e.target.closest('[data-cookieval]');
    if (!el) return;
    e.preventDefault();
    visaRuta();
  });

  var val = las();
  if (val === 'ja') laddaClarity();
  else if (val !== 'nej') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', visaRuta);
    else visaRuta();
  }
})();
