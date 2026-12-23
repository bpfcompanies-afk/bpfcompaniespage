import React from 'react';
import { EmailTemplate } from '@/src/components/EmailTemplate';
import { ConfirmationTemplate } from '@/src/components/ConfirmationTemplate';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { site } from '@/src/config/site';

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 120);
  const service = clean(body.service, 80);
  const message = clean(body.message, 5000);

  if (!name || !message || !EMAIL_RE.test(email) || body.consent !== true) {
    return NextResponse.json({ error: 'Datos incompletos' }, { status: 400 });
  }

  try {
    const { data, error } = await resend.batch.send([
      {
        from: 'Gema Web <sistema@gema.bpfcompanies.com>',
        to: [site.contact.email],
        replyTo: email,
        subject: `Nuevo Lead: ${name} - Interés: ${service}`,
        react: React.createElement(EmailTemplate, { name, email, company, service, message }),
      },
      {
        from: 'Equipo BPFCompanies <contact@gema.bpfcompanies.com>',
        to: [email],
        subject: '¡Recibimos tu mensaje!',
        react: React.createElement(ConfirmationTemplate, { name }),
      },
    ]);

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'No se pudo enviar' }, { status: 502 });
    }
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
