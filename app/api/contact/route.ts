export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const data = await request?.json?.();
    const { name, email, phone, projectType, location, budgetRange, message, gdprConsent } = data ?? {};

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: 'Campos obligatorios faltantes' }, { status: 400 });
    }

    // Save to DB
    await prisma.contactLead.create({
      data: {
        name: String(name ?? ''),
        email: String(email ?? ''),
        phone: String(phone ?? ''),
        projectType: String(projectType ?? ''),
        location: String(location ?? ''),
        budgetRange: String(budgetRange ?? ''),
        message: String(message ?? ''),
        gdprConsent: Boolean(gdprConsent),
      },
    });

    // Send email notification
    try {
      const appUrl = process.env.NEXTAUTH_URL || '';
      const hostname = appUrl ? new URL(appUrl).hostname : 'perezcabreraarquitectos.com';

      const htmlBody = `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1B1A17;">
          <div style="border-bottom: 2px solid #A0674B; padding-bottom: 16px; margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; margin: 0;">Nuevo contacto desde la web</h2>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #8A8279; width: 120px;">Nombre</td><td style="padding: 8px 0;">${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #8A8279;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding: 8px 0; color: #8A8279;">Teléfono</td><td style="padding: 8px 0;">${phone}</td></tr>` : ''}
            ${projectType ? `<tr><td style="padding: 8px 0; color: #8A8279;">Tipo proyecto</td><td style="padding: 8px 0;">${projectType}</td></tr>` : ''}
            ${location ? `<tr><td style="padding: 8px 0; color: #8A8279;">Ubicación</td><td style="padding: 8px 0;">${location}</td></tr>` : ''}
            ${budgetRange ? `<tr><td style="padding: 8px 0; color: #8A8279;">Presupuesto</td><td style="padding: 8px 0;">${budgetRange}</td></tr>` : ''}
          </table>
          <div style="margin-top: 20px; padding: 16px; background: #F7F4EE; border-left: 3px solid #A0674B;">
            <p style="margin: 0; white-space: pre-line;">${message}</p>
          </div>
          <p style="margin-top: 24px; color: #8A8279; font-size: 12px;">Enviado desde perezcabreraarquitectos.com</p>
        </div>
      `;

      await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`,
        },
        body: JSON.stringify({
          app_id: process.env.WEB_APP_ID,
          notification_id: process.env.NOTIF_ID_NUEVO_LEAD_DE_CONTACTO,
          subject: `Nuevo contacto: ${name} — ${projectType || 'Sin tipo'}`,
          body: htmlBody,
          is_html: true,
          recipient_email: 'ma@perezcabreraarquitectos.com',
          reply_to: email,
          sender_email: `noreply@${hostname}`,
          sender_alias: 'Pérez Cabrera Arquitectos',
        }),
      });
    } catch (emailErr: any) {
      console.error('Email notification failed:', emailErr);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Contact form error:', err);
    return NextResponse.json({ success: false, message: 'Error interno' }, { status: 500 });
  }
}
