# Arquitectura & Direcção de Design — PageUp Sites Portugal

## Arquitectura
- Projecto Web gerido, React 19 + TypeScript + Vite, página estática `/` para o Preview, sem base de dados; adiciona uma única função serverless Nitro para o evento Meta CAPI no build Vercel.
- Idioma único `pt-PT`; sem resolução regional, /pt, selector de país ou navegação para o projecto brasileiro.
- Conteúdo da página, preços, portfolio, URL de pesquisa Google e mensagens WhatsApp ficam em `client/src/content/pageupPortugal.ts`, separados dos componentes de apresentação.
- Componentes reutilizáveis em `client/src/components/pageup/`; `client/src/pages/Home.tsx` compõe cabeçalho, hero, portfolio, planos, processo, contacto, chamada Google, rodapé e CTA flutuante. O gestor global de consentimento vive na aplicação e não altera o conteúdo da Home.
- Capturas e fotografias fornecidas vivem em `client/public/portfolio/`; identidade visual em `client/public/images/` e favicon local em `client/public/`. Nenhum asset visual depende de um caminho temporário ou de imagem remota.
- Projectos estruturados como uma lista única de 12 entradas com nome, URL real, categoria e tipo de imagem (`website` ou `photo`). A distinção do tipo evita molduras de navegador em AME e Hard Metal.
- A única acção de contacto abre `https://wa.me/5577988180629` com mensagem pré-preenchida. O CTA flutuante reutiliza a mensagem geral e o ícone branco fornecido, sem duplicar telefone. Não há formulários, base de dados, contas ou armazenamento de utilizadores.
- A chamada Google é estática e abre em novo separador os resultados de pesquisa partilhados para a PageUp; não exibe nota, contagem de avaliações nem afirma que o URL seja uma ficha verificada.
- `public/manus-routes.json` lista somente `/`. O starter mantém o seu fallback de página inexistente; não existe uma página Portugal em `/pt`.

## Consentimento e Meta Pixel/CAPI
- `ConsentManager` apresenta banner não-modal em PT-PT com “Aceitar” e “Recusar”, guarda apenas a preferência `accepted`/`rejected` em `localStorage` e mantém um controlo acessível “Preferências de privacidade” para reabrir/alterar. Não há cookies nem chamadas de tracking antes do consentimento.
- O cliente só tenta tracking com consentimento aceite, `VITE_META_PIXEL_ID` configurado e hostname exacto `pt.pageupsites.com` em HTTPS. Preview, `localhost` e hosts `*.vercel.app` ficam sempre inactivos.
- Para cada carregamento aceite, o browser gera um `event_id` aleatório e envia apenas esse ID ao endpoint Nitro. `server/api/meta/pageview.post.ts` valida o host público a partir de `X-Original-Host` (quando fornecido), depois `X-Forwarded-Host`, usando `Host` apenas como fallback de pedido directo; valida também `Origin` e `Referer`. Retira query/hash do URL e obtém `client_user_agent` do cabeçalho real da requisição.
- O CAPI envia um único evento standard `PageView` com `event_time`, `event_id`, `action_source: website`, `event_source_url` e `user_data.client_user_agent`. Não recolhe nem transmite IP, email, telefone, `fbp`, `fbc`, cookies ou dados de formulário; não regista tokens nem payloads em logs.
- O Pixel é carregado dinamicamente apenas depois de o CAPI confirmar exactamente um evento aceite; usa o mesmo `eventID` no `PageView`. Falha, configuração em falta, host não canónico ou consentimento revogado significa nenhum Pixel/browser fallback e nenhum evento CAPI posterior. A revogação chama `fbq('consent','revoke')` quando aplicável e limpa identificadores Meta próprios acessíveis.
- `VITE_META_PIXEL_ID` é público e disponível no build/runtime; `META_CAPI_ACCESS_TOKEN` é lido exclusivamente pelo servidor. Não existe valor local do token. A chamada CAPI usa a versão actual documentada do Graph API (`v27.0`).
- O backend segue Nitro Vite para Vercel: plugin `nitro/vite` configurado com `rootDir` explícito na raiz do projecto (independente do Vite `root: client/`), `nitro.config.ts` com `serverDir: './server'` e rota em `server/api/`. O plugin só fica activo no build Vercel; `PAGEUP_STATIC_PREVIEW=1` mantém `pnpm dev:static` e `pnpm build:static` estáticos, sem rota Nitro e sem tracking. Não se activa o recurso de servidor Webdev nem se altera configuração Vercel neste trabalho.

