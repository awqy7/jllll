# Dry Look Clean — Premium Landing Page

Landing page em **Next.js + TypeScript + Tailwind CSS + Framer Motion** para a marca **Dry Look Clean**.

## O que está incluído

- Hero premium com CTAs
- Navbar responsiva
- Why Choose Us
- Services
- Before & After com imagens mock locais
- How It Works
- Testimonials
- Formulário de orçamento que abre WhatsApp com mensagem pronta
- CTA final
- Footer
- Botão flutuante de WhatsApp

## Como rodar

```bash
npm install
npm run dev
```

Abra:

```bash
http://localhost:3000
```

## Onde trocar o número do WhatsApp

Edite:

```ts
config/site.ts
```

Procure por:

```ts
whatsappNumber: "15550000000"
```

Troque pelo número final no formato internacional, apenas dígitos.  
Exemplo EUA:

```ts
whatsappNumber: "14075551234"
```

## Onde alterar textos, serviços e depoimentos

Tudo está centralizado em:

```ts
config/site.ts
```

Lá você pode editar:

- Nome da empresa
- Mensagens padrão
- Menu
- Diferenciais
- Serviços
- Before & After
- Etapas
- Depoimentos
- Redes sociais

## Onde trocar imagens

As imagens mock ficam em:

```bash
public/images
```

Você pode substituir os arquivos mantendo os mesmos nomes ou atualizar os caminhos em:

```ts
config/site.ts
```

## Estrutura resumida

```bash
app/
  globals.css
  layout.tsx
  page.tsx

components/
  About.tsx
  BeforeAfter.tsx
  BookingForm.tsx
  FinalCTA.tsx
  FloatingWhatsAppButton.tsx
  Footer.tsx
  Header.tsx
  Hero.tsx
  HowItWorks.tsx
  SectionHeading.tsx
  Services.tsx
  Testimonials.tsx

config/
  site.ts

lib/
  whatsapp.ts

public/
  images/
```
