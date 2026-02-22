const twilio = require('twilio');
const accountSid = process.env.TWILIO_ACCOUNT_SID || 'YOUR_TWILIO_ACCOUNT_SID'; 
const authToken = process.env.TWILIO_AUTH_TOKEN || 'YOUR_TWILIO_AUTH_TOKEN';

const client = twilio(accountSid, authToken);
client.messages.create({
  body: `*PUBLIC HEALTH ALERT*\nAffected Area: Test\nSeverity: HIGH\n\nTesting WhatsApp.`,
  from: 'whatsapp:+14155238886',
  to: 'whatsapp:+919361937819'
}).then(message => console.log('Success:', message.sid))
  .catch(err => console.error('Error:', err));
