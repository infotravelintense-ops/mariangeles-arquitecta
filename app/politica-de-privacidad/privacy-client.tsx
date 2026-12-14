'use client';
import { PageWrapper } from '@/components/page-wrapper';
export function PrivacyClient() {
  return (
    <PageWrapper>
      <section className="pt-32 md:pt-40 pb-24 section-padding bg-[var(--color-ivory)]">
        <div className="max-content max-w-3xl prose prose-neutral">
          <h1 className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-charcoal)]">Política de privacidad</h1>
          <div className="mt-8 text-sm text-[var(--color-charcoal)]/70 leading-relaxed space-y-6">
            <p>De conformidad con el Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), le informamos de lo siguiente:</p>
            <h2 className="font-display text-xl mt-8">Responsable del tratamiento</h2>
            <p>MARIA DE LOS ANGELES PEREZ CABRERA · NIF: 15481107Z · C/ Joan Crespí, 3, bajo 1, 07014 Palma de Mallorca · ma@perezcabreraarquitectos.com</p>
            <h2 className="font-display text-xl mt-8">Finalidad del tratamiento</h2>
            <p>Los datos personales facilitados a través del formulario de contacto serán tratados con la finalidad de atender su consulta y gestionar la comunicación solicitada. No se cederán datos a terceros salvo obligación legal.</p>
            <h2 className="font-display text-xl mt-8">Legitimación</h2>
            <p>La base legal para el tratamiento de sus datos es el consentimiento explícito prestado al completar el formulario de contacto, así como el interés legítimo del responsable para atender consultas comerciales.</p>
            <h2 className="font-display text-xl mt-8">Conservación de datos</h2>
            <p>Los datos se conservarán durante el tiempo necesario para atender la consulta y, una vez resuelta, se mantendrán bloqueados durante los plazos legales de prescripción aplicables.</p>
            <h2 className="font-display text-xl mt-8">Derechos</h2>
            <p>Puede ejercer sus derechos de acceso, rectificación, supresión, portabilidad, limitación y oposición dirigiéndose a ma@perezcabreraarquitectos.com. Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).</p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
