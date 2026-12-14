import Link from 'next/link';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [projectCount, articleCount] = await Promise.all([
    prisma.project.count(),
    prisma.article.count(),
  ]);

  const cards = [
    {
      href: '/admin/proyectos',
      title: 'Proyectos',
      desc: 'Añade, edita o elimina proyectos del portfolio. Sube varias fotos y elige la principal.',
      count: `${projectCount} proyectos`,
    },
    {
      href: '/admin/journal',
      title: 'Journal',
      desc: 'Gestiona los artículos y publicaciones del Journal con editor de texto.',
      count: `${articleCount} artículos`,
    },
    {
      href: '/admin/ajustes',
      title: 'Ajustes de la web',
      desc: 'Datos de contacto, teléfonos, dirección, WhatsApp, Instagram y mapa.',
      count: 'Contacto y redes',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-1">Bienvenida</h1>
      <p className="text-[#8A8279] mb-8">Gestiona el contenido de la web sin tocar el código.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="block bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-[#C9A876]/40"
          >
            <div className="text-xs uppercase tracking-wider text-[#B08D57] mb-2">{c.count}</div>
            <h2 className="text-xl font-semibold mb-2">{c.title}</h2>
            <p className="text-sm text-neutral-500 leading-relaxed">{c.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold mb-2">Seguridad</h3>
        <p className="text-sm text-neutral-500 mb-3">Cambia tu contraseña de acceso cuando quieras.</p>
        <Link href="/admin/ajustes#password" className="text-sm text-[#A0674B] underline">Cambiar contraseña</Link>
      </div>
    </div>
  );
}
