# Oficina Vértice — Site Institucional Demonstrativo

Site institucional demonstrativo desenvolvido para a **Oficina Vértice**, uma oficina mecânica fictícia criada como peça comercial para o portfólio de desenvolvimento de software de [Herbert Neto](https://herbertneto.pages.dev/).

> **Aviso:** A Oficina Vértice é uma empresa fictícia. Este projeto não representa um estabelecimento comercial real, não utiliza canais de contato ativos e realiza apenas simulação local do formulário de orçamento.

---

## Objetivo do projeto

Demonstrar a construção de um site institucional moderno, responsivo, acessível e pronto para produção voltado a pequenos e médios negócios — combinando identidade visual industrial contemporânea, arquitetura limpa em React/TypeScript e ótima experiência em dispositivos móveis e desktop.

---

## Tecnologias utilizadas

- **React 19** — Biblioteca de interface com componentes funcionais reutilizáveis.
- **TypeScript** — Tipagem estrita para dados, propriedades e validações.
- **Vite** — Empacotamento rápido e build otimizado para hospedagem estática.
- **Tailwind CSS v4** — Estilização utilitária com tokens de design customizados.
- **Lucide React** — Conjunto consistente de ícones vetoriais.

---

## Funcionalidades implementadas

- Cabeçalho fixo com indicação de seção ativa, botão de ação e menu mobile acessível (fechamento por clique ou tecla `Esc`).
- Seção Hero com apresentação de proposta, fotografia automotiva local e pilares técnicos.
- Catálogo de 6 serviços mecânicos com seleção direta que preenche o serviço no formulário e rola suavemente até o contato.
- Seções institucionais de **Sobre a oficina**, **Diferenciais** e **Processo de atendimento** em 5 etapas.
- **FAQ interativo** com expansão e recolhimento acessíveis (`aria-expanded` e `aria-controls`).
- **Formulário de solicitação de orçamento** com validação completa de campos obrigatórios, máscara leve para telefone/WhatsApp, mensagens de erro claras e confirmação explícita de envio simulado.
- Acessibilidade: HTML semântico, link para pular ao conteúdo, navegação por teclado, foco visível, textos alternativos e suporte a `prefers-reduced-motion`.

---

## Como instalar as dependências

Certifique-se de ter o **Node.js 20+** instalado e execute na pasta do projeto:

```bash
npm install
```

---

## Como executar localmente

Para iniciar o servidor de desenvolvimento com recarregamento automático:

```bash
npm run dev
```

Depois, abra o endereço exibido no terminal (por padrão, `http://localhost:5173`).

---

## Como gerar o build de produção

Para validar a tipagem TypeScript e gerar os arquivos estáticos otimizados em `dist/`:

```bash
npm run build
```

Para testar localmente o build gerado:

```bash
npm run preview
```

---

## Como publicar na Cloudflare Pages

O projeto gera uma aplicação estática pronta para a Cloudflare Pages:

1. Envie o projeto para um repositório Git (GitHub ou GitLab) quando desejar publicar.
2. No painel da **Cloudflare**, acesse **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Selecione o repositório e configure:
   - **Framework preset:** `Vite` (ou `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Em **Environment variables**, caso necessário, defina `NODE_VERSION` como `20`.
5. Clique em **Save and Deploy**.

Alternativamente, é possível fazer upload direto da pasta `dist/` via Wrangler ou pelo painel da Cloudflare Pages.

---

## Origem e créditos dos recursos visuais

- **Fotografias automotivas (`public/images/hero-workshop.jpg` e `public/images/about-diagnostic.jpg`):** Imagens originais geradas por inteligência artificial especificamente para este projeto demonstrativo e armazenadas localmente no repositório, sem uso de marcas reais ou bancos pagos.
- **Marca vetorial e favicon (`public/favicon.svg` e `BrandMark.tsx`):** Logotipo geométrico autoral desenvolvido para a marca fictícia Oficina Vértice.
- **Ícones:** [Lucide React](https://lucide.dev/) (licença ISC).
- **Tipografia:** Fontes [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter) e [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) carregadas via Google Fonts (licença OFL).

---

**Demonstração desenvolvida por Herbert Neto** — [https://herbertneto.pages.dev/](https://herbertneto.pages.dev/)
