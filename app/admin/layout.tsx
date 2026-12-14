import type { Metadata } from 'next';
import AdminProviders from '@/components/admin/admin-providers';

export const metadata: Metadata = {
  title: 'Panel de administración · Pérez Cabrera Arquitectos',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProviders>
      <div className="min-h-screen bg-[#F7F3EB] text-[#16150F]">{children}</div>
    </AdminProviders>
  );
}
