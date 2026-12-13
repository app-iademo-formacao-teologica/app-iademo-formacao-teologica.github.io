/**
 * Camada CONTROLS — Controlador de Inscrições Públicas
 * Orquestra carregamento de configuração pública, validação, prevenção de duplo envio,
 * submissão confirmada ao backend e disparo de PDF + WhatsApp.
 */
(function (root) {
  'use strict';

  var DUPLICATE_STORAGE_KEY = 'iademo_recent_submissions_v1';
  var DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutos no navegador (o servidor também valida na BD)

  function computeSubmissionSignature(norm) {
    return [
      String(norm.nomeCompleto || '').toLowerCase(),
      String(norm.curso || '').toLowerCase(),
      String(norm.telefone || ''),
      String(norm.email || '').toLowerCase()
    ].join('|');
  }

  function hasRecentDuplicateInSession(signature) {
    try {
      if (typeof sessionStorage === 'undefined') return false;
      var raw = sessionStorage.getItem(DUPLICATE_STORAGE_KEY);
      if (!raw) return false;
      var map = JSON.parse(raw);
      var ts = map[signature];
      if (!ts) return false;
      return (Date.now() - ts) < DUPLICATE_WINDOW_MS;
    } catch (e) {
      return false;
    }
  }

  function recordSubmissionInSession(signature) {
    try {
      if (typeof sessionStorage === 'undefined') return;
      var raw = sessionStorage.getItem(DUPLICATE_STORAGE_KEY);
      var map = raw ? JSON.parse(raw) : {};
      map[signature] = Date.now();
      sessionStorage.setItem(DUPLICATE_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignorar caso o navegador restrinja sessionStorage
    }
  }

  function mergePublicConfig(serverData) {
    var base = root.IADEMO.Config.cloneDefaultConfig();
    if (!serverData || typeof serverData !== 'object') return base;

    if (serverData.instituicao) {
      Object.assign(base.instituicao, serverData.instituicao);
    }
    if (serverData.inscricoes) {
      Object.assign(base.inscricoes, serverData.inscricoes);
    }
    if (Array.isArray(serverData.cursos) && serverData.cursos.length > 0) {
      // Ignorar lista legada anterior à Proposta Oficial caso a folha antiga ainda não tenha migrado
      var firstCourseName = typeof serverData.cursos[0] === 'string'
        ? serverData.cursos[0].trim().toLowerCase()
        : String((serverData.cursos[0] && serverData.cursos[0].nome) || '').trim().toLowerCase();
      var isLegacyPlaceholderList = firstCourseName === 'teologia básica' && serverData.cursos.length === 6;

      if (!isLegacyPlaceholderList) {
        var byName = {};
        base.cursos.forEach(function (c) { byName[c.nome.toLowerCase()] = c; });
        base.cursos = serverData.cursos.map(function (item, idx) {
          if (typeof item === 'string') {
            var existing = byName[item.trim().toLowerCase()];
            if (existing) return existing;
            return {
              id: 'curso-' + (idx + 1),
              nome: item.trim(),
              categoria: 'Escola Bíblica Salvação de Cristo',
              requisito: 'Conforme regulamento',
              tipoEnsino: 'Modular (1 disciplina por mês)',
              taxaInscricao: 'Consultar Secretaria',
              mensalidade: 'Consultar Secretaria',
              duracaoResumo: 'Conforme turno seleccionado',
              resumo: 'Curso integrante do plano formativo da Escola Bíblica Salvação de Cristo (IADEMO).',
              nivelRecomendado: 'Aberto a candidatos elegíveis',
              curriculo: []
            };
          }
          return item;
        });
      }
    }
    if (Array.isArray(serverData.classes) && serverData.classes.length > 0) {
      var isLegacyClasses = String(serverData.classes[0] || '').indexOf('7.ª a 10.ª') === 0;
      if (!isLegacyClasses) {
        base.classes = serverData.classes;
      }
    }
    if (Array.isArray(serverData.horarios) && serverData.horarios.length > 0) {
      var isLegacySchedules = String(serverData.horarios[0] || '').indexOf('Meio da semana') === 0;
      if (!isLegacySchedules) {
        var byVal = {};
        base.horarios.forEach(function (bh) { byVal[bh.valor.toLowerCase()] = bh; });
        base.horarios = serverData.horarios.map(function (h, idx) {
          if (typeof h === 'string') {
            var text = h.trim();
            if (byVal[text.toLowerCase()]) return byVal[text.toLowerCase()];
            var matchParen = text.match(/^([^(]+)\(([^)]+)\)$/);
            return {
              codigo: 'TURNO_' + String.fromCharCode(65 + idx),
              turnoLabel: 'Turno ' + String.fromCharCode(65 + idx),
              titulo: matchParen ? matchParen[1].trim() : 'Turno ' + String.fromCharCode(65 + idx),
              periodo: matchParen ? matchParen[2].trim() : text,
              detalhe: 'Regime Modular (1 disciplina por mês)',
              valor: text
            };
          }
          return h;
        });
      }
    }
    // Garantir que nenhum nome antigo vindo de cache anterior sobreponha o nome oficial
    if (base.instituicao && String(base.instituicao.nomeIgreja || '').indexOf('Assemb') !== -1) {
      base.instituicao.nomeIgreja = 'IADEMO — Igreja Amor de Deus em Moçambique';
    }
    if (base.instituicao && base.instituicao.departamento === 'Departamento de Formação Teológica') {
      base.instituicao.departamento = 'Departamento de Formação e Estudos';
    }
    return base;
  }

  function isRegistrationWindowOpen(config) {
    var ins = (config && config.inscricoes) || {};
    if (ins.abertas === false) return false;
    var todayIso = new Date().toISOString().slice(0, 10);
    if (ins.dataInicio && /^\d{4}-\d{2}-\d{2}$/.test(ins.dataInicio) && todayIso < ins.dataInicio) {
      return false;
    }
    if (ins.dataFim && /^\d{4}-\d{2}-\d{2}$/.test(ins.dataFim) && todayIso > ins.dataFim) {
      return false;
    }
    return true;
  }

  var isSubmittingLock = false;

  var RegistrationController = {
    isRegistrationWindowOpen: isRegistrationWindowOpen,

    loadPublicConfiguration: function () {
      return root.IADEMO.ApiClient.getPublicConfig()
        .then(function (res) {
          if (res && res.ok && res.data) {
            return { config: mergePublicConfig(res.data), fromServer: true };
          }
          return { config: root.IADEMO.Config.cloneDefaultConfig(), fromServer: false };
        })
        .catch(function () {
          return { config: root.IADEMO.Config.cloneDefaultConfig(), fromServer: false };
        });
    },

    validateDraft: function (formData, activeConfig) {
      var cfg = activeConfig || root.IADEMO.Config.DEFAULT_PUBLIC_CONFIG;
      var allowedCourses = (cfg.cursos || []).map(function (c) { return c.nome; });
      var allowedClasses = cfg.classes || [];
      var allowedSchedules = (cfg.horarios || []).map(function (h) { return h.valor; });

      return root.IADEMO.Validators.validateRegistrationPayload(formData, {
        allowedCourses: allowedCourses,
        allowedClasses: allowedClasses,
        allowedSchedules: allowedSchedules
      });
    },

    submit: function (formData, activeConfig) {
      if (isSubmittingLock) {
        return Promise.resolve({
          ok: false,
          code: 'ALREADY_SUBMITTING',
          message: 'A sua inscrição já está a ser processada. Por favor, aguarde.'
        });
      }

      if (!isRegistrationWindowOpen(activeConfig)) {
        return Promise.resolve({
          ok: false,
          code: 'REGISTRATIONS_CLOSED',
          message: activeConfig.inscricoes.mensagemEncerramento
        });
      }

      var validation = RegistrationController.validateDraft(formData, activeConfig);
      if (!validation.valid) {
        return Promise.resolve({
          ok: false,
          code: 'VALIDATION_ERROR',
          message: validation.firstError,
          errors: validation.errors
        });
      }

      var sig = computeSubmissionSignature(validation.normalized);
      if (hasRecentDuplicateInSession(sig)) {
        return Promise.resolve({
          ok: false,
          code: 'DUPLICATE_SUBMISSION',
          message: 'Já submeteu recentemente uma inscrição com estes mesmos dados para este curso.'
        });
      }

      isSubmittingLock = true;
      return root.IADEMO.ApiClient.submitRegistration(validation.normalized)
        .then(function (serverRes) {
          isSubmittingLock = false;
          if (!serverRes || !serverRes.ok || !serverRes.data || !serverRes.data.idInscricao) {
            return {
              ok: false,
              code: (serverRes && serverRes.code) || 'SERVER_REJECTED',
              message: (serverRes && serverRes.message) || 'Não foi possível confirmar a gravação da inscrição.',
              errors: (serverRes && serverRes.errors) || {}
            };
          }
          recordSubmissionInSession(sig);
          return serverRes;
        })
        .catch(function (err) {
          isSubmittingLock = false;
          return {
            ok: false,
            code: 'NETWORK_ERROR',
            message: (err && err.message) || 'Erro de comunicação com o servidor. Tente novamente.'
          };
        });
    }
  };

  root.IADEMO = root.IADEMO || {};
  root.IADEMO.RegistrationController = RegistrationController;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = RegistrationController;
  }
})(typeof window !== 'undefined' ? window : globalThis);
