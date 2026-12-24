# Requisitos — PageUp Sites Portugal

## Objectivo e âmbito
Criar um website demonstrativo, responsivo e editável para a PageUp Sites Portugal, apresentado como projecto próprio da marca. Este é o segundo projecto Webdev, com Preview independente. É apenas um rascunho. Os projectos Portugal e Brasil permanecem independentes; esta solicitação autoriza apenas a actualização separada da condição de pagamento 50/50 nos dois, sem os ligar, substituir, integrar ou publicar, nem associar domínios de produção.

## Idioma e navegação
- Conteúdo integralmente em português europeu (`pt-PT`), com a rota principal `/`.
- Não criar versões em português do Brasil, rota `/pt`, alternância de região nem ligações para a edição brasileira.
- A navegação liga às secções da própria página: Projectos, Soluções, Processo e Contacto.

## Conteúdo e exactidão
- Apresentar a PageUp Sites Portugal num site próprio e autónomo; dizer claramente que a PageUp é uma empresa brasileira, já activa no Brasil, e que agora atende empresas em Portugal remotamente na criação de sites. Não apresentar a página como mera tradução ou localização do site brasileiro.
- Preservar os três serviços, preços e condições portuguesas: Landing page — € 200; OnePage até 6 secções — € 300; Website institucional até 6 páginas — € 500.
- Preservar os benefícios descritos: website rápido, seguro e responsivo; alojamento gratuito na Vercel; publicação com GitHub; conversa inicial sem compromisso; domínio próprio e serviços externos poderão ter custos.
- Manter os conteúdos concretos dos planos e etapas do processo, sem criar funcionalidades, garantias, métricas, avaliações, testemunhos ou resultados não fornecidos. Não atribuir à PageUp a nota nem as avaliações da Digital Rocha Ads.
- Na secção Planos, informar: “50% do valor é pago no momento da contratação. Os restantes 50% são pagos após a conclusão do site, no momento da migração. Após a confirmação do pagamento final, enviamos os dados de acesso.” A primeira conversa continua sem compromisso.
- O contacto é feito exclusivamente através do WhatsApp, para o número existente +55 77 98818-0629, com mensagens pré-preenchidas adequadas ao serviço/plano. Não criar formulário, autenticação, base de dados ou armazenamento de utilizadores.
- Incluir uma chamada estática e acessível para os resultados de pesquisa da PageUp no Google, usando `https://share.google/stfsXjhigvcOAX1Qq`; rotulá-la como pesquisa/resultados, não como ficha verificada do Perfil da Empresa, até existir um URL directo confirmado.
- Processo em três etapas: escolher a solução; partilhar/alinhár os detalhes; avançar para uma presença digital profissional.

## Projectos reais
Preservar os 12 projectos e os respectivos links, nomes e categorias: AME Ar-Condicionado (`https://www.amearcondicionado.com.br/`), Ponte São João (`https://www.pontesaojoao.com.br/`), Smile More Clinic (`https://www.smilemoreporto.pt/`), Vita Sorriso Implantes (`https://vitaodontoimplantes.com.br/`), Lead Odonto (`https://www.leadodonto.com.br/`), Moov Vídeo (`https://www.moovvideo.com/`), M Films (`https://www.mfilms.com.br/`), Agency Ads (`https://agencyads.com.br/`), Marckenna Paraguay (`https://www.marckennapy.com/`), Workfreela (`https://www.workfreela.com.br/`), Agência Digital Rocha (`https://www.agenciadigitalrocha.com.br/`) e Hard Metal (`https://www.hardmetal.com.br/`).
- A hero combina uma pré-visualização visual da própria PageUp Portugal dentro de uma moldura de navegador com um segundo cartão flutuante de projeto. Esse cartão destaca Smile More Clinic com a captura local real, o link `https://www.smilemoreporto.pt/` e a identificação “Medicina dentária · Porto”; não substituir a captura por imagem genérica ou gerada.
- Lead Odonto permanece visível e identificada como projecto de marketing dentário no portfólio.
- Usar os assets fornecidos localmente. AME Ar-Condicionado e Hard Metal são fotografias de projectos: identificá-las como fotografias, sem moldura falsa de screenshot. Os outros dez assets são capturas de websites.
- Cada cartão preserva nome, categoria, número, imagem apropriada e ligação externa real.

