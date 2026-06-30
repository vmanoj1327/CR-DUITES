// Floating voice assistant (global). Uses Web Speech API if available.
(function(){
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!Recognition) return; // silently ignore if not supported
  const rec = new Recognition();
  function getLocale(){
    const m={en:'en-IN', ta:'ta-IN', te:'te-IN', hi:'hi-IN', ml:'ml-IN'}; const l=(localStorage.getItem('cr-lang')||'en'); return m[l]||'en-IN';
  }
  rec.lang = getLocale();
  rec.interimResults=false;
  let listening=false;

  const btn=document.createElement('button');
  btn.id='global-voice';
  btn.title='Voice Assistant';
  btn.textContent='🎤';
  btn.style.cssText='position:fixed;right:16px;bottom:16px;z-index:9999;width:48px;height:48px;border-radius:50%;border:1px solid rgba(0,0,0,.1);background:var(--card);box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;'
  document.addEventListener('DOMContentLoaded',()=>{ document.body.appendChild(btn); });

  function start(){
    if(listening) return; try{ rec.start(); listening=true; btn.textContent='🟢'; }catch(e){ listening=false; btn.textContent='🎤'; }
  }
  function stop(){ if(!listening) return; rec.stop(); }

  btn.addEventListener('click',()=>{ listening?stop():start(); });

  rec.onresult=(ev)=>{
    listening=false; btn.textContent='🎤';
    const txt = Array.from(ev.results).map(r=>r[0].transcript).join(' ');
    // If page has chat input, send it
    const input=document.getElementById('chatinput');
    const form=document.getElementById('chatform');
    if(input && form){ input.value=txt; form.dispatchEvent(new Event('submit')); return; }
    // Otherwise search overlay
    const so=document.getElementById('so-input');
    if(so){ so.value=txt; so.dispatchEvent(new Event('input')); }
    // Fallback: alert
    if(!input && !so){ alert(txt); }
  };
  rec.onend=()=>{ listening=false; btn.textContent='🎤'; };
  rec.onerror=()=>{ listening=false; btn.textContent='🎤'; };

  // Update language dynamically
  document.addEventListener('cr-lang-change', ()=>{ try{ rec.lang=getLocale(); }catch(_){ } });
})();
