/**
 * PDF.gs — Geração Oficial e Arquivo Privado do Comprovativo PDF no Google Drive
 * Design Editorial Minimalista (Estilo Claude AI / Starlink / Stripe)
 * Autenticação: Logotipo Oficial IADEMO + Assinatura Digital do Secretário Geral (Lázar Muchanga).
 * Dispensa carimbo físico.
 *
 * Regra Crítica de Privacidade:
 * - O ficheiro no Google Drive permanece estritamente PRIVADO (sem links públicos).
 * - Nunca inclui o email pessoal técnico do administrador no documento.
 */

function computeVerifyCodeServer_(idInscricao, nomeCompleto) {
  var raw = String(idInscricao || '') + '|' + String(nomeCompleto || '') + '|IADEMO-EBSC';
  var h1 = 0x811c9dc5;
  for (var i = 0; i < raw.length; i++) {
    h1 ^= raw.charCodeAt(i);
    h1 = (h1 * 0x01000193) >>> 0;
  }
  var hex = ('00000000' + h1.toString(16).toUpperCase()).slice(-8);
  return 'EBS-' + hex.slice(0, 4) + '-' + hex.slice(4, 8);
}

function generateAndArchiveReceiptPdf_(regRecord, settings) {
  var cfg = settings || getSettingsMap_();
  var html = buildReceiptHtmlServer_(regRecord, cfg);
  var filename = 'Comprovativo_' + String(regRecord.idInscricao).replace(/[^A-Za-z0-9_\-]/g, '_') + '.pdf';

  var htmlOutput = HtmlService.createHtmlOutput(html).setTitle(filename);
  var pdfBlob = htmlOutput.getAs(MimeType.PDF).setName(filename);

  var folder = getOrCreatePrivateDriveFolder_();
  var driveFile = folder.createFile(pdfBlob);
  driveFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);

  return {
    pdfBlob: pdfBlob,
    pdfId: driveFile.getId(),
    pdfLinkPrivado: driveFile.getUrl()
  };
}

