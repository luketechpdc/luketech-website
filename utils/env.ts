export const RESEND_API_KEY = process.env.RESEND_API_KEY;
export const EMAIL_FROM = process.env.EMAIL_FROM;
export const OWNER_EMAIL = process.env.OWNER_EMAIL;
export const CF_ANALYTICS_TOKEN = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

if(!RESEND_API_KEY || !EMAIL_FROM || !OWNER_EMAIL || !CF_ANALYTICS_TOKEN) {
  throw new Error("RESEND_API_KEY, EMAIL_FROM, OWNER_EMAIL, and CF_ANALYTICS_TOKEN environment variables are required");
}
