# Descoberta e publicação

O destino definido do curso é Stay Deploy com domínio personalizado. Descobrir ferramentas não significa procurar outro provedor: identifique como acessar esse destino no ambiente do aluno.

## Inventário sem alterações externas

1. Examine ferramentas disponibilizadas na sessão, MCPs registrados e conectores acessíveis. Se houver ferramenta de descoberta, procure capacidades de publicação do serviço escolhido. Nomes sugerem candidatos; leia descrição e schema antes de usar.
2. Consulte a configuração de publicação do projeto e CLIs instaladas. Inspecione ajuda e versão antes de sugerir comandos. Leia somente o necessário; não imprima tokens, senhas, variáveis privadas ou arquivos completos de credenciais.
3. Verifique, por chamadas de leitura quando disponíveis, conta, projeto, ambiente, domínio e capacidade de publicar. Distingua presença da ferramenta de autenticação válida e permissão para o destino.
4. Escolha o meio autenticado mais direto e verificável: MCP, Conector AI, CLI ou painel. Um MCP não é obrigatório nem prova de suporte a domínio, DNS ou recuperação. Não assuma que o Conector AI da StayCloud seja um MCP.

Concluído quando estão identificados projeto de destino, mecanismo disponível e lacunas de acesso ou configuração. Informe apenas dados não sensíveis que ajudam o aluno a reconhecer o destino.

## Quando faltar conexão

Consulte a documentação oficial atual do Stay Deploy e do conector. Informe o passo mínimo necessário, como entrar na conta ou conectar o projeto. Oriente autenticação no fluxo apropriado em vez de pedir credenciais no chat. Não invente endpoint MCP, comando de CLI, API ou método de recuperação.

Continue revisão e preparação local enquanto o acesso estiver pendente. A descoberta não autoriza instalar um servidor MCP desconhecido, contratar serviço ou mudar o provedor.

## Publicação autorizada

Se o pedido inclui publicar, use a autorização existente para o projeto identificado. Se o pedido foi apenas finalizar/revisar, apresente prévia, destino e pendências; aguarde o pedido de publicação. Resolva ambiguidades entre contas ou projetos antes da operação externa.

Antes de executar, confira build e versão, variáveis necessárias e procedimento real de recuperação. Bloqueie a publicação se o build falhar, houver credencial privada no conteúdo público, a ação principal estiver quebrada ou não verificada, ou conta/projeto/versão não estiverem identificados. Corrija e reinspecione antes de prosseguir. Se não for possível verificar a recuperação de uma substituição em produção, mantenha a entrega em prévia. Melhorias opcionais não bloqueiam. Uma demonstração explicitamente solicitada pode usar prévia identificada, sem coleta simulando sucesso; isso não equivale a entregar captura funcional. Preserve alterações do usuário. Voltar o código não restaura automaticamente dados do CRM.

Publique pelo mecanismo confirmado e acompanhe o estado até uma conclusão verificável. Em erro ou timeout, consulte o estado remoto antes de repetir para evitar publicações duplicadas. Não repita indefinidamente uma falha idêntica; registre a causa observada e o próximo passo concreto.

Associe o domínio somente dentro do escopo autorizado e usando o valor indicado pelo painel. Quando o DNS estiver fora da capacidade da conexão, oriente o registro específico; preserve registros de e-mail e outros serviços. Não presuma domínio configurado apenas porque foi comprado.

Confira URL, HTTPS, conteúdo da versão, recursos e navegação. Teste formulário apenas dentro da autorização existente e confira seu destino. Se funcionar apenas na URL temporária, diga explicitamente que o domínio personalizado está pendente.

Entregue URL verificada, versão publicada, resultado das verificações e pendências. “Solicitação aceita” não equivale a site publicado.

## Fontes

- https://staycloud.com/stay-deploy/
- https://ajuda.staycloud.com.br/docs/dominio-personalizado-deploy-staycloud/

Revalidar o procedimento no momento do ensaio. Este documento não comprova disponibilidade de MCP oficial nem acesso à conta.
