# Otimizar site

Skill do curso baseada em fontes oficiais; não é uma skill publicada pelo Google.

Identifique página, stack e cenário de medição. Consulte [Web Vitals](https://web.dev/articles/vitals) e use Lighthouse, DevTools ou ferramenta equivalente disponível. Registre condições, versão e resultado inicial. Separe resultados de laboratório de dados reais de visitantes; ausência de dados de campo não é nota zero nem aprovação.

Priorize o gargalo demonstrado: imagem principal e carregamento inicial, JavaScript que ocupa a thread principal, mudanças de layout, fontes e recursos externos. Use dimensões estáveis para imagens e confira prioridade de carregamento; não adie indiscriminadamente a imagem principal. Preserve conteúdo e qualidade visual aprovados.

Em React/Next, leia `../../react-best-practices/SKILL.md` e as regras pertinentes. Com animações GSAP, leia `../../gsap-performance/SKILL.md`. Em páginas estáticas, não introduza React para aplicar uma skill.

Faça correções dentro do escopo. Execute o build e repita medições em condições comparáveis, usando múltiplas amostras quando a variabilidade impedir uma conclusão. Confira a página visualmente e teste ações após as mudanças.

Entregue antes/depois, condições de medição e limitações. Sem ferramenta de medição, entregue uma inspeção com hipóteses explicitadas, sem inventar pontuação ou afirmar que Core Web Vitals foram aprovados. Não prometa nota 100 ou melhoria de posição no Google.
