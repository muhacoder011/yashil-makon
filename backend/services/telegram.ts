/**
 * Telegram bot service for sending OTP codes via Telegram.
 *
 * Configuration (.env):
 *   TELEGRAM_BOT_TOKEN  - @BotFather dan olingan bot token
 *   TELEGRAM_CHAT_ID    - Xabar boradigan Telegram chat ID
 */

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const API_BASE = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

/**
 * Telegram orqali xabar yuborish.
 * @param chatId - Telegram chat ID
 * @param text   - Yuboriladigan matn
 */
async function sendMessage(chatId: string | number, text: string): Promise<void> {
  if (!TELEGRAM_BOT_TOKEN) {
    console.log('[TELEGRAM] Bot token sozlanmagan, xabar yuborilmadi');
    return;
  }

  const response = await fetch(`${API_BASE}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`[TELEGRAM ERROR] Status ${response.status}: ${errorText}`);
    throw new Error('Telegram xabar yuborishda xatolik');
  }

  console.log(`[TELEGRAM OK] Message sent to chat ${chatId}`);
}

/**
 * OTP kodni Telegram orqali yuborish.
 * @param phone - Telefon raqam (log uchun)
 * @param code  - 6 xonali OTP kod
 */
export async function sendOtpViaTelegram(phone: string, code: string): Promise<void> {
  const message = `🔐 <b>Yashil Makon — Tasdiqlash kodi</b>\n\n📱 Telefon: <code>${phone}</code>\n🔢 Kod: <b>${code}</b>\n⏱ Amal qilish vaqti: 5 daqiqa\n\nAgar siz ro'yxatdan o'tmagan bo'lsangiz, bu xabarni e'tiborsiz qoldiring.`;

  if (TELEGRAM_CHAT_ID) {
    await sendMessage(TELEGRAM_CHAT_ID, message);
  } else {
    console.log(`[TELEGRAM] Chat ID sozlanmagan. Kod: ${code} (phone: ${phone})`);
  }
}
