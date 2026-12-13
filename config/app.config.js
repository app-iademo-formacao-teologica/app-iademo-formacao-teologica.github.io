/**
 * Camada CONFIG — Configurações Públicas Oficiais (Escola Bíblica Salvação de Cristo — IADEMO)
 * Fonte Oficial: PROPOSTA DA ESCOLA BÍBLICA SALVAÇÃO DE CRISTO DA IADEMO.docx
 * NOTA DE SEGURANÇA: Este ficheiro é público. NUNCA colocar aqui emails pessoais
 * do administrador, tokens, PINs ou IDs privados do Google Sheets/Drive.
 */
(function (root) {
  'use strict';

  var DEFAULT_PUBLIC_CONFIG = {
    // Endpoint oficial do Backend Google Apps Script Web App.
    // Em Google Apps Script usa automaticamente google.script.run; em localhost usa /api.
    apiEndpoint: 'https://script.google.com/macros/s/AKfycbwBEOxP598d60WBNfUJboOiRCeF-8ODLeXpIyAFz4NCTps2EKCW564Dt5yqB_Vipvv-zw/exec',

    instituicao: {
      sigla: 'IADEMO',
      nomeIgreja: 'IADEMO — Igreja Amor de Deus em Moçambique',
      departamento: 'Departamento de Formação e Estudos',
      escola: 'Escola Bíblica Salvação de Cristo',
      secretarioGeral: 'Lázar Muchanga',
      cargoSecretario: 'Secretário Geral da Escola',
      portalUrl: 'app-iademo-formacao-teologica.github.io',
      lema: 'Ensino bíblico modular, sistemático e fiel às Escrituras para edificação espiritual, doutrinária e ministerial na obra do Senhor.',
      anoReferencia: new Date().getFullYear(),
      anoLectivoInicio: 2027,
      whatsappSecretaria: '+258843608914',
      whatsappFormatado: '+258 84 360 8914',
      emailInstitucionalPublico: '',
      localizacao: 'Secretaria da Escola Bíblica Salvação de Cristo • Departamento de Formação e Estudos — IADEMO (Moçambique)',
      atendimentoHorario: 'Turno A: 2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00) | Turno B: Sábados (08h00 – 12h00)',
      direccao: [
        { cargo: 'Director Geral', nome: 'Anselmo Mandlate', orgao: 'Direcção da Escola' },
        { cargo: 'Director Adjunto', nome: 'Francisco Guluja', orgao: 'Direcção da Escola' },
        { cargo: 'Coordenador', nome: 'Henrique Mavinga', orgao: 'Direcção da Escola' },
        { cargo: 'Secretário Geral da Escola', nome: 'Lázar Muchanga', orgao: 'Direcção Administrativa' }
      ],
      estruturaApoio: [
        'Direcção Pedagógica',
        'Direcção Administrativa',
        'Centro de Recursos e Pesquisa'
      ]
    },

    inscricoes: {
      abertas: true,
      dataInicio: '',
      dataFim: '',
      avisoPreInscricao: 'Este formulário destina-se à pré-inscrição online. Ainda não é possível efectuar pagamentos a partir desta plataforma — os dias de pagamento dos cursos inscritos serão anunciados em Janeiro de 2027.',
      mensagemEncerramento: 'As pré-inscrições para a Escola Bíblica Salvação de Cristo (IADEMO) encontram-se encerradas no momento. Para informações sobre o próximo ciclo, contacte a Secretaria Geral pelo WhatsApp +258 84 360 8914.',
      permitirMultiplosHorarios: false,
      textoConfirmacaoRodape: [
        'A sua pré-inscrição na Escola Bíblica Salvação de Cristo foi registada com sucesso.',
        'Ainda não são efectuados pagamentos nesta plataforma; os dias de pagamento dos cursos inscritos serão anunciados em Janeiro de 2027.',
        'Conserve este comprovativo digital ou impresso para apresentação na Secretaria Geral sempre que solicitado.'
      ]
    },

    cursos: [
      {
        id: 'ensino-basico',
        nome: 'Ensino Básico',
        categoria: 'Nível 01 • Modular',
        requisito: 'Até 9.ª Classe',
        tipoEnsino: 'Modular (1 disciplina por mês)',
        taxaInscricao: '200,00 MT',
        taxaInscricaoValor: 200,
        mensalidade: '100,00 MT',
        mensalidadeValor: 100,
        duracaoResumo: '3 Anos (Turno A: 2.ª, 4.ª e 6.ª) • 4 Anos (Turno B: Sábados)',
        duracaoPorHorario: {
          '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)': '3 Anos',
          'Sábados (08h00 – 12h00)': '4 Anos'
        },
        resumo: 'Formação bíblica e doutrinária completa com 1 disciplina por mês (27 disciplinas de Fevereiro a Outubro, férias em Julho/Dezembro e graduação em Novembro).',
        nivelRecomendado: 'Requisito: Até 9.ª Classe',
        curriculo: [
          {
            ano: '1.º Ano (2027)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Bibliologia', duracao: 'Por mês' },
              { ord: 2, periodo: 'Março', disciplina: 'Doutrina do Pecado / Conversão e Salvação', duracao: 'Por mês' },
              { ord: 3, periodo: 'Abril', disciplina: 'Panorama do A.T.', duracao: 'Por mês' },
              { ord: 4, periodo: 'Maio', disciplina: 'Panorama do N.T.', duracao: 'Por mês' },
              { ord: 5, periodo: 'Junho', disciplina: 'Regras de Interpretação Bíblica', duracao: 'Por mês' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Epístolas Gerais', duracao: 'Por mês' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Infância e Viagens de Paulo', duracao: 'Por mês' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Família Cristã', duracao: 'Por mês' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: 'Cerimónia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' }
            ]
          },
          {
            ano: '2.º Ano (2028)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Cartas Paulinas', duracao: 'Por mês' },
              { ord: 2, periodo: 'Março', disciplina: 'Doutrina do Espírito Santo', duracao: 'Por mês' },
              { ord: 3, periodo: 'Abril', disciplina: 'Origem dos Anjos', duracao: 'Por mês' },
              { ord: 4, periodo: 'Maio', disciplina: 'História da Igreja', duracao: 'Por mês' },
              { ord: 5, periodo: 'Junho', disciplina: 'Jornada do Povo de Israel', duracao: 'Por mês' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Evangelismo Pessoal', duracao: 'Por mês' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Pedagogia e Técnicas do Ensino', duracao: 'Por mês' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Épocas', duracao: 'Por mês' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: 'Cerimónia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' }
            ]
          },
          {
            ano: '3.º Ano (2029)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Homilética', duracao: 'Por mês' },
              { ord: 2, periodo: 'Março', disciplina: 'Retorno', duracao: 'Por mês' },
              { ord: 3, periodo: 'Abril', disciplina: 'Tipologia e Festas Solenes', duracao: 'Por mês' },
              { ord: 4, periodo: 'Maio', disciplina: 'Daniel e Apocalipse', duracao: 'Por mês' },
              { ord: 5, periodo: 'Junho', disciplina: 'Epístolas Pastorais', duracao: 'Por mês' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Heresiologia', duracao: 'Por mês' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Vida e Ministério de Jesus', duracao: 'Por mês' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Princípios de Liderança', duracao: 'Por mês' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: 'Cerimónia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' }
            ]
          }
        ]
      },
      {
        id: 'ensino-medio',
        nome: 'Ensino Médio',
        categoria: 'Nível 02 • Modular',
        requisito: 'Mín. 9.ª Classe',
        tipoEnsino: 'Modular (1 disciplina por mês)',
        taxaInscricao: '400,00 MT',
        taxaInscricaoValor: 400,
        mensalidade: '300,00 MT',
        mensalidadeValor: 300,
        duracaoResumo: '2 Anos (Turno A: 2.ª, 4.ª e 6.ª) • 3 Anos (Turno B: Sábados)',
        duracaoPorHorario: {
          '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)': '2 Anos',
          'Sábados (08h00 – 12h00)': '3 Anos'
        },
        resumo: 'Aprofundamento em Teologia Bíblica, Hermenêutica, Missões, Homilética, Liderança e Escatologia com 1 disciplina por mês (18 disciplinas nucleares).',
        nivelRecomendado: 'Requisito: Mín. 9.ª Classe',
        curriculo: [
          {
            ano: '1.º Ano (2027)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Introdução à Bíblia', duracao: 'Por mês' },
              { ord: 2, periodo: 'Março', disciplina: 'Doutrina do Pecado', duracao: 'Por mês' },
              { ord: 3, periodo: 'Abril', disciplina: 'Teologia Bíblica do A. Testamento', duracao: 'Por mês' },
              { ord: 4, periodo: 'Maio', disciplina: 'Teologia Bíblica do N. Testamento', duracao: 'Por mês' },
              { ord: 5, periodo: 'Junho', disciplina: 'Hermenêutica', duracao: 'Por mês' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Elementos da Pedagogia', duracao: 'Por mês' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Homilética', duracao: 'Por mês' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Formação Espiritual', duracao: 'Por mês' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: 'Cerimónia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' }
            ]
          },
          {
            ano: '2.º Ano (2028)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'História da Igreja', duracao: 'Por mês' },
              { ord: 2, periodo: 'Março', disciplina: 'Teologia de Missões', duracao: 'Por mês' },
              { ord: 3, periodo: 'Abril', disciplina: 'Teologia de Missões 2', duracao: 'Por mês' },
              { ord: 4, periodo: 'Maio', disciplina: 'Família Cristã', duracao: 'Por mês' },
              { ord: 5, periodo: 'Junho', disciplina: 'História de Israel', duracao: 'Por mês' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Cartas Pastorais e Liderança', duracao: 'Por mês' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Heresiologia', duracao: 'Por mês' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Escatologia', duracao: 'Por mês' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: 'Cerimónia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: 'Férias', tipo: 'ferias' }
            ]
          }
        ]
      }
    ],

    classes: [
      'Até 8.ª Classe',
      '9.ª Classe',
      '10.ª a 12.ª Classe',
      'Ensino Técnico / Médio',
      'Ensino Superior',
      'Outro (Obreiro / Formação Eclesiástica)'
    ],

    horarios: [
      {
        codigo: 'TURNO_A',
        turnoLabel: 'Turno A',
        titulo: '2.ª, 4.ª e 6.ª Feiras',
        periodo: '18h00 – 20h00',
        detalhe: 'Básico: 3 Anos  •  Médio: 2 Anos',
        valor: '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)'
      },
      {
        codigo: 'TURNO_B',
        turnoLabel: 'Turno B',
        titulo: 'Sábados',
        periodo: '08h00 – 12h00',
        detalhe: 'Básico: 4 Anos  •  Médio: 3 Anos',
        valor: 'Sábados (08h00 – 12h00)'
      }
    ],

    estadosInscricao: [
      'INSCRIÇÃO REGISTADA',
      'EM ANÁLISE',
      'ADMITIDO',
      'LISTA DE ESPERA',
      'CANCELADO'
    ],

    perguntasFrequentes: [
      {
        pergunta: 'Como e quando é feito o pagamento da inscrição e das propinas?',
        resposta: 'Este formulário destina-se exclusivamente à pré-inscrição online — ainda não é possível efectuar pagamentos a partir desta plataforma. Em Janeiro de 2027 serão anunciados oficialmente os dias e locais/meios de pagamento dos cursos inscritos.'
      },
      {
        pergunta: 'Quais são os requisitos académicos para o Ensino Básico e para o Ensino Médio?',
        resposta: 'Para o Ensino Básico o requisito é até à 9.ª Classe. Para o Ensino Médio exige-se a 9.ª Classe concluída (ou nível académico superior).'
      },
      {
        pergunta: 'Quais são as taxas regulamentares e a duração em cada turno?',
        resposta: 'Ensino Básico: Inscrição de 200,00 MT e Mensalidade de 100,00 MT (3 Anos no Turno A: 2.ª, 4.ª e 6.ª das 18h00 às 20h00; ou 4 Anos no Turno B: Sábados das 08h00 às 12h00). Ensino Médio: Inscrição de 400,00 MT e Mensalidade de 300,00 MT (2 Anos no Turno A ou 3 Anos no Turno B).'
      },
      {
        pergunta: 'Como funciona o regime de ensino modular da Escola Bíblica Salvação de Cristo?',
        resposta: 'O ensino é modular, com 1 disciplina por mês entre Fevereiro e Outubro. Os meses de Julho e Dezembro são dedicados a férias escolares, realizando-se as graduações em Novembro.'
      }
    ]
  };

  /**
   * Calcula metadados académicos e financeiros exactos para um Curso + Turno
   */
  function resolveCourseAcademicMeta(cursoNome, horarioValor, customConfig) {
    var cfg = customConfig || DEFAULT_PUBLIC_CONFIG;
    var cursos = (cfg && cfg.cursos) || DEFAULT_PUBLIC_CONFIG.cursos;
    var found = null;
    var target = String(cursoNome || '').trim().toLowerCase();

    for (var i = 0; i < cursos.length; i++) {
      if (String(cursos[i].nome || '').trim().toLowerCase() === target) {
        found = cursos[i];
        break;
      }
    }

    if (!found) {
      if (target.indexOf('médio') !== -1 || target.indexOf('medio') !== -1) {
        found = DEFAULT_PUBLIC_CONFIG.cursos[1];
      } else if (target.indexOf('básico') !== -1 || target.indexOf('basico') !== -1) {
        found = DEFAULT_PUBLIC_CONFIG.cursos[0];
      }
    }

    if (!found) {
      return {
        curso: cursoNome || '—',
        requisito: 'Conforme regulamento escolar',
        tipoEnsino: 'Modular (1 disciplina por mês)',
        duracao: 'Conforme turno seleccionado',
        taxaInscricao: 'A confirmar na Secretaria',
        mensalidade: 'A confirmar na Secretaria'
      };
    }

    var hStr = String(horarioValor || '').trim();
    var duracao = found.duracaoResumo || '—';
    if (found.duracaoPorHorario && found.duracaoPorHorario[hStr]) {
      duracao = found.duracaoPorHorario[hStr];
    } else if (hStr.toLowerCase().indexOf('sábado') !== -1 || hStr.toLowerCase().indexOf('sabado') !== -1) {
      duracao = found.id === 'ensino-medio' ? '3 Anos' : '4 Anos';
    } else if (hStr) {
      duracao = found.id === 'ensino-medio' ? '2 Anos' : '3 Anos';
    }

    return {
      curso: found.nome,
      categoria: found.categoria || 'Formação Modular',
      requisito: found.requisito || '—',
      tipoEnsino: found.tipoEnsino || 'Modular (1 disciplina por mês)',
      duracao: duracao,
      taxaInscricao: found.taxaInscricao || '—',
      mensalidade: found.mensalidade || '—'
    };
  }

  root.IADEMO = root.IADEMO || {};
  root.IADEMO.Config = {
    DEFAULT_PUBLIC_CONFIG: DEFAULT_PUBLIC_CONFIG,
    resolveCourseAcademicMeta: resolveCourseAcademicMeta,
    cloneDefaultConfig: function () {
      return JSON.parse(JSON.stringify(DEFAULT_PUBLIC_CONFIG));
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = root.IADEMO.Config;
  }
})(typeof window !== 'undefined' ? window : globalThis);
