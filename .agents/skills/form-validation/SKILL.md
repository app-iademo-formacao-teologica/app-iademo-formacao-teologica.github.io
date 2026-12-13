---
name: form-validation
description: >-
  Use this skill when implementing, updating, or debugging client-side and server-side validation rules, academic eligibility rules (Até 9.ª Classe vs 9.ª Classe for Ensino Médio), Mozambican phone number normalization (+258), or duplicate submission protection.
---

# 06. Form Validation (`form-validation`)

## Nome
`form-validation`

## Descrição
Governa todas as regras de validação e normalização em espelho entre cliente (`utils/validators.js`) e servidor (`backend/Utils.gs`) para a **Escola Bíblica Salvação de Cristo (IADEMO)**.

## Responsabilidade
Garantir integridade dos dados pessoais, contactos moçambicanos `+258` e elegibilidade académica conforme a tabela oficial de requisitos da Escola.

## Objectivos
1. Validar campos pessoais:
   - **Nome completo:** Obrigatório, mínimo 2 palavras alfabéticas reais, máx. 120 caracteres.
   - **Sexo:** `Masculino` ou `Feminino`.
   - **Idade:** Inteiro entre `12` e `99` anos.
   - **Classe / Habilitação Literária:** Obrigatória.
   - **Telefone (`+258`):** 9 dígitos nacionais com prefixos `82, 83, 84, 85, 86, 87`, normalizado para `+258XXXXXXXXX`.
   - **Email:** Formato RFC válido se preenchido.
   - **Regra de Contacto:** Pelo menos Telefone OU Email obrigatório.
2. Validar regras académicas da Escola Bíblica Salvação de Cristo:
   - **Curso / Nível:** Obrigatório (`Ensino Básico` ou `Ensino Médio`, ou cursos adicionais configurados pela Direcção).
   - **Condição de Acesso ao `Ensino Médio`:** Se o candidato seleccionar `Ensino Médio` e tiver habilitação inferior à `9.ª Classe` (ex.: `Até 8.ª Classe (Ensino Primário / Básico)`), rejeitar com mensagem orientadora clara indicando que o `Ensino Médio` requer a `9.ª Classe` concluída.
   - **Período / Horário:** Obrigatório (`2.ª, 4.ª e 6.ª Feiras (18h00 às 20h00)` ou `Sábados (08h00 às 12h00)`).
   - **Consentimento:** Obrigatório.

## Instruções de Execução
1. Manter paridade exacta entre `utils/validators.js`, `backend/Utils.gs` e `scripts/dev_server.py`.
2. Cobrir a regra de requisito da 9.ª Classe para o Ensino Médio nos testes automatizados (`tests/run_tests.py`).

## Regras Técnicas
- Validação dupla obrigatória (cliente + servidor).
- Mensagens sempre claras e em português institucional.

## Critérios de Qualidade
- Zero falsos positivos e cobertura 100% na suite QA.

## Checklist de Validação
- [ ] Candidato com `Até 8.ª Classe` consegue inscrever-se no `Ensino Básico` mas é barrado no `Ensino Médio`?
- [ ] Candidato com `9.ª Classe Concluída` ou superior consegue inscrever-se em ambos os níveis?
- [ ] Telefones `+258` `82..87` e regra de contacto continuam 100% validados?

## Condições para Activar o Skill
Activar sempre que se alterarem regras de formulário, requisitos de cursos ou mensagens de erro.
