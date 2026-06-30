// Basic AI-like chat with voice using Web Speech API
(function(){
  const el = document.getElementById('chatbox');
  if(!el) return;
  const log = document.getElementById('chatlog');
  const form = document.getElementById('chatform');
  const input = document.getElementById('chatinput');
  const fileInput = document.getElementById('chatfile');
  const voiceBtn = document.getElementById('voicebtn');
  // Status pill
  const statusPill=document.createElement('div'); statusPill.style.cssText='position:fixed;right:12px;bottom:12px;background:rgba(0,0,0,.5);backdrop-filter:blur(6px);color:#fff;padding:6px 10px;border-radius:999px;font-size:12px;z-index:9999;display:none'; statusPill.id='chat-status'; document.body.appendChild(statusPill);
  const synth = window.speechSynthesis;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec;
  function getLocale(){
    const m={en:'en-IN', ta:'ta-IN', te:'te-IN', hi:'hi-IN', ml:'ml-IN'}; const l=(localStorage.getItem('cr-lang')||'en'); return m[l]||'en-IN';
  }
  // Initial helper messages (once per session)
  try{
    const KEY='cr-chat-init';
    if(!sessionStorage.getItem(KEY)){
      addMsg('Hi! Ask me about Announcements, Assignments, Events, or use the search (press /).','bot');
      addMsg('Tip: Click and hold the mic to speak. I also support EN/TA/TE/HI/ML language prompts.','bot');
      sessionStorage.setItem(KEY,'1');
    }
  }catch(_){ }
  if(Recognition){ rec = new Recognition(); rec.lang=getLocale(); rec.interimResults=false; rec.continuous=false; }

  function say(text){
    if(!synth) return; const u = new SpeechSynthesisUtterance(text); u.lang=getLocale(); try{ synth.cancel(); }catch(_){} synth.speak(u);
  }
  function timeStr(){ const d=new Date(); return d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}); }
  function addMsg(text, who){
    const wrap=document.createElement('div'); wrap.className='msg '+who; 
    const inner=document.createElement('div'); inner.textContent=text; 
    const meta=document.createElement('div'); meta.style.fontSize='11px'; meta.style.opacity='.7'; meta.textContent=timeStr();
    wrap.appendChild(inner); wrap.appendChild(meta); log.appendChild(wrap); log.scrollTop = log.scrollHeight;
  }
  function addImage(src, who){
    const wrap=document.createElement('div'); wrap.className='msg '+who;
    const img=document.createElement('img'); img.src=src; img.alt='upload'; img.style.maxWidth='160px'; img.style.borderRadius='8px'; img.style.display='block';
    const meta=document.createElement('div'); meta.style.fontSize='11px'; meta.style.opacity='.7'; meta.textContent=timeStr();
    wrap.appendChild(img); wrap.appendChild(meta); log.appendChild(wrap); log.scrollTop=log.scrollHeight;
  }

  const knowledge = {
    greeting:"Hello! I’m V. Manoj, CR of B.Tech CSE - 2nd Year at Takshashila University. How can I help?",
    footer:"Developed by V. Manoj at Takshashila University",
    contact:"Email: manoj.cr@takshashila.edu.in | Admin: mumumumu1327@gmail.com",
    links:"Sections: Home, About, Duties, Announcements, Events, Assignments, Feedback, Contact, Developer, Tech Stack, Leaderboard.",
    quote:"Leadership is not about position, it’s about responsibility.",
    quick:"Quick links → Announcements, Assignments, Events, Feedback.",
    hours:"Typical response window: same day on class days.",
  };

  function answer(q){
    const s = q.toLowerCase();
    if(/hello|hi|hey/.test(s)) return knowledge.greeting;
    if(/footer|developed/.test(s)) return knowledge.footer;
    if(/contact|email|mail/.test(s)) return knowledge.contact;
    if(/link|menu|section|nav/.test(s)) return knowledge.links;
    if(/quote|motivation/.test(s)) return knowledge.quote;
    if(/announcement/.test(s)) return 'Announcements: Check latest updates on the Announcements page with search and tags.';
    if(/event|countdown/.test(s)) return 'Events & Gallery includes upcoming events with countdown timers and past galleries.';
    if(/assignment|resources?/.test(s)) return 'Assignments & Resources page has submission tables, notes, and useful links.';
    if(/feedback|suggest/.test(s)) return 'Use the Feedback page to share thoughts anonymously.';
    if(/leaderboard|top/.test(s)) return 'Leaderboard shows top performers with glowing badges and sorting.';
    if(/login|password|username/.test(s)) return 'Login with username: manoj and password: manoj123 to access all pages.';
    if(/help|how/.test(s)) return 'Ask about Announcements, Events, Assignments, or use the menu at the top. You can speak using the mic button.';
    return 'I can help with site sections, announcements, events, assignments, feedback, and contact info. Ask me anything about this portal!';
  }

  // i18n placeholder (if helper present)
  try{ if(window.crT){ input.setAttribute('placeholder', window.crT('chat.placeholder')); } }catch(_){ }

  // Typing indicator
  const typing=document.createElement('div'); typing.className='msg bot'; typing.style.display='none'; typing.textContent='Typing…'; log.appendChild(typing);
  function setStatus(txt,showMs=1500){ statusPill.textContent=txt; statusPill.style.display='block'; clearTimeout(setStatus._t); setStatus._t=setTimeout(()=>statusPill.style.display='none', showMs); }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault(); const v = (input.value||'').trim(); const hasText=!!v; let imgSrc=null;
    if(fileInput && fileInput.files && fileInput.files[0]){
      const f=fileInput.files[0];
      if(f.type.startsWith('image/')){
        imgSrc = await new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.readAsDataURL(f); });
      }
    }
    if(!hasText && !imgSrc) return;
    if(hasText){ addMsg(v,'user'); }
    if(imgSrc){ addImage(imgSrc,'user'); }
    input.value=''; if(fileInput) fileInput.value='';
    typing.style.display='block'; log.scrollTop=log.scrollHeight;
    setTimeout(()=>{
      typing.style.display='none';
      const a = hasText ? answer(v) : 'Image received. Describe what you want help with.';
      addMsg(a,'bot'); say(a);
    }, 400);
  });

  if(voiceBtn){
    if(rec){
      let listening=false; let stopping=false;
      function startRec(){ if(listening||stopping) return; try{ rec.lang=getLocale(); rec.start(); listening=true; voiceBtn.textContent='Listening…'; setStatus('Listening…'); }catch(_){ listening=false; voiceBtn.textContent='🎤'; setStatus('Mic error'); } }
      function stopRec(){ if(!listening) return; try{ stopping=true; rec.stop(); }catch(_){ } finally{ setTimeout(()=>{ stopping=false; },200); }
      }
      // Click toggles
      voiceBtn.addEventListener('click', ()=>{ if(listening) stopRec(); else startRec(); });
      // Hold-to-talk
      voiceBtn.addEventListener('mousedown', startRec);
      voiceBtn.addEventListener('mouseup', stopRec);
      voiceBtn.addEventListener('mouseleave', stopRec);
      rec.onresult = (ev)=>{
        const txt = Array.from(ev.results).map(r=>r[0].transcript).join(' ');
        if(txt.trim()){ input.value = txt; form.dispatchEvent(new Event('submit')); }
      };
      rec.onend = ()=>{ listening=false; voiceBtn.textContent='🎤'; setStatus('Stopped'); };
      rec.onerror = ()=>{ listening=false; voiceBtn.textContent='🎤'; addMsg('Voice input unavailable. Please type your message.','bot'); setStatus('Voice error'); };
      // Language change handler
      document.addEventListener('cr-lang-change', ()=>{ try{ if(listening) stopRec(); rec.lang=getLocale(); setStatus('Language set'); }catch(_){ } });
    } else {
      voiceBtn.addEventListener('click', ()=>{
        const msg=(window.crT?window.crT('voice.unsupported'):'Voice not supported on this browser. Please type your message.');
        addMsg(msg,'bot'); setStatus('Voice unsupported');
      });
    }
  }
})();