## Direcção de design
- **Design Movement:** showroom editorial atlântico, com a clareza de uma publicação de design contemporâneo e a energia cromática de um estúdio digital europeu.
- **Princípios centrais:** (1) prova visual real antes de qualquer promessa; (2) luz, espaço e hierarquia editorial; (3) planos e preços transparentes; (4) interacções imediatas e acessíveis.
- **Filosofia da cor:** marfim e branco leitoso criam uma tela solar e serena; azul-cobalto assina a componente digital; apontamentos de azul atlântico e coral acrescentam movimento sem transformar a página num tema escuro.
- **Paradigma de composição:** hero editorial assimétrica com headline à esquerda, uma pré-visualização da própria PageUp Portugal dentro de uma janela de browser à direita e um cartão flutuante da Smile More Clinic com captura e link reais; secções em faixas amplas com respiros e alternância de escala; portfolio em duas colunas de capturas largas, empilhadas em telemóvel.
- **Elementos de assinatura:** moldura de navegador clara com domínio real; halos concêntricos e reflexos suaves inspirados na luz atlântica; um pequeno selo editorial que marca cada trabalho como projecto real PageUp.
- **Filosofia de interacção:** navegação simples, âncoras claras, links de projecto visíveis, consentimento transparente e WhatsApp como contacto directo, também acessível pelo CTA flutuante. Estados de foco fortes; a elevação do CTA só existe em dispositivos com hover e movimento permitido.
- **Animação:** entrada breve do showcase com escala/perspectiva subtil e deslocamento vertical; microtransições de 180–300 ms em botões e cartões; sem parallax forçado. Desactivar movimentos não essenciais com `prefers-reduced-motion`.
- **Sistema tipográfico:** DM Sans para navegação, corpo e informação; DM Serif Display para títulos e palavras de acento editorial. Títulos grandes e compactos no desktop, dimensionados fluidamente; corpo, navegação, metadados e chamadas pequenas ampliados para leitura confortável em desktop e mobile.
- **Essência da marca:** empresa brasileira com actividade no Brasil que agora atende empresas em Portugal remotamente, através da criação de sites; presença digital clara e profissional. Personalidade: segura, luminosa, próxima.
- **Voz da marca:** directa, confiante e concreta, em português europeu; comunicar a origem brasileira e o atendimento remoto em Portugal sem alegações de presença física local ou promessas de resultados. Exemplos: “A sua marca merece ser lembrada.” / “Uma equipa brasileira, agora também a criar sites para Portugal.”
- **Wordmark e logótipo:** usar o símbolo SVG PageUp fornecido ao lado do wordmark tipográfico “PageUp Sites”, tratado como identidade própria e não como texto rasterizado.
- **Cor de assinatura:** azul-cobalto `#315BE8`, usado em CTAs, setas, etiquetas e pequenos acentos.

## Composição da página
- **Hero:** headline PT-PT e CTA para portfolio/WhatsApp, preço inicial € 200 e browser mockup de grande formato a representar visualmente o próprio site PageUp Portugal (`pt.pageupsites.com`). Um segundo cartão flutuante destaca Smile More Clinic com a captura local real, o link `https://www.smilemoreporto.pt/` e a categoria “Medicina dentária · Porto”. Lead Odonto permanece no portfólio.
- **Projectos:** manter os 12 projectos com links e categorias reais, com Smile More Clinic imediatamente reconhecível como projecto no Porto. Imagens grandes e horizontais; screenshots com moldura coerente e endereço do site; AME e Hard Metal são apresentadas como fotografias.
- **Soluções:** três cartões comparáveis, com € 200, € 300 e € 500, os limites exactos dos planos e chamadas WhatsApp específicas. Explicitar alojamento gratuito na Vercel, publicação com GitHub e possíveis custos de domínio/serviços externos. O pagamento é dividido: 50% na contratação e os restantes 50% após a conclusão do site, no momento da migração; após confirmação do pagamento final, a equipa envia os dados de acesso. A primeira conversa continua sem compromisso.
- **Processo:** diagrama CSS/HTML, sem imagem remota, com os três passos já fornecidos.
- **Contacto:** CTA WhatsApp com mensagem geral e o número existente. Não incluir campos de formulário.
- **Google:** cartão responsivo depois do contacto, com chamada “Ver resultados no Google”, usando o URL partilhado pelo proprietário e sem atribuir à PageUp as avaliações mostradas no site de referência da Digital Rocha Ads.

## Responsividade e acessibilidade
- Cabeçalho com menu móvel controlável por botão e `aria-expanded`; links e CTAs funcionam por toque e teclado.
- Banner de consentimento e controlo de preferências são focáveis, têm rótulos PT-PT e não tapam os CTAs principais em desktop/mobile.
- Grids, browser e imagens adaptam-se ao ecrã sem overflow; perspectiva/rotação reduzida em mobile.
- Usar landmarks semânticos, relações de título, alt text que distingue captura de website de fotografia, `focus-visible`, contraste legível e movimento reduzido.

## Build e validação
- Runtime estático de Preview já declarado no projecto: `pnpm dev:static` na porta 3000; validar `pnpm check`, testes afectados, `pnpm build:static`, manifesto de rotas e HTTP de `/` e dos assets locais.
- `pnpm build:static` produz o site de Preview em `dist/public` sem funções server-side. O build Vercel (ambiente Vercel) inclui a função Nitro de PageView; testar o build Nitro sem publicar nem configurar variáveis reais.
- O projecto continua a ser um Preview privado de Portugal. Não alterar publicação, domínios, DNS, variáveis de ambiente nem configurações externas.
