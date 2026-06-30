// Simple login gate using sessionStorage
(function(){
  const USER='manoj', PASS='manoj123';
  const form = document.getElementById('login-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const u = (document.getElementById('username').value||'').trim();
      const p = (document.getElementById('password').value||'').trim();
      const err = document.getElementById('login-error');
      if(err) err.textContent='';
      const btn = form.querySelector('button[type="submit"]');
      if(btn){ btn.disabled=true; btn.textContent='Logging in…'; }
      if(u===USER && p===PASS){
        sessionStorage.setItem('cr-auth','ok');
        location.href='home.html';
      } else {
        if(err) err.textContent = 'Invalid credentials';
        if(btn){ btn.disabled=false; btn.textContent='Login'; }
      }
    });
    form.addEventListener('input', ()=>{ const err = document.getElementById('login-error'); if(err) err.textContent=''; });
  }

  // Gate on protected pages (only when explicitly marked as true)
  const gateEl = document.querySelector('[data-protected]');
  const needAuth = gateEl && gateEl.getAttribute('data-protected') === 'true';
  if(needAuth && sessionStorage.getItem('cr-auth') !== 'ok'){
    if(location.pathname.split('/').pop() !== 'index.html'){
      location.href='index.html';
    }
  }
})();
