/**
 * Email.gs — Envio Automático e Reenvio de Confirmações por Email com PDF Anexo
 *
 * GESTÃO DE IDENTIDADE E PRIVACIDADE:
 * 1. O corpo do email NUNCA contém o email pessoal do administrador.
 * 2. Se um alias institucional (SEND_AS_ALIAS) estiver configurado e verificado em
 *    GmailApp.getAliases(), o envio é feito com `from: alias`, ocultando totalmente
 *    a conta técnica até nos cabeçalhos visíveis do cliente de email.
 * 3. Se EMAIL_CONFIRMACAO_ACTIVO for 'PAUSADO' ou 'SOMENTE_COM_ALIAS' (sem alias activo),
 *    a inscrição é guardada com estado 'PENDENTE_ALIAS' sem expor a conta pessoal.
 */

function sendRegistrationConfirmationEmail_(regRecord, pdfBlob, settings, forceSend) {
  if (!regRecord || !regRecord.email) {
    return { sent: false, status: 'NAO_APLICAVEL', detail: 'Candidato sem email' };
  }

  var cfg = settings || getSettingsMap_();
  var mode = String(cfg.EMAIL_CONFIRMACAO_ACTIVO || 'SIM').toUpperCase();

  if (!forceSend && mode === 'PAUSADO') {
    return { sent: false, status: 'PAUSADO', detail: 'Envio automático pausado nas configurações' };
  }

  var senderName = cfg.NOME_REMETENTE_EMAIL || APP_CONSTANTS.DEFAULTS.NOME_REMETENTE_EMAIL;
  var desiredAlias = String(cfg.SEND_AS_ALIAS || '').trim().toLowerCase();
  var verifiedAlias = findVerifiedGmailAlias_(desiredAlias);

  if (!forceSend && mode === 'SOMENTE_COM_ALIAS' && !verifiedAlias) {
    return {
      sent: false,
      status: 'PENDENTE_ALIAS',
      detail: 'Aguardando configuração de alias institucional Send-As no Gmail'
    };
  }

  try {
    var quota = MailApp.getRemainingDailyQuota();
    if (quota <= 0) {
      logOperation_('EMAIL_QUOTA', regRecord.idInscricao, 'AVISO', 'Quota diária de Gmail atingida');
      return { sent: false, status: 'QUOTA_EXCEDIDA', detail: 'Quota diária esgotada' };
    }

    var subject = 'Confirmação de Pré-Inscrição — Escola Bíblica Salvação de Cristo (IADEMO)';
    var htmlBody = buildConfirmationEmailHtml_(regRecord, cfg);
    var plainBody = buildConfirmationEmailPlain_(regRecord, cfg);
    var attachments = pdfBlob ? [pdfBlob] : [];

    if (verifiedAlias) {
      var aliasOpts = {
        name: senderName,
        from: verifiedAlias,
        htmlBody: htmlBody,
        attachments: attachments
      };
      if (cfg.EMAIL_INSTITUCIONAL_PUBLICO) {
        aliasOpts.replyTo = cfg.EMAIL_INSTITUCIONAL_PUBLICO;
      }
      GmailApp.sendEmail(regRecord.email, subject, plainBody, aliasOpts);
    } else {
      var mailOpts = {
        to: regRecord.email,
        name: senderName,
        subject: subject,
        body: plainBody,
        htmlBody: htmlBody,
        noReply: true,
        attachments: attachments
      };
      if (cfg.EMAIL_INSTITUCIONAL_PUBLICO) {
        mailOpts.replyTo = cfg.EMAIL_INSTITUCIONAL_PUBLICO;
      }
      MailApp.sendEmail(mailOpts);
    }

    logOperation_('ENVIO_EMAIL', regRecord.idInscricao, 'SUCESSO', verifiedAlias ? 'Enviado via alias ' + verifiedAlias : 'Enviado com sucesso');
    return { sent: true, status: 'ENVIADO', detail: 'Enviado com sucesso' };
  } catch (err) {
    logOperation_('ENVIO_EMAIL', regRecord.idInscricao, 'ERRO', String(err));
    return { sent: false, status: 'ERRO_ENVIO', detail: String(err) };
  }
}

function findVerifiedGmailAlias_(desiredAlias) {
  if (!desiredAlias) return '';
  try {
    var aliases = GmailApp.getAliases() || [];
    for (var i = 0; i < aliases.length; i++) {
      if (String(aliases[i] || '').trim().toLowerCase() === desiredAlias) {
        return aliases[i];
      }
    }
  } catch (e) {
    Logger.log('GmailApp.getAliases indisponível: ' + e);
  }
  return '';
}

function listAvailableGmailAliases_() {
  try {
    return GmailApp.getAliases() || [];
  } catch (e) {
    return [];
  }
}

