# Kit de sites com Claude

As skills do minicurso de criação de sites com IA, prontas para o Claude Code.

## Como instalar

Abra o Terminal na pasta do seu site e rode:

```
cd ~/Desktop/meu-site
npx -y github:AosJunior/kit-sites
```

Troque `~/Desktop/meu-site` pelo caminho da sua pasta. Precisa só do Node instalado.

Depois, abra o Claude Code nessa pasta e digite `/criar-site`.

## O que é instalado

Tudo fica dentro da pasta do site, em `.claude/`. Vale só para esse projeto.

- **As três do curso:** `/criar-site` (entrevista e plano), `/construir-site` (texto, visual e movimento) e `/finalizar-site` (revisão, velocidade, buscadores e publicação).
- **Especialidades que elas chamam quando precisam:** Refero (direção visual), Impeccable (acabamento de layout e tipografia), oito skills de GSAP (animação), e as guias da Vercel para React, texto e qualidade de interface.
- **Quatro ajudantes do Impeccable** em `.claude/agents/`.

Você não precisa chamar as especialidades: as três do curso decidem quando usar cada uma.

## Como atualizar

Rode o mesmo comando, na mesma pasta. O que já está igual fica como está. O que mudou é trocado, e a versão anterior é guardada em `.claude/kit-sites-backup/`. Os arquivos do seu site nunca são tocados.

## Bom saber

- Na primeira vez que o Impeccable rodar, ele baixa um programa pequeno do GitHub. Precisa de internet.
- A pesquisa ao vivo do Refero exige plano pago no site deles. Sem ele, o kit trabalha com as referências que você trouxer.

## Créditos e licenças

As skills de terceiros vêm dos repositórios oficiais, fixadas na versão registrada em `fontes.lock.json`. As licenças estão em `licencas/`:

- GSAP: https://github.com/greensock/gsap-skills (MIT)
- Refero: https://github.com/referodesign/refero_skill (MIT)
- Vercel: https://github.com/vercel-labs/agent-skills (MIT)
- Impeccable, de Paul Bakaus: https://github.com/pbakaus/impeccable (Apache 2.0, versão 4.7.0)
