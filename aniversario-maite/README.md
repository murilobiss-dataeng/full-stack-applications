# Convite Digital — 1 aninho da Maitê

Convite mobile-first com fotos da Maitê, informações do Buffet Star Happy Bacacheri e confirmação de presença por e-mail.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + Framer Motion + Lucide
- Resend (e-mail das confirmações)
- Pronto para Vercel

## Confirmações por e-mail

Cada RSVP é validado em `POST /api/rsvp` e enviado para **murilobiss@gmail.com**.

1. Crie uma conta em [resend.com](https://resend.com) com o Gmail.
2. Gere uma API Key.
3. No Vercel (e em `.env.local`), defina:

```env
RESEND_API_KEY=re_...
RSVP_TO_EMAIL=murilobiss@gmail.com
RSVP_FROM_EMAIL=Convite Maitê <onboarding@resend.dev>
NEXT_PUBLIC_SITE_URL=https://seu-dominio.vercel.app
```

Com domínio não verificado, o Resend só entrega para o e-mail da própria conta — por isso use `murilobiss@gmail.com` na conta do Resend.

## Desenvolvimento

```bash
cd aniversario-maite
npm install
cp .env.example .env.local
# preencha RESEND_API_KEY
npm run dev
```

## Deploy no Vercel

**Root Directory:** `aniversario-maite`

Variáveis obrigatórias: `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`

## Conteúdo

- Data: 27/03/2027 (sábado), 18h–22h
- Local: Buffet Star Happy — Bacacheri (R. Nicarágua, 1094)
- Tel.: (41) 3501-4112
