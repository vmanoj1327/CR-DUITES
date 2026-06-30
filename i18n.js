// Lightweight i18n helper for 5 languages. Applies text for elements with [data-i18n]
(function(){
  const dict={
    en:{ 'nav.home':'Home','nav.about':'About CR','nav.duties':'Duties','nav.timetable':'Timetable','nav.attendance':'Attendance','nav.students':'Students','nav.ann':'Announcements','nav.events':'Events & Gallery','nav.assign':'Assignments','nav.feedback':'Feedback','nav.contact':'Contact','nav.dev':'Developer','nav.leader':'Leaderboard','nav.tech':'Tech Stack','nav.ai':'AI Chat', 'chat.placeholder':'Ask about the portal...', 'voice.unsupported':'Voice not supported on this browser. Please type your message.' },
    ta:{ 'nav.home':'முகப்பு','nav.about':'CR பற்றி','nav.duties':'கடமைகள்','nav.timetable':'நேர அட்டவணை','nav.attendance':'வருகை','nav.students':'மாணவர்கள்','nav.ann':'அறிவிப்புகள்','nav.events':'நிகழ்வுகள்','nav.assign':'ஒப்படைகள்','nav.feedback':'கருத்து','nav.contact':'தொடர்பு','nav.dev':'டெவலப்பர்','nav.leader':'தலைப்பட்டியல்','nav.tech':'தொழில்நுட்பம்','nav.ai':'AI அரட்டை', 'chat.placeholder':'போர்டல் குறித்து கேளுங்கள்...', 'voice.unsupported':'இந்த உலாவியில் குரல் ஆதரவு இல்லை. தயவு செய்து தட்டச்சிடவும்.' },
    te:{ 'nav.home':'హోమ్','nav.about':'CR గురించి','nav.duties':'బాధ్యతలు','nav.timetable':'టైమ్ టేబుల్','nav.attendance':'హాజరు','nav.students':'విద్యార్థులు','nav.ann':'ప్రకటనలు','nav.events':'ఈవెంట్స్','nav.assign':'అసైన్‌మెంట్లు','nav.feedback':'ఫీడ్‌బ్యాక్','nav.contact':'కాంటాక్ట్','nav.dev':'డెవలపర్','nav.leader':'లీడర్బోర్డ్','nav.tech':'టెక్ స్టాక్','nav.ai':'AI చాట్', 'chat.placeholder':'పోర్టల్ గురించి అడగండి...', 'voice.unsupported':'ఈ బ్రౌజర్‌లో వాయిస్ సపోర్ట్ లేదు. దయచేసి టైప్ చేయండి.' },
    hi:{ 'nav.home':'होम','nav.about':'सीआर के बारे में','nav.duties':'कर्तव्य','nav.timetable':'समय सारिणी','nav.attendance':'उपस्थिति','nav.students':'छात्र','nav.ann':'घोषणाएँ','nav.events':'इवेंट्स','nav.assign':'असाइनमेंट्स','nav.feedback':'फीडबैक','nav.contact':'संपर्क','nav.dev':'डेवलपर','nav.leader':'लीडरबोर्ड','nav.tech':'टेक स्टैक','nav.ai':'एआई चैट', 'chat.placeholder':'पोर्टल के बारे में पूछें...', 'voice.unsupported':'इस ब्राउज़र में वॉयस सपोर्ट नहीं है। कृपया टाइप करें।' },
    ml:{ 'nav.home':'ഹോം','nav.about':'CRയെ കുറിച്ച്','nav.duties':'ചുമതലകൾ','nav.timetable':'ടൈംടേബിൾ','nav.attendance':'ഹാജർ','nav.students':'വിദ്യാർത്ഥികൾ','nav.ann':'അറിയിപ്പുകൾ','nav.events':'ഇവന്റ്സ്','nav.assign':'അസൈൻമെന്റുകൾ','nav.feedback':'ഫീഡ്ബാക്ക്','nav.contact':'സമ്പർക്കം','nav.dev':'ഡെവലപ്പർ','nav.leader':'ലീഡർബോർഡ്','nav.tech':'ടെക് സ്റ്റാക്ക്','nav.ai':'AI ചാറ്റ്', 'chat.placeholder':'പോർട്ടലിനെ കുറിച്ച് ചോദിക്കുക...', 'voice.unsupported':'ഈ ബ്രൗസറിൽ വോയ്സ് സപ്പോർട്ട് ഇല്ല. ദയവായി ടൈപ്പ് ചെയ്യൂ.' }
  };
  const langKey='cr-lang';
  function t(key){ const l=localStorage.getItem(langKey)||'en'; return (dict[l]&&dict[l][key])||dict.en[key]||key; }
  function apply(){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key=el.getAttribute('data-i18n');
      const txt=t(key);
      if(el.tagName==='INPUT' || el.tagName==='TEXTAREA'){
        el.setAttribute('placeholder', txt);
      } else {
        el.textContent=txt;
      }
    });
  }
  document.addEventListener('DOMContentLoaded', apply);
  window.crT=t; window.crApplyI18n=apply;
})();
