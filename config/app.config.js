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
      atendimentoHorario: '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00) | Sábados (08h00 – 12h00)',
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
      mensagemEncerramento: 'As inscrições para a Escola Bíblica Salvação de Cristo (IADEMO) encontram-se encerradas no momento. Para informações sobre a abertura do próximo ciclo, contacte a Secretaria Geral pelo WhatsApp +258 84 360 8914.',
      permitirMultiplosHorarios: false,
      textoConfirmacaoRodape: [
        'A sua inscrição na Escola Bíblica Salvação de Cristo foi registada com sucesso.',
        'A regularização da taxa regulamentar de inscrição e confirmação de turma decorre junto da Secretaria Geral.',
        'Conserve este comprovativo digital ou impresso para apresentação sempre que solicitado.'
      ]
    },

    cursos: [
      {
        id: 'ensino-basico',
        nome: 'Ensino Básico',
        categoria: 'Nível 01 • Formação Modular',
        requisito: 'Até 9.ª Classe',
        tipoEnsino: 'Modular (1 módulo de 30 dias por mês)',
        taxaInscricao: '200,00 MT',
        taxaInscricaoValor: 200,
        mensalidade: '100,00 MT',
        mensalidadeValor: 100,
        duracaoResumo: '3 Anos (2.ª, 4.ª e 6.ª Feiras) • 4 Anos (Sábados)',
        duracaoPorHorario: {
          '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)': '3 Anos',
          'Sábados (08h00 – 12h00)': '4 Anos'
        },
        resumo: 'Formação bíblica e doutrinária completa em regime modular mensal (27 disciplinas distribuídas de Fevereiro a Outubro, com férias em Julho/Dezembro e graduação em Novembro).',
        nivelRecomendado: 'Requisito: Até 9.ª Classe',
        curriculo: [
          {
            ano: '1.º Ano (2027)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Bibliologia', duracao: '30 dias' },
              { ord: 2, periodo: 'Março', disciplina: 'Doutrina do Pecado / Conversão e Salvação', duracao: '30 dias' },
              { ord: 3, periodo: 'Abril', disciplina: 'Panorama do A.T.', duracao: '30 dias' },
              { ord: 4, periodo: 'Maio', disciplina: 'Panorama do N.T.', duracao: '30 dias' },
              { ord: 5, periodo: 'Junho', disciplina: 'Regras de Interpretação Bíblica', duracao: '30 dias' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Epístolas Gerais', duracao: '30 dias' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Infância e Viagens de Paulo', duracao: '30 dias' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Família Cristã', duracao: '30 dias' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: '01 dia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' }
            ]
          },
          {
            ano: '2.º Ano (2028)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Cartas Paulinas', duracao: '30 dias' },
              { ord: 2, periodo: 'Março', disciplina: 'Doutrina do Espírito Santo', duracao: '30 dias' },
              { ord: 3, periodo: 'Abril', disciplina: 'Origem dos Anjos', duracao: '30 dias' },
              { ord: 4, periodo: 'Maio', disciplina: 'História da Igreja', duracao: '30 dias' },
              { ord: 5, periodo: 'Junho', disciplina: 'Jornada do Povo de Israel', duracao: '30 dias' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Evangelismo Pessoal', duracao: '30 dias' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Pedagogia e Técnicas do Ensino', duracao: '30 dias' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Épocas', duracao: '30 dias' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: '01 dia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' }
            ]
          },
          {
            ano: '3.º Ano (2029)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Homilética', duracao: '30 dias' },
              { ord: 2, periodo: 'Março', disciplina: 'Retorno', duracao: '30 dias' },
              { ord: 3, periodo: 'Abril', disciplina: 'Tipologia e Festas Solenes', duracao: '30 dias' },
              { ord: 4, periodo: 'Maio', disciplina: 'Daniel e Apocalipse', duracao: '30 dias' },
              { ord: 5, periodo: 'Junho', disciplina: 'Epístolas Pastorais', duracao: '30 dias' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Heresiologia', duracao: '30 dias' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Vida e Ministério de Jesus', duracao: '30 dias' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Princípios de Liderança', duracao: '30 dias' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: '01 dia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' }
            ]
          }
        ]
      },
      {
        id: 'ensino-medio',
        nome: 'Ensino Médio',
        categoria: 'Nível 02 • Aprofundamento Teológico',
        requisito: '9.ª Classe concluída (ou superior)',
        tipoEnsino: 'Modular (1 módulo de 30 dias por mês)',
        taxaInscricao: '400,00 MT',
        taxaInscricaoValor: 400,
        mensalidade: '300,00 MT',
        mensalidadeValor: 300,
        duracaoResumo: '2 Anos (2.ª, 4.ª e 6.ª Feiras) • 3 Anos (Sábados)',
        duracaoPorHorario: {
          '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)': '2 Anos',
          'Sábados (08h00 – 12h00)': '3 Anos'
        },
        resumo: 'Aprofundamento em Teologia Bíblica do A.T. e N.T., Hermenêutica, Missiologia, Homilética, Liderança e Escatologia em regime modular mensal (18 disciplinas nucleares).',
        nivelRecomendado: 'Requisito mínimo: 9.ª Classe',
        curriculo: [
          {
            ano: '1.º Ano (2027)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'Introdução à Bíblia', duracao: '30 dias' },
              { ord: 2, periodo: 'Março', disciplina: 'Doutrina do Pecado', duracao: '30 dias' },
              { ord: 3, periodo: 'Abril', disciplina: 'Teologia Bíblica do A. Testamento', duracao: '30 dias' },
              { ord: 4, periodo: 'Maio', disciplina: 'Teologia Bíblica do N. Testamento', duracao: '30 dias' },
              { ord: 5, periodo: 'Junho', disciplina: 'Hermenêutica', duracao: '30 dias' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Elementos da Pedagogia', duracao: '30 dias' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Homilética', duracao: '30 dias' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Formação Espiritual', duracao: '30 dias' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: '01 dia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' }
            ]
          },
          {
            ano: '2.º Ano (2028)',
            modulos: [
              { ord: 1, periodo: 'Fevereiro', disciplina: 'História da Igreja', duracao: '30 dias' },
              { ord: 2, periodo: 'Março', disciplina: 'Teologia de Missões', duracao: '30 dias' },
              { ord: 3, periodo: 'Abril', disciplina: 'Teologia de Missões 2', duracao: '30 dias' },
              { ord: 4, periodo: 'Maio', disciplina: 'Família Cristã', duracao: '30 dias' },
              { ord: 5, periodo: 'Junho', disciplina: 'História de Israel', duracao: '30 dias' },
              { ord: 6, periodo: 'Julho', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' },
              { ord: 7, periodo: 'Agosto', disciplina: 'Cartas Pastorais e Liderança', duracao: '30 dias' },
              { ord: 8, periodo: 'Setembro', disciplina: 'Heresiologia', duracao: '30 dias' },
              { ord: 9, periodo: 'Outubro', disciplina: 'Escatologia', duracao: '30 dias' },
              { ord: 10, periodo: 'Novembro', disciplina: 'Graduações', duracao: '01 dia', tipo: 'graduacao' },
              { ord: 11, periodo: 'Dezembro', disciplina: 'Férias', duracao: '30 dias', tipo: 'ferias' }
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
        codigo: 'OPCAO_A',
        titulo: '2.ª, 4.ª e 6.ª Feiras',
        periodo: '18h00 – 20h00',
        detalhe: 'Duração: Ensino Básico (3 Anos) • Ensino Médio (2 Anos)',
        valor: '2.ª, 4.ª e 6.ª Feiras (18h00 – 20h00)'
      },
      {
        codigo: 'OPCAO_B',
        titulo: 'Sábados',
        periodo: '08h00 – 12h00',
        detalhe: 'Duração: Ensino Básico (4 Anos) • Ensino Médio (3 Anos)',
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
        pergunta: 'Quais são os requisitos académicos para o Ensino Básico e para o Ensino Médio?',
        resposta: 'Para o Ensino Básico o requisito é até à 9.ª Classe. Para o Ensino Médio exige-se a 9.ª Classe concluída (ou nível académico superior).'
      },
      {
        pergunta: 'Quais são as taxas de inscrição, mensalidades e duração dos cursos?',
        resposta: 'No Ensino Básico: Inscrição de 200,00 MT e Mensalidade de 100,00 MT (duração de 3 Anos às 2.ª, 4.ª e 6.ª feiras das 18h00 às 20h00, ou 4 Anos aos sábados das 08h00 às 12h00). No Ensino Médio: Inscrição de 400,00 MT e Mensalidade de 300,00 MT (duração de 2 Anos durante a semana ou 3 Anos aos sábados).'
      },
      {
        pergunta: 'Como funciona o regime de ensino modular da Escola Bíblica Salvação de Cristo?',
        resposta: 'O ensino é 100% modular, com 1 módulo (disciplina) de 30 dias por mês entre Fevereiro e Outubro. Os meses de Julho e Dezembro são dedicados a férias escolares, realizando-se as graduações em Novembro.'
      },
      {
        pergunta: 'Preciso ter email para receber o meu comprovativo oficial?',
        resposta: 'Não é obrigatório ter email, desde que indique um número de telefone moçambicano válido (+258). O comprovativo oficial em PDF (assinado digitalmente pela Secretaria Geral) é descarregado na hora no seu ecrã e pode ser confirmado pelo WhatsApp +258 84 360 8914.'
      }
    ]
  };

  /**
   * Calcula metadados académicos e financeiros exactos para um Curso + Horário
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

    // Fallback por palavra-chave caso o nome tenha sido ligeiramente editado na folha CONFIGURACOES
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
        tipoEnsino: 'Modular (1 módulo por mês)',
        duracao: 'Conforme período seleccionado',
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
      tipoEnsino: found.tipoEnsino || 'Modular (1 módulo de 30 dias por mês)',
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
