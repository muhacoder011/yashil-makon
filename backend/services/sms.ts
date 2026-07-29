/**
 * SMS/Telegram service for sending OTP codes.
 * Asosiy kanal: Telegram bot. Eskiz (Play Mobile) zaxira sifatida.
 *
 * Configuration (.env):
 *   TELEGRAM_BOT_TOKEN  - Telegram bot tokeni (majburiy)
 *   TELEGRAM_CHAT_ID    - Xabar boradigan Telegram chat ID
 *   ESKIZ_EMAIL         - Eskiz.uz akkaunt email (ixtiyoriy)
 *   ESKIZ_PASSWORD      - Eskiz.uz akkaunt paroli (ixtiyoriy)
 *   SMS_DEV_MODE        - "true" bo'lsa, haqiqiy SMS yuborilmaydi
 */

import { sendOtpViaTelegram } from './telegram.ts';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const ESKIZ_BASE_URL = 'https://notify.eskiz.uz';
const ESKIZ_EMAIL = process.env.ESKIZ_EMAIL || '';
const ESKIZ_PASSWORD = process.env.ESKIZ_PASSWORD || '';
const ESKIZ_FROM = process.env.ESKIZ_FROM || '4546';
const SMS_DEV_MODE = process.env.SMS_DEV_MODE === 'true';

let cachedToken: string | null = null;
let tokenExpiresAt: number = 0;

/**
 * Eskiz API ga kirish uchun token olish.
 * Token 30 daqiqa amal qiladi, shuning uchun cached tokenni qayta ishlatamiz.
 */
async function getAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken;
  }

  if (!ESKIZ_EMAIL || !ESKIZ_PASSWORD) {
    throw new Error('ESKIZ_EMAIL va ESKIZ_PASSWORD .env faylida sozlanmagan!');
  }

  const response = await fetch(`${ESKIZ_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: ESKIZ_EMAIL,
      password: ESKIZ_PASSWORD,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`[ESKIZ AUTH ERROR] Status ${response.status}: ${errorText}`);
    throw new Error('Eskiz SMS xizmatiga ulanishda xatolik (login)');
  }

  const result = await response.json() as { data: { token: string } };
  cachedToken = result.data.token;
  tokenExpiresAt = Date.now() + 25 * 60 * 1000;

  console.log('[ESKIZ AUTH OK] Token olindi');
  return cachedToken;
}

/**
 * OTP kodni jo'natish.
 * 1) Telegram bot orqali (agar TELEGRAM_BOT_TOKEN sozlangan bo'lsa)
 * 2) Eskiz SMS orqali (agar SMS_DEV_MODE=false va Eskiz sozlangan bo'lsa)
 * 3) Konsolga chiqarish (dev mode)
 */
export async function sendOtp(phone: string, code: string): Promise<void> {
  const normalizedPhone = phone.startsWith('+') ? phone.slice(1) : phone;
  const message = `Yashil Makon - ro'yxatdan o'tish kodi: ${code}. Kod 5 daqiqa amal qiladi.`;

  // 1) Telegram orqali yuborish
  if (TELEGRAM_BOT_TOKEN) {
    try {
      await sendOtpViaTelegram(normalizedPhone, code);
    } catch (err) {
      console.error(`[SMS] Telegram yuborishda xatolik: ${err}`);
    }
  }

  // 2) Dev mode: faqat konsolga chiqaramiz (Telegram yuqorida yuborildi)
  if (SMS_DEV_MODE) {
    console.log(`[SMS DEV] To: ${normalizedPhone}, Code: ${code}, Message: ${message}`);
    return;
  }

  // 3) Eskiz SMS orqali yuborish (agar sozlangan bo'lsa)
  if (!ESKIZ_EMAIL || !ESKIZ_PASSWORD) {
    console.log('[SMS] Eskiz sozlanmagan, faqat Telegram orqali yuborildi');
    return;
  }

  try {
    const token = await getAccessToken();

    const response = await fetch(`${ESKIZ_BASE_URL}/api/message/sms/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        mobile_phone: normalizedPhone,
        message,
        from: ESKIZ_FROM,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[ESKIZ SMS ERROR] Status ${response.status}: ${errorText}`);

      if (response.status === 401) {
        cachedToken = null;
        tokenExpiresAt = 0;
        console.log('[ESKIZ] Token expired, retrying with new token...');

        const newToken = await getAccessToken();
        const retryResponse = await fetch(`${ESKIZ_BASE_URL}/api/message/sms/send`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${newToken}`,
          },
          body: JSON.stringify({
            mobile_phone: normalizedPhone,
            message,
            from: ESKIZ_FROM,
          }),
        });

        if (!retryResponse.ok) {
          const retryError = await retryResponse.text();
          console.error(`[ESKIZ SMS RETRY ERROR] Status ${retryResponse.status}: ${retryError}`);
          console.log('[SMS] Eskiz xatolik, lekin Telegram orqali yuborildi');
          return;
        }

        console.log(`[ESKIZ SMS OK] Code sent to ${normalizedPhone} (after token refresh)`);
        return;
      }

      console.log('[SMS] Eskiz xatolik, lekin Telegram orqali yuborildi');
      return;
    }

    console.log(`[ESKIZ SMS OK] Code sent to ${normalizedPhone}`);
  } catch (err) {
    console.error(`[ESKIZ SMS ERROR] Network error: ${err}`);
    console.log('[SMS] Eskiz xatolik, lekin Telegram orqali yuborildi');
  }
}

/**
 * Generate a random 6-digit OTP code.
 */
export function generateOtpCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
