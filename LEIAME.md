# Site FertMinas: guia técnico

**Documentação por NEWZI Agência** · Outubro de 2026

Este documento explica como o site da Clínica FertMinas (https://fertminasclinica.com.br) está organizado, como rodar o projeto no computador, como gerar a versão de produção (*build*), como publicar e como fazer as alterações mais comuns.

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Conteúdo desta pasta](#2-conteúdo-desta-pasta)
3. [Pré-requisitos](#3-pré-requisitos)
4. [Rodando o site no computador](#4-rodando-o-site-no-computador)
5. [Gerando a versão de produção (build)](#5-gerando-a-versão-de-produção-build)
6. [A pasta `dist`](#6-a-pasta-dist)
7. [Publicando o site](#7-publicando-o-site)
8. [Onde alterar cada coisa](#8-onde-alterar-cada-coisa)
9. [Tarefas comuns, passo a passo](#9-tarefas-comuns-passo-a-passo)
10. [Google Ads: rastreamento de conversões](#10-google-ads-rastreamento-de-conversões)
11. [SEO](#11-seo)
12. [Pontos de atenção](#12-pontos-de-atenção)
13. [Solução de problemas](#13-solução-de-problemas)

---

## 1. Visão geral

O site é composto por:

- **Página inicial** com todas as seções institucionais (banner, tratamentos, sobre, equipe, blog, perguntas frequentes, contato etc.);
- **9 páginas de tratamentos** (`/tratamentos/...`);
- **3 artigos de blog** (`/blog/...`);
- **Termos de Uso** e **Política de Privacidade**, exibidos em janelas sobre a página (links no rodapé).

**Tecnologias utilizadas**

| Tecnologia | Função |
|---|---|
| [React 19](https://react.dev) + TypeScript | Construção da interface |
| [Vite 6](https://vite.dev) | Servidor de desenvolvimento e geração do build |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos (classes aplicadas diretamente no HTML/JSX) |
| [Motion](https://motion.dev) | Animações |
| [Lucide](https://lucide.dev) | Ícones |

O site é **estático**: não usa banco de dados nem servidor próprio. O build gera arquivos HTML, CSS, JavaScript e imagens que podem ser hospedados em qualquer serviço de hospedagem.

---

## 2. Conteúdo desta pasta

```
├── LEIAME.md               ← este documento
├── index.html              ← HTML base: título, descrição, SEO, tag do Google Ads
├── package.json            ← dependências e comandos do projeto (npm)
├── package-lock.json       ← versões exatas das dependências (não editar à mão)
├── vite.config.ts          ← configuração do Vite
├── tsconfig.json           ← configuração do TypeScript
├── vercel.json             ← configuração de rotas para hospedagem na Vercel
├── .gitignore              ← arquivos ignorados pelo Git
│
├── src/                    ← CÓDIGO-FONTE (é aqui que se edita o site)
│   ├── main.tsx            ← ponto de entrada (não precisa mexer)
│   ├── App.tsx             ← estrutura e layout de todas as páginas e seções
│   ├── constants.ts        ← textos e listas: menu, tratamentos, FAQ, blog...
│   └── index.css           ← cores, fontes e estilos globais
│
├── public/                 ← arquivos copiados sem alteração para o site
│   ├── *.jpg / *.webp      ← fotos (equipe, clínica, banner, logo)
│   ├── equipe/             ← fotos da equipe multidisciplinar
│   ├── tratamentos/        ← imagens das páginas de tratamento
│   ├── favicon.ico         ← ícone da aba do navegador
│   ├── robots.txt          ← regras para robôs de busca
│   ├── sitemap.xml         ← mapa do site para o Google
│   ├── llms.txt            ← resumo do site para buscadores de IA
│   ├── llms-full.txt       ← versão completa do resumo acima
│   ├── .htaccess           ← regras de rota para servidores Apache (arquivo oculto)
│   └── _redirects          ← regras de rota para a Netlify
│
├── scripts/
│   └── prerender-seo.mjs   ← gera as páginas de tratamento/blog com SEO próprio no build
│
└── dist/                   ← SITE PRONTO PARA PUBLICAR (gerado pelo build)
```

> A pasta `node_modules` **não acompanha** este pacote, pois é grande e pode ser recriada a qualquer momento com `npm install` (ver seção 4).

---

## 3. Pré-requisitos

1. **Node.js 20 ou superior** (recomendado: a versão LTS mais recente). Download em https://nodejs.org. O `npm` já vem junto com o Node.js.
   - Para conferir se está instalado, abra um terminal e rode `node -v` e `npm -v`.
2. **Um editor de código**, por exemplo o [Visual Studio Code](https://code.visualstudio.com).
3. **Um terminal**: o próprio terminal do VS Code (menu *Terminal → New Terminal*), o PowerShell no Windows ou o Terminal no macOS.

---

## 4. Rodando o site no computador

Abra o terminal **dentro da pasta do projeto** (a pasta onde está o `package.json`) e rode:

```bash
npm install
```

Isso baixa as dependências e cria a pasta `node_modules`. Só é necessário na primeira vez ou quando o `package.json` mudar.

Depois, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra **http://localhost:3000** no navegador. Enquanto esse comando estiver rodando, qualquer alteração salva em `src/` ou `public/` aparece automaticamente no navegador. Para parar, pressione `Ctrl + C` no terminal.

> O servidor também fica acessível pela rede local (o terminal mostra um endereço do tipo `http://192.168.x.x:3000`), o que permite testar o site no celular conectado ao mesmo Wi-Fi.

### Comandos disponíveis

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o site em modo de desenvolvimento (http://localhost:3000) |
| `npm run build` | Gera a versão de produção na pasta `dist` |
| `npm run preview` | Abre a versão de produção já gerada (http://localhost:4173) para conferência |
| `npm run lint` | Verifica erros de TypeScript no código |

---

## 5. Gerando a versão de produção (build)

O que roda no `npm run dev` é uma versão de desenvolvimento, que **não deve ser publicada**. Para gerar os arquivos que vão para o servidor:

```bash
npm run build
```

O comando executa duas etapas:

1. **`vite build`**: compila o React/TypeScript, otimiza e minifica o CSS e o JavaScript e copia tudo o que está em `public/` para a pasta `dist/`.
2. **`node scripts/prerender-seo.mjs`**: cria um arquivo HTML para cada página de tratamento e cada artigo do blog (por exemplo, `dist/tratamentos/fertilizacao-in-vitro-fiv/index.html`), cada um com título, descrição, imagem de compartilhamento e dados estruturados próprios. Assim o Google e as redes sociais leem as informações corretas de cada página.

Ao final, o terminal mostra algo como:

```
✓ built in 9s
SEO prerender generated 12 route files.
```

Para conferir o resultado antes de publicar:

```bash
npm run preview
```

E abra **http://localhost:4173**.

> **Recomendação:** rode `npm run lint` antes do build. Se aparecer algum erro, corrija antes de publicar.

---

## 6. A pasta `dist`

A pasta `dist` (de *distribution*) é **o site pronto**. É o conteúdo dela, e somente ele, que deve ser enviado para a hospedagem.

```
dist/
├── index.html                ← página inicial
├── assets/
│   ├── index-XXXXXXXX.js     ← todo o JavaScript do site, otimizado
│   └── index-XXXXXXXX.css    ← todo o CSS do site, otimizado
├── tratamentos/
│   ├── fertilizacao-in-vitro-fiv/index.html
│   └── ...                   ← uma pasta para cada tratamento
├── blog/
│   └── ...                   ← uma pasta para cada artigo
├── .htaccess, _redirects     ← regras de rota (copiadas de public/)
└── imagens, favicon, robots.txt, sitemap.xml, llms.txt...
```

**Regras importantes:**

- **Não edite arquivos dentro da `dist`.** Ela é apagada e recriada do zero a cada `npm run build`, então qualquer alteração feita diretamente nela será perdida. Altere sempre os arquivos em `src/`, `public/`, `index.html` ou `scripts/` e rode o build novamente.
- **Os nomes dos arquivos em `assets/` têm um código** (ex.: `index-D2KVREBd.js`). Esse código muda sempre que o conteúdo muda, o que obriga os navegadores dos visitantes a baixarem a versão nova em vez de usar uma cópia antiga em cache. Por isso, ao publicar, envie a pasta `assets/` inteira junto com o `index.html` e as páginas internas.
- **Abrir `dist/index.html` com duplo clique não funciona** (a página fica em branco). O site precisa ser servido por um servidor web. Para testar localmente, use `npm run preview`.
- **A `dist` incluída nesta pasta já corresponde à versão atual do site** e pode ser publicada diretamente, sem precisar rodar o build.

---

## 7. Publicando o site

O site usa endereços como `/tratamentos/inseminacao-intrauterina` e `/blog/fiv-mitos-e-verdades`. O build já gera um arquivo HTML para cada um desses endereços, e os arquivos de configuração abaixo garantem que qualquer outro endereço digitado volte para a página inicial em vez de exibir erro 404:

| Arquivo | Usado por |
|---|---|
| `public/.htaccess` | Hospedagens com servidor Apache (cPanel, Hostinger, HostGator, Locaweb etc.) |
| `vercel.json` | Vercel |
| `public/_redirects` | Netlify |

Mantenha esses arquivos no projeto. Os que não forem usados pela hospedagem escolhida são simplesmente ignorados.

### Opção A: hospedagem tradicional (cPanel / FTP)

1. Rode `npm run build` (ou use a `dist` já incluída).
2. Acesse o Gerenciador de Arquivos da hospedagem ou conecte por FTP (ex.: FileZilla).
3. Abra a pasta pública do domínio, normalmente `public_html/`.
4. Envie **o conteúdo** da pasta `dist` (os arquivos e pastas que estão dentro dela, não a pasta `dist` em si).
5. Confirme que o arquivo **`.htaccess`** foi enviado. Por começar com ponto, ele é um arquivo oculto. No FileZilla, ative *Servidor → Forçar exibição de arquivos ocultos*. No Gerenciador de Arquivos do cPanel, ative *Configurações → Mostrar arquivos ocultos*.
6. Ao atualizar o site, substitua todos os arquivos. Arquivos antigos da pasta `assets/` podem ser apagados.

### Opção B: Vercel

1. Envie o projeto para um repositório no GitHub, GitLab ou Bitbucket (sem as pastas `node_modules` e `dist`, que já estão no `.gitignore`).
2. Na Vercel, clique em *Add New → Project* e importe o repositório.
3. Configurações:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em *Deploy*. A cada novo envio (*push*) para o repositório, a Vercel gera e publica o site automaticamente.
5. Para usar o domínio `fertminasclinica.com.br`, adicione-o em *Settings → Domains* e ajuste o DNS conforme as instruções da Vercel.

### Opção C: Netlify

Mesmo processo da Vercel: importe o repositório e configure **Build command** `npm run build` e **Publish directory** `dist`. Também é possível arrastar a pasta `dist` diretamente para o painel da Netlify.

---

## 8. Onde alterar cada coisa

| O que alterar | Arquivo | Onde, dentro do arquivo |
|---|---|---|
| Telefone, WhatsApp, Instagram, endereço, horário | `src/App.tsx` | Constantes no topo: `PHONE_DISPLAY`, `PHONE_DIGITS`, `INSTAGRAM_URL`, `ADDRESS_LINE_1`, `ADDRESS_LINE_2`, `BUSINESS_HOURS` (ver também seção 9.4) |
| Itens do menu | `src/constants.ts` | `NAV_LINKS` |
| Lista "Tentativas sem sucesso, Endometriose..." | `src/constants.ts` | `PAIN_POINTS` |
| Cards de tratamentos na página inicial | `src/constants.ts` | `TREATMENTS` |
| Conteúdo das páginas de cada tratamento | `src/App.tsx` | `TREATMENT_PAGES` |
| Etapas da jornada do paciente | `src/constants.ts` | `JOURNEY_STEPS` |
| Diferenciais da clínica | `src/constants.ts` | `DIFFERENTIALS` |
| Cards educativos ("Você sabe quantos óvulos...") | `src/constants.ts` | `EDUCATIONAL_TOPICS` |
| Perguntas frequentes | `src/constants.ts` | `FAQ_DATA` |
| Artigos do blog | `src/constants.ts` | `BLOG_POSTS` |
| Termos de Uso e Política de Privacidade | `src/App.tsx` | `LEGAL_CONTENT` |
| Médicos (nome, CRM, RQE, foto) | `src/App.tsx` | Seção marcada com `{/* Equipe médica */}` |
| Demais textos e layout das seções | `src/App.tsx` | Ver os marcadores de seção abaixo |
| Cores e fontes | `src/index.css` | Bloco `@theme` |
| Título e descrição para o Google, imagem de compartilhamento | `index.html` | Tags `<title>`, `<meta name="description">`, `og:*`, `twitter:*` |
| Tag do Google Ads | `index.html` | Início do `<head>` |
| Imagens | `public/` | Ver seção 9.1 |

### Marcadores de seção no `App.tsx`

O arquivo `src/App.tsx` é longo. Para encontrar uma seção, use a busca do editor (`Ctrl + F`) com o texto do marcador:

| Marcador | Seção no site |
|---|---|
| `{/* Cabeçalho */}` | Barra superior com logo e menu |
| `{/* Menu mobile */}` | Menu aberto no celular |
| `{/* Banner principal */}` | Primeira dobra do site |
| `{/* Dor e acolhimento */}` | "Tentativas sem sucesso..." |
| `{/* Quando buscar tratamento */}` | Orientação sobre quando procurar ajuda |
| `{/* Primeira consulta online */}` | Bloco da consulta online |
| `{/* Tratamentos */}` | Grade de tratamentos |
| `{/* Sobre a clínica */}` | Apresentação da clínica |
| `{/* Jornada do paciente */}` | Etapas do atendimento |
| `{/* Equipe médica */}` | Médicos e equipe multidisciplinar |
| `{/* Conteúdo educativo */}` | Cards educativos |
| `{/* Galeria de fotos da clínica */}` | Fotos da estrutura |
| `{/* Blog */}` | Lista de artigos |
| `{/* Perguntas frequentes */}` | FAQ |
| `{/* Chamada final */}` | Bloco de chamada para agendamento |
| `{/* Contato e formulário */}` | Contato e formulário |
| `{/* Rodapé */}` | Rodapé |
| `{/* Botão flutuante do WhatsApp */}` | Botão verde no canto da tela |
| `{/* Barra fixa de contato (mobile) */}` | Barra inferior no celular |

### Sobre os estilos (Tailwind CSS)

Os estilos ficam nas próprias tags, no atributo `className`. Exemplo:

```tsx
<h2 className="font-display text-4xl font-bold text-slate-900 mb-8">
```

- `text-4xl`: tamanho da fonte · `font-bold`: negrito · `text-slate-900`: cor · `mb-8`: margem inferior.
- Prefixos como `sm:`, `md:` e `lg:` aplicam o estilo apenas a partir de determinada largura de tela (ex.: `lg:text-6xl` = fonte maior em telas grandes).
- Referência completa: https://tailwindcss.com/docs

As cores da marca ficam em `src/index.css`:

```css
--color-primary: #2765A2;        /* azul principal */
--color-primary-dark: #1A4775;   /* azul escuro */
--color-primary-light: #E8F1FA;  /* azul claro de fundo */
--color-accent: #4E8DCA;         /* azul de destaque */
```

Alterar esses valores muda a cor em todo o site (classes como `text-primary`, `bg-primary`, `bg-primary-light`).

---

## 9. Tarefas comuns, passo a passo

Depois de qualquer alteração: confira com `npm run dev`, gere o build com `npm run build` e publique a nova `dist` (seção 7).

### 9.1 Trocar uma imagem

- **Mesma imagem, nova versão:** substitua o arquivo em `public/` mantendo exatamente o mesmo nome. Não é preciso mexer no código.
- **Imagem nova:** coloque o arquivo em `public/` e atualize o caminho no código. Um arquivo em `public/equipe/foto.jpg` é referenciado como `"/equipe/foto.jpg"`.
- **Recomendações:** use `.webp` ou `.jpg` com no máximo ~300 KB, e nomes de arquivo sem espaços e sem acentos (ex.: `dra-maria-silva.jpg`).

### 9.2 Adicionar um artigo ao blog

1. Em `src/constants.ts`, adicione um novo item na lista `BLOG_POSTS`, copiando a estrutura de um artigo existente:
   - `slug`: endereço da página, sem espaços e sem acentos (ex.: `"ovulacao-e-fertilidade"` → `/blog/ovulacao-e-fertilidade`);
   - `title`, `category`, `readTime`, `summary`, `image`, `intro`;
   - `sections`: lista de blocos com `heading` (subtítulo) e `body` (texto);
   - `takeaway`: mensagem final em destaque;
   - `sources`: referências (texto e link).
2. Em `scripts/prerender-seo.mjs`, adicione o artigo na lista `posts`, com o **mesmo `slug`**, além de `title`, `description`, `image` e `category`. É isso que gera o SEO da página.
3. Em `public/sitemap.xml`, adicione um bloco `<url>` com o novo endereço.
4. (Opcional) Adicione o link em `public/llms.txt`, `public/llms-full.txt` e na lista "Blog" dentro do `<noscript>` do `index.html`.

### 9.3 Adicionar ou alterar um tratamento

Os tratamentos aparecem em dois lugares, que **são ligados pela posição na lista**: o 1º card de `TREATMENTS` abre a 1ª página de `TREATMENT_PAGES`, o 2º abre a 2ª, e assim por diante. Por isso:

1. Em `src/constants.ts` → `TREATMENTS`: card da página inicial (ícone, título e descrição curta).
2. Em `src/App.tsx` → `TREATMENT_PAGES`: página completa (slug, título, imagem, textos, etapas, fontes). **Mantenha a mesma ordem e a mesma quantidade de itens das duas listas.**
3. Em `scripts/prerender-seo.mjs` → lista `treatments`: SEO da página (mesmo `slug`).
4. Em `public/sitemap.xml`: endereço da página.
5. (Opcional) `public/llms.txt`, `public/llms-full.txt` e `<noscript>` do `index.html`.

### 9.4 Alterar telefone, endereço ou outros dados da clínica

Os dados de contato aparecem em mais de um arquivo (no site visível e nas informações lidas pelo Google). Para manter tudo consistente, atualize:

| Arquivo | O que atualizar |
|---|---|
| `src/App.tsx` | Constantes no topo (`PHONE_DISPLAY`, `PHONE_DIGITS`, `ADDRESS_LINE_1`, `ADDRESS_LINE_2`...) e os textos de `LEGAL_CONTENT` |
| `index.html` | Bloco `application/ld+json` (dados estruturados) e texto do `<noscript>` |
| `scripts/prerender-seo.mjs` | Objeto `MedicalClinic` e função `renderNoscriptContent` |
| `public/llms.txt` e `public/llms-full.txt` | Seção de contato |

> `PHONE_DIGITS` deve conter apenas números, com código do país e DDD (ex.: `553237219594`). É ele que monta o link do WhatsApp (`https://wa.me/553237219594`).

**Dica:** use a busca global do editor (`Ctrl + Shift + F` no VS Code) pelo telefone ou endereço antigo para ter certeza de que nenhuma ocorrência ficou para trás.

---

## 10. Google Ads: rastreamento de conversões

O site tem a tag do Google Ads instalada e registra uma conversão **"Contato"** sempre que alguém clica em um link de WhatsApp.

- **Tag global** (ID `AW-18306686233`): início do `<head>` em `index.html`.
- **Função de conversão** `gtag_report_conversion` (rótulo `AW-18306686233/KFk5CIngutscEJm6p5lE`): logo abaixo, no mesmo arquivo. Se o bloqueador de anúncios do visitante impedir o carregamento do Google, o visitante é levado ao WhatsApp mesmo assim após 1 segundo.
- **Disparo nos cliques:** em `src/App.tsx`, todos os links de WhatsApp têm `onClick={handleWhatsAppClick}`.

**Ao criar um novo botão ou link de WhatsApp**, inclua o `onClick` para que o clique seja contabilizado:

```tsx
<a href={WHATSAPP_URL} onClick={handleWhatsAppClick}>Fale conosco</a>
```

**Para trocar de conta ou de conversão do Google Ads**, substitua no `index.html` o ID `AW-...` no endereço do script e na linha `gtag('config', ...)`, além do valor de `send_to` dentro de `gtag_report_conversion`.

---

## 11. SEO

- **Página inicial:** título, descrição, palavras-chave, Open Graph (compartilhamento em redes sociais) e dados estruturados (schema.org) ficam no `index.html`.
- **Páginas internas:** ao navegar pelo site, o `App.tsx` (função `updatePageSeo`) atualiza título, descrição e dados estruturados de cada página. No build, o `scripts/prerender-seo.mjs` grava essas mesmas informações em arquivos HTML próprios, para que o Google e as redes sociais as leiam sem precisar executar o JavaScript.
- **`public/sitemap.xml`:** lista de todas as páginas do site. Atualize as datas `<lastmod>` ao fazer mudanças relevantes e reenvie o sitemap no Google Search Console.
- **`public/robots.txt`:** autoriza a indexação do site pelos buscadores tradicionais (Google, Bing) e pelos buscadores baseados em IA (ChatGPT, Perplexity, Gemini, entre outros).
- **`public/llms.txt` e `public/llms-full.txt`:** resumo estruturado da clínica e das páginas, usado por esses buscadores de IA para citar o site corretamente. Mantenha-os atualizados quando houver mudanças de conteúdo ou de dados de contato.

---

## 12. Pontos de atenção

- **Formulário de contato:** o formulário da seção de contato exibe a confirmação "Mensagem Enviada!", mas **não envia os dados para nenhum e-mail ou sistema**. O canal efetivo de contato do site é o WhatsApp. Para passar a receber as mensagens do formulário, é preciso integrá-lo a um serviço de envio (ex.: Formspree, Web3Forms, EmailJS) ou fazê-lo abrir o WhatsApp com a mensagem preenchida. O envio é tratado pela função `handleFormSubmit`, em `src/App.tsx`.
- **Imagens externas:** alguns artigos do blog (`BLOG_POSTS`, em `src/constants.ts`) e algumas imagens de compartilhamento (listas `treatments` e `posts`, em `scripts/prerender-seo.mjs`) usam imagens do banco Unsplash, carregadas de fora do site. Recomenda-se substituí-las por imagens próprias salvas em `public/`.
- **Dados repetidos:** contato e informações de SEO aparecem em mais de um arquivo (ver seção 9.4). Ao alterar, revise todos.
- **Datas fixas:** datas de atualização dos Termos e da Política (`LEGAL_CONTENT`, em `App.tsx`), datas dos artigos (`datePublished` e `dateModified`, em `scripts/prerender-seo.mjs`) e `<lastmod>` do sitemap são manuais. Atualize-as quando o conteúdo correspondente mudar.

---

## 13. Solução de problemas

| Problema | Solução |
|---|---|
| `npm` ou `node` "não é reconhecido como comando" | Instale o Node.js (seção 3) e feche e abra o terminal novamente. |
| Erros durante o `npm install` | Apague a pasta `node_modules` e rode `npm install` de novo. Confira se o Node.js é versão 20 ou superior. |
| `npm install` exibe aviso sobre *install scripts* ou *allow-scripts* | Versões recentes do npm pedem autorização para scripts de instalação. Se o build falhar por causa disso, rode `npm approve-scripts esbuild` e depois `npm install` novamente. |
| A porta 3000 já está em uso | O Vite usa automaticamente a próxima porta livre. Confira o endereço exibido no terminal. |
| Página em branco ao abrir `dist/index.html` direto no navegador | Comportamento esperado. Use `npm run preview` ou publique em um servidor. |
| Erro 404 ao acessar ou recarregar `/tratamentos/...` no site publicado | O arquivo `.htaccess` não foi enviado para a hospedagem (seção 7, opção A, passo 5). |
| A alteração não aparece no site publicado | Confirme que o `npm run build` foi executado **depois** da alteração e que a nova `dist` foi enviada por completo. Depois, recarregue a página com `Ctrl + F5`. |
| Erro de TypeScript no `npm run lint` | A mensagem indica arquivo e linha. Normalmente é vírgula, aspas ou chave faltando em uma das listas de `constants.ts` ou `App.tsx`. |

---

*Documentação*
