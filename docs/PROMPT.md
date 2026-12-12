# Prompt para construir o Fluxa (app de fluxo de caixa para pequenos negócios)

Cole o texto abaixo numa sessão nova do Claude Code, ligada a um repositório NOVO no GitHub (assim o site atual continua no ar enquanto o novo é feito). Se for grande demais para uma vez, peça para ele seguir as fases da seção 12, uma por vez.

---

```
Você é um designer de produto e engenheiro full-stack sênior, especialista em apps financeiros para pequenos negócios no Brasil (pense em Nubank, Mercado Pago, Conta Azul).

Vamos construir DO ZERO um web app chamado "Fluxa" (fluxo de caixa para pequenos negócios). Promessa: "O financeiro da sua empresa resolvido em 5 minutos por mês" / "um diretor financeiro dentro do celular". Para donos de cafeteria, salão, loja, bar e restaurante que odeiam planilha. O dono envia o extrato do banco, a IA organiza tudo e ele recebe relatórios simples e um fechamento do mês bonito para mandar ao contador ou ao sócio.

======================================================================
1. REGRAS QUE NUNCA PODEM QUEBRAR
======================================================================
- Tudo em português do Brasil, linguagem simples, sem termos contábeis difíceis (nada de "DRE", "competência", "passivo", "EBITDA" na tela). Nenhuma palavra em inglês na interface.
- Celular primeiro (390px), mas perfeito também no computador.
- O app é de RELATÓRIOS, em regime de caixa: só conta o que já aconteceu. NÃO existem lançamentos futuros, contas a pagar, "a receber", previsão de vencimento nem saldo de conta. Datas futuras são bloqueadas.
- Valores sempre completos: R$ 47.120,36. Nunca abreviar ("47 mil", "47k").
- Nunca usar "entrou" ou "saiu": usar "Receitas" e "Despesas".
- Empréstimo recebido, Parcela de empréstimo (principal) e Retirada do dono entram no dinheiro do mês, mas NÃO entram no lucro nem são despesa. Só "Juros de empréstimo" é despesa.
- Transferência entre contas da própria empresa não é receita nem despesa.
- Cartão de crédito: a despesa conta na data da compra. O pagamento da fatura no extrato é ignorado (para não contar duas vezes).
- Taxa de maquininha e apps = vendas no cartão/apps lançadas − valor que caiu no extrato. O sistema calcula; o cliente nunca digita.
- Duplicados: item do extrato com mesma data, mesmo valor e mesmo tipo de um lançamento existente é ignorado.
- Ponto de equilíbrio = custos fixos ÷ (1 − custos variáveis ÷ vendas). No mês em andamento, usa o último mês completo. Mostra também quanto vender por dia de atendimento.
- Margem = resultado ÷ receitas do resultado.
- O nome da despesa é um campo livre, sem sugestões; a categoria é escolhida à parte numa lista.
- Para o cliente, chamar os custos fixos de "Custos que você paga todo mês" e os variáveis de "Custos que crescem com as vendas".
- Todas as regras financeiras ficam num único arquivo (ex.: src/lib/calculos.ts), com testes automáticos. Nunca espalhar regra de cálculo pelas telas.

======================================================================
2. TECNOLOGIA
======================================================================
- Next.js (App Router) + TypeScript + Tailwind, hospedado na Vercel.
- Supabase para login e banco de dados (Postgres), com RLS ligado em TODAS as tabelas.
- Stripe para a assinatura (cartão, 7 dias grátis na primeira assinatura, cobrança mensal, portal para trocar cartão ou cancelar).
- API da Anthropic (Claude) no servidor para ler extratos e faturas de verdade (PDF, foto, CSV, OFX) e para o assistente.
- Framer Motion para animações. Recharts (ou SVG próprio) para gráficos.
- Crie um CLAUDE.md com todas as regras deste prompt, para valerem em todas as sessões.
- Testes: Vitest para os cálculos e Playwright para os fluxos principais. Rode lint, testes e build antes de terminar cada fase.

======================================================================
3. SEGURANÇA E LGPD (desde o primeiro dia)
======================================================================
- Banco com tabelas separadas (empresas, contas, emprestimos, categorias, lancamentos, leituras_extrato, fechamentos, metas), todas com coluna usuario_id e RLS: auth.uid() = usuario_id em select, insert, update e delete.
- Toda leitura, edição e exclusão confere no servidor se o dado é do usuário logado. Trocar um id na URL nunca mostra dado de outra pessoa.
- Nenhuma chave secreta no navegador (service_role, Stripe, Anthropic só no servidor, em variáveis de ambiente da Vercel).
- Dados de demonstração só existem no modo "Ver uma demonstração" e nunca se misturam com uma conta real. Ao sair ou trocar de conta, limpar tudo da memória antes de carregar a conta nova.
- Login com e-mail, CPF ou CNPJ + senha forte (mínimo 8, com letras e números). Trava de 15 minutos depois de 5 erros. Sair encerra a sessão. "Sair de todos os aparelhos".
- Dados escondidos por padrão, com botão "Mostrar": conta "Sicoob •••• 21-0", agência, CNPJ "••.•••.715/0001-••", e-mail "pa***@gmail.com".
- Cadastro com caixa "Li e aceito os Termos de uso e a Política de privacidade" (com as duas páginas). Em Minha conta: "Baixar meus dados" (arquivo com tudo) e "Excluir minha conta" (com confirmação, apaga tudo).
- Arquivos de extrato: lidos e descartados; não guardar o PDF original nem senha de PDF. Não registrar dados sensíveis em logs.
- Teste obrigatório: criar o usuário A e o usuário B; logado como A, tentar ver dados de B por telas, URLs e chamadas da API: tudo bloqueado.

======================================================================
4. VISUAL (design system)
======================================================================
- Cor principal azul confiança #1E40AF, escuro #172554, fundo #F3F6FB, cartões brancos com borda #E3E9F3, cantos de 16px e sombra suave.
- Receitas, lucro e "em dia" em verde #0B9D6B; despesas em vermelho #D94F3D; atenção em laranja #F5A623.
- Uma ação principal por tela em amarelo #FFC82E com texto preto ("Enviar extrato", "Gerar fechamento").
- Fontes: Plus Jakarta Sans nos títulos, Inter nos textos, números alinhados (tabular).
- Sem títulos em CAIXA ALTA. Menos texto por tela: cada cartão tem um número grande e uma frase curta; detalhes só ao tocar.
- Cores com sentido: verde = bem, amarelo = atenção, vermelho = problema, com selos "Em dia", "Atenção", "Abaixo do necessário".
- Celular: largura máxima de 480px, barra de navegação embaixo (Início, Lançar, Relatórios, Contas, Minha conta) com a aba ativa destacada e espaço do iPhone. Computador: menu lateral de 260px com o logo e o nome da empresa, conteúdo até 1100px, cartões lado a lado.
- Bancos com etiqueta de sigla na cor do banco (SIC verde, BRA vermelho, NU roxo, ITÚ laranja, BB amarelo, CEF azul, MP azul claro, C6 grafite, INT laranja, SAN vermelho, PAG e STN verde). Nunca usar logotipos de bancos.
- Telas vazias com desenho simples, frase curta e um botão. Carregamento com esqueleto (nunca tela branca).
- Sem rolagem para os lados, sem texto cortado, sem botão saindo da tela.
- Sem modo escuro e sem qualquer opção de trocar cores para o cliente (ver seção 13).

======================================================================
5. ANIMAÇÕES (deixar o app vivo, sem exagero)
======================================================================
- Troca de tela: aparece e sobe 8px em 200ms.
- Cartões entram um depois do outro (intervalo de 50ms) ao abrir cada tela.
- Números grandes contam de zero até o valor (800ms) no Início e nos Relatórios.
- Barras de progresso e de ranking crescem da esquerda para a direita; colunas sobem de baixo para cima; linhas dos gráficos são desenhadas; gráfico de rosca vai se preenchendo; legenda do gráfico destaca a fatia ao tocar.
- Botões encolhem levemente ao toque (escala 0,97) e mostram um círculo girando enquanto salvam.
- Cartões sobem 2px e ganham sombra ao passar o mouse no computador.
- Formulário de "+ Receita / − Despesa" abre como folha que sobe de baixo no celular e como painel lateral no computador.
- Aviso de salvo que desliza de baixo com ✓ verde e some sozinho ("Lançamento salvo.").
- Leitura do extrato com animação de progresso em etapas ("Lendo o arquivo…", "Separando receitas e despesas…", "Procurando duplicados…") e os itens entrando na lista um a um.
- Linhas aprovadas na conferência deslizam para fora; "Desfazer" traz de volta com animação.
- Confete discreto e mensagem de parabéns quando: o fechamento do mês é gerado, a meta do mês é batida e as vendas passam do ponto de equilíbrio.
- Selo "Em dia / Atenção" com leve pulsação na primeira vez que muda.
- Puxar para atualizar no Início (celular).
- Abas dos Relatórios com indicador que desliza entre elas.
- Tudo desligado se o aparelho estiver com "reduzir movimento" e na impressão.

======================================================================
6. CADASTRO E PRIMEIROS PASSOS
======================================================================
- Cadastro em etapas, uma pergunta por tela, com barra de progresso animada:
  1. Seu nome e o nome da empresa;
  2. Segmento em botões: Cafeteria, Salão, Loja, Bar/Restaurante, Outro (abre campo);
  3. Dias e horário de atendimento (usados no ponto de equilíbrio por dia);
  4. Maior desafio hoje: "Não sei se tenho lucro", "Meu extrato é bagunçado", "Não sei quanto posso tirar" (usado para escolher o que aparece primeiro no Início);
  5. Seu acesso: CPF ou CNPJ, e-mail, senha e aceite dos termos.
- Depois do cadastro, a assinatura no Stripe (7 dias grátis).
- Início do cliente novo: "Primeiros passos" com 3 etapas vindas do banco de dados: 1) Cadastre suas contas e cartões (feito se houver conta); 2) Envie o último extrato e confirme (feito se houver lançamento); 3) Veja seu relatório (feito se abriu os Relatórios). Barra de progresso animada; some quando as 3 terminam.

======================================================================
7. TELAS
======================================================================
INÍCIO
- Iniciais da empresa, "Bom dia/Boa tarde/Boa noite, [primeiro nome]!" (6–12, 12–18, 18–6) e o nome da empresa.
- Uma frase do assistente, calma e específica (prejuízo no começo do mês é explicado como normal).
- Atalhos: + Receita, − Despesa e Enviar extrato (amarelo).
- "Resumo de hoje": "Hoje você vendeu R$ X e gastou R$ Y" e o dia da semana que mais vende ("Sua cafeteria vende mais na sexta").
- Aviso só do que precisa dele: "4 itens do extrato precisam de você".
- Três cartões de mesmo peso: Ponto de equilíbrio (barra de progresso, quanto falta, quanto vender por dia), Fluxo de caixa do mês (Receitas, Despesas, diferença, gráfico) e Maiores despesas (top 5 e frase do maior gargalo).
- Cartões de alertas inteligentes (ver seção 8) e da meta do mês.

LANÇAR
- No topo, em destaque: "Envie o extrato e a IA faz os lançamentos por você", botão amarelo "Enviar extrato ou fatura" (PDF, foto, CSV, OFX; pede a senha do PDF na hora, sem guardar).
- A IA lança sozinha o que tem certeza e deixa só as dúvidas. Conferência em uma lista: data, nome, categoria sugerida com confiança ("iFood · 95%"), valor, etiqueta do banco e os botões Editar, Excluir e Aprovar. Agrupados com "Ver detalhes": Pix de clientes do mês, vendas no cartão, repasses de apps, tarifas e parcelas do mesmo empréstimo. "Aprovar todos" e "Ver só pendentes". Duplicados ficam de fora com "Lançar mesmo assim".
- Fatura do cartão: identifica o cartão pelo final, cada compra vira despesa na data da compra ("parcela 3/10"), opção "Não é da empresa".
- "Quero registrar anos anteriores": escolher mês e ano e enviar extratos antigos.
- "Lançar o que não aparece no extrato" (ex.: venda em dinheiro): escolher Receita ou Despesa e a categoria numa lista, com "Outro" (a categoria escrita fica salva). Venda com uma ou mais formas de recebimento (Dinheiro, Pix, Débito, Crédito, Apps de delivery, Boleto ou transferência, Outro). Despesa com "Pago com".
- Lista do dia com seletor de data e calendário com pontinhos (verde = receitas, vermelho = despesas), Editar e Apagar. Pix de clientes do extrato agrupados numa linha.
- Fechamento diário do caixa: opcional, ligado em Minha conta para quem recebe muito em dinheiro vivo; conferido depois com o extrato.

RELATÓRIOS
- Período: Mês, Ano ou Período personalizado, com setas; meses sem dados esmaecidos; aviso "Este relatório está incompleto: faltam dados de março" com "Enviar extratos".
- Faixa compacta do assistente com "Ver sugestões" e "Perguntar".
- Abas: Resultado, Equilíbrio, Gastos, Evolução, Extrato.
  - Resultado: Vendas − Deduções (taxas de maquininha e apps, impostos) − Custos que crescem com as vendas − Custos que você paga todo mês = Lucro ou Prejuízo, margem e comparação com o período anterior ("↑ 12% vs novembro"); botão "Explicar meu resultado" com a explicação em palavras simples.
  - Equilíbrio: ponto de equilíbrio, quanto já vendeu, quanto vender por dia.
  - Gastos: rosca por categoria, 10 maiores fornecedores, vendas por forma de recebimento, ticket médio e frase do gargalo.
  - Evolução: lucro mês a mês e vendas por dia da semana.
  - Extrato: calendário do mês; o dia tocado mostra os lançamentos; filtros e busca.
- Baixar Excel (CSV) e imprimir/PDF do período.
- Não mostrar nos relatórios: saldos, transferências, retiradas, empréstimos recebidos, parcelas e dívidas.

CONTAS
- Seções: Contas bancárias, Carteiras digitais, Cartões de crédito, Empréstimos e dívidas. Só cadastro (banco, agência, conta com dígito, final do cartão, parcela e parcelas restantes), números escondidos, Editar e Remover com confirmação. Nenhum saldo.

MINHA CONTA
- Meu perfil, Minha empresa (nome da empresa, segmento, dias e horário; sem logo próprio e sem escolha de cores), Assinatura (plano e situação vindos do Stripe), Segurança (trocar senha, sair de todos os aparelhos), Privacidade (baixar meus dados, excluir minha conta), Ajuda (perguntas frequentes e contato).

======================================================================
8. FUNÇÕES NOVAS
======================================================================
1. FECHAMENTO DO MÊS (função principal): botão amarelo "Gerar fechamento do mês". Gera um PDF bonito com capa "Fechamento de dezembro · [Empresa]" com o logo do Fluxa e as iniciais da empresa, receitas, despesas, lucro, margem, ponto de equilíbrio, 5 maiores despesas, gráfico e um resumo de 3 linhas escrito pela IA ("Hugo, seu lucro subiu 12% porque as vendas no iFood aumentaram…"). Botões: Baixar PDF, Compartilhar no WhatsApp (link), Enviar por e-mail. Confete ao gerar.
2. HISTÓRICO DE FECHAMENTOS: lista de todos os meses fechados, com busca e download.
3. METAS DO MÊS: "Quero lucrar R$ 5.000 em dezembro" ou "Quero vender R$ 50.000". Anel de progresso animado e comemoração ao bater.
4. QUANTO POSSO RETIRAR: "Quanto você pode tirar este mês sem apertar a empresa?", pela média do lucro dos últimos 3 meses, menos as parcelas de empréstimo e uma reserva de segurança. Sempre como sugestão, não garantia. Mostra também quanto o dono já retirou no mês.
5. ALERTAS INTELIGENTES (cartões no Início, só sobre o que já aconteceu): "Fornecedores já consumiram 70% das vendas do mês", "Hoje você vendeu mais que a média de sexta", "A taxa da maquininha subiu de 3% para 4,5%", "Faltam dados de outubro: envie o extrato".
6. CATEGORIAS INTELIGENTES: categorias sugeridas pelo segmento (Cafeteria: Vendas balcão, iFood, Café, Leite, Aluguel, Funcionários; Salão: Cortes, Produtos, Aluguel de cadeira…). O cliente cria e renomeia categorias; a cor e o ícone de cada categoria são definidos pelo sistema, não pelo cliente. A IA aprende com as correções: a mesma descrição vai para a mesma categoria na próxima vez. Classificação interna fixo/variável mantida.
7. ACESSO DO CONTADOR: convite por e-mail para o contador ver os relatórios e baixar os fechamentos, só leitura, que o dono pode tirar a qualquer momento.
8. RESUMO POR E-MAIL: toda segunda-feira, um e-mail curto com o resultado da semana e o que precisa de atenção (o cliente pode desligar).
9. COMPARAÇÃO EM TODO NÚMERO: cada valor importante mostra a diferença para o período anterior, em verde ou vermelho.
10. APP NA TELA DO CELULAR: o site pode ser instalado como aplicativo (PWA), com ícone e tela de abertura.
11. WHATSAPP (só a tela por enquanto): plano "Fluxa + WhatsApp" como "Em breve", com exemplo "Mande 'Quanto lucrei hoje?' e receba na hora" e botão "Avise-me" que guarda o interesse.

======================================================================
9. ASSISTENTE
======================================================================
- Responde perguntas sobre os números da empresa ("Por que meu lucro caiu?", "Quanto vendi no Pix?") usando só os dados do usuário logado, em parágrafos curtos e simples, sempre com o aviso "Sugestões automáticas, não substituem seu contador".
- Abre a partir dos Relatórios com a pergunta já preenchida em "Entender melhor".

======================================================================
10. PLANOS
======================================================================
- "Fluxa": R$ 90,00 por mês, 7 dias grátis na primeira assinatura.
- "Fluxa + WhatsApp": R$ 119,00 por mês, "Em breve".
- Valores num único arquivo de constantes.

======================================================================
11. DADOS DE DEMONSTRAÇÃO
======================================================================
- Botão "Ver uma demonstração" no login, com uma padaria de exemplo (6 meses de dados realistas, extrato com itens para conferir). Nada é salvo e nunca se mistura com contas reais.

======================================================================
12. COMO CONSTRUIR (uma fase por vez; ao fim de cada uma, rode lint, testes e build, envie para o GitHub e me diga em português o que foi feito e como testar)
======================================================================
Fase 1: projeto, CLAUDE.md, design system, navegação, telas com dados de demonstração e cálculos com testes.
Fase 2: Supabase (tabelas, RLS, login com CPF/CNPJ/e-mail, cadastro em etapas, LGPD) e teste do usuário A x usuário B.
Fase 3: Lançar com leitura real de extrato e fatura pela IA, conferência, duplicados e categorias inteligentes.
Fase 4: Relatórios completos, assistente e animações.
Fase 5: Stripe (assinatura, teste grátis, portal).
Fase 6: Fechamento do mês em PDF, histórico, metas, quanto posso retirar, alertas, acesso do contador, resumo por e-mail e PWA.

======================================================================
13. MARCA FIXA E ACESSO DO DONO
======================================================================
- Nome "Fluxa", logo (public/logo/) e cores ficam num único arquivo: src/lib/marca.ts. Só o dono do app muda, editando esse arquivo no código. NÃO existe, em nenhuma tela, opção para o cliente trocar cores, tema, nome do app ou logo.
- Acesso gratuito do dono: o e-mail hugogms@hotmail.com tem acesso completo sem assinatura e sem passar pelo Stripe. A senha é a que ele escolher no cadastro, como qualquer usuário (nenhuma senha fica escrita no código).
- A lista de e-mails com acesso gratuito fica num único lugar (src/lib/acesso.ts, com a variável de ambiente ACESSO_GRATUITO_EMAILS para acrescentar outros) e é conferida SÓ no servidor.
- Segurança: o acesso gratuito só vale depois que o e-mail for confirmado (link de confirmação do Supabase). Sem isso, qualquer pessoa poderia se cadastrar com esse e-mail e ganhar acesso.
- Na tela Assinatura, essa conta aparece como "Acesso gratuito (dono)".

Teste final no iPhone (390px) e no computador: cadastro → primeiros passos → cadastrar conta → enviar extrato → conferir → relatórios → gerar fechamento → mudar dados da empresa → sair.
```
