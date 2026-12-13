/**
 * Camada UTILS — Integração WhatsApp Oficial (+258 84 360 8914)
 * Escola Bíblica Salvação de Cristo • Departamento de Formação e Estudos — IADEMO
 */
(function (root) {
  'use strict';

  var DEFAULT_SECRETARIAT_WA = '+258843608914';

  function toWaDigits(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 9 && /^8[2-7]/.test(digits)) {
      return '258' + digits;
    }
    if (digits.indexOf('00258') === 0) {
      return digits.slice(2);
    }
    return digits;
  }

  function buildWaLink(phone, message) {
    var cleanDigits = toWaDigits(phone);
    if (!cleanDigits || cleanDigits.length < 11) return '';
    var encoded = encodeURIComponent(String(message || '').trim());
    return 'https://wa.me/' + cleanDigits + (encoded ? '?text=' + encoded : '');
  }

  function buildPublicInquiryLink(secretariatPhone, churchSigla) {
    var phone = secretariatPhone || DEFAULT_SECRETARIAT_WA;
    var sigla = churchSigla || 'IADEMO';
    var msg = [
      'A Paz do Senhor! Saudações à Secretaria Geral da *Escola Bíblica Salvação de Cristo* (' + sigla + ' — Departamento de Formação e Estudos).',
      'Gostaria de obter informações sobre as inscrições para os níveis de Ensino Básico e Ensino Médio.'
    ].join('\n');
    return buildWaLink(phone, msg);
  }

  function buildPostRegistrationToSecretariatLink(registration, secretariatPhone, churchSigla) {
    var r = registration || {};
    var phone = secretariatPhone || DEFAULT_SECRETARIAT_WA;
    var sigla = churchSigla || 'IADEMO';
    var meta = (root.IADEMO && root.IADEMO.Config && root.IADEMO.Config.resolveCourseAcademicMeta)
      ? root.IADEMO.Config.resolveCourseAcademicMeta(r.curso, r.horario)
      : {};

    var lines = [
      '*COMPROVATIVO DE PRÉ-INSCRIÇÃO — ' + sigla + '*',
      '*Escola Bíblica Salvação de Cristo*',
      'Departamento de Formação e Estudos',
      '----------------------------------',
      '*N.º de Registo:* ' + (r.idInscricao || ''),
      '*Candidato(a):* ' + (r.nomeCompleto || ''),
      '*Nível / Curso:* ' + (r.curso || ''),
      '*Turno / Horário:* ' + (r.horario || ''),
      meta.duracao ? ('*Duração:* ' + meta.duracao + ' (1 disciplina por mês)') : '',
      meta.taxaInscricao ? ('*Taxas de Referência:* Inscrição ' + meta.taxaInscricao + ' | Mensalidade ' + meta.mensalidade) : '',
      '*Estado:* ' + (r.estadoInscricao || 'INSCRIÇÃO REGISTADA'),
      '----------------------------------',
      'Envio os dados da minha pré-inscrição online, aguardando o anúncio dos dias de pagamento em Janeiro de 2027.'
    ].filter(Boolean);

    return buildWaLink(phone, lines.join('\n'));
  }

  function buildAdminToCandidateLink(candidate, templateKey, churchSigla) {
    var c = candidate || {};
    if (!c.telefone) return '';
    var sigla = churchSigla || 'IADEMO';
    var nome = c.nomeCompleto || 'Candidato(a)';
    var id = c.idInscricao || '';
    var curso = c.curso || '';
    var horario = c.horario || '';
    var meta = (root.IADEMO && root.IADEMO.Config && root.IADEMO.Config.resolveCourseAcademicMeta)
      ? root.IADEMO.Config.resolveCourseAcademicMeta(curso, horario)
      : {};

    var templates = {
      CONFIRMACAO: [
        'A Paz do Senhor, *' + nome + '*!',
        'A Secretaria Geral da *Escola Bíblica Salvação de Cristo* (*' + sigla + '* — Departamento de Formação e Estudos) confirma a recepção da sua inscrição:',
        '',
        '• *N.º:* ' + id,
        '• *Nível / Curso:* ' + curso + (meta.duracao ? ' (' + meta.duracao + ')' : ''),
        '• *Período:* ' + horario,
        meta.taxaInscricao ? ('• *Taxa de Inscrição:* ' + meta.taxaInscricao + ' | *Mensalidade:* ' + meta.mensalidade) : '',
        '• *Estado actual:* ' + (c.estadoInscricao || 'INSCRIÇÃO REGISTADA'),
        '',
        'Agradecemos a sua candidatura. Deus o(a) abençoe!'
      ].filter(Boolean).join('\n'),

      ADMISSAO: [
        'A Paz do Senhor, *' + nome + '*!',
        'Informamos que a sua inscrição (*' + id + '*) no *' + curso + '* (' + horario + ') da *Escola Bíblica Salvação de Cristo — ' + sigla + '* foi validada com o estado *ADMITIDO*.',
        '',
        'Por favor, conserve o seu comprovativo assinado digitalmente para o início do módulo lectivo.'
      ].join('\n'),

      INICIO_AULAS: [
        'A Paz do Senhor, *' + nome + '*!',
        'A Secretaria Geral da *Escola Bíblica Salvação de Cristo (' + sigla + ')* recorda que as aulas do *' + curso + '* (' + horario + ') têm início no calendário modular de Fevereiro.',
        'Número da sua inscrição: *' + id + '*. Contamos com a sua presença!'
      ].join('\n'),

      REGULARIZACAO: [
        'A Paz do Senhor, *' + nome + '*!',
        'Contactamos da Secretaria Geral da *Escola Bíblica Salvação de Cristo (' + sigla + ')* referente à sua inscrição *' + id + '* (*' + curso + '*).',
        'Solicitamos que responda por esta via para confirmação/regularização do seu processo de inscrição.'
      ].join('\n')
    };

    var text = templates[templateKey] || templates.CONFIRMACAO;
    return buildWaLink(c.telefone, text);
  }

  var WhatsApp = {
    DEFAULT_SECRETARIAT_WA: DEFAULT_SECRETARIAT_WA,
    toWaDigits: toWaDigits,
    buildWaLink: buildWaLink,
    buildPublicInquiryLink: buildPublicInquiryLink,
    buildPostRegistrationToSecretariatLink: buildPostRegistrationToSecretariatLink,
    buildAdminToCandidateLink: buildAdminToCandidateLink
  };

  root.IADEMO = root.IADEMO || {};
  root.IADEMO.WhatsApp = WhatsApp;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WhatsApp;
  }
})(typeof window !== 'undefined' ? window : globalThis);
