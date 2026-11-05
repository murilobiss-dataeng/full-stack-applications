# Botanique - Apartamento no Jardim Botanico

Landing page do Residencial Botanique (Jardim Botanico, Curitiba), com painel admin e analytics.

- Site: https://apbotanique.vercel.app
- Codigo: `full-stack-applications/apbotanique`

## Imovel

- Area privativa: ~80 m2
- Area total: ~113 m2
- Quartos: 2 (1 suite)
- Banheiros: 2
- Vagas: 2
- Preco: **R$ 799.000**
- Condominio (taxa ordinaria): R$ 378,99/mes
- Caixa do condominio: + de R$ 80.000
- IPTU: R$ 1.050/ano
- Endereco: Av. Prefeito Mauricio Fruet, 1270 - Jardim Botanico, Curitiba/PR

## Contato

- Corretora: Eliane Ferreira Corretora
- WhatsApp / Telefone: (41) 99649-5225 - https://wa.me/5541996495225
- Instagram: https://www.instagram.com/elianeferreira.corretora/

## Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Analytics local (localStorage) + painel `/admin`

## Instalacao

```bash
git clone https://github.com/murilobiss-dataeng/full-stack-applications.git
cd full-stack-applications/apbotanique
npm install
npm run dev
```

- App: http://localhost:3000
- Admin: http://localhost:3000/admin

## Estrutura

```text
apbotanique/
  public/                 # imagens e video
  docs/
  src/
    app/
      admin/              # painel
      layout.tsx
      page.tsx
    components/
      layout/             # Header, Footer
      sections/           # secoes da landing
      ui/                 # WhatsApp flutuante
    hooks/
    lib/
      analytics/
      config/             # site.ts (preco, contato)
      constants/
    types/
    utils/
```

## Personalizacao

- Preco e contato: `src/lib/config/site.ts`
- Textos / SEO: `src/app/layout.tsx` e `src/components/sections/`
- Cores: `tailwind.config.ts`
- WhatsApp: `src/components/ui/FloatingWhatsApp.tsx`

## Deploy (Vercel)

```bash
cd apbotanique
npx vercel --prod
```

Se o projeto Vercel apontar para o monorepo, use Root Directory: `apbotanique`.

## Licenca

Projeto privado. Todos os direitos reservados.
