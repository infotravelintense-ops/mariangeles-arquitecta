import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import LoginClient from './login-client';

export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect('/admin');
  return <LoginClient />;
}
