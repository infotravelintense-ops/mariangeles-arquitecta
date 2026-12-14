'use client';
import { PageWrapper } from '@/components/page-wrapper';
export function CookiesClient() {
  return (
    <PageWrapper>
      <section className="pt-32 md:pt-40 pb-24 section-padding bg-[var(--color-ivory)]">
        <div className="max-content max-w-3xl prose prose-neutral">
          <h1 className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-charcoal)]">Política de cookies</h1>
          <div className="mt-8 text-sm text-[var(--color-charcoal)]/70 leading-relaxed space-y-6">
            <p>Este sitio web utiliza únicamente cookies técnicas estrictamente necesarias para su correcto funcionamiento. No se utilizan cookies de análisis, publicidad ni de terceros.</p>
            <h2 className="font-display text-xl mt-8">¿Qué son las cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que los sitios web almacenan en su navegador. Permiten recordar información sobre su visita, como el idioma preferido.</p>
            <h2 className="font-display text-xl mt-8">Cookies utilizadas</h2>
            <p>Este sitio web solo utiliza cookies técnicas necesarias para la navegación y la selección de idioma. No requieren consentimiento previo según la normativa vigente, ya que son imprescindibles para el funcionamiento básico del sitio.</p>
            <h2 className="font-display text-xl mt-8">Cómo desactivar las cookies</h2>
            <p>Puede configurar su navegador para bloquear o eliminar las cookies. Tenga en cuenta que la desactivación de cookies técnicas puede afectar al funcionamiento del sitio web. Consulte las instrucciones de su navegador para gestionar las cookies.</p>
            <h2 className="font-display text-xl mt-8">Contacto</h2>
            <p>Para cualquier consulta relacionada con el uso de cookies, puede contactar con nosotros en ma@perezcabreraarquitectos.com.</p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
