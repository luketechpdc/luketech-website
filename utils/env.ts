export const RESEND_API_KEY = process.env.RESEND_API_KEY;
export const EMAIL_FROM = process.env.EMAIL_FROM;
export const OWNER_EMAIL = process.env.OWNER_EMAIL;
export const CF_ANALYTICS_TOKEN = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID as string;


if(!RESEND_API_KEY || !EMAIL_FROM || !OWNER_EMAIL || !CF_ANALYTICS_TOKEN || !GA_ID) {
  throw new Error("RESEND_API_KEY, EMAIL_FROM, OWNER_EMAIL, CF_ANALYTICS_TOKEN, and GA_ID environment variables are required");
}
