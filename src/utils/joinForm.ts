export interface JoinFormInput {
  email: string;
  phone: string;
}

export interface JoinFormValidationResult {
  valid: boolean;
  errors: {
    email?: 'required' | 'invalid';
    phone?: 'required' | 'invalid';
  };
  normalized: {
    email: string;
    phone: string;
  };
}

export const WHATSAPP_TARGET_NUMBER = '8801638366648';
export const TELEGRAM_CHANNEL_URL = 'https://t.me/+aJrNf_Z54EE2ODll';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateJoinForm(input: JoinFormInput): JoinFormValidationResult {
  const email = (input.email ?? '').trim();
  const phone = (input.phone ?? '').trim();
  const errors: JoinFormValidationResult['errors'] = {};

  if (!email) {
    errors.email = 'required';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'invalid';
  }

  const digitsOnly = phone.replace(/[^\d]/g, '');
  if (!phone) {
    errors.phone = 'required';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'invalid';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized: { email, phone },
  };
}

export function buildWhatsAppMessage(email: string, phone: string): string {
  return [
    'SniperTrader - নতুন টেলিগ্রাম জয়েন রিকোয়েস্ট',
    `Exness Email: ${email.trim()}`,
    `Active Phone: ${phone.trim()}`,
  ].join('\n');
}

export function buildWhatsAppUrl(
  email: string,
  phone: string,
  targetNumber: string = WHATSAPP_TARGET_NUMBER,
): string {
  const message = buildWhatsAppMessage(email, phone);
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}
