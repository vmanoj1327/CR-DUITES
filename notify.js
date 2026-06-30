// Notification helper with EmailJS placeholders and console fallbacks
(function(){
  function notifyConsole(channel, payload){ console.log('[Notify]', channel, payload); }
  async function notifyEmail(subject, message){
    // Placeholder: If EmailJS is configured, uncomment and fill keys below.
    // emailjs.init('YOUR_PUBLIC_KEY');
    // return emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID',{ subject, message, to_email:'mumumumu1327@gmail.com' });
    notifyConsole('email', {to:'mumumumu1327@gmail.com',subject,message});
  }
  async function notifySMS(message){ notifyConsole('sms', {to:'+91-XXXXXXXXXX', message}); }
  async function notifyWhatsApp(message){ notifyConsole('whatsapp', {to:'+91-XXXXXXXXXX', message}); }
  window.Notify={ email:notifyEmail, sms:notifySMS, wa:notifyWhatsApp };
})();