function buildReceiptHtmlServer_(r, cfg) {
  var sigla = escapeHtml_(cfg.SIGLA_IGREJA || APP_CONSTANTS.DEFAULTS.SIGLA_IGREJA);
  var nomeIgreja = escapeHtml_(cfg.NOME_IGREJA || APP_CONSTANTS.DEFAULTS.NOME_IGREJA);
  var nomeDept = escapeHtml_(cfg.NOME_DEPARTAMENTO || APP_CONSTANTS.DEFAULTS.NOME_DEPARTAMENTO);
  var nomeEscola = escapeHtml_(cfg.NOME_ESCOLA || APP_CONSTANTS.DEFAULTS.NOME_ESCOLA);
  var secretario = escapeHtml_(cfg.SECRETARIO_GERAL || APP_CONSTANTS.DEFAULTS.SECRETARIO_GERAL);
  var waDisplay = escapeHtml_(formatMozPhoneDisplay_(cfg.WHATSAPP_SECRETARIA || APP_CONSTANTS.DEFAULTS.WHATSAPP_SECRETARIA));

  var logoUri = typeof IADEMO_LOGO_DATA_URI !== 'undefined' ? IADEMO_LOGO_DATA_URI : '';
  var sigUri = typeof IADEMO_SIGNATURE_DATA_URI !== 'undefined' ? IADEMO_SIGNATURE_DATA_URI : '';

  var telDisplay = r.telefone ? escapeHtml_(formatMozPhoneDisplay_(r.telefone)) : 'Não informado';
  var emailDisplay = r.email ? escapeHtml_(r.email) : 'Não informado';
  var verifyCode = escapeHtml_(computeVerifyCodeServer_(r.idInscricao, r.nomeCompleto));
  var meta = resolveCourseMetaServer_(r.curso, r.horario);

  return '<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><style>' +
    '@page { size: A4 portrait; margin: 16mm 18mm; }' +
    'body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; font-size: 11.5px; line-height: 1.5; margin: 0; background: #ffffff; }' +
    '.top-bar { height: 4px; background-color: #0f2942; border-right: 45mm solid #c59b27; margin-bottom: 18px; }' +
    '.kicker { font-size: 9px; font-weight: bold; color: #c59b27; letter-spacing: 1px; text-transform: uppercase; }' +
    '.doc-title { font-size: 23px; font-weight: bold; color: #0f172a; margin: 4px 0 12px 0; }' +
    '.meta-table td { padding: 2px 14px 2px 0; font-size: 10.5px; }' +
    '.badge { display: inline-block; background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; padding: 4px 10px; border-radius: 12px; font-weight: bold; font-size: 9.5px; }' +
    '.divider { border: 0; border-top: 1px solid #e2e8f0; margin: 18px 0; }' +
    '.col-heading { font-size: 9px; font-weight: bold; color: #64748b; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 5px; }' +
    '.items { width: 100%; border-collapse: collapse; margin-top: 18px; }' +
    '.items th { text-align: left; font-size: 9px; color: #64748b; text-transform: uppercase; padding: 0 0 8px 0; border-bottom: 2px solid #0f172a; }' +
    '.items td { padding: 13px 0; border-bottom: 1px solid #e2e8f0; vertical-align: top; }' +
    '.num { text-align: right; }' +
    '.sum-wrap { width: 52%; margin-left: auto; margin-top: 12px; }' +
    '.sum-tbl { width: 100%; border-collapse: collapse; }' +
    '.sum-tbl td { padding: 4px 0; font-size: 10.5px; }' +
    '.sum-tot td { border-top: 1px solid #e2e8f0; padding-top: 8px; font-weight: bold; font-size: 12.5px; color: #0f172a; }' +
    '.terms { margin-top: 22px; background: #f8fafc; border-left: 3.5px solid #0f2942; padding: 12px 15px; font-size: 10px; color: #334155; }' +
    '.verify { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 11px 13px; font-size: 9.5px; }' +
    '.footer { margin-top: 28px; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 9.5px; color: #64748b; }' +
    '</style></head><body>' +
    '<div class="top-bar"></div>' +
    '<table style="width:100%;border-collapse:collapse;"><tr>' +
    '<td style="vertical-align:top;">' +
    '<div class="kicker">Documento Oficial de Pré-Inscrição • ' + sigla + '</div>' +
    '<div class="doc-title">Comprovativo de Pré-Inscrição</div>' +
    '<table class="meta-table">' +
    '<tr><td style="color:#64748b;">Número do recibo</td><td><strong>' + escapeHtml_(r.idInscricao) + '</strong></td></tr>' +
    '<tr><td style="color:#64748b;">Data de emissão</td><td>' + escapeHtml_(r.dataInscricao) + '</td></tr>' +
    '<tr><td style="color:#64748b;">Chave de verificação</td><td style="font-family:monospace;">' + verifyCode + '</td></tr>' +
    '</table></td>' +
    '<td style="text-align:right;vertical-align:top;width:140px;">' +
    (logoUri ? '<img src="' + logoUri + '" alt="IADEMO" style="max-height:82px;width:auto;"><br>' : '') +
    '<div style="margin-top:8px;"><span class="badge">' + escapeHtml_(r.estadoInscricao || 'INSCRIÇÃO REGISTADA') + '</span></div>' +
    '</td></tr></table>' +
    '<hr class="divider">' +
    '<table style="width:100%;border-collapse:collapse;"><tr>' +
    '<td style="width:52%;vertical-align:top;padding-right:14px;">' +
    '<div class="col-heading">Instituição Emissora</div>' +
    '<div style="font-weight:bold;font-size:12px;">' + nomeEscola + '</div>' +
    '<div>' + nomeDept + '</div>' +
    '<div>' + nomeIgreja + '</div>' +
    '<div style="color:#64748b;margin-top:4px;">WhatsApp Secretaria: ' + waDisplay + '</div>' +
    '</td>' +
    '<td style="width:48%;vertical-align:top;">' +
    '<div class="col-heading">Candidato(a) Inscrito(a)</div>' +
    '<div style="font-weight:bold;font-size:12px;">' + escapeHtml_(r.nomeCompleto) + '</div>' +
    '<div>Habilitação / Classe: ' + escapeHtml_(r.classe) + '</div>' +
    '<div>Perfil: ' + escapeHtml_(r.sexo) + ' • ' + escapeHtml_(r.idade) + ' anos</div>' +
    '<div style="color:#64748b;margin-top:4px;">Telefone: ' + telDisplay + '<br>Email: ' + emailDisplay + '</div>' +
    '</td></tr></table>' +
    '<table class="items"><thead><tr>' +
    '<th>Descrição do Nível &amp; Regime Lectivo</th><th>Duração</th><th class="num">Mensalidade</th><th class="num">Taxa Inscrição</th>' +
    '</tr></thead><tbody><tr>' +
    '<td><strong>' + escapeHtml_(r.curso) + ' — ' + nomeEscola + '</strong><br>' +
    '<span style="color:#334155;">Turno / Horário: ' + escapeHtml_(r.horario) + '</span><br>' +
    '<span style="color:#64748b;font-size:10px;">' + escapeHtml_(meta.tipoEnsino) + ' • Requisito: ' + escapeHtml_(meta.requisito) + '</span></td>' +
    '<td><strong>' + escapeHtml_(meta.duracao) + '</strong></td>' +
    '<td class="num">' + escapeHtml_(meta.mensalidade) + '</td>' +
    '<td class="num"><strong>' + escapeHtml_(meta.taxaInscricao) + '</strong></td>' +
    '</tr></tbody></table>' +
    '<div class="sum-wrap"><table class="sum-tbl">' +
    '<tr><td style="color:#64748b;">Taxa regulamentar de inscrição</td><td class="num">' + escapeHtml_(meta.taxaInscricao) + '</td></tr>' +
    '<tr><td style="color:#64748b;">Propina mensal de referência</td><td class="num">' + escapeHtml_(meta.mensalidade) + ' / mês</td></tr>' +
    '<tr class="sum-tot"><td>Taxa de Inscrição (Jan/2027)</td><td class="num">' + escapeHtml_(meta.taxaInscricao) + '</td></tr>' +
    '</table></div>' +
    '<div class="terms"><strong style="color:#0f2942;">NOTA IMPORTANTE — PRÉ-INSCRIÇÃO &amp; PAGAMENTOS (JANEIRO DE 2027)</strong><br>' +
    '1. Este comprovativo confirma a sua pré-inscrição na ' + nomeEscola + ' (' + sigla + ').<br>' +
    '2. Ainda não são realizados pagamentos nesta plataforma; em Janeiro de 2027 serão anunciados os dias de pagamento dos cursos inscritos.<br>' +
    '3. Regime Modular (1 disciplina por mês, Fevereiro a Outubro; Férias em Julho/Dezembro; Graduações em Novembro). Dispensa carimbo físico.</div>' +
    '<table style="width:100%;border-collapse:collapse;margin-top:26px;"><tr>' +
    '<td style="width:48%;vertical-align:bottom;"><div class="verify">' +
    '<strong style="color:#0f2942;">VERIFICAÇÃO ELECTRÓNICA OFICIAL</strong><br>' +
    '<span style="font-family:monospace;">ID: ' + escapeHtml_(r.idInscricao) + ' | KEY: ' + verifyCode + '</span><br>' +
    '<span style="color:#64748b;">Autenticado com logotipo institucional e assinatura digital autorizada. Dispensa carimbo.</span></div></td>' +
    '<td style="width:52%;vertical-align:bottom;text-align:center;">' +
    (sigUri ? '<img src="' + sigUri + '" alt="Assinatura" style="max-height:46px;width:auto;display:block;margin:0 auto 2px auto;">' : '') +
    '<div style="border-top:1px solid #94a3b8;width:82%;margin:0 auto 5px auto;"></div>' +
    '<strong>' + secretario + '</strong><br>' +
    '<span style="color:#334155;font-size:10px;">Secretário Geral da Escola</span><br>' +
    '<span style="color:#64748b;font-size:9px;">' + nomeEscola + ' • ' + sigla + '</span></td></tr></table>' +
    '<div class="footer">' + nomeIgreja + ' • ' + nomeDept + ' • WhatsApp: ' + waDisplay + '</div>' +
    '</body></html>';
}
