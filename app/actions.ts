'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { startSession } from './auth';

export async function login(form: FormData) {
  const ok = await startSession(String(form.get('password') ?? ''));
  if (!ok) await new Promise(r => setTimeout(r, 2000)); // slows down guessing
  redirect(ok ? '/' : '/?wrong=1');
}

export async function logout() {
  (await cookies()).delete('session');
  redirect('/');
}
