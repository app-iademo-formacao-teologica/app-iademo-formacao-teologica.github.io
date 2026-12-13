/**
 * Portal Público — Escola Bíblica Salvação de Cristo (Departamento de Formação e Estudos — IADEMO)
 */
(function () {
  'use strict';

  var state = {
    config: window.IADEMO.Config.cloneDefaultConfig(),
    activeCurriculumId: 'ensino-basico',
    lastConfirmedRegistration: null
  };

  function el(id) {
    return document.getElementById(id);
  }

  function applyEmbeddedLogos() {
    if (!window.IADEMO || !window.IADEMO.LogoData || !window.IADEMO.LogoData.dataUri) return;
    var uri = window.IADEMO.LogoData.dataUri;
    ['headerLogo', 'heroCardLogo', 'footerLogo'].forEach(function (imgId) {
      var img = el(imgId);
      if (img) img.src = uri;
    });
  }

  function updateAdminLinkForGas() {
    var link = el('adminPortalLink');
    if (!link) return;
    if (window.IADEMO.ApiClient.isGasWebApp()) {
      link.href = '?page=admin';
    }
  }

  function renderInstitutionalTexts(cfg) {
    var inst = cfg.instituicao || {};
    var schoolName = inst.escola || 'Escola Bíblica Salvação de Cristo';
    var churchName = inst.nomeIgreja || 'IADEMO — Igreja Amor de Deus em Moçambique';
    var deptName = inst.departamento || 'Departamento de Formação e Estudos';

    if (el('headerSchoolName')) el('headerSchoolName').textContent = schoolName;
    if (el('headerChurchName')) el('headerChurchName').textContent = churchName;
    if (el('headerDeptName')) el('headerDeptName').textContent = deptName;
    if (el('heroChurchKicker')) el('heroChurchKicker').textContent = churchName;
    if (el('heroMainTitle')) el('heroMainTitle').textContent = schoolName.toUpperCase();
    if (el('footerSchoolName')) el('footerSchoolName').textContent = schoolName + ' • ' + deptName;
    if (el('footerChurchName')) el('footerChurchName').textContent = churchName;
    if (el('contactLocation')) el('contactLocation').textContent = inst.localizacao || (schoolName + ' • ' + deptName + ' — ' + churchName);
    if (el('contactSecretaryName')) el('contactSecretaryName').textContent = inst.secretarioGeral || 'Lázar Muchanga';

    var waFormatted = inst.whatsappFormatado || window.IADEMO.Validators.formatMozPhoneDisplay(inst.whatsappSecretaria || '+258843608914');
    var waInquiryUrl = window.IADEMO.WhatsApp.buildPublicInquiryLink(inst.whatsappSecretaria, inst.sigla);

    if (el('contactWhatsappNumber')) el('contactWhatsappNumber').textContent = waFormatted;
    if (el('contactWhatsappBtn')) el('contactWhatsappBtn').href = waInquiryUrl;
    if (el('closedWhatsappBtn')) el('closedWhatsappBtn').href = waInquiryUrl;

    if (inst.emailInstitucionalPublico) {
      el('contactPublicEmail').textContent = inst.emailInstitucionalPublico;
      el('contactPublicEmailWrap').classList.remove('hidden');
    } else {
      el('contactPublicEmailWrap').classList.add('hidden');
    }

    var isOpen = window.IADEMO.RegistrationController.isRegistrationWindowOpen(cfg);
    if (!isOpen) {
      el('heroStatusDot').className = 'w-2.5 h-2.5 rounded-full bg-amber-400';
      el('heroCycleBadge').textContent = 'Pré-Inscrições Encerradas • ' + deptName;
      el('registrationFormCard').classList.add('hidden');
      el('closedRegistrationsMessage').textContent = cfg.inscricoes.mensagemEncerramento;
      el('closedRegistrationsCard').classList.remove('hidden');
    } else {
      el('heroStatusDot').className = 'w-2.5 h-2.5 rounded-full bg-emerald-400';
      el('heroCycleBadge').textContent = 'Pré-Inscrições Abertas • ' + deptName;
      el('closedRegistrationsCard').classList.add('hidden');
      if (!state.lastConfirmedRegistration) {
        el('registrationFormCard').classList.remove('hidden');
      }
    }
  }

  function renderLeadership(cfg) {
    var grid = el('leadershipGrid');
    if (!grid) return;
    grid.innerHTML = '';
    var list = (cfg.instituicao && cfg.instituicao.direccao) || [];
    list.forEach(function (member) {
      var card = document.createElement('div');
      card.className = 'bg-white rounded-xl border border-slate-200 p-4 shadow-sm';
      var org = document.createElement('p');
      org.className = 'text-[11px] font-bold uppercase tracking-wider text-gold-600';
      org.textContent = member.orgao || 'Direcção';
      var name = document.createElement('p');
      name.className = 'font-bold text-navy-900 text-sm sm:text-base mt-1';
      name.textContent = member.nome;
      var role = document.createElement('p');
      role.className = 'text-xs text-slate-600 mt-0.5';
      role.textContent = member.cargo;
      card.appendChild(org);
      card.appendChild(name);
      card.appendChild(role);
      grid.appendChild(card);
    });
  }

  function renderCourses(cfg) {
    var grid = el('coursesGrid');
    var select = el('curso');
    if (!grid || !select) return;

    grid.innerHTML = '';
    var currentVal = select.value;
    select.innerHTML = '<option value="">Seleccione o nível...</option>';

    (cfg.cursos || []).forEach(function (curso) {
      var opt = document.createElement('option');
      opt.value = curso.nome;
      opt.textContent = curso.nome + (curso.taxaInscricao ? ' (Inscrição: ' + curso.taxaInscricao + ')' : '');
      select.appendChild(opt);

      var card = document.createElement('article');
      card.className = 'h-full bg-white rounded-2xl border-2 border-slate-200/90 hover:border-gold-500 p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all flex flex-col';

      var headRow = document.createElement('div');
      headRow.className = 'flex items-center justify-between gap-2';
      var cat = document.createElement('span');
      cat.className = 'inline-flex items-center px-3 py-1 rounded-full bg-gold-50 text-gold-600 border border-gold-100 text-xs font-bold whitespace-nowrap';
      cat.textContent = curso.categoria || 'Formação Modular';
      var reqBadge = document.createElement('span');
      reqBadge.className = 'inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold whitespace-nowrap';
      reqBadge.textContent = 'Requisito: ' + (curso.requisito || 'Consultar');
      headRow.appendChild(cat);
      headRow.appendChild(reqBadge);

      var title = document.createElement('h3');
      title.className = 'font-institutional text-2xl font-bold text-navy-900 mt-4';
      title.textContent = curso.nome;

      var desc = document.createElement('p');
      desc.className = 'text-sm text-slate-600 leading-relaxed mt-3 md:min-h-[4.25rem]';
      desc.textContent = curso.resumo || '';

      // Caixa de Taxas e Durações alinhada na base da área de conteúdo
      var specs = document.createElement('div');
      specs.className = 'mt-auto pt-4';
      var specsInner = document.createElement('div');
      specsInner.className = 'rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-xs sm:text-sm';

      var feeRow = document.createElement('div');
      feeRow.className = 'grid grid-cols-2 gap-3 pb-2.5 border-b border-slate-200';

      var inscBox = document.createElement('div');
      var inscLbl = document.createElement('p');
      inscLbl.className = 'text-[11px] uppercase font-bold text-slate-500';
      inscLbl.textContent = 'Taxa de Inscrição';
      var inscVal = document.createElement('p');
      inscVal.className = 'text-lg font-extrabold text-navy-900';
      inscVal.textContent = curso.taxaInscricao || '—';
      inscBox.appendChild(inscLbl);
      inscBox.appendChild(inscVal);

      var mensBox = document.createElement('div');
      var mensLbl = document.createElement('p');
      mensLbl.className = 'text-[11px] uppercase font-bold text-slate-500';
      mensLbl.textContent = 'Mensalidade';
      var mensVal = document.createElement('p');
      mensVal.className = 'text-lg font-extrabold text-gold-600';
      mensVal.textContent = (curso.mensalidade || '—') + '/mês';
      mensBox.appendChild(mensLbl);
      mensBox.appendChild(mensVal);

      feeRow.appendChild(inscBox);
      feeRow.appendChild(mensBox);

      var durLine = document.createElement('p');
      durLine.className = 'text-xs text-slate-700';
      durLine.textContent = '• Duração: ' + (curso.duracaoResumo || 'Conforme turno');

      var modLine = document.createElement('p');
      modLine.className = 'text-xs text-slate-700';
      modLine.textContent = '• Regime: ' + (curso.tipoEnsino || 'Modular (1 disciplina por mês)');

      specsInner.appendChild(feeRow);
      specsInner.appendChild(durLine);
      specsInner.appendChild(modLine);
      specs.appendChild(specsInner);

      var bottom = document.createElement('div');
      bottom.className = 'pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3';

      var currBtn = document.createElement('button');
      currBtn.type = 'button';
      currBtn.className = 'text-xs font-bold text-slate-600 hover:text-navy-900 underline';
      currBtn.textContent = 'Ver disciplinas';
      currBtn.addEventListener('click', function () {
        if (curso.id) {
          state.activeCurriculumId = curso.id;
          renderCurriculum(state.config);
        }
        var cSec = el('curriculo');
        if (cSec) cSec.scrollIntoView({ behavior: 'smooth' });
      });

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap';
      btn.textContent = 'Pré-Inscrever no ' + curso.nome + ' →';
      btn.addEventListener('click', function () {
        select.value = curso.nome;
        clearFieldError('curso');
        updateSelectedPlanSummary();
        var formSec = el('inscricao');
        if (formSec) formSec.scrollIntoView({ behavior: 'smooth' });
      });

      bottom.appendChild(currBtn);
      bottom.appendChild(btn);

      card.appendChild(headRow);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(specs);
      card.appendChild(bottom);
      grid.appendChild(card);
    });

    if (currentVal) select.value = currentVal;
  }

  function renderCurriculum(cfg) {
    var wrap = el('curriculumContainer');
    if (!wrap) return;
    wrap.innerHTML = '';

    var defaultCourses = window.IADEMO.Config.DEFAULT_PUBLIC_CONFIG.cursos;
    var allCourses = (cfg.cursos && cfg.cursos[0] && cfg.cursos[0].curriculo && cfg.cursos[0].curriculo.length > 0)
      ? cfg.cursos
      : defaultCourses;

    var selectedCourse = allCourses.find(function (c) { return c.id === state.activeCurriculumId; }) || allCourses[0];

    // Actualizar estado visual dos botões de aba
    document.querySelectorAll('.curr-tab-btn').forEach(function (btn) {
      var active = btn.dataset.courseId === selectedCourse.id;
      btn.className = active
        ? 'curr-tab-btn px-5 py-2.5 rounded-xl bg-navy-900 text-white font-bold text-sm shadow transition-all'
        : 'curr-tab-btn px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-sm border border-slate-200 transition-all';
    });

    var years = selectedCourse.curriculo || [];
    wrap.className = years.length === 2
      ? 'grid md:grid-cols-2 gap-6 max-w-4xl mx-auto'
      : 'grid md:grid-cols-2 lg:grid-cols-3 gap-6';

    years.forEach(function (yr) {
      var card = document.createElement('div');
      card.className = 'bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm';

      var header = document.createElement('div');
      header.className = 'bg-navy-900 text-white px-5 py-3.5 border-b-2 border-gold-500 flex items-center justify-between';
      var hTitle = document.createElement('h3');
      hTitle.className = 'font-bold text-sm';
      hTitle.textContent = selectedCourse.nome + ' • ' + yr.ano;
      header.appendChild(hTitle);

      var list = document.createElement('div');
      list.className = 'divide-y divide-slate-200/70 text-xs';

      (yr.modulos || []).forEach(function (m) {
        var row = document.createElement('div');
        var isBreak = m.tipo === 'ferias';
        var isGrad = m.tipo === 'graduacao';
        row.className = 'px-4 py-2.5 grid grid-cols-[4.8rem_1fr_auto] items-center gap-2 ' +
          (isBreak ? 'bg-slate-100/80 text-slate-400 italic' : (isGrad ? 'bg-gold-50 font-bold text-navy-900' : 'bg-white text-slate-800'));

        var monthSpan = document.createElement('span');
        monthSpan.className = 'font-bold text-navy-900 truncate ' + (isBreak ? '!text-slate-400' : '');
        monthSpan.textContent = m.periodo;

        var subjSpan = document.createElement('span');
        subjSpan.className = 'leading-snug';
        subjSpan.textContent = m.disciplina;

        var durBadge = document.createElement('span');
        durBadge.className = 'text-[11px] font-medium text-slate-500 whitespace-nowrap text-right';
        durBadge.textContent = m.duracao;

        row.appendChild(monthSpan);
        row.appendChild(subjSpan);
        row.appendChild(durBadge);
        list.appendChild(row);
      });

      card.appendChild(header);
      card.appendChild(list);
      wrap.appendChild(card);
    });
  }

  function renderClasses(cfg) {
    var select = el('classe');
    if (!select) return;
    var currentVal = select.value;
    select.innerHTML = '<option value="">Seleccione a sua habilitação...</option>';

    (cfg.classes || []).forEach(function (cl) {
      var opt = document.createElement('option');
      opt.value = cl;
      opt.textContent = cl;
      select.appendChild(opt);
    });

    if (currentVal) select.value = currentVal;
  }

  function renderSchedules(cfg) {
    var showcase = el('schedulesShowcase');
    var cardsWrap = el('scheduleCardsContainer');
    var hiddenInput = el('horario');
    if (!cardsWrap || !hiddenInput) return;

    if (showcase) showcase.innerHTML = '';
    cardsWrap.innerHTML = '';

    (cfg.horarios || []).forEach(function (h, idx) {
      var turnoTagText = h.turnoLabel || ('Turno ' + String.fromCharCode(65 + idx));
      if (showcase) {
        var infoCard = document.createElement('div');
        infoCard.className = 'h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 flex items-center gap-4 shadow-sm';
        var badge = document.createElement('div');
        badge.className = 'px-3.5 py-2.5 rounded-xl bg-navy-900 text-gold-400 font-extrabold flex items-center justify-center shrink-0 text-xs uppercase tracking-wider whitespace-nowrap shadow-sm';
        badge.textContent = turnoTagText;
        var txtWrap = document.createElement('div');
        txtWrap.className = 'min-w-0';
        var hTitle = document.createElement('h3');
        hTitle.className = 'font-bold text-lg text-navy-900 leading-tight';
        hTitle.textContent = h.titulo;
        var hPeriod = document.createElement('p');
        hPeriod.className = 'text-gold-600 font-bold text-sm mt-0.5';
        hPeriod.textContent = h.periodo;
        var hDet = document.createElement('p');
        hDet.className = 'text-slate-600 text-xs sm:text-sm mt-1 font-medium';
        hDet.textContent = h.detalhe || '';
        txtWrap.appendChild(hTitle);
        txtWrap.appendChild(hPeriod);
        txtWrap.appendChild(hDet);
        infoCard.appendChild(badge);
        infoCard.appendChild(txtWrap);
        showcase.appendChild(infoCard);
      }

      var cardBtn = document.createElement('div');
      cardBtn.setAttribute('role', 'radio');
      cardBtn.setAttribute('aria-checked', hiddenInput.value === h.valor ? 'true' : 'false');
      cardBtn.setAttribute('tabindex', '0');
      cardBtn.dataset.scheduleValue = h.valor;
      cardBtn.className = 'h-full selectable-card rounded-xl border-2 border-slate-200 bg-slate-50/60 p-4 flex items-start justify-between gap-3' +
        (hiddenInput.value === h.valor ? ' is-selected' : '');

      var left = document.createElement('div');
      var optTag = document.createElement('span');
      optTag.className = 'inline-block px-2 py-0.5 rounded-md bg-navy-900 text-gold-400 text-[11px] font-extrabold uppercase tracking-wider';
      optTag.textContent = turnoTagText;
      var cTitle = document.createElement('p');
      cTitle.className = 'font-bold text-navy-900 text-base mt-1.5';
      cTitle.textContent = h.titulo;
      var cTime = document.createElement('p');
      cTime.className = 'text-sm text-slate-700 font-semibold mt-0.5';
      cTime.textContent = h.periodo;
      var cSub = document.createElement('p');
      cSub.className = 'text-[11px] text-slate-500 mt-1 font-medium';
      cSub.textContent = h.detalhe || '';
      left.appendChild(optTag);
      left.appendChild(cTitle);
      left.appendChild(cTime);
      left.appendChild(cSub);

      var indicator = document.createElement('span');
      indicator.className = 'schedule-check w-6 h-6 rounded-full border-2 border-slate-300 flex items-center justify-center text-xs font-bold shrink-0 mt-1';
      indicator.textContent = hiddenInput.value === h.valor ? '✓' : '';

      cardBtn.appendChild(left);
      cardBtn.appendChild(indicator);

      function selectThisSchedule() {
        hiddenInput.value = h.valor;
        Array.prototype.forEach.call(cardsWrap.children, function (sibling) {
          var active = sibling.dataset.scheduleValue === h.valor;
          sibling.classList.toggle('is-selected', active);
          sibling.setAttribute('aria-checked', active ? 'true' : 'false');
          var chk = sibling.querySelector('.schedule-check');
          if (chk) {
            chk.textContent = active ? '✓' : '';
            chk.className = active
              ? 'schedule-check w-6 h-6 rounded-full bg-gold-500 border-2 border-gold-500 text-navy-950 flex items-center justify-center text-xs font-bold shrink-0 mt-1'
              : 'schedule-check w-6 h-6 rounded-full border-2 border-slate-300 flex items-center justify-center text-xs font-bold shrink-0 mt-1';
          }
        });
        clearFieldError('horario');
        updateSelectedPlanSummary();
      }

      cardBtn.addEventListener('click', selectThisSchedule);
      cardBtn.addEventListener('keydown', function (ev) {
        if (ev.key === ' ' || ev.key === 'Enter') {
          ev.preventDefault();
          selectThisSchedule();
        }
      });

      cardsWrap.appendChild(cardBtn);
    });
  }

  function updateSelectedPlanSummary() {
    var box = el('selectedPlanSummary');
    if (!box) return;
    var cursoVal = el('curso') ? el('curso').value : '';
    var horarioVal = el('horario') ? el('horario').value : '';

    if (!cursoVal) {
      box.classList.add('hidden');
      return;
    }

    var meta = window.IADEMO.Config.resolveCourseAcademicMeta(cursoVal, horarioVal, state.config);
    el('sumRequisito').textContent = meta.requisito;
    el('sumDuracao').textContent = meta.duracao;
    el('sumTaxaInscricao').textContent = meta.taxaInscricao;
    el('sumMensalidade').textContent = meta.mensalidade + '/mês';
    box.classList.remove('hidden');
  }

  function renderFaq(cfg) {
    var wrap = el('faqContainer');
    if (!wrap) return;
    wrap.innerHTML = '';

    (cfg.perguntasFrequentes || []).forEach(function (item) {
      var details = document.createElement('details');
      details.className = 'group bg-slate-50 border border-slate-200 rounded-xl p-5 open:bg-white open:shadow-sm transition-all';

      var summary = document.createElement('summary');
      summary.className = 'font-bold text-navy-900 cursor-pointer list-none flex items-center justify-between gap-4 text-sm sm:text-base';
      var qSpan = document.createElement('span');
      qSpan.textContent = item.pergunta;
      var plus = document.createElement('span');
      plus.className = 'text-gold-600 font-extrabold text-xl group-open:rotate-45 transition-transform';
      plus.textContent = '+';
      summary.appendChild(qSpan);
      summary.appendChild(plus);

      var ans = document.createElement('p');
      ans.className = 'mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed';
      ans.textContent = item.resposta;

      details.appendChild(summary);
      details.appendChild(ans);
      wrap.appendChild(details);
    });
  }

  function showFieldError(field, msg) {
    var errEl = el('err-' + field);
    var inputEl = el(field);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
    if (inputEl && inputEl.type !== 'hidden' && inputEl.type !== 'checkbox') {
      inputEl.classList.add('field-error');
    }
  }

  function clearFieldError(field) {
    var errEl = el('err-' + field);
    var inputEl = el(field);
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
    if (inputEl) {
      inputEl.classList.remove('field-error');
    }
  }

  function clearAllErrors() {
    ['nomeCompleto', 'sexo', 'idade', 'classe', 'telefone', 'email', 'curso', 'horario', 'consentimento'].forEach(clearFieldError);
    var alertBox = el('formGlobalAlert');
    if (alertBox) {
      alertBox.textContent = '';
      alertBox.classList.add('hidden');
    }
  }

  function setSubmittingUI(busy) {
    var btn = el('submitBtn');
    var spinner = el('submitBtnSpinner');
    var txt = el('submitBtnText');
    if (!btn) return;
    btn.disabled = busy;
    if (spinner) spinner.classList.toggle('hidden', !busy);
    if (txt) txt.textContent = busy ? 'A REGISTAR PRÉ-INSCRIÇÃO...' : 'CONFIRMAR PRÉ-INSCRIÇÃO';
  }

  function collectFormData() {
    return {
      nomeCompleto: el('nomeCompleto').value,
      sexo: el('sexo').value,
      idade: el('idade').value,
      classe: el('classe').value,
      telefone: el('telefone').value,
      email: el('email').value,
      curso: el('curso').value,
      horario: el('horario').value,
      consentimento: el('consentimento').checked,
      website_url: el('website_url').value
    };
  }

  function presentSuccessScreen(regData) {
    state.lastConfirmedRegistration = regData;
    var meta = window.IADEMO.Config.resolveCourseAcademicMeta(regData.curso, regData.horario, state.config);

    el('resIdInscricao').textContent = regData.idInscricao;
    el('resDataHora').textContent = 'Registado em: ' + (regData.dataInscricao || new Date().toLocaleString('pt-PT'));
    el('resNome').textContent = regData.nomeCompleto;
    var contacts = [];
    if (regData.telefone) contacts.push(window.IADEMO.Validators.formatMozPhoneDisplay(regData.telefone));
    if (regData.email) contacts.push(regData.email);
    el('resContacto').textContent = contacts.join(' • ') || '—';
    el('resCurso').textContent = regData.curso + ' (' + meta.duracao + ')';
    el('resHorario').textContent = regData.horario;
    el('resTaxas').textContent = 'Inscrição: ' + meta.taxaInscricao + '  •  Mensalidade: ' + meta.mensalidade + '/mês';

    var emailNotice = el('resEmailNotice');
    if (regData.email) {
      if (regData.estadoEmail === 'ENVIADO') {
        emailNotice.textContent = 'Enviámos também uma cópia deste recibo oficial para o email ' + regData.email + '.';
      } else {
        emailNotice.textContent = 'A sua inscrição está segura e registada. Descarregue ou imprima abaixo o seu recibo oficial em PDF.';
      }
      emailNotice.classList.remove('hidden');
    } else {
      emailNotice.classList.add('hidden');
    }

    var inst = state.config.instituicao || {};
    var waConfirmUrl = window.IADEMO.WhatsApp.buildPostRegistrationToSecretariatLink(
      regData,
      inst.whatsappSecretaria,
      inst.sigla
    );
    el('sendWhatsappConfirmBtn').href = waConfirmUrl;

    el('registrationFormCard').classList.add('hidden');
    el('successCard').classList.remove('hidden');
    el('inscricao').scrollIntoView({ behavior: 'smooth' });

    try {
      window.IADEMO.PdfManager.downloadReceipt(regData, state.config);
    } catch (pdfErr) {
      console.warn('Download automático do PDF requer clique manual:', pdfErr);
    }
  }

  function bindEvents() {
    var menuBtn = el('mobileMenuBtn');
    var mobileMenu = el('mobileMenu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', function () {
        var hidden = mobileMenu.classList.toggle('hidden');
        menuBtn.setAttribute('aria-expanded', hidden ? 'false' : 'true');
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.add('hidden');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Abas do Currículo
    document.querySelectorAll('.curr-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeCurriculumId = btn.dataset.courseId;
        renderCurriculum(state.config);
      });
    });

    ['nomeCompleto', 'sexo', 'idade', 'classe', 'telefone', 'email', 'curso', 'consentimento'].forEach(function (f) {
      var input = el(f);
      if (!input) return;
      input.addEventListener('input', function () { clearFieldError(f); });
      input.addEventListener('change', function () {
        clearFieldError(f);
        if (f === 'curso' || f === 'classe') {
          clearFieldError('curso');
          updateSelectedPlanSummary();
        }
      });
    });

    // Se o autopreenchimento do browser colocar +258 dentro do input (visto que já existe o prefixo +258 à esquerda), limpar visualmente os 9 dígitos nacionais
    var telInput = el('telefone');
    if (telInput) {
      telInput.addEventListener('blur', function () {
        var norm = window.IADEMO.Validators.normalizeMozPhone(telInput.value);
        if (norm) {
          var local = norm.slice(4);
          telInput.value = local.slice(0, 2) + ' ' + local.slice(2, 5) + ' ' + local.slice(5);
        }
      });
    }

    var form = el('registrationForm');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        clearAllErrors();

        var draft = collectFormData();
        var check = window.IADEMO.RegistrationController.validateDraft(draft, state.config);
        if (!check.valid) {
          Object.keys(check.errors).forEach(function (key) {
            if (key !== 'contacto') showFieldError(key, check.errors[key]);
          });
          var globalBox = el('formGlobalAlert');
          globalBox.textContent = check.firstError;
          globalBox.classList.remove('hidden');

          var firstFieldKey = Object.keys(check.errors)[0];
          var focusTarget = el(firstFieldKey === 'contacto' ? 'telefone' : firstFieldKey);
          if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
          return;
        }

        setSubmittingUI(true);
        window.IADEMO.RegistrationController.submit(draft, state.config)
          .then(function (res) {
            setSubmittingUI(false);
            if (!res || !res.ok) {
              if (res && res.errors) {
                Object.keys(res.errors).forEach(function (k) {
                  if (k !== 'contacto') showFieldError(k, res.errors[k]);
                });
              }
              var alertBox = el('formGlobalAlert');
              alertBox.textContent = (res && res.message) || 'Não foi possível concluir a inscrição.';
              alertBox.classList.remove('hidden');
              alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
              return;
            }
            presentSuccessScreen(res.data);
          });
      });
    }

    el('downloadPdfAgainBtn').addEventListener('click', function () {
      if (state.lastConfirmedRegistration) {
        window.IADEMO.PdfManager.downloadReceipt(state.lastConfirmedRegistration, state.config);
      }
    });

    el('printReceiptBtn').addEventListener('click', function () {
      if (state.lastConfirmedRegistration) {
        window.IADEMO.PdfManager.printReceipt(state.lastConfirmedRegistration, state.config);
      }
    });

    el('newRegistrationBtn').addEventListener('click', function () {
      state.lastConfirmedRegistration = null;
      el('registrationForm').reset();
      el('horario').value = '';
      renderSchedules(state.config);
      updateSelectedPlanSummary();
      clearAllErrors();
      el('successCard').classList.add('hidden');
      el('registrationFormCard').classList.remove('hidden');
      el('inscricao').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function renderAll() {
    renderInstitutionalTexts(state.config);
    renderLeadership(state.config);
    renderCourses(state.config);
    renderCurriculum(state.config);
    renderClasses(state.config);
    renderSchedules(state.config);
    renderFaq(state.config);
    updateSelectedPlanSummary();
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyEmbeddedLogos();
    updateAdminLinkForGas();
    renderAll();
    bindEvents();

    window.IADEMO.RegistrationController.loadPublicConfiguration().then(function (result) {
      if (result && result.config) {
        state.config = result.config;
        renderAll();
      }
    });
  });
})();
