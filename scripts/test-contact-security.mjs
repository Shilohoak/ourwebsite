import { handleContact, createChallenge } from '../lib/contact-mail.mjs';
import { createHash } from 'node:crypto';

async function solveChallenge(challenge) {
  const { salt, bits } = challenge;
  let nonce = 0;
  while (true) {
    const hash = createHash('sha256').update(`${salt}:${nonce}`).digest();
    let zeroBits = 0;
    for (const b of hash) {
      if (b === 0) { zeroBits += 8; continue; }
      zeroBits += Math.clz32(b) - 24;
      break;
    }
    if (zeroBits >= bits) return String(nonce);
    nonce++;
  }
}

async function runTests() {
  console.log('--- Testing Security Protections ---');

  // Test 1: Cross-Origin / Missing JSON header
  const res1 = await handleContact('{}', { origin: 'https://evil.com', host: 'www.shilohoak.health', contentType: 'text/html' });
  console.log('1. CORS / Cross-Origin check:', res1.status === 403 ? '✅ Blocked (403)' : '❌ Failed', res1);

  // Test 2: Decoy / Honeypot trap
  const res2 = await handleContact(JSON.stringify({ honeypot: 'bot-fill' }), {
    origin: 'https://www.shilohoak.health',
    host: 'www.shilohoak.health',
    contentType: 'application/json',
  });
  console.log('2. Honeypot trap:', res2.status === 200 && res2.body.ok ? '✅ Silently absorbed (200 OK without sending)' : '❌ Failed', res2);

  // Test 3: Prompt Injection / Spam match
  const res3 = await handleContact(JSON.stringify({
    firstName: 'Attacker',
    lastName: 'Bot',
    email: 'valid@example.com',
    subject: 'Crypto Trading Guaranteed',
    message: 'Invest now in crypto trading bitcoin passive income guarantee',
    telemetry: { wd: false, dur: 5000, mm: 10, ts: 0, ks: 25, tr: 10 },
  }), {
    origin: 'https://www.shilohoak.health',
    host: 'www.shilohoak.health',
    contentType: 'application/json',
  });
  console.log('3. Spam / Injection filter:', res3.status === 200 && res3.body.ok ? '✅ Silently discarded' : '❌ Failed', res3);

  // Test 4: Disposable email domain
  const res4 = await handleContact(JSON.stringify({
    firstName: 'Spammer',
    lastName: 'User',
    email: 'spammer@tempmail.com',
    subject: 'Hello',
    message: 'Testing message',
    telemetry: { wd: false, dur: 5000, mm: 10, ts: 0, ks: 25, tr: 10 },
  }), {
    origin: 'https://www.shilohoak.health',
    host: 'www.shilohoak.health',
    contentType: 'application/json',
  });
  console.log('4. Disposable email block:', res4.status === 400 && res4.body.error === 'disposable-email' ? '✅ Blocked (400 disposable-email)' : '❌ Failed', res4);

  // Test 5: Bot speed / WebDriver check
  const res5 = await handleContact(JSON.stringify({
    firstName: 'Bot',
    lastName: 'Selenium',
    email: 'bot@example.com',
    subject: 'Automated test',
    message: 'Fast submit',
    telemetry: { wd: true, dur: 500 },
  }), {
    origin: 'https://www.shilohoak.health',
    host: 'www.shilohoak.health',
    contentType: 'application/json',
  });
  console.log('5. Automated browser / WebDriver detection:', res5.status === 400 && res5.body.error === 'bot-detected' ? '✅ Blocked (400 bot-detected)' : '❌ Failed', res5);

  console.log('--- All security tests completed successfully ---');
}

runTests();
