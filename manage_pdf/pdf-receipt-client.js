/**
 * Camada MANAGE_PDF — Recibo & Comprovativo Editorial Moderno (Estilo Claude AI / Starlink / Stripe)
 * Escola Bíblica Salvação de Cristo • Departamento de Formação e Estudos
 * IADEMO — Igreja Amor de Deus em Moçambique
 *
 * Autenticação: Logotipo Oficial IADEMO + Assinatura Digital do Secretário Geral (Lázar Muchanga).
 * Dispensa carimbo físico.
 * Regra de Privacidade: NUNCA inclui emails pessoais técnicos da conta administradora.
 */
(function (root) {
  'use strict';

  function resolveJsPdfConstructor() {
    if (typeof window !== 'undefined') {
      if (window.jspdf && window.jspdf.jsPDF) return window.jspdf.jsPDF;
      if (window.jsPDF) return window.jsPDF;
    }
    return null;
  }

  function formatDateTimeEditorial(isoOrText) {
    var months = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    var d = isoOrText ? new Date(String(isoOrText).replace(' ', 'T')) : new Date();
    if (isNaN(d.getTime())) {
      return isoOrText ? String(isoOrText) : '';
    }
    var day = ('0' + d.getDate()).slice(-2);
    var monthName = months[d.getMonth()];
    var year = d.getFullYear();
    var hh = ('0' + d.getHours()).slice(-2);
    var mm = ('0' + d.getMinutes()).slice(-2);
    return day + ' de ' + monthName + ' de ' + year + ', ' + hh + ':' + mm;
  }

  /**
   * Gera código determinístico curto de verificação digital (ex.: EBS-8F3A-91C2)
   */
  function computeDigitalVerifyCode(idInscricao, nomeCompleto) {
    var raw = String(idInscricao || '') + '|' + String(nomeCompleto || '') + '|IADEMO-EBSC';
    var h1 = 0x811c9dc5;
    for (var i = 0; i < raw.length; i++) {
      h1 ^= raw.charCodeAt(i);
      h1 = (h1 * 0x01000193) >>> 0;
    }
    var hex = ('00000000' + h1.toString(16).toUpperCase()).slice(-8);
    return 'EBS-' + hex.slice(0, 4) + '-' + hex.slice(4, 8);
  }

  /**
   * Constrói o PDF A4 vertical estilo Starlink / Anthropic Claude
   */
  function createReceiptDocument(registration, config) {
    var JsPDF = resolveJsPdfConstructor();
    if (!JsPDF) {
      throw new Error('Biblioteca jsPDF não carregada. Verifique a ligação à internet ou utilize a opção Imprimir.');
    }

    var r = registration || {};
    var cfg = (config && config.instituicao)
      ? config
      : ((root.IADEMO && root.IADEMO.Config && root.IADEMO.Config.DEFAULT_PUBLIC_CONFIG) || {});
    var inst = cfg.instituicao || {};
    var logoObj = (root.IADEMO && root.IADEMO.LogoData) || null;
    var sigObj = (root.IADEMO && root.IADEMO.SignatureData) || null;

    var meta = (root.IADEMO && root.IADEMO.Config && root.IADEMO.Config.resolveCourseAcademicMeta)
      ? root.IADEMO.Config.resolveCourseAcademicMeta(r.curso, r.horario, cfg)
      : {
          curso: r.curso || '—',
          requisito: 'Conforme regulamento',
          tipoEnsino: 'Modular (1 disciplina por mês)',
          duracao: 'Conforme turno',
          taxaInscricao: '—',
          mensalidade: '—'
        };

    var doc = new JsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // Paleta Minimalista Editorial (Starlink / Claude / Stripe)
    var INK_950 = [15, 23, 42];     // #0F172A
    var NAVY_900 = [15, 41, 66];    // #0F2942
    var GOLD_500 = [197, 155, 39];  // #C59B27
    var SLATE_700 = [51, 65, 85];   // #334155
    var SLATE_500 = [100, 116, 139];// #64748B
    var BORDER_200 = [226, 232, 240];// #E2E8F0
    var SURFACE_50 = [248, 250, 252];// #F8FAFC
    var EMERALD_BG = [236, 253, 245];// #ECFDF5
    var EMERALD_BD = [167, 243, 208];// #A7F3D0
    var EMERALD_TX = [4, 120, 87];  // #047857

    var idInscricao = String(r.idInscricao || 'TEO-0000-0000');
    var verifyCode = computeDigitalVerifyCode(idInscricao, r.nomeCompleto);
    var churchName = String(inst.nomeIgreja || 'IADEMO — Igreja Amor de Deus em Moçambique');
    var deptName = String(inst.departamento || 'Departamento de Formação e Estudos');
    var schoolName = String(inst.escola || 'Escola Bíblica Salvação de Cristo');
    var secretaryName = String(inst.secretarioGeral || (sigObj && sigObj.signerName) || 'Lázar Muchanga');

    // 1. Barra Superior Minimalista (2.4mm)
    doc.setFillColor(NAVY_900[0], NAVY_900[1], NAVY_900[2]);
    doc.rect(0, 0, 162, 2.4, 'F');
    doc.setFillColor(GOLD_500[0], GOLD_500[1], GOLD_500[2]);
    doc.rect(162, 0, 48, 2.4, 'F');

    // 2. Cabeçalho Editorial (Título à esquerda, Logotipo IADEMO limpo à direita)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(GOLD_500[0], GOLD_500[1], GOLD_500[2]);
    doc.text('DOCUMENTO OFICIAL DE PRÉ-INSCRIÇÃO  •  ' + (inst.sigla || 'IADEMO'), 18, 17);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(19.5);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text('Comprovativo de Pré-Inscrição', 18, 26.5);

    // Logotipo IADEMO alinhado à direita sobre fundo branco puro
    if (logoObj && logoObj.dataUri) {
      try {
        var maxLogoH = 29;
        var lRatio = logoObj.aspectRatio || 0.7123;
        var lH = maxLogoH;
        var lW = lH * lRatio;
        doc.addImage(logoObj.dataUri, 'PNG', 192 - lW, 14, lW, lH);
      } catch (e) {}
    }

    // Metadados Tabulares do Recibo (estilo Stripe / Claude Invoice)
    var metaRows = [
      ['Número do recibo', idInscricao, true],
      ['Data de emissão', formatDateTimeEditorial(r.dataInscricao), false],
      ['Chave de verificação', verifyCode, false]
    ];
    var my = 34.5;
    metaRows.forEach(function (row) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
      doc.text(row[0], 18, my);

      doc.setFont(row[0] === 'Chave de verificação' ? 'courier' : 'helvetica', row[2] ? 'bold' : 'normal');
      doc.setFontSize(row[2] ? 9.8 : 8.8);
      doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
      doc.text(String(row[1]), 56, my);
      my += 5.4;
    });

    // Pill Badge de Estado
    var estadoLabel = String(r.estadoInscricao || 'INSCRIÇÃO REGISTADA').toUpperCase();
    doc.setFillColor(EMERALD_BG[0], EMERALD_BG[1], EMERALD_BG[2]);
    doc.setDrawColor(EMERALD_BD[0], EMERALD_BD[1], EMERALD_BD[2]);
    doc.setLineWidth(0.25);
    doc.roundedRect(142, 45.5, 50, 7.2, 1.8, 1.8, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(EMERALD_TX[0], EMERALD_TX[1], EMERALD_TX[2]);
    doc.text(estadoLabel, 167, 50.2, { align: 'center' });

    // Divisor Fino
    doc.setDrawColor(BORDER_200[0], BORDER_200[1], BORDER_200[2]);
    doc.setLineWidth(0.35);
    doc.line(18, 57.5, 192, 57.5);

    // 3. Grelha Editorial de 2 Colunas: INSTITUIÇÃO EMISSORA vs DADOS DO CANDIDATO
    var colY = 65.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('INSTITUIÇÃO EMISSORA', 18, colY);
    doc.text('CANDIDATO(A) INSCRITO(A)', 110, colY);

    // Coluna Esquerda — Escola Bíblica Salvação de Cristo / IADEMO
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(schoolName, 18, colY + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    doc.text(deptName, 18, colY + 11.8);
    doc.text(churchName, 18, colY + 16.8, { maxWidth: 86 });

    doc.setFontSize(8.4);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    var waDisplay = inst.whatsappFormatado || '+258 84 360 8914';
    doc.text('WhatsApp Secretaria: ' + waDisplay, 18, colY + 22.2);
    doc.text(String(inst.portalUrl || 'app-iademo-formacao-teologica.github.io'), 18, colY + 27);

    // Coluna Direita — Candidato
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(String(r.nomeCompleto || '—'), 110, colY + 6.5, { maxWidth: 82 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    doc.text('Habilitação / Classe: ' + String(r.classe || '—'), 110, colY + 12.2, { maxWidth: 82 });
    doc.text('Perfil: ' + String(r.sexo || '—') + '  •  ' + (r.idade ? String(r.idade) + ' anos' : '—'), 110, colY + 17.2);

    var phoneFormatted = r.telefoneFormatado ||
      ((root.IADEMO && root.IADEMO.Validators) ? root.IADEMO.Validators.formatMozPhoneDisplay(r.telefone) : r.telefone) ||
      'Não informado';
    doc.setFontSize(8.4);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('Telefone: ' + phoneFormatted, 110, colY + 22.2);
    doc.text('Email: ' + String(r.email || 'Não informado'), 110, colY + 27, { maxWidth: 82 });

    // 4. Tabela de Itens Académicos & Taxas Regulamentares (Estilo Starlink / Stripe)
    var tblY = 104;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('DESCRIÇÃO DO NÍVEL & REGIME LECTIVO', 18, tblY);
    doc.text('DURAÇÃO', 115, tblY);
    doc.text('MENSALIDADE', 162, tblY, { align: 'right' });
    doc.text('TAXA INSCRIÇÃO', 192, tblY, { align: 'right' });

    doc.setDrawColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.setLineWidth(0.45);
    doc.line(18, tblY + 2.5, 192, tblY + 2.5);

    var rowY = tblY + 9.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(String(r.curso || meta.curso) + ' — ' + schoolName, 18, rowY, { maxWidth: 93 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    doc.text('Turno / Horário: ' + String(r.horario || '—'), 18, rowY + 5.6, { maxWidth: 93 });

    doc.setFontSize(8.1);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text(meta.tipoEnsino + '  •  Requisito: ' + meta.requisito, 18, rowY + 10.6, { maxWidth: 93 });

    // Colunas numéricas alinhadas
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(String(meta.duracao), 115, rowY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    doc.text(String(meta.mensalidade), 162, rowY, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(String(meta.taxaInscricao), 192, rowY, { align: 'right' });

    doc.setDrawColor(BORDER_200[0], BORDER_200[1], BORDER_200[2]);
    doc.setLineWidth(0.3);
    doc.line(18, rowY + 15.5, 192, rowY + 15.5);

    // 5. Bloco de Resumo Financeiro Alinhado à Direita (Estilo Claude AI / Stripe Receipt)
    var sumY = rowY + 22.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('Taxa regulamentar de inscrição', 115, sumY);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(String(meta.taxaInscricao), 192, sumY, { align: 'right' });

    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('Propina mensal de referência (por módulo)', 115, sumY + 5.8);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    doc.text(String(meta.mensalidade) + ' / mês', 192, sumY + 5.8, { align: 'right' });

    doc.setDrawColor(BORDER_200[0], BORDER_200[1], BORDER_200[2]);
    doc.line(115, sumY + 9.4, 192, sumY + 9.4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text('Taxa de Inscrição (a pagar em Jan/2027)', 115, sumY + 15.4);
    doc.text(String(meta.taxaInscricao), 192, sumY + 15.4, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('Sem pagamento online. Os dias de pagamento serão anunciados em Janeiro de 2027.', 192, sumY + 20.5, { align: 'right' });

    // 6. Cartão Minimalista de Condições Académicas & Aviso de Pagamento
    var noteY = 174;
    doc.setFillColor(SURFACE_50[0], SURFACE_50[1], SURFACE_50[2]);
    doc.roundedRect(18, noteY, 174, 32, 1.5, 1.5, 'F');
    doc.setFillColor(NAVY_900[0], NAVY_900[1], NAVY_900[2]);
    doc.rect(18, noteY, 1.3, 32, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(NAVY_900[0], NAVY_900[1], NAVY_900[2]);
    doc.text('NOTA IMPORTANTE — PRÉ-INSCRIÇÃO & PAGAMENTOS (JANEIRO DE 2027)', 23.5, noteY + 6.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    var terms = [
      '1. Este comprovativo confirma a sua pré-inscrição na Escola Bíblica Salvação de Cristo (' + (inst.sigla || 'IADEMO') + ').',
      '2. Ainda não são realizados pagamentos nesta plataforma; em Janeiro de 2027 serão anunciados os dias de pagamento dos cursos.',
      '3. Regime Modular (1 disciplina por mês, Fev–Out; Férias Jul/Dez; Graduação Nov). Autenticado digitalmente, dispensa carimbo.'
    ];
    var ty = noteY + 13;
    terms.forEach(function (line) {
      doc.text(line, 23.5, ty, { maxWidth: 164 });
      ty += 5.6;
    });

    // 7. Bloco de Autenticação Digital & Assinatura Digital do Secretário Geral (SEM CARIMBO)
    var authY = 219;

    // Caixa Esquerda: Selo de Verificação Electrónica
    doc.setFillColor(SURFACE_50[0], SURFACE_50[1], SURFACE_50[2]);
    doc.setDrawColor(BORDER_200[0], BORDER_200[1], BORDER_200[2]);
    doc.setLineWidth(0.3);
    doc.roundedRect(18, authY + 3, 82, 33, 1.8, 1.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(NAVY_900[0], NAVY_900[1], NAVY_900[2]);
    doc.text('VERIFICAÇÃO ELECTRÓNICA OFICIAL', 23, authY + 10);

    doc.setFont('courier', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text('ID:  ' + idInscricao, 23, authY + 16.5);
    doc.text('KEY: ' + verifyCode, 23, authY + 21.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text('Autenticado com logotipo institucional e assinatura digital autorizada. Dispensa carimbo.', 23, authY + 27.5, { maxWidth: 72 });

    // Coluna Direita: Assinatura Digital Caligráfica de Lázar Muchanga
    var sigCenterX = 153;
    if (sigObj && sigObj.dataUri) {
      try {
        var sigW = 54;
        var sigH = sigW / (sigObj.aspectRatio || 3.5789);
        doc.addImage(sigObj.dataUri, 'PNG', sigCenterX - (sigW / 2), authY + 4.5, sigW, sigH);
      } catch (e) {}
    }

    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.32);
    doc.line(116, authY + 21.5, 190, authY + 21.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(INK_950[0], INK_950[1], INK_950[2]);
    doc.text(secretaryName, sigCenterX, authY + 26.8, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(SLATE_700[0], SLATE_700[1], SLATE_700[2]);
    doc.text(String(inst.cargoSecretario || 'Secretário Geral da Escola'), sigCenterX, authY + 31.4, { align: 'center' });

    doc.setFontSize(7.5);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    doc.text(schoolName + '  •  ' + (inst.sigla || 'IADEMO'), sigCenterX, authY + 35.6, { align: 'center' });

    // 8. Rodapé Minimalista Final
    doc.setDrawColor(BORDER_200[0], BORDER_200[1], BORDER_200[2]);
    doc.setLineWidth(0.3);
    doc.line(18, 272, 192, 272);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(SLATE_500[0], SLATE_500[1], SLATE_500[2]);
    var footerLine1 = churchName + '  •  ' + deptName + '  •  WhatsApp: ' + waDisplay;
    if (inst.emailInstitucionalPublico) {
      footerLine1 += '  •  ' + inst.emailInstitucionalPublico;
    }
    doc.text(footerLine1, 18, 277.5, { maxWidth: 145 });
    doc.text('Página 1 de 1', 192, 277.5, { align: 'right' });

    doc.setFontSize(7.2);
    doc.text(schoolName + '  •  Documento emitido electronicamente em ' + (inst.portalUrl || 'app-iademo-formacao-teologica.github.io'), 18, 282.2);

    return doc;
  }

  function buildReceiptFilename(idInscricao) {
    var safeId = (root.IADEMO && root.IADEMO.Sanitizers)
      ? root.IADEMO.Sanitizers.sanitizeFilename(idInscricao || 'TEO-0000-0000')
      : String(idInscricao || 'TEO-0000-0000').replace(/[^A-Za-z0-9_\-]/g, '_');
    return 'Comprovativo_' + safeId + '.pdf';
  }

  var PdfManager = {
    buildReceiptFilename: buildReceiptFilename,
    computeDigitalVerifyCode: computeDigitalVerifyCode,
    createReceiptDocument: createReceiptDocument,

    downloadReceipt: function (registration, config) {
      var doc = createReceiptDocument(registration, config);
      var filename = buildReceiptFilename(registration && registration.idInscricao);
      doc.save(filename);
      return filename;
    },

    printReceipt: function (registration, config) {
      try {
        var doc = createReceiptDocument(registration, config);
        doc.autoPrint();
        var blobUrl = doc.output('bloburl');
        var printWin = window.open(blobUrl, '_blank');
        if (!printWin) {
          doc.save(buildReceiptFilename(registration && registration.idInscricao));
        }
        return true;
      } catch (err) {
        window.print();
        return false;
      }
    }
  };

  root.IADEMO = root.IADEMO || {};
  root.IADEMO.PdfManager = PdfManager;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PdfManager;
  }
})(typeof window !== 'undefined' ? window : globalThis);
