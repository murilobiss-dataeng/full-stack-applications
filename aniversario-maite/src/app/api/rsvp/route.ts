import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { AGE_RANGES, party } from '@/data/party'
import type { AgeRange } from '@/data/party'

export const runtime = 'nodejs'

const TO_EMAIL = 'murilobiss@gmail.com'
const allowedAges = new Set<AgeRange>(AGE_RANGES.map((r) => r.value))

type GuestBody = {
  fullName?: unknown
  ageRange?: unknown
}

function ageLabel(value: string) {
  return AGE_RANGES.find((r) => r.value === value)?.label ?? value
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      responsibleName?: unknown
      guests?: GuestBody[]
    }

    const guestsRaw = Array.isArray(body.guests) ? body.guests : []
    if (guestsRaw.length === 0) {
      return NextResponse.json({ ok: false, error: 'Informe ao menos um convidado.' }, { status: 400 })
    }
    if (guestsRaw.length > 30) {
      return NextResponse.json({ ok: false, error: 'Limite de 30 convidados por envio.' }, { status: 400 })
    }

    const guests: { fullName: string; ageRange: AgeRange }[] = []
    for (const g of guestsRaw) {
      const fullName = typeof g.fullName === 'string' ? g.fullName.trim() : ''
      const ageRange = typeof g.ageRange === 'string' ? g.ageRange : ''
      if (!fullName || fullName.length < 2) {
        return NextResponse.json({ ok: false, error: 'Nome completo é obrigatório.' }, { status: 400 })
      }
      if (!allowedAges.has(ageRange as AgeRange)) {
        return NextResponse.json({ ok: false, error: 'Faixa etária inválida.' }, { status: 400 })
      }
      guests.push({ fullName: fullName.slice(0, 120), ageRange: ageRange as AgeRange })
    }

    const responsibleName =
      typeof body.responsibleName === 'string' ? body.responsibleName.trim().slice(0, 120) : ''

    const apiKey = process.env['RESEND_API_KEY']
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Envio de e-mail não configurado. Defina RESEND_API_KEY no Vercel.',
        },
        { status: 503 },
      )
    }

    const from = process.env['RSVP_FROM_EMAIL'] || 'Convite Maitê <onboarding@resend.dev>'
    const to = process.env['RSVP_TO_EMAIL'] || TO_EMAIL

    const when = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })
    const guestLines = guests
      .map((g, i) => `${i + 1}. ${g.fullName} — ${ageLabel(g.ageRange)}`)
      .join('\n')

    const text = [
      `Nova confirmação de presença — ${party.eventTitle}`,
      '',
      `Recebido em: ${when}`,
      responsibleName ? `Responsável: ${responsibleName}` : 'Responsável: (não informado)',
      `Total de convidados: ${guests.length}`,
      '',
      'Convidados:',
      guestLines,
      '',
      `Festa: ${party.dateLabel} · ${party.timeLabel}`,
      `Local: ${party.venue}`,
    ].join('\n')

    const html = `
      <div style="font-family:Georgia,serif;color:#2a1f29;line-height:1.5">
        <h1 style="font-size:22px;margin:0 0 8px">Nova confirmação 💖</h1>
        <p style="margin:0 0 16px;color:#5c4a5a">${escapeHtml(party.eventTitle)}</p>
        <p><strong>Recebido em:</strong> ${escapeHtml(when)}</p>
        <p><strong>Responsável:</strong> ${escapeHtml(responsibleName || '(não informado)')}</p>
        <p><strong>Total:</strong> ${guests.length} convidado(s)</p>
        <h2 style="font-size:16px;margin:20px 0 8px">Convidados</h2>
        <ol style="padding-left:18px;margin:0">
          ${guests
            .map(
              (g) =>
                `<li style="margin-bottom:6px"><strong>${escapeHtml(g.fullName)}</strong> — ${escapeHtml(ageLabel(g.ageRange))}</li>`,
            )
            .join('')}
        </ol>
        <p style="margin-top:20px;color:#5c4a5a;font-size:13px">
          ${escapeHtml(party.dateLabel)} · ${escapeHtml(party.timeLabel)}<br/>
          ${escapeHtml(party.venue)}
        </p>
      </div>
    `

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to: [to],
      subject: `RSVP Maitê — ${guests.length} convidado(s)${responsibleName ? ` · ${responsibleName}` : ''}`,
      text,
      html,
    })

    if (error) {
      console.error('Resend error', error)
      return NextResponse.json(
        { ok: false, error: 'Falha ao enviar o e-mail. Tente novamente.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true, guestCount: guests.length })
  } catch (err) {
    console.error('RSVP error', err)
    return NextResponse.json({ ok: false, error: 'Erro ao processar confirmação.' }, { status: 500 })
  }
}
