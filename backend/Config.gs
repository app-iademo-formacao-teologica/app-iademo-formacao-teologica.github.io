/**
 * Config.gs — Configurações Institucionais Oficiais e Gestão Segura de Propriedades
 * Escola Bíblica Salvação de Cristo • Departamento de Formação e Estudos
 * IADEMO — Igreja Amor de Deus em Moçambique
 *
 * PRIVACIDADE CRÍTICA:
 * ADMIN_OWNER_EMAIL é utilizado EXCLUSIVAMENTE no backend para identificar o proprietário
 * técnico e autorizar acesso administrativo. NUNCA é enviado para a página pública nem para PDFs.
 */

const APP_CONSTANTS = {
  ADMIN_OWNER_EMAIL: 'lazarjeremias@gmail.com',
  SPREADSHEET_NAME: 'BD_FORMACAO_TEOLOGICA',
  DRIVE_FOLDER_NAME: 'COMPROVATIVOS_FORMACAO_TEOLOGICA_IADEMO',
  TIMEZONE: 'Africa/Maputo',
  ID_PREFIX: 'TEO',
  SHEETS: {
    INSCRICOES: 'INSCRICOES',
    CONFIGURACOES: 'CONFIGURACOES',
    LOGS: 'LOGS',
    AUDITORIA: 'AUDITORIA_ADMIN'
  },
  DEFAULTS: {
    SIGLA_IGREJA: 'IADEMO',
    NOME_IGREJA: 'IADEMO — Igreja Amor de Deus em Moçambique',
    NOME_DEPARTAMENTO: 'Departamento de Formação e Estudos',
    NOME_ESCOLA: 'Escola Bíblica Salvação de Cristo',
    SECRETARIO_GERAL: 'Lázar Muchanga',
    ANO_REFERENCIA: String(new Date().getFullYear()),
    INSCRICOES_ABERTAS: 'SIM',
    DATA_INICIO_INSCRICOES: '',
    DATA_FIM_INSCRICOES: '',
    MENSAGEM_ENCERRAMENTO: 'As inscrições para a Escola Bíblica Salvação de Cristo (IADEMO) encontram-se encerradas no momento. Para informações sobre o próximo ciclo, contacte a Secretaria Geral pelo WhatsApp +258 84 360 8914.',
    WHATSAPP_SECRETARIA: '+258843608914',
    EMAIL_INSTITUCIONAL_PUBLICO: '',
    EMAIL_CONFIRMACAO_ACTIVO: 'SIM',
    SEND_AS_ALIAS: '',
    NOME_REMETENTE_EMAIL: 'IADEMO | Escola Bíblica Salvação de Cristo',
    CURSOS_DISPONIVEIS: 'Ensino Básico | Ensino Médio',
    CLASSES_DISPONIVEIS: 'Até 8.ª Classe | 9.ª Classe | 10.ª a 12.ª Classe | Ensino Técnico / Médio | Ensino Superior | Outro (Obreiro / Formação Eclesiástica)',
    HORARIOS_DISPONIVEIS: '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00) | Sábados (08h00 – 12h00)',
    TEXTO_CONFIRMACAO: 'A sua inscrição na Escola Bíblica Salvação de Cristo foi registada com sucesso. A regularização da taxa regulamentar de inscrição e confirmação de turma decorre junto da Secretaria Geral. Conserve este comprovativo digital ou impresso.'
  }
};

function getScriptProp_(key) {
  return PropertiesService.getScriptProperties().getProperty(key) || '';
}

function setScriptProp_(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, String(value || ''));
}

function splitPipeList_(rawText) {
  return String(rawText || '')
    .split('|')
    .map(function (item) { return item.trim(); })
    .filter(function (item) { return item.length > 0; });
}

/**
 * Calcula duração, requisito e taxas regulamentares conforme tabela oficial da Escola
 */
function resolveCourseMetaServer_(cursoNome, horarioValor) {
  var c = String(cursoNome || '').trim().toLowerCase();
  var h = String(horarioValor || '').trim().toLowerCase();
  var isSabado = h.indexOf('sábado') !== -1 || h.indexOf('sabado') !== -1;

  if (c.indexOf('médio') !== -1 || c.indexOf('medio') !== -1) {
    return {
      requisito: '9.ª Classe concluída (ou superior)',
      duracao: isSabado ? '3 Anos' : '2 Anos',
      tipoEnsino: 'Modular (1 módulo de 30 dias/mês)',
      taxaInscricao: '400,00 MT',
      mensalidade: '300,00 MT'
    };
  }

  return {
    requisito: 'Até 9.ª Classe',
    duracao: isSabado ? '4 Anos' : '3 Anos',
    tipoEnsino: 'Modular (1 módulo de 30 dias/mês)',
    taxaInscricao: '200,00 MT',
    mensalidade: '100,00 MT'
  };
}

/**
 * Constrói o objecto de configuração SEGURO para consumo público no navegador.
 * Jamais inclui ADMIN_OWNER_EMAIL, SPREADSHEET_ID, DRIVE_FOLDER_ID ou SEND_AS_ALIAS interno.
 */
function buildPublicConfigObject_() {
  var settings = getSettingsMap_();
  var waRaw = settings.WHATSAPP_SECRETARIA || APP_CONSTANTS.DEFAULTS.WHATSAPP_SECRETARIA;

  return {
    instituicao: {
      sigla: settings.SIGLA_IGREJA || APP_CONSTANTS.DEFAULTS.SIGLA_IGREJA,
      nomeIgreja: settings.NOME_IGREJA || APP_CONSTANTS.DEFAULTS.NOME_IGREJA,
      departamento: settings.NOME_DEPARTAMENTO || APP_CONSTANTS.DEFAULTS.NOME_DEPARTAMENTO,
      escola: settings.NOME_ESCOLA || APP_CONSTANTS.DEFAULTS.NOME_ESCOLA,
      secretarioGeral: settings.SECRETARIO_GERAL || APP_CONSTANTS.DEFAULTS.SECRETARIO_GERAL,
      anoReferencia: parseInt(settings.ANO_REFERENCIA || APP_CONSTANTS.DEFAULTS.ANO_REFERENCIA, 10) || new Date().getFullYear(),
      whatsappSecretaria: waRaw,
      whatsappFormatado: formatMozPhoneDisplay_(waRaw),
      emailInstitucionalPublico: settings.EMAIL_INSTITUCIONAL_PUBLICO || ''
    },
    inscricoes: {
      abertas: String(settings.INSCRICOES_ABERTAS || 'SIM').toUpperCase() === 'SIM',
      dataInicio: settings.DATA_INICIO_INSCRICOES || '',
      dataFim: settings.DATA_FIM_INSCRICOES || '',
      mensagemEncerramento: settings.MENSAGEM_ENCERRAMENTO || APP_CONSTANTS.DEFAULTS.MENSAGEM_ENCERRAMENTO
    },
    cursos: splitPipeList_(settings.CURSOS_DISPONIVEIS || APP_CONSTANTS.DEFAULTS.CURSOS_DISPONIVEIS),
    classes: splitPipeList_(settings.CLASSES_DISPONIVEIS || APP_CONSTANTS.DEFAULTS.CLASSES_DISPONIVEIS),
    horarios: splitPipeList_(settings.HORARIOS_DISPONIVEIS || APP_CONSTANTS.DEFAULTS.HORARIOS_DISPONIVEIS)
  };
}