## Experiência visual e acessibilidade
- Redesenho substancialmente distinto do site brasileiro: experiência luminosa, cinematográfica, premium e profissional, sem tema escuro.
- Uma composição editorial assimétrica adapta a hierarquia visual da referência: headline expressiva à esquerda, pré-visualização da presença digital Portugal em browser de grande formato à direita e cartão sobreposto com a captura e o link reais da Smile More Clinic. Preservar a identidade cromática própria de Portugal e não inventar resultados, testemunhos ou métricas.
- Abaixo da hero, apresentar portfólio com pré-visualizações grandes, soluções/preços comparáveis, processo e contacto final.
- Navegação móvel funcional; sem overflow horizontal; imagens com proporção apropriada; textos alternativos coerentes com capturas ou fotografias; landmarks semânticos, foco de teclado, contraste legível e tipografia ampliada para uma leitura confortável em todos os ecrãs.
- Animações discretas devem respeitar `prefers-reduced-motion`.
- Manter na Home um botão flutuante de WhatsApp circular, fixo a 24 px da direita e do fundo, com 44 × 44 px, ícone branco de 24 px em fundo `#25D366` e rótulo acessível em PT-PT. Reutilizar exactamente o endpoint e a mensagem geral já configurados no conteúdo Portugal. Em dispositivos que suportam hover, usar `#20bd5a`, elevação de 4 px e sombra reforçada com transição de 300 ms; sem pulso e sem elevação quando `prefers-reduced-motion` estiver activo. Garantir adaptação responsiva sem overflow nem obstrução relevante do conteúdo.

## Consentimento e medição Meta
- A única medição adicional autorizada é Meta Pixel + Conversions API (CAPI), exclusivamente para um evento standard `PageView`, sempre condicionada a consentimento explícito.
- Mostrar um banner em PT-PT com acções distintas “Aceitar” e “Recusar”; guardar a escolha no armazenamento local do próprio navegador. Disponibilizar permanentemente um controlo acessível “Preferências de privacidade” para reabrir e alterar a escolha.
- A comunicação explica que, após consentimento, o Meta Pixel mede visitas e a chamada CAPI transmite a página visitada e o `client_user_agent` da requisição. Não afirmar que o Pixel não comunica outros cabeçalhos/cookies; não enviar IP, email, telefone, `fbp`, `fbc`, dados de formulário nem eventos de cliques/WhatsApp no CAPI.
- Antes do aceite explícito, não carregar o script Pixel nem enviar eventos. Em caso de recusa/revogação, não enviar PageView futuro e revogar o consentimento no Pixel já inicializado.
- Depois do aceite, o servidor envia primeiro um único `PageView` CAPI. O browser só carrega o Pixel e envia o mesmo `PageView` depois de confirmar sucesso do CAPI; ambos usam o mesmo `event_id`. Se o CAPI falhar ou a configuração não estiver disponível, não carregar o Pixel nem recorrer a tracking apenas no browser.
- Activar cliente e servidor apenas no host canónico HTTPS `pt.pageupsites.com`, com validação também no servidor. Nunca enviar eventos em Preview, `localhost`, `*.vercel.app` ou qualquer outro host.
- Ler `VITE_META_PIXEL_ID` como identificador público disponibilizado no build/runtime e `META_CAPI_ACCESS_TOKEN` como segredo exclusivamente server-side. Não inserir nem pedir qualquer valor do token no código, logs, arquivos ou variáveis locais; a configuração do segredo fica para um fluxo seguro posterior. Com configuração em falta, o tracking permanece inactivo.
- A rota server-side para Vite/Vercel usa Nitro, com `serverDir` apontado a `server/` e endpoint dentro de `server/api/`; nunca criar `api/` na raiz. O `pnpm build:static` e o Preview Portugal continuam estáticos e não devem carregar tracking.

## Restrições de publicação e dados
- O Preview mantém-se independente e sem publicação de produção nesta entrega. O proprietário autorizou o commit e o push normal das alterações Portugal já aprovadas para `main` do repositório canónico existente `renatorochadigital7-afk/pageup-sites-portugal`; esse push será registado como checkpoint Webdev, mas não autoriza publicação em produção. Não alterar a configuração ou associação Vercel, domínios/DNS, variáveis/segredos nem o projecto brasileiro.
- Manter `publishing.auto_publish` desligado. Não alterar outros conteúdos ou configurações do projecto brasileiro; a única excepção autorizada nesta solicitação é a condição de pagamento 50/50, a actualizar separadamente no respectivo projecto.
