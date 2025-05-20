/**
 * Email validator utility
 * Validates emails based on their domain to ensure only mainstream providers are allowed
 */

// List of allowed email domains (mainstream providers)
const ALLOWED_EMAIL_DOMAINS = [
  // Google
  'gmail.com', 'googlemail.com',
  
  // Microsoft
  'outlook.com', 'hotmail.com', 'live.com', 'msn.com',
  
  // Yahoo
  'yahoo.com', 'yahoo.co.uk', 'yahoo.fr', 'yahoo.de', 'yahoo.it', 'yahoo.es',
  
  // Apple
  'icloud.com', 'me.com', 'mac.com',
  
  // Other major providers
  'aol.com', 'comcast.net', 'att.net', 'verizon.net', 'mail.com',
  
  // Internet service providers
  'xfinity.com', 'charter.net', 'cox.net', 'sbcglobal.net',
  
  // Communication companies
  'zoho.com', 'yandex.com'
];

// List of known disposable/temporary email domains to explicitly block
const BLOCKED_EMAIL_DOMAINS = [
  // Privacy-focused email services
  'protonmail.com', 'protonmail.ch', 'pm.me', 'tutanota.com', 'tutanota.de',
  'tuta.io', 'mailbox.org', 'posteo.de', 'posteo.net', 'ctemplar.com',
  'disroot.org', 'mailfence.com', 'countermail.com', 'startmail.com',
  
  // Disposable email services
  'temp-mail.org', 'tempmail.com', 'guerrillamail.com', 'guerrillamail.de',
  'guerrillamail.net', 'sharklasers.com', 'grr.la', 'pokemail.net',
  '10minutemail.com', 'mailinator.com', 'tempinbox.com', 'yopmail.com',
  'trashmail.com', 'throwawaymail.com', 'getairmail.com', 'getnada.com',
  'maildrop.cc', 'mailnesia.com', 'mailcatch.com', 'tempr.email',
  'dispostable.com', 'emailondeck.com', 'spamgourmet.com', 'mohmal.com',
  'tempmailo.com', 'fakeinbox.com', 'mintemail.com', 'tempail.com'
];

/**
 * Validates if the email domain is allowed
 * @param email - The email to validate
 * @returns boolean - True if the email is allowed, false otherwise
 */
export const isAllowedEmail = (email: string): boolean => {
  if (!email || !email.includes('@')) {
    return false;
  }
  
  const domain = email.split('@')[1].toLowerCase();
  
  // Check if domain is explicitly blocked
  if (BLOCKED_EMAIL_DOMAINS.includes(domain)) {
    return false;
  }
  
  // Option 1: Allowlist approach - only allow specific domains
  // Uncomment this line to use an allowlist approach
  return ALLOWED_EMAIL_DOMAINS.includes(domain);
  
  // Option 2: Blocklist approach - allow all domains except those explicitly blocked
  // Uncomment this line to use a blocklist approach
  // return !BLOCKED_EMAIL_DOMAINS.includes(domain);
};

/**
 * Gets a user-friendly error message for invalid emails
 * @returns string - Error message for invalid email domain
 */
export const getInvalidEmailMessage = (): string => {
  return 'For security reasons, we only accept emails from mainstream providers (e.g., Gmail, Yahoo, Outlook). Please use a different email address.';
};

export default {
  isAllowedEmail,
  getInvalidEmailMessage
};
