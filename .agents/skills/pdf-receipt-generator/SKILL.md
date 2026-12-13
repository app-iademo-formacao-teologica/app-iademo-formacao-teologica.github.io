---
name: pdf-receipt-generator
description: >-
  Use this skill when creating or modifying client-side jsPDF receipt generation, modern SaaS receipt styling (Claude/Starlink style), embedded IADEMO logo and Secretary General digital signature (Lázar Muchanga), receipt printing, or server-side HTML-to-PDF archiving in Google Drive.
---

# 09. PDF Receipt Generator (`pdf-receipt-generator`)

## Nome
`pdf-receipt-generator`

## Descrição
Governa todo o módulo `manage_pdf/` e `backend/PDF.gs`, assegurando geração instantânea de comprovativos/recibos PDF A4 de padrão editorial moderno (inspirado nos recibos minimalistas da Anthropic/Claude AI, Starlink e Stripe), com logotipo oficial da IADEMO e assinatura digital caligráfica do Secretário Geral (`Lázar Muchanga`), sem caixa de carimbo.

## Responsabilidade
Garantir que todo comprovativo emitido (`Comprovativo_TEO-YYYY-NNNN.pdf`) apresente identidade exacta da **IADEMO — Igreja Amor de Deus em Moçambique**, **Departamento de Formação e Estudos** e **Escola Bíblica Salvação de Cristo**, inclua os detalhes reais do nível (`Ensino Básico` ou `Ensino Médio`), duração conforme período, taxas regulamentares (Inscrição e Mensalidade) e estado `INSCRIÇÃO REGISTADA`.

## Objectivos
1. Gerar no cliente (`manage_pdf/pdf-receipt-client.js`) um documento A4 vertical estilo *Claude AI / Starlink*:
   - Fundo branco limpo, barra superior fina institucional, tipografia editorial com hierarquia clara e linhas divisórias subtis (`0.3mm`);
   - Cabeçalho com título **`Comprovativo de Inscrição`**, metadados tabulares (`N.º de Inscrição`, `Data de Emissão`, `Estado: INSCRIÇÃO REGISTADA`) à esquerda e logotipo oficial `IADEMO` em Base64 à direita;
   - Grelha de 2 colunas: **Instituição Emissora** (*Escola Bíblica Salvação de Cristo • Departamento de Formação e Estudos • IADEMO — Igreja Amor de Deus em Moçambique • WhatsApp +258 84 360 8914*) e **Dados do Candidato** (*Nome, Habilitação/Classe, Sexo, Idade, Telefone, Email*);
   - Tabela de itens académicos e taxas regulamentares: Nível seleccionado, Período/Turno (`2.ª, 4.ª e 6.ª Feiras 18h00–20h00` ou `Sábados 08h00–12h00`), Regime Modular (`1 disciplina por mês` — sem mencionar `30 dias`), Duração (`3/4 Anos` Básico ou `2/3 Anos` Médio), Taxa de Inscrição (`200,00 MT` ou `400,00 MT`) e Mensalidade (`100,00 MT` ou `300,00 MT`);
   - Nota oficial de Pré-Inscrição clara no recibo: *Este documento comprova a pré-inscrição online. Não são efectuados pagamentos nesta plataforma; os dias de pagamento dos cursos inscritos serão anunciados em Janeiro de 2027*;
   - Bloco inferior de autenticação com código de verificação digital à esquerda e **Assinatura Digital de `Lázar Muchanga` (*Secretário Geral da Escola*)** à direita — **sem espaço nem pedido de carimbo**.
2. Gerar no servidor (`backend/PDF.gs`) um PDF espelhado com o mesmo estilo limpo, logotipo e assinatura digital em Base64, arquivado em pasta privada do Google Drive.

## Instruções de Execução
1. Utilizar sempre `IADEMO.LogoData` e `IADEMO.SignatureData` em Base64 para zero falhas de CORS ou fontes externas.
2. Nomear o ficheiro `Comprovativo_${idInscricao}.pdf`.
3. Manter download automático, botão de novo download e botão de impressão.

## Regras Técnicas
- Nunca exibir espaço para carimbo (o logotipo oficial + assinatura digital do Secretário Geral autenticam o recibo).
- Nunca exibir `lazarjeremias@gmail.com` no PDF.
- Nunca inventar taxas ou durações fora da tabela oficial da proposta da Escola.

## Critérios de Qualidade
- Estética limpa tipo factura/recibo internacional (Starlink / Claude AI), legível em ecrã e impressão monocromática ou a cores, numa única página A4.

## Checklist de Validação
- [ ] Consta `Igreja Amor de Deus em Moçambique`, `Departamento de Formação e Estudos` e `Escola Bíblica Salvação de Cristo`?
- [ ] Consta a assinatura digital de `Lázar Muchanga` (*Secretário Geral da Escola*) e ZERO caixa de carimbo?
- [ ] As taxas (`200,00 MT`/`100,00 MT` ou `400,00 MT`/`300,00 MT`) e durações correspondem ao curso e período escolhidos?
- [ ] O email técnico pessoal nunca aparece no documento?

## Condições para Activar o Skill
Activar sempre que se alterar `manage_pdf/`, `backend/PDF.gs`, assinatura digital, logotipo ou layout do recibo.
