/* Dibs email sign-up for the landing pages: an inline card above the footer and a small slide-in.
   Same opt-in as the app: nobody is added without ticking the box. Posts to the server's /subscribe,
   which records the consent and adds the person to the Klaviyo Email List. */
(function(){
  var TEXT='Yes, email me deals, sale reminders and Dibs news. Unsubscribe anytime.';
  var cfg=window.DIBS_CONFIG||{};var api=(cfg.apiBase||'').replace(/\/$/,'')||'/api';
  var src='website-'+(location.pathname.replace(/^\/|\.html$/g,'')||'home');
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var css='.dsu{background:#FBE7EE;border:1px solid #F6D3DF;border-radius:22px;padding:22px;max-width:640px;margin:28px auto;color:#2B1B1F;font:inherit}'+
   '.dsu b{display:block;font-size:20px;margin-bottom:4px}.dsu p{margin:0 0 12px;color:#5b464c;font-size:15px}'+
   '.dsu .r{display:flex;gap:8px}.dsu input[type=email]{flex:1;min-width:0;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid #efd3dc;border-radius:14px;background:#fff;color:#2B1B1F}'+
   '.dsu button{font:inherit;font-weight:700;font-size:15px;border:0;border-radius:14px;padding:0 18px;background:#E8457A;color:#fff;cursor:pointer}'+
   '.dsu button:disabled{opacity:.6}.dsu label{display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:13px;color:#5b464c;cursor:pointer}'+
   '.dsu label input{margin-top:2px;accent-color:#E8457A}.dsu .m{min-height:1em;margin:8px 0 0;font-size:13px;color:#C2366A}.dsu .hp{position:absolute;left:-9999px}'+
   '.dsx{position:fixed;right:16px;bottom:16px;z-index:9999;max-width:360px;margin:0;box-shadow:0 12px 40px rgba(43,27,31,.18);transform:translateY(140%);transition:transform .35s ease}'+
   '.dsx.on{transform:none}.dsx .c{position:absolute;top:8px;right:10px;background:none;color:#8a767c;font-size:22px;padding:4px 8px}'+
   '@media(max-width:520px){.dsx{left:12px;right:12px;bottom:12px;max-width:none}.dsx{display:none!important}.dsu .r{flex-direction:column}.dsu button{padding:12px}}';
  function form(cls,close){return '<form class="dsu '+cls+'" novalidate>'+(close?'<button type="button" class="c" aria-label="Close">×</button>':'')+
   '<b>Get price-drop alerts ♡</b><p>Sale reminders for the January sales, Valentine’s, EOFY and more. No spam.</p>'+
   '<div class="r"><input type="email" name="email" placeholder="Your email" autocomplete="email" aria-label="Email" required><button type="submit">Sign up</button></div>'+
   '<input type="text" name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">'+
   '<label><input type="checkbox" name="consent"><span>'+TEXT+'</span></label><p class="m" role="status"></p></form>'}
  function done(){set('dibs_su','1');document.querySelectorAll('.dsu').forEach(function(f){f.innerHTML='<b>You’re on the list ♡</b><p>Check your inbox soon.</p>'})}
  document.addEventListener('submit',function(e){var f=e.target;if(!f.classList||!f.classList.contains('dsu'))return;e.preventDefault();
    var m=f.querySelector('.m'),email=f.email.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){m.textContent='Please check your email address.';return}
    if(!f.consent.checked){m.textContent='Please tick the box so we can email you.';return}
    if(f.website.value)return;var b=f.querySelector('button[type=submit]');b.disabled=true;
    fetch(api+'/subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:email,consent:true,consentText:TEXT,source:src})})
     .then(function(r){if(!r.ok)return r.json().catch(function(){return {}}).then(function(j){throw new Error(j.message||'Couldn’t sign you up. Try again.')});done()})
     .catch(function(err){b.disabled=false;m.textContent=err.message||'Couldn’t sign you up. Try again.'})});
  function init(){
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
    var ft=document.querySelector('footer');var w=document.createElement('div');w.style.padding='0 16px';w.innerHTML=form('',false);
    if(ft)ft.parentNode.insertBefore(w,ft);else document.body.appendChild(w);
    if(get('dibs_su'))return done();
    var last=+(get('dibs_su_x')||0);if(Date.now()-last<14*864e5)return;
    var shown=false;function pop(){if(shown||get('dibs_su'))return;
      var r=w.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)return; /* the inline card is already on screen */
      shown=true;var d=document.createElement('div');d.innerHTML=form('dsx',true);var f=d.firstChild;document.body.appendChild(f);
      requestAnimationFrame(function(){requestAnimationFrame(function(){f.classList.add('on')})});
      f.querySelector('.c').onclick=function(){set('dibs_su_x',String(Date.now()));f.classList.remove('on');setTimeout(function(){f.remove()},400)}}
    setTimeout(pop,25000);
    addEventListener('scroll',function(){var h=document.documentElement;if((h.scrollTop+innerHeight)/h.scrollHeight>.55)pop()},{passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
