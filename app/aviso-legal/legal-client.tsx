'use client';
import { PageWrapper } from '@/components/page-wrapper';
export function LegalClient() {
  return (
    <PageWrapper>
      <section className="pt-32 md:pt-40 pb-24 section-padding bg-[var(--color-ivory)]">
        <div className="max-content max-w-3xl prose prose-neutral">
          <h1 className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-charcoal)]">Aviso legal</h1>
          <div className="mt-8 text-sm text-[var(--color-charcoal)]/70 leading-relaxed space-y-6">
            <p>En cumplimiento de lo dispuesto en la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los siguientes datos:</p>
            <p><strong>Titular:</strong> MARIA DE LOS ANGELES PEREZ CABRERA<br /><strong>NIF:</strong> 15481107Z<br /><strong>Domicilio:</strong> C/ Joan Crespí, 3, bajo 1, 07014 Palma de Mallorca, Islas Baleares<br /><strong>Teléfono:</strong> +34 661 126 073<br /><strong>Email:</strong> ma@perezcabreraarquitectos.com<br /><strong>Colegiada N.º:</strong> 687.820</p>
            <h2 className="font-display text-xl mt-8">Propiedad intelectual e industrial</h2>
            <p>Todos los contenidos de este sitio web (textos, imágenes, diseños, logotipos, código fuente) son propiedad de Pérez Cabrera Arquitectos o de sus respectivos autores y están protegidos por la legislación vigente en materia de propiedad intelectual e industrial. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización expresa.</p>
            <h2 className="font-display text-xl mt-8">Responsabilidad</h2>
            <p>Pérez Cabrera Arquitectos no se hace responsable de los daños o perjuicios que pudieran derivarse del acceso o uso de este sitio web. La información contenida tiene carácter general e informativo y no constituye asesoramiento profesional.</p>
            <h2 className="font-display text-xl mt-8">Legislación aplicable</h2>
            <p>La relación entre el titular y el usuario se rige por la legislación española vigente. Para cualquier controversia, las partes se someterán a los Juzgados y Tribunales de Palma de Mallorca.</p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
