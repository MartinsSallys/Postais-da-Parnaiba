# Guia do Painel Administrativo — Postais da Parnaíba

Manual de uso do painel de controle do site. Nenhum conhecimento técnico é
necessário: tudo funciona pelo navegador, com botões e formulários.

---

## 1. Acessando o painel

- **Endereço:** https://postais-da-parnaiba.acervo-parnaibano.workers.dev/admin/login
- **Usuário:** o nome de usuário informado no ato da entrega (atenção às letras maiúsculas e minúsculas)
- **Senha:** a senha definida no ato da entrega

> **Dica:** após ~15 minutos sem ninguém acessar o site, o servidor "dorme" para
> economizar recursos. O primeiro acesso pode demorar até 1 minuto — a tela
> mostra "Carregando..." e carrega sozinha. Se aparecer mensagem de erro,
> clique em "Tentar novamente". Isso é normal.

> **Sessão:** por segurança, o login vale por 60 minutos. Se o painel pedir
> login de novo no meio do uso, é só entrar novamente — nada se perde.

> **Senha errada várias vezes:** depois de 5 tentativas em 1 minuto o login
> fica bloqueado para o seu acesso (a mensagem aparece em inglês: "Rate limit
> exceeded"). Espere 1 minuto e tente de novo.

---

## 2. O que dá para gerenciar

O painel tem três coleções, cada uma com sua aba:

| Seção | Onde aparece no site | Para que serve |
|---|---|---|
| **Postais** | Galeria | Fotos históricas com título, época e descrição |
| **Textos** | Blog | Artigos, crônicas e notícias com status de publicação |
| **Linha do Tempo** | Linha do tempo | Marcos históricos ordenados da cidade |

No topo do painel há **contadores** com os totais de cada coleção e um campo de
**busca** para localizar registros rapidamente.

---

## 3. Cadastrar um Postal

1. Clique no botão **+ Novo Postal**
2. Preencha:
   - **Título** (obrigatório) — nome do local ou monumento
   - **Época** — período da foto (ex.: "Anos 1940", "1975")
   - **Localização** — bairro ou região de Parnaíba
   - **Descrição Histórica** — contexto e memórias que a imagem evoca
3. **Imagem:** arraste o arquivo para a área pontilhada ou clique para
   selecionar. Formatos aceitos: **JPEG, PNG ou WebP, até 10 MB**
4. Clique em **Salvar Registro** — o postal aparece na galeria na hora

## 4. Cadastrar um Texto (Blog)

1. Clique em **+ Novo Texto**
2. Preencha:
   - **Título** (obrigatório) e **Subtítulo**
   - **Autor** (obrigatório) — nome de quem escreveu
   - **Categoria** (obrigatório) — Crônica, Notícia, Manchete ou Estudo Histórico
   - **Resumo** — texto curto exibido na listagem do blog
   - **Conteúdo** (obrigatório) — o texto completo do artigo
3. **Status do texto:**
   - **Rascunho** — salvo, mas invisível no site (padrão)
   - **Publicado** — aparece no blog imediatamente
   - **Agendado** — guarda a data escolhida, mas continua invisível no site.
     **A publicação ainda não é automática:** quando a data chegar, edite o
     texto e marque **Publicado**
   - **Arquivado** — sai do ar sem ser apagado
4. Imagem de capa opcional (mesma regra: JPEG/PNG/WebP, até 10 MB)
5. **Salvar Registro**

> **Importante:** textos novos começam como **Rascunho**. Para o público
> ver, é preciso marcar **Publicado**.

**Como o conteúdo aparece no site**

- O conteúdo é texto simples. Deixe uma **linha em branco** para separar
  parágrafos; uma quebra de linha simples vira quebra de linha no site.
- Negrito, links e outros códigos (HTML ou Markdown) **não são
  interpretados**: aparecem no site exatamente como foram digitados.

**Endereço (link) do texto**

- O endereço é criado a partir do título. Enquanto o texto é Rascunho ou
  Agendado, mudar o título muda o endereço.
- Depois de **Publicado**, o endereço fica fixo: você pode corrigir o título
  e o conteúdo à vontade que os links já compartilhados continuam funcionando.
- A data de publicação é a do momento em que o texto foi publicado e não muda
  quando ele é editado depois.

## 5. Cadastrar um Evento na Linha do Tempo

1. Clique em **+ Novo Evento**
2. Preencha:
   - **Título** (obrigatório) — nome do marco histórico
   - **Data** (obrigatório) — ano ou período (ex.: "1925", "Anos 1960")
   - **Ordem** — posição na linha do tempo (número menor aparece antes)
   - **Subtítulo** e **Descrição**
   - **Link Externo** (opcional) — referência adicional
   - Caixa **Publicado** — marcada = visível no site
3. Imagem opcional
4. **Salvar Registro**

---

## 6. Editar ou excluir um registro

Cada item da lista tem botões de ação:

- **Editar** — abre o mesmo formulário do cadastro com os dados preenchidos.
  Se faltar um campo obrigatório, o navegador destaca o campo; se o servidor
  recusar algum dado, a mensagem "Verifique os campos: ..." indica qual.
  Para trocar a imagem, basta selecionar um novo arquivo (a imagem antiga é
  removida do armazenamento automaticamente).
- **Excluir** — pede confirmação antes de apagar. **Exclusão é definitiva**:
  o registro e a imagem associada saem do site e do armazenamento.

---

## 7. Trocar a senha

1. No topo do painel, clique em **Alterar Senha**
2. Informe a **senha atual**, a **nova senha** (mínimo 8 caracteres) e repita a
   nova senha
3. **Salvar** — a senha nova passa a valer imediatamente

> Guarde a senha em local seguro. Não existe recuperação por e-mail: se a
> senha for perdida, será preciso pedir ao responsável técnico o cadastro de
> uma nova.

---

## 8. Boas práticas

- **Imagens:** prefira arquivos já otimizados para web (até ~1-2 MB). Fotos
  muito pesadas deixam o site lento para os visitantes.
- **Descrições:** escreva pensando em quem visita o museu digital — texto
  corrido e claro funciona melhor que termos técnicos.
- **Conferir o resultado:** o botão **Ver Galeria** (topo do painel) abre o
  site público numa nova aba para você ver como ficou.
- **Antes de excluir,** prefira mudar o status para Rascunho/Arquivado
  (textos) ou desmarcar Publicado (eventos) — assim o conteúdo sai do ar sem
  ser perdido.

---

## 9. Suporte

Em caso de erro, comportamento estranho ou necessidade de recuperar senha,
contate (86)99576-8239 - Sallys Martins 

