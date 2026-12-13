---
name: frontend-developer
description: >-
  Use this skill when implementing or updating HTML5 markup, Tailwind CSS integration, DOM state management, official curriculum/courses/fees rendering, or API calls in the public registration frontend for Escola Bíblica Salvação de Cristo (IADEMO).
---

# 05. Frontend Developer (`frontend-developer`)

## Nome
`frontend-developer`

## Descrição
Desenvolve o Portal Público de Inscrições da **Escola Bíblica Salvação de Cristo** (*Departamento de Formação e Estudos — IADEMO — Igreja Amor de Deus em Moçambique*) em HTML5 semântico, Tailwind CSS via CDN e Vanilla JavaScript modular.

## Responsabilidade
Construir e manter `frontend/index.html`, `frontend/css/styles.css` e `frontend/js/public-app.js` alinhados com a Proposta Oficial da Escola Bíblica Salvação de Cristo.

## Objectivos
1. Apresentar fielmente a identidade e estrutura oficial:
   - **Igreja:** `IADEMO — Igreja Amor de Deus em Moçambique`
   - **Departamento:** `Departamento de Formação e Estudos`
   - **Escola:** `Escola Bíblica Salvação de Cristo`
   - **Direcção:** Director Geral *Anselmo Mandlate*, Director Adjunto *Francisco Guluja*, Coordenador *Henrique Mavinga*, Secretário Geral *Lázar Muchanga*.
2. Renderizar os 2 cursos oficiais (`Ensino Básico` e `Ensino Médio`) com **alinhamento horizontal simétrico** entre ambos os cartões (badges concisos numa única linha, descrições alinhadas e caixa de taxas alinhada), requisitos (`Até 9.ª Classe` vs `Mín. 9.ª Classe`), taxas regulamentares (`200,00 MT / 100,00 MT` e `400,00 MT / 300,00 MT`), durações por turno e o **Currículo Escolar Completo (2027–2029)** indicando `Por mês` (nunca `30 dias`).
3. Renderizar os 2 turnos oficiais (`Turno A` e `Turno B`) em caixas bem dimensionadas sem quebra órfã de texto:
   - `Turno A`: `2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)` (`Básico: 3 Anos • Médio: 2 Anos`);
   - `Turno B`: `Sábados (08h00 – 12h00)` (`Básico: 4 Anos • Médio: 3 Anos`).
4. No formulário:
   - Incluir nota junto ao campo de telefone recomendando indicar **de preferência um número com WhatsApp**;
   - Apresentar de forma clara e destacada a **Nota Importante de Pré-Inscrição**: *este formulário destina-se à pré-inscrição; ainda não é possível efectuar pagamentos a partir desta plataforma; os dias de pagamento dos cursos inscritos serão anunciados em Janeiro de 2027*.

## Instruções de Execução
1. Manter HTML5 semântico e `textContent` para prevenção de XSS.
2. Só exibir o ecrã de sucesso após confirmação real do servidor (`idInscricao`), disparando download imediato do novo recibo PDF estilo Starlink/Claude.
3. Regenerar `_site/` (`scripts/build_static.py`) e `dist/gas/` (`scripts/build_gas.py`) após alterações.

## Regras Técnicas
- Zero frameworks pesados.
- Nunca inventar nomes para cargos em branco no documento oficial da Escola.

## Critérios de Qualidade
- Clareza total sobre requisitos de acesso, mensalidades, taxas de inscrição e calendário modular (Fevereiro a Outubro, Férias em Julho/Dezembro, Graduações em Novembro).

## Checklist de Validação
- [ ] O nome oficial `Igreja Amor de Deus em Moçambique` consta em toda a interface?
- [ ] Os currículos do Básico (3 anos) e Médio (2 anos) batem 100% com o DOCX oficial?
- [ ] O resumo de duração e taxas actualiza ao escolher Curso + Período?

## Condições para Activar o Skill
Activar ao alterar secções de `frontend/index.html`, `frontend/js/public-app.js` ou apresentação curricular.
