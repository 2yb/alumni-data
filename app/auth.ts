import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

function env(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing ${name}`);
  return v;
}

const sign = (value: string) => createHmac('sha256', env('APP_PASSWORD')).update(value).digest('hex');
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function loggedIn() {
  const token = (await cookies()).get('session')?.value ?? '';
  return same(token, sign(env('APP_PASSWORD')));
}

export async function startSession(password: string) {
  if (!same(sign(password), sign(env('APP_PASSWORD')))) return false;
  (await cookies()).set('session', sign(password), {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 24 * 30,
  });
  return true;
}

export async function getRows(): Promise<string[][]> {
  if (!(await loggedIn())) throw new Error('Not logged in');
  const res = await fetch(env('SHEET_API_URL'), { method: 'POST', cache: 'no-store' });
  const text = await res.text();
  let data: { rows?: string[][] };
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Sheet API returned a non-JSON response (${text.slice(0, 100) || 'empty body'})`);
  }
  if (!res.ok) throw new Error(`Sheet API request failed with status ${res.status}`);
  if (!data.rows) throw new Error('The Sheet API returned no rows');
  return data.rows;
}
