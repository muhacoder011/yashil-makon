/**
 * SMS service for sending OTP codes via SMS.uz provider.
 *
 * Configuration (.env):
 *   SMS_UZ_API_URL   - SMS.uz API endpoint (e.g. https://api.sms.uz/v1/message/sms/send)
 *   SMS_UZ_TOKEN     - API token from SMS.uz
 *   SMS_UZ_SENDER    - Sender name (default: "SMS.uz")
 *   SMS_DEV_MODE     - Set to "true" to log OTP to console instead of sending real SMS
 */

const SMS_UZ_API_URL = process.env.SMS_UZ_API_URL || '';
const SMS_UZ_TOKEN = process.env.SMS_UZ_TOKEN || '';
const SMS_UZ_SENDER = process.env.SMS_UZ_SENDER || 'SMS.uz';
const SMS_DEV_MODE = process.env.SMS_DEV_MODE === 'true';

/**
 * Send an OTP code via SMS to the given phone number.
 * @param phone - Phone number in international format (e.g. 998901234567)
 * @param code  - 6-digit OTP code
 */
export async function sendOtp(phone: string, code: string): Promise<void> {
  // Ensure phone starts with 998
  const normalizedPhone = phone.startsWith('+') ? phone.slice(1) : phone;
  const message = `Yashil Makon - ro'yxatdan o'tish kodi: ${code}. Kod 5 daqiqa amal qiladi.`;

  if (SMS_DEV_MODE || !SMS_UZ_TOKEN) {
    // Dev mode: log to console instead of sending real SMS
    console.log(`[SMS DEV] To: ${normalizedPhone}, Code: ${code}, Message: ${message}`);
    return;
  }

  try {
    const response = await fetch(SMS_UZ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SMS_UZ_TOKEN}`,
      },
      body: JSON.stringify({
        mobile_phone: normalizedPhone,
        message,
        from: SMS_UZ_SENDER,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[SMS ERROR] Status ${response.status}: ${errorText}`);
      throw new Error(`SMS yuborishda xatolik: ${response.status}`);
    }

    console.log(`[SMS OK] Code sent to ${normalizedPhone}`);
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('SMS yuborishda')) {
      throw err;
    }
    console.error(`[SMS ERROR] Network error: ${err}`);
    throw new Error('SMS xizmatiga ulanishda xatolik');
  }
}

/**
 * Generate a random 6-digit OTP code.
 */
export function generateOtpCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
