---
name: finalizar-site
description: Revisa, corrige e otimiza um site, confere descoberta por buscadores e identifica os meios disponíveis para publicar. Use antes da entrega ou quando o aluno pede revisão, desempenho ou publicação; publica somente quando isso estiver autorizado no pedido.
metadata:
  version: 1.2.0
---

# Finalizar site

Revise a página real e devolva um resultado compreensível para quem não programa. Leia as instruções do projeto e identifique a página, a ação principal e o ambiente de teste. Use a stack e os comandos existentes.

## Especialidades da revisão

Use `../web-design-guidelines/SKILL.md` para critérios técnicos de interface, fornecendo os arquivos pertinentes que você identificar no projeto; resolva esse escopo sem pedir globs ao aluno. Preserve a direção aprovada no Refero e aplique Impeccable para polimento quando disponível. Leia `references/desempenho.md` para estabelecer uma medição inicial leve e investigar os gargalos observados; para conteúdo use `../construir-site/references/textos.md`. Carregue somente o que a revisão exige e traduza achados técnicos em ações compreensíveis para o aluno.

## Inspecionar

- Conteúdo: fatos fornecidos, textos provisórios, contatos, preços e provas. Liste o que depende do dono do negócio confirmar.
- Layout: examine a página renderizada em desktop e em 360 e 390 px. Procure sobreposições, cortes, rolagem horizontal, imagens deformadas e botões difíceis de usar.
- Acesso: percorra a página por teclado, confira foco visível, nomes de controles, rótulos do formulário, contraste e hierarquia de títulos.
- Navegação: confira links internos e destinos de contato. Abrir checkout para conferir destino não autoriza concluir compra.
- Formulário: com autorização para um teste, envie dados demonstrativos identificados, confira estados de erro/sucesso e localize o cadastro no destino. Evite disparar contatos comerciais reais. Se o destino não estiver acessível, registre integração não verificada.
- Projeto: execute build e verificações existentes pertinentes. Confira ausência de credenciais privadas nos arquivos destinados ao navegador. Essa revisão não substitui auditoria de segurança de um backend.

Inspeção de código não substitui renderização. Se faltar ferramenta de navegador ou acesso ao destino do formulário, identifique a verificação pendente e continue as verificações independentes.

## Descoberta por buscadores e IA

Confira conteúdo textual acessível, títulos descritivos, organização semântica, links rastreáveis e metadados coerentes. Use dados estruturados somente quando representarem o conteúdo real e o tipo suportado. Verifique indexabilidade conforme o ambiente: prévias privadas não devem ser publicadas para indexação por acidente. Consulte o guia oficial do Google quando necessário; não prometa ranking ou citação por IA, nem apresente arquivos opcionais como requisito universal.

## Corrigir dentro do pedido

Se o usuário pediu apenas avaliação, entregue os achados sem alterar arquivos. O comando `/finalizar-site` sem restrições inclui correções locais e reversíveis; antes delas, preserve o estado anterior conforme o procedimento de `../construir-site/SKILL.md`. Quando correções estiverem no pedido, corrija os problemas observados dentro do escopo e reinspecione as partes afetadas. Preserve identidade, conteúdo aprovado e alterações prévias do usuário. Não adicione funcionalidades para resolver problemas que podem ser corrigidos na página existente.

## Descobrir e publicar após corrigir

Leia `references/publicacao.md`. A descoberta por leitura pode ocorrer antes, mas a publicação só ocorre após correções e reinspeção, passando pelos critérios dessa referência. Finalizar sem pedido de publicação entrega uma prévia revisada e o destino identificado. Pedido explícito de publicar autoriza essa etapa no projeto correto; não peça a mesma autorização novamente.

## Entregar

Informe os problemas corrigidos ou encontrados, o que foi conferido e o que falta para publicar. Separe bloqueios de funcionamento de melhorias opcionais. Declare a revisão concluída apenas para as verificações efetivamente executadas; mantenha falhas funcionais como pendências.

Se registrar um relatório, use `revisao-site.md` ou o local equivalente do projeto, com página/versão revisada, evidências e pendências. Publicação segue o escopo e o procedimento de `references/publicacao.md`; envio de mensagens a terceiros continua fora da revisão.
