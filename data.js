// Dados operacionais realistas em PT-BR para FisioCore (Fisioterapia 1:1 + Estúdio de Pilates)

export const TODAY = '2026-12-10';
export const NOW_MIN = 10 * 60 + 15; // 10:15 BRT

export const APARELHOS = ['Reformer 1', 'Reformer 2', 'Cadillac', 'Chair'];

export const INITIAL_STATE = {
  role: 'fisioterapeuta', // gestor | fisioterapeuta | recepcao
  view: 'dashboard',      // dashboard | agenda | patients | clinical | finance | portal
  theme: 'light',
  agendaDate: TODAY,
  agendaFilter: 'todos',  // todos | fisioterapia | pilates
  agendaRange: 'dia',     // dia | semana
  agendaMine: false,
  selectedPatientId: 1,
  patientFilter: 'todos',
  financeTab: 'cobrancas', // cobrancas | pacotes | repasses
  ehrMode: 'soap',         // soap | pilates
  portalTab: 'horarios',   // horarios | pacote | orientacoes

  clinica: {
    razao: 'FisioCore Fisioterapia & Pilates Ltda',
    cnpj: '42.819.104/0001-22',
    endereco: 'Av. Barão de Tatuí, 840 — Sorocaba/SP',
    cidade: 'SOROCABA',
    chavePix: '42819104000122',
    responsavelTecnico: 'Dra. Camila Nogueira • CREFITO-3/184920-F',
    pilatesAntecedenciaH: 12,
    fisioAntecedenciaH: 12,
    creditoValidadeDias: 30
  },

  rooms: [
    { id: 'b1', nome: 'Box 1', sub: 'Dra. Camila Nogueira', kind: 'fisioterapia', profId: 1 },
    { id: 'b2', nome: 'Box 2', sub: 'Dr. Rafael Mendes', kind: 'fisioterapia', profId: 2 },
    { id: 'b3', nome: 'Box 3', sub: 'Dra. Larissa Prates', kind: 'fisioterapia', profId: 4 },
    { id: 'est', nome: 'Estúdio Pilates', sub: 'Reformer 1 e 2, Cadillac, Chair', kind: 'pilates', profId: 3 }
  ],

  professionals: [
    {
      id: 1,
      nome: 'Dra. Camila Nogueira',
      crefito: 'CREFITO-3/184920-F',
      sala: 'b1',
      especialidade: 'Ortopedia e Esportiva',
      modalidades: ['fisioterapia', 'pilates'],
      repasseFisio: '50% por sessão',
      repassePilates: 'R$ 32,00 / aluno presente',
      sessoesFisioMes: 54,
      alunosPilatesMes: 48,
      valorBaseFisio: 9720,
      valorRepasseFisio: 4860,
      valorRepassePilates: 1536,
      statusRepasse: 'Aberto'
    },
    {
      id: 2,
      nome: 'Dr. Rafael Mendes',
      crefito: 'CREFITO-3/219405-F',
      sala: 'b2',
      especialidade: 'Coluna e Pós-Operatório',
      modalidades: ['fisioterapia'],
      repasseFisio: '50% por sessão',
      repassePilates: '—',
      sessoesFisioMes: 48,
      alunosPilatesMes: 0,
      valorBaseFisio: 8640,
      valorRepasseFisio: 4320,
      valorRepassePilates: 0,
      statusRepasse: 'Aberto'
    },
    {
      id: 3,
      nome: 'Dra. Beatriz Alencar',
      crefito: 'CREFITO-3/241118-F',
      sala: 'est',
      especialidade: 'Pilates Clínico e Postural',
      modalidades: ['pilates', 'fisioterapia'],
      repasseFisio: '45% por sessão',
      repassePilates: 'R$ 38,00 / aluno presente',
      sessoesFisioMes: 14,
      alunosPilatesMes: 96,
      valorBaseFisio: 2520,
      valorRepasseFisio: 1134,
      valorRepassePilates: 3648,
      statusRepasse: 'Fechado'
    },
    {
      id: 4,
      nome: 'Dra. Larissa Prates',
      crefito: 'CREFITO-3/273911-F',
      sala: 'b3',
      especialidade: 'Esportiva e Ombro',
      modalidades: ['fisioterapia'],
      repasseFisio: '45% por sessão',
      repassePilates: '—',
      sessoesFisioMes: 36,
      alunosPilatesMes: 0,
      valorBaseFisio: 6480,
      valorRepasseFisio: 2916,
      valorRepassePilates: 0,
      statusRepasse: 'Aberto'
    }
  ],

  patients: [
    {
      id: 1,
      nome: 'Mariana Costa Ribeiro',
      idade: 34,
      cpf: '384.210.948-11',
      telefone: '(15) 99814-2201',
      modalidade: 'Híbrido',
      convenio: 'Particular (reembolso Bradesco)',
      profissional: 'Dra. Camila Nogueira',
      alergias: 'Hérnia discal L4-L5 — evitar flexão lombar com carga axial. Alergia a esparadrapo comum (usar micropore hipoalergênico).',
      queixa: 'Lombalgia irradiada para face posterior da coxa direita há 4 semanas após corrida de 10 km.',
      objetivo: 'Retornar à corrida 5 km sem dor (EVA 0/10) e ganhar controle lombo-pélvico no Reformer.',
      evaHistory: [
        { data: '19/11', eva: 7, adm: 95 },
        { data: '24/11', eva: 6, adm: 105 },
        { data: '28/11', eva: 4, adm: 112 },
        { data: '03/12', eva: 3, adm: 120 },
        { data: '08/12', eva: 2, adm: 125 }
      ],
      regioesDor: ['Lombar', 'Glúteo direito', 'Posterior coxa D'],
      admInicial: 'Flexão quadril D: 95° • Atual: 125° (+30°)',
      diagnostico: 'Disfunção lombo-pélvica associada a radiculopatia L5 leve (CID M51.1).',
      pacoteFisio: { nome: 'Pacote 10 sessões Ortopedia', usadas: 8, total: 10, validade: '28/01/2027' },
      planoPilates: { nome: 'Pilates Clínico 2x/semana', fixo: 'Ter/Qui 09:00', creditosReposicao: 1, expiraReposicao: '24/12/2026' },
      orientacoes: [
        'Ponte bipodal com respiração diafragmática: 3×12 repetições (1x ao dia)',
        'Bird-dog controlado sem rotação pélvica: 3×10 cada lado',
        'Evitar permanecer sentado por mais de 50 min seguidos sem pausa de 2 min'
      ],
      evolucoes: [
        {
          id: 101,
          data: '08/12/2026 08:00',
          tipo: 'Fisioterapia (SOAP)',
          profissional: 'Dra. Camila Nogueira',
          crefito: 'CREFITO-3/184920-F',
          evaPre: 3,
          evaPos: 1,
          procedimentos: ['Terapia manual', 'Mobilização neural', 'Cinesioterapia'],
          subjetivo: 'Relata melhora importante ao acordar; conseguiu caminhar 40 min sem irradiação.',
          objetivo: 'SLR negativo até 70°. Ganho de flexão de quadril para 125° sem compensação lombar.',
          avaliacao: 'Boa resposta à progressão de estabilidade de core; pronta para transição gradual ao Pilates.',
          plano: 'Manter ativação de transverso e iniciar ponte unilateral assistida na próxima sessão.',
          assinada: true,
          hash: 'SHA256:9f84a2c1e0b7',
          adendos: []
        },
        {
          id: 100,
          data: '03/12/2026 08:00',
          tipo: 'Fisioterapia (SOAP)',
          profissional: 'Dra. Camila Nogueira',
          crefito: 'CREFITO-3/184920-F',
          evaPre: 4,
          evaPos: 2,
          procedimentos: ['Liberação miofascial', 'Mobilização lombar'],
          subjetivo: 'Dor leve apenas ao final do expediente sentado.',
          objetivo: 'Redução de tensão em piriforme direito; ADM flexão 120°.',
          avaliacao: 'Evolução consistente, redução de 3 pontos na EVA desde a avaliação inicial.',
          plano: 'Progredir exercícios de estabilidade em cadeia fechada.',
          assinada: true,
          hash: 'SHA256:4c21b9d8a11f',
          adendos: [
            {
              data: '04/12/2026 09:12',
              autor: 'Dra. Camila Nogueira • CREFITO-3/184920-F',
              texto: 'Paciente enviou laudo de ressonância lombar confirmando abaulamento discreto L4-L5 sem extrusão.'
            }
          ]
        }
      ]
    },
    {
      id: 2,
      nome: 'Eduardo Henrique Duarte',
      idade: 46,
      cpf: '219.883.402-55',
      telefone: '(15) 99102-8840',
      modalidade: 'Fisioterapia',
      convenio: 'Particular',
      profissional: 'Dr. Rafael Mendes',
      alergias: 'Pós-operatório LCA joelho esquerdo (8ª semana) — respeitar limite de extensão ativa terminal sem carga livre.',
      queixa: 'Rigidez matinal em joelho esquerdo e fraqueza de quadríceps pós-reconstrução de LCA.',
      objetivo: 'Atingir 135° de flexão, marcha simétrica e iniciar fortalecimento excêntrico controlado.',
      evaHistory: [
        { data: '20/11', eva: 6, adm: 90 },
        { data: '27/11', eva: 5, adm: 102 },
        { data: '04/12', eva: 3, adm: 115 },
        { data: '09/12', eva: 2, adm: 122 }
      ],
      regioesDor: ['Joelho esquerdo'],
      admInicial: 'Flexão joelho E: 90° • Atual: 122° (+32°)',
      diagnostico: 'Pós-operatório tardio de reconstrução de LCA com déficit de quadríceps (CID S83.5).',
      pacoteFisio: { nome: 'Pacote 10 sessões Pós-Op', usadas: 9, total: 10, validade: '15/01/2027' },
      planoPilates: null,
      orientacoes: [
        'Gelo local por 15 min após treinos de carga',
        'Elevação da perna estendida 3×15 com contração isométrica de quadríceps'
      ],
      evolucoes: [
        {
          id: 102,
          data: '09/12/2026 10:00',
          tipo: 'Fisioterapia (SOAP)',
          profissional: 'Dr. Rafael Mendes',
          crefito: 'CREFITO-3/219405-F',
          evaPre: 2,
          evaPos: 2,
          procedimentos: ['Cinesioterapia', 'Eletroterapia'],
          subjetivo: 'Sem derrame articular; relata mais firmeza ao descer escadas.',
          objetivo: 'Extensão 0°, flexão ativa 122°. Mini-agachamento 0–45° estável.',
          avaliacao: 'Dentro do protocolo esperado para 8ª semana.',
          plano: 'Aumentar carga no leg press bilateral para 24 kg na próxima sessão.',
          assinada: true,
          hash: 'SHA256:7d10e4a5c90b',
          adendos: []
        }
      ]
    },
    {
      id: 3,
      nome: 'Fernanda Lemos Prado',
      idade: 52,
      cpf: '158.902.774-09',
      telefone: '(15) 99644-1129',
      modalidade: 'Pilates',
      convenio: 'Particular',
      profissional: 'Dra. Beatriz Alencar',
      alergias: 'Osteopenia leve em coluna torácica — priorizar extensão axial e evitar flexão extrema carregada.',
      queixa: 'Cervicalgia postural por trabalho em notebook e busca de fortalecimento global.',
      objetivo: 'Melhorar mobilidade torácica, postura escapular e força de membros inferiores.',
      evaHistory: [
        { data: '15/11', eva: 4, adm: 140 },
        { data: '01/12', eva: 2, adm: 155 },
        { data: '08/12', eva: 1, adm: 162 }
      ],
      regioesDor: ['Cervical', 'Ombro direito'],
      admInicial: 'Elevação ombro D: 140° • Atual: 162° (+22°)',
      diagnostico: 'Síndrome cruzada superior leve com hipomobilidade torácica.',
      pacoteFisio: null,
      planoPilates: { nome: 'Pilates 2x/semana', fixo: 'Ter/Qui 09:00', creditosReposicao: 2, expiraReposicao: '16/12/2026' },
      orientacoes: [
        'Alongamento peitoral na porta 2×30s ao final do expediente',
        'Mobilidade torácica em 4 apoios (gato-camelo suave) 2×10'
      ],
      evolucoes: []
    },
    {
      id: 4,
      nome: 'Lucas Vieira Sampaio',
      idade: 29,
      cpf: '412.665.009-33',
      telefone: '(15) 98831-5020',
      modalidade: 'Híbrido',
      convenio: 'Particular',
      profissional: 'Dra. Camila Nogueira',
      alergias: 'Nenhuma alergia ou restrição clínica registrada.',
      queixa: 'Tendinopatia patelar bilateral em atleta amador de futevôlei.',
      objetivo: 'Tolerar carga pliométrica na areia sem dor no tendão patelar.',
      evaHistory: [
        { data: '25/11', eva: 5, adm: 130 },
        { data: '05/12', eva: 3, adm: 135 }
      ],
      regioesDor: ['Joelho direito', 'Joelho esquerdo'],
      admInicial: 'Agachamento unipodal com dor 5/10 • Atual 2/10',
      diagnostico: 'Tendinopatia patelar insercional bilateral fase reativa (CID M76.5).',
      pacoteFisio: { nome: 'Pacote 10 sessões Esportiva', usadas: 4, total: 10, validade: '10/02/2027' },
      planoPilates: { nome: 'Pilates 1x/semana', fixo: 'Qui 18:00', creditosReposicao: 0, expiraReposicao: '—' },
      orientacoes: [
        'Isometria em cadeira extensora 60°: 5×45s pré-treino',
        'Reduzir volume de saltos em 30% por 14 dias'
      ],
      evolucoes: []
    },
    {
      id: 5,
      nome: 'Patrícia Gomes Neri',
      idade: 41,
      cpf: '301.448.120-84',
      telefone: '(15) 99710-3348',
      modalidade: 'Pilates',
      convenio: 'Particular',
      profissional: 'Dra. Beatriz Alencar',
      alergias: 'Condromalácia patelar grau II — controlar ângulo de flexão no Step Chair.',
      queixa: 'Desconforto anterior em joelhos ao subir escadas e busca por condicionamento.',
      objetivo: 'Fortalecer glúteo médio e vasto medial sem sobrecarga femoropatelar.',
      evaHistory: [{ data: '01/12', eva: 3, adm: 130 }, { data: '08/12', eva: 1, adm: 135 }],
      regioesDor: ['Joelho direito'],
      admInicial: 'ADM completa sem crepitação dolorosa',
      diagnostico: 'Síndrome da dor femoropatelar bilateral leve.',
      pacoteFisio: null,
      planoPilates: { nome: 'Pilates 2x/semana', fixo: 'Seg/Qua 18:00', creditosReposicao: 1, expiraReposicao: '13/12/2026' },
      orientacoes: ['Clamshell com miniband leve: 3×15 cada lado'],
      evolucoes: []
    },
    {
      id: 6,
      nome: 'Renato Silveira Campos',
      idade: 38,
      cpf: '277.119.830-42',
      telefone: '(15) 99240-6781',
      modalidade: 'Fisioterapia',
      convenio: 'Particular',
      profissional: 'Dra. Larissa Prates',
      alergias: 'Síndrome do impacto subacromial ombro D — evitar abdução acima de 90° com rotação interna.',
      queixa: 'Dor no ombro direito ao sacar no tênis e ao dormir sobre o lado direito.',
      objetivo: 'Reequilibrar manguito rotador e restaurar elevação indolor.',
      evaHistory: [{ data: '02/12', eva: 6, adm: 135 }, { data: '09/12', eva: 4, adm: 150 }],
      regioesDor: ['Ombro direito'],
      admInicial: 'Elevação ativa ombro D: 135° • Atual: 150°',
      diagnostico: 'Tendinopatia do supraespinhal direito (CID M75.1).',
      pacoteFisio: { nome: 'Pacote 10 sessões Ombro', usadas: 3, total: 10, validade: '25/02/2027' },
      planoPilates: null,
      orientacoes: ['Rotação externa com faixa elástica leve: 3×15'],
      evolucoes: []
    }
  ],

  // Agenda rica cobrindo Hoje (2026-12-10) + Semana (07/12 a 12/12)
  sessions: [
    // ---- HOJE: 2026-12-10 (Quinta) ----
    {
      id: 's1', data: '2026-12-10', horaInicio: '08:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Sessão Ortopedia 1:1', profId: 1, profissional: 'Dra. Camila Nogueira', salaId: 'b1', sala: 'Box 1',
      capacidade: 1, status: 'Concluída',
      participantes: [{ patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Pacote 8/10', presenca: 'Concluída' }],
      desmarcados: []
    },
    {
      id: 's2', data: '2026-12-10', horaInicio: '09:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Clínico', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Concluída',
      participantes: [
        { patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Reposição', presenca: 'Concluída' }
      ],
      desmarcados: [
        { patientId: 5, nome: 'Patrícia Gomes Neri', motivo: 'Compromisso de trabalho', gerouCredito: true, validadeCredito: '09/01/2027' }
      ]
    },
    {
      id: 's3', data: '2026-12-10', horaInicio: '10:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Pós-Op Joelho (LCA)', profId: 2, profissional: 'Dr. Rafael Mendes', salaId: 'b2', sala: 'Box 2',
      capacidade: 1, status: 'Em atendimento',
      participantes: [{ patientId: 2, nome: 'Eduardo Henrique Duarte', origem: 'Pacote 9/10', presenca: 'Em atendimento' }],
      desmarcados: []
    },
    {
      id: 's3b', data: '2026-12-10', horaInicio: '10:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Reabilitação Ombro', profId: 4, profissional: 'Dra. Larissa Prates', salaId: 'b3', sala: 'Box 3',
      capacidade: 1, status: 'Na recepção',
      participantes: [{ patientId: 6, nome: 'Renato Silveira Campos', origem: 'Pacote 3/10', presenca: 'Na recepção' }],
      desmarcados: []
    },
    {
      id: 's4', data: '2026-12-10', horaInicio: '11:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Aparelhos', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Confirmado',
      participantes: [
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 99, nome: 'Carla Rezende (Visitante)', origem: 'Experimental', presenca: 'Aguardando' }
      ],
      desmarcados: []
    },
    {
      id: 's5', data: '2026-12-10', horaInicio: '14:00', dur: 60, modalidade: 'fisioterapia', tipo: 'avaliacao',
      titulo: 'Avaliação Esportiva', profId: 1, profissional: 'Dra. Camila Nogueira', salaId: 'b1', sala: 'Box 1',
      capacidade: 1, status: 'Confirmado',
      participantes: [{ patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Pacote 4/10', presenca: 'Confirmado' }],
      desmarcados: []
    },
    {
      id: 's5b', data: '2026-12-10', horaInicio: '15:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Coluna Lombar 1:1', profId: 2, profissional: 'Dr. Rafael Mendes', salaId: 'b2', sala: 'Box 2',
      capacidade: 1, status: 'Aguardando',
      participantes: [{ patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Pacote 8/10', presenca: 'Aguardando' }],
      desmarcados: []
    },
    {
      id: 's5c', data: '2026-12-10', horaInicio: '16:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Tarde', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Aguardando',
      participantes: [
        { patientId: 5, nome: 'Patrícia Gomes Neri', origem: 'Fixo', presenca: 'Confirmado' }
      ],
      desmarcados: []
    },
    {
      id: 's6', data: '2026-12-10', horaInicio: '18:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Noite', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Confirmado',
      participantes: [
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 5, nome: 'Patrícia Gomes Neri', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 97, nome: 'Bruno Teixeira', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 96, nome: 'Juliana Moura', origem: 'Reposição', presenca: 'Aguardando' }
      ],
      desmarcados: []
    },

    // ---- OUTROS DIAS DA SEMANA (para Mapa Semanal + Navegação entre dias) ----
    {
      id: 'w1', data: '2026-12-07', horaInicio: '08:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Ortopedia 1:1', profId: 1, profissional: 'Dra. Camila Nogueira', salaId: 'b1', sala: 'Box 1',
      capacidade: 1, status: 'Concluída',
      participantes: [{ patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Pacote 7/10', presenca: 'Concluída' }], desmarcados: []
    },
    {
      id: 'w2', data: '2026-12-07', horaInicio: '09:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Manhã', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Concluída',
      participantes: [
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 5, nome: 'Patrícia Gomes Neri', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 97, nome: 'Bruno Teixeira', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 96, nome: 'Juliana Moura', origem: 'Fixo', presenca: 'Concluída' }
      ], desmarcados: []
    },
    {
      id: 'w3', data: '2026-12-08', horaInicio: '09:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Clínico', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Concluída',
      participantes: [
        { patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Fixo', presenca: 'Concluída' }
      ], desmarcados: []
    },
    {
      id: 'w4', data: '2026-12-08', horaInicio: '14:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Pós-Op LCA', profId: 2, profissional: 'Dr. Rafael Mendes', salaId: 'b2', sala: 'Box 2',
      capacidade: 1, status: 'Concluída',
      participantes: [{ patientId: 2, nome: 'Eduardo Henrique Duarte', origem: 'Pacote 8/10', presenca: 'Concluída' }], desmarcados: []
    },
    {
      id: 'w5', data: '2026-12-09', horaInicio: '10:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Ombro Esportivo', profId: 4, profissional: 'Dra. Larissa Prates', salaId: 'b3', sala: 'Box 3',
      capacidade: 1, status: 'Concluída',
      participantes: [{ patientId: 6, nome: 'Renato Silveira Campos', origem: 'Pacote 2/10', presenca: 'Concluída' }], desmarcados: []
    },
    {
      id: 'w6', data: '2026-12-09', horaInicio: '18:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Noite', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Concluída',
      participantes: [
        { patientId: 5, nome: 'Patrícia Gomes Neri', origem: 'Fixo', presenca: 'Concluída' },
        { patientId: 97, nome: 'Bruno Teixeira', origem: 'Fixo', presenca: 'Concluída' }
      ], desmarcados: []
    },
    {
      id: 'w7', data: '2026-12-11', horaInicio: '09:00', dur: 50, modalidade: 'fisioterapia', tipo: 'sessao',
      titulo: 'Ortopedia 1:1', profId: 1, profissional: 'Dra. Camila Nogueira', salaId: 'b1', sala: 'Box 1',
      capacidade: 1, status: 'Confirmado',
      participantes: [{ patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Pacote 9/10', presenca: 'Confirmado' }], desmarcados: []
    },
    {
      id: 'w8', data: '2026-12-11', horaInicio: '10:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Sexta Manhã', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Confirmado',
      participantes: [
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 97, nome: 'Bruno Teixeira', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 96, nome: 'Juliana Moura', origem: 'Fixo', presenca: 'Confirmado' }
      ], desmarcados: []
    },
    {
      id: 'w9', data: '2026-12-11', horaInicio: '16:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Sexta Tarde', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Aguardando',
      participantes: [
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Fixo', presenca: 'Confirmado' }
      ], desmarcados: []
    },
    {
      id: 'w10', data: '2026-12-12', horaInicio: '09:00', dur: 55, modalidade: 'pilates', tipo: 'turma',
      titulo: 'Pilates Sábado', profId: 3, profissional: 'Dra. Beatriz Alencar', salaId: 'est', sala: 'Estúdio Pilates',
      capacidade: 4, status: 'Aguardando',
      participantes: [
        { patientId: 97, nome: 'Bruno Teixeira', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 96, nome: 'Juliana Moura', origem: 'Fixo', presenca: 'Confirmado' }
      ], desmarcados: []
    }
  ],

  payments: [
    {
      id: 'p1',
      patientId: 1,
      paciente: 'Mariana Costa Ribeiro',
      cpf: '384.210.948-11',
      telefone: '(15) 99814-2201',
      descricao: 'Pilates Clínico 2x/semana — Dez/2026',
      modalidade: 'Pilates',
      vencimento: '10/12/2026',
      valor: 380.0,
      status: 'Pendente',
      forma: 'Pix',
      txid: 'FISIO202612001',
      recibo: 'REC-2026-0412',
      pagoEm: null
    },
    {
      id: 'p2',
      patientId: 2,
      paciente: 'Eduardo Henrique Duarte',
      cpf: '219.883.402-55',
      telefone: '(15) 99102-8840',
      descricao: 'Renovação Pacote 10 sessões Pós-Op',
      modalidade: 'Fisioterapia',
      vencimento: '12/12/2026',
      valor: 1650.0,
      status: 'Pendente',
      forma: 'Pix',
      txid: 'FISIO202612002',
      recibo: 'REC-2026-0413',
      pagoEm: null
    },
    {
      id: 'p3',
      patientId: 3,
      paciente: 'Fernanda Lemos Prado',
      cpf: '158.902.774-09',
      telefone: '(15) 99644-1129',
      descricao: 'Pilates 2x/semana — Dez/2026',
      modalidade: 'Pilates',
      vencimento: '05/12/2026',
      valor: 380.0,
      status: 'Pago',
      forma: 'Pix (Webhook Asaas)',
      txid: 'FISIO202612003',
      recibo: 'REC-2026-0409',
      pagoEm: '05/12/2026 09:42'
    },
    {
      id: 'p4',
      patientId: 4,
      paciente: 'Lucas Vieira Sampaio',
      cpf: '412.665.009-33',
      telefone: '(15) 98831-5020',
      descricao: 'Pacote 10 sessões Fisio Esportiva (Parc. 2/2)',
      modalidade: 'Fisioterapia',
      vencimento: '08/12/2026',
      valor: 850.0,
      status: 'Pago',
      forma: 'Pix (Webhook Asaas)',
      txid: 'FISIO202612004',
      recibo: 'REC-2026-0410',
      pagoEm: '08/12/2026 14:15'
    }
  ],

  portalMakeupSlots: [
    { id: 'w8', data: 'Sex, 11 Dez', hora: '10:00', instrutora: 'Dra. Beatriz Alencar', vagasLivres: 1, sala: 'Estúdio Pilates' },
    { id: 'w10', data: 'Sáb, 12 Dez', hora: '09:00', instrutora: 'Dra. Beatriz Alencar', vagasLivres: 2, sala: 'Estúdio Pilates' },
    { id: 'w9', data: 'Sex, 11 Dez', hora: '16:00', instrutora: 'Dra. Beatriz Alencar', vagasLivres: 3, sala: 'Estúdio Pilates' }
  ]
};
