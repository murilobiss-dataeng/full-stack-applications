# Botanique — Apartamento no Jardim Botânico

Landing page para venda do apartamento no Residencial Botanique (Jardim Botânico, Curitiba), com painel admin e analytics.

**Site:** https://apbotanique.vercel.app  
**Repo:** pasta `apbotanique/` dentro de [full-stack-applications](https://github.com/murilobiss-dataeng/full-stack-applications)

## Imóvel

| Item | Valor |
|------|-------|
| Área privativa | ~80 m² |
| Área total | ~113 m² |
| Quartos | 2 (1 suíte) |
| Banheiros | 2 |
| Vagas | 2 |
| Preço | **R$ 799.000** |
| Condomínio | R$ 254,10/mês |
| IPTU | R$ 1.050/ano |
| Endereço | Av. Prefeito Maurício Fruet, 1270 — Jardim Botânico, Curitiba/PR |

## Contato

- **Corretora:** Eliane Ferreira Corretora
- **WhatsApp / Telefone:** [(41) 99649-5225](https://wa.me/5541996495225)
- **Instagram:** [@elianeferreira.corretora](https://www.instagram.com/elianeferreira.corretora/)

## Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Analytics local (localStorage) + painel `/admin`

## Instalação

```bash
git clone https://github.com/murilobiss-dataeng/full-stack-applications.git
cd full-stack-applications/apbotanique
npm install
npm run dev
```

Abra http://localhost:3000  
Admin: http://localhost:3000/admin

## Estrutura

```text
apbotanique/
??? public/                 # Imagens e vídeo
??? docs/                   # Documentação auxiliar
??? src/
    ??? app/
    ?   ??? admin/          # Painel de administração
    ?   ??? layout.tsx
    ?   ??? page.tsx
    ??? components/
    ?   ??? layout/         # Header, Footer
    ?   ??? sections/       # Seções da landing
    ?   ??? ui/             # WhatsApp flutuante, etc.
    ??? hooks/
    ??? lib/
    ?   ??? analytics/
    ?   ??? config/         # site.ts (preço, contato)
    ?   ??? constants/
    ??? types/
    ??? utils/
```

## Personalização

| O quê | Onde |
|-------|------|
| Preço e contato | `src/lib/config/site.ts` |
| Textos / SEO | `src/app/layout.tsx`, seções em `src/components/sections/` |
| Cores | `tailwind.config.ts` |
| WhatsApp flutuante | `src/components/ui/FloatingWhatsApp.tsx` |

## Deploy (Vercel)

```bash
cd apbotanique
npx vercel --prod
```

Root Directory no Vercel: `apbotanique` (se o projeto estiver ligado ao monorepo).

## Licença

Projeto privado. Todos os direitos reservados.
