// Header/Footer injection and theme toggle
(function(){
  const navItems = [
    {href:'home.html', label:'Home'},
    {href:'about.html', label:'About CR'},
    {href:'duties.html', label:'Duties'},
    {href:'timetable.html', label:'Timetable'},
    {href:'attendance.html', label:'Attendance'},
    {href:'students.html', label:'Students'},
    {href:'announcements.html', label:'Announcements'},
    {href:'news.html', label:'News'},
    {href:'events.html', label:'Events & Gallery'},
    {href:'assignments.html', label:'Assignments'},
    {href:'feedback.html', label:'Feedback'},
    {href:'contact.html', label:'Contact'},
    {href:'developer.html', label:'Developer'},
    {href:'leaderboard.html', label:'Leaderboard'},
    {href:'ai-resources.html', label:'AI Free Studies'},
    {href:'resume.html', label:'AI Resume Crafter'}
  ];

  function headerHTML(){
    const links = navItems.map(n=>`<li><a href="${n.href}">${n.label}</a></li>`).join('');
    return `<header class="site"><div class="container nav"><a class="brand" href="home.html"><span>CLASS CR DUTIES</span></a><nav><ul>${links}</ul></nav><div style="display:flex;gap:8px;align-items:center"><button id="global-refresh" class="theme-toggle" title="Refresh">⟳</button><button id="global-clear" class="theme-toggle" title="Delete page data">🗑️</button><span id="clock" style="font-size:12px;opacity:.8"></span><select id="lang-select" class="theme-toggle" aria-label="Language"><option value="en">EN</option><option value="ta">TA</option><option value="te">TE</option><option value="hi">HI</option><option value="ml">ML</option></select><button id="search-open" class="theme-toggle" aria-label="Search">🔍</button><button id="mode-toggle" class="theme-toggle" aria-label="Toggle theme">☀️/🌙</button></div></div></header>`;
  }
  function footerHTML(){
    return `<footer class="site"><div class="container footer-inner"> <div>💻 Developed by V. Manoj at Takshashila University</div><div style="font-size:12px;opacity:.7">© ${new Date().getFullYear()} Class CR Duties</div></div></footer>`;
  }
  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if(h) h.innerHTML = headerHTML();
  if(f) f.innerHTML = footerHTML();
  // Inject saved logo if present
  try{
    const logo=localStorage.getItem('cr-logo');
    if(logo){ const brand=document.querySelector('header.site .brand'); if(brand){ const img=document.createElement('img'); img.src=logo; img.alt='Logo'; img.style.width='28px'; img.style.height='28px'; img.style.borderRadius='6px'; img.style.border='1px solid rgba(0,255,245,.25)'; brand.prepend(img); } }
  }catch(_){ }

  // active link
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('header.site a').forEach(a=>{
    if(a.getAttribute('href')===path){ a.classList.add('active'); }
  });

  // Localize nav labels if i18n is available
  function relabelNav(){
    try{
      const map={
        'home.html':'nav.home','about.html':'nav.about','duties.html':'nav.duties','timetable.html':'nav.timetable','attendance.html':'nav.attendance','students.html':'nav.students','announcements.html':'nav.ann','news.html':'nav.news','events.html':'nav.events','assignments.html':'nav.assign','feedback.html':'nav.feedback','contact.html':'nav.contact','developer.html':'nav.dev','leaderboard.html':'nav.leader','ai-resources.html':'nav.aires','resume.html':'nav.resume','ai.html':'nav.ai'
      };
      document.querySelectorAll('header.site nav a').forEach(a=>{ const k=map[a.getAttribute('href')]; if(k && window.crT){ a.textContent=window.crT(k); } });
    }catch(_){ }
  }
  relabelNav();
  document.addEventListener('cr-lang-change', relabelNav);

  // theme toggle + persist
  const body = document.body;
  const key = 'cr-theme';
  const saved = localStorage.getItem(key);
  if(saved==='light') body.classList.add('light');
  document.addEventListener('click', (e)=>{
    if(e.target && e.target.id==='mode-toggle'){
      body.classList.toggle('light');
      localStorage.setItem(key, body.classList.contains('light')?'light':'dark');
    }
  });

  // Language select persistence
  const langKey='cr-lang';
  const langSel=document.getElementById('lang-select');
  if(langSel){
    const savedLang=localStorage.getItem(langKey)||'en';
    langSel.value=savedLang;
    document.documentElement.setAttribute('lang', savedLang);
    langSel.addEventListener('change', ()=>{
      localStorage.setItem(langKey, langSel.value);
      document.documentElement.setAttribute('lang', langSel.value);
      try{ if(window.crApplyI18n) window.crApplyI18n(); }catch(_){ }
      document.dispatchEvent(new CustomEvent('cr-lang-change', { detail: langSel.value }));
    });
  }

  // Live clock
  const clock=document.getElementById('clock');
  if(clock){ setInterval(()=>{ const d=new Date(); clock.textContent=d.toLocaleString(); },1000); }

  // AOS init
  if(window.AOS){ AOS.init({ once:true, duration:700, easing:'ease-out' }); }

  // Dynamically load helper scripts (i18n + voice + notify) on all pages
  function loadScript(src){ const s=document.createElement('script'); s.defer=true; s.src=src; document.body.appendChild(s); }
  loadScript('assets/js/i18n.js');
  loadScript('assets/js/voice.js');
  loadScript('assets/js/notify.js');

  // Remove AI chatbox globally if present (keep voice assistant)
  document.addEventListener('DOMContentLoaded', ()=>{
    const cb=document.getElementById('chatbox'); if(cb && cb.parentElement){ cb.parentElement.removeChild(cb); }
  });

  // Search overlay
  const overlay=document.createElement('div');
  overlay.className='search-overlay';
  overlay.innerHTML=`<div class="so-inner"><input id="so-input" class="input" placeholder="Search pages, announcements, assignments... (Press / to open, Esc to close)"><div id="so-results"></div><div class="so-actions"><button id="so-close" class="btn ghost">Close</button></div></div>`;
  document.body.appendChild(overlay);
  const index=[
    {t:'Home', p:'home.html', k:'welcome quick links quotes particles'},
    {t:'About CR', p:'about.html', k:'bio vision skills achievements contact'},
    {t:'Duties', p:'duties.html', k:'announcements academic attendance issues faculty events innovation'},
    {t:'Timetable', p:'timetable.html', k:'editable grid schedule export'},
    {t:'Attendance', p:'attendance.html', k:'daily save percentage alerts'},
    {t:'Announcements', p:'announcements.html', k:'news ticker exam meeting circular urgent search'},
    {t:'News', p:'news.html', k:'Tamil Nadu headlines scholarships leave rain sports sources rotate'},
    {t:'Events & Gallery', p:'events.html', k:'countdown gallery lightbox hackathon expo'},
    {t:'Assignments', p:'assignments.html', k:'submission table notes study resources'},
    {t:'Feedback', p:'feedback.html', k:'anonymous form suggestions issues appreciation'},
    {t:'Contact', p:'contact.html', k:'email social map'},
    {t:'Developer', p:'developer.html', k:'profile photo upload particles tech stack'},
    {t:'Students', p:'students.html', k:'details profile attendance dob behavior results'},
    {t:'Leaderboard', p:'leaderboard.html', k:'top performers marks attendance badges'}
  ];
  function openSO(){ overlay.classList.add('open'); const i=document.getElementById('so-input'); i.value=''; renderSO(index); i.focus(); }
  function closeSO(){ overlay.classList.remove('open'); }
  function renderSO(items){
    const host=document.getElementById('so-results');
    host.innerHTML=items.slice(0,20).map(x=>`<div class="so-item"><a href="${x.p}">${x.t}</a><div class="so-sub">${x.k}</div></div>`).join('');
  }
  document.addEventListener('click', (e)=>{
    if(e.target && e.target.id==='search-open') openSO();
    if(e.target && e.target.id==='so-close') closeSO();
    if(e.target && e.target.id==='global-refresh') location.reload();
    if(e.target && e.target.id==='global-clear'){
      const page=location.pathname.split('/').pop();
      const KEYS_BY_PAGE={
        'attendance.html':['cr-att-v1'],
        'students.html':['cr-st-info','cr-st-photo-*'],
        'assignments.html':['cr-assign-posts-v1','cr-notes-v1','cr-stu-assign-v1'],
        'announcements.html':['cr-ann-v1'],
        'developer.html':['cr-dev-photo','cr-logo'],
        'resume.html':['cr-resume-v1'],
        'events.html':[],
        'news.html':['cr-news-uploads'],
        'leaderboard.html':[],
        'home.html':[]
      };
      const keys=KEYS_BY_PAGE[page]||[];
      if(confirm('Delete saved data for this page?')){
        keys.forEach(k=>{
          if(k.endsWith('*')){
            const prefix=k.slice(0,-1);
            Object.keys(localStorage).filter(x=>x.startsWith(prefix)).forEach(x=>localStorage.removeItem(x));
          } else {
            localStorage.removeItem(k);
          }
        });
        alert('Page data cleared.');
      }
    }
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key==='/' && document.activeElement.tagName!=='INPUT' && document.activeElement.tagName!=='TEXTAREA'){ e.preventDefault(); openSO(); }
    if(e.key==='Escape') closeSO();
  });
  document.addEventListener('input', (e)=>{
    if(e.target && e.target.id==='so-input'){
      const q=e.target.value.toLowerCase();
      const res=index.filter(x=> (x.t+' '+x.k).toLowerCase().includes(q));
      renderSO(res);
    }
  });
})();

// Utility: smooth scroll for internal anchors
(function(){
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const el = document.querySelector(a.getAttribute('href'));
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
})();