function buildConfirmationEmailPlain_(r, cfg) {
  var nomeIgreja = cfg.NOME_IGREJA || APP_CONSTANTS.DEFAULTS.NOME_IGREJA;
  var nomeDept = cfg.NOME_DEPARTAMENTO || APP_CONSTANTS.DEFAULTS.NOME_DEPARTAMENTO;
  var nomeEscola = cfg.NOME_ESCOLA || APP_CONSTANTS.DEFAULTS.NOME_ESCOLA;
  var secretario = cfg.SECRETARIO_GERAL || APP_CONSTANTS.DEFAULTS.SECRETARIO_GERAL;
  var waDisplay = formatMozPhoneDisplay_(cfg.WHATSAPP_SECRETARIA || APP_CONSTANTS.DEFAULTS.WHATSAPP_SECRETARIA);
  var meta = resolveCourseMetaServer_(r.curso, r.horario);

  return [
    'Prezado(a) ' + r.nomeCompleto + ',',
    '',
    'A sua pré-inscrição na ' + nomeEscola + ' (' + nomeDept + ' — ' + nomeIgreja + ') foi registada com sucesso.',
    '',
    'Número de inscrição: ' + r.idInscricao,
    'Nível / Curso: ' + r.curso + ' (' + meta.duracao + ' — 1 disciplina por mês)',
    'Turno / Horário: ' + r.horario,
    'Taxas de Referência: Inscrição ' + meta.taxaInscricao + ' | Mensalidade ' + meta.mensalidade,
    'Estado: ' + (r.estadoInscricao || 'INSCRIÇÃO REGISTADA'),
    '',
    'NOTA IMPORTANTE: Ainda não são efectuados pagamentos através desta plataforma. Em Janeiro de 2027 serão anunciados os dias de pagamento dos cursos inscritos.',
    '',
    'Em anexo, encontra-se o comprovativo oficial da sua pré-inscrição em PDF, assinado digitalmente.',
    '',
    'Para qualquer esclarecimento, contacte a Secretaria Geral pelo WhatsApp: ' + waDisplay,
    '',
    'Com os melhores cumprimentos,',
    secretario,
    'Secretário Geral — ' + nomeEscola + ' (' + (cfg.SIGLA_IGREJA || 'IADEMO') + ')'
  ].join('\n');
}

function buildConfirmationEmailHtml_(r, cfg) {
  var nomeIgreja = escapeHtml_(cfg.NOME_IGREJA || APP_CONSTANTS.DEFAULTS.NOME_IGREJA);
  var nomeDept = escapeHtml_(cfg.NOME_DEPARTAMENTO || APP_CONSTANTS.DEFAULTS.NOME_DEPARTAMENTO);
  var nomeEscola = escapeHtml_(cfg.NOME_ESCOLA || APP_CONSTANTS.DEFAULTS.NOME_ESCOLA);
  var secretario = escapeHtml_(cfg.SECRETARIO_GERAL || APP_CONSTANTS.DEFAULTS.SECRETARIO_GERAL);
  var sigla = escapeHtml_(cfg.SIGLA_IGREJA || APP_CONSTANTS.DEFAULTS.SIGLA_IGREJA);
  var waDisplay = escapeHtml_(formatMozPhoneDisplay_(cfg.WHATSAPP_SECRETARIA || APP_CONSTANTS.DEFAULTS.WHATSAPP_SECRETARIA));
  var meta = resolveCourseMetaServer_(r.curso, r.horario);

  return '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;color:#1e293b;">' +
    '<div style="background:#0f2942;color:#ffffff;padding:22px 24px;border-bottom:4px solid #c59b27;">' +
    '<div style="font-size:11px;color:#fde047;font-weight:bold;text-transform:uppercase;">' + sigla + ' • ' + nomeDept + '</div>' +
    '<h2 style="margin:6px 0 0 0;font-size:19px;">' + nomeEscola + '</h2>' +
    '</div>' +
    '<div style="padding:24px;line-height:1.6;font-size:14px;">' +
    '<p>Prezado(a) <strong>' + escapeHtml_(r.nomeCompleto) + '</strong>,</p>' +
    '<p>A sua <strong>pré-inscrição</strong> na <strong>' + nomeEscola + '</strong> (<em>' + nomeIgreja + '</em>) foi registada com sucesso.</p>' +
    '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:16px;margin:18px 0;">' +
    '<p style="margin:4px 0;"><strong>Número do recibo:</strong> <span style="color:#0f2942;font-size:16px;font-weight:bold;">' + escapeHtml_(r.idInscricao) + '</span></p>' +
    '<p style="margin:4px 0;"><strong>Nível / Curso:</strong> ' + escapeHtml_(r.curso) + ' (' + escapeHtml_(meta.duracao) + ' — 1 disciplina por mês)</p>' +
    '<p style="margin:4px 0;"><strong>Turno / Horário:</strong> ' + escapeHtml_(r.horario) + '</p>' +
    '<p style="margin:4px 0;"><strong>Taxas Regulamentares:</strong> Inscrição ' + escapeHtml_(meta.taxaInscricao) + ' • Mensalidade ' + escapeHtml_(meta.mensalidade) + '/mês</p>' +
    '<p style="margin:4px 0;"><strong>Estado:</strong> <span style="color:#15803d;font-weight:bold;">' + escapeHtml_(r.estadoInscricao || 'INSCRIÇÃO REGISTADA') + '</span></p>' +
    '</div>' +
    '<div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:12px 16px;margin:16px 0;font-size:13px;color:#78350f;">' +
    '<strong>Nota Importante sobre Pagamentos:</strong> Ainda não é possível efectuar pagamentos a partir desta plataforma. Em <strong>Janeiro de 2027</strong> serão anunciados oficialmente os dias de pagamento dos cursos inscritos.' +
    '</div>' +
    '<p>Em anexo, encontra-se o <strong>comprovativo oficial em PDF</strong>, autenticado digitalmente pela Secretaria Geral.</p>' +
    '<p style="margin-top:22px;">Com os melhores cumprimentos,<br><strong>' + secretario + '</strong><br>Secretário Geral — ' + nomeEscola + '<br>' + nomeDept + ' • ' + sigla + '</p>' +
    '</div>' +
    '<div style="background:#f1f5f9;padding:14px 24px;font-size:12px;color:#64748b;text-align:center;">' +
    nomeEscola + ' • WhatsApp Secretaria: ' + waDisplay +
    '</div></div>';
}
