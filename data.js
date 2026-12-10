// Dados operacionais realistas em PT-BR para protótipo interativo FisioCore

export const INITIAL_STATE = {
  role: 'fisioterapeuta', // gestor | fisioterapeuta | recepcao
  view: 'dashboard',      // dashboard | agenda | patients | clinical | finance | portal
  theme: 'light',
  agendaFilter: 'todos',  // todos | fisioterapia | pilates
  agendaRange: 'dia',     // dia | semana
  selectedSessionId: null,
  selectedPatientId: 1,
  patientFilter: 'todos',
  financeTab: 'cobrancas', // cobrancas | pacotes | repasses
  ehrMode: 'soap',         // soap | pilates
  portalTab: 'horarios',   // horarios | pacote | orientacoes
  portalMakeupOpen: false,

  professionals: [
    {
      id: 1,
      nome: 'Dra. Camila Nogueira',
      crefito: 'CREFITO-3/184920-F',
      especialidade: 'Ortopedia e Esportiva',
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
      especialidade: 'Coluna e Reabilitação Funcional',
      repasseFisio: '50% por sessão',
      repassePilates: 'R$ 35,00 / aluno presente',
      sessoesFisioMes: 42,
      alunosPilatesMes: 36,
      valorBaseFisio: 7560,
      valorRepasseFisio: 3780,
      valorRepassePilates: 1260,
      statusRepasse: 'Aberto'
    },
    {
      id: 3,
      nome: 'Dra. Beatriz Alencar',
      crefito: 'CREFITO-3/241118-F',
      especialidade: 'Pilates Clínico e Postural',
      repasseFisio: '45% por sessão',
      repassePilates: 'R$ 38,00 / aluno presente',
      sessoesFisioMes: 14,
      alunosPilatesMes: 96,
      valorBaseFisio: 2520,
      valorRepasseFisio: 1134,
      valorRepassePilates: 3648,
      statusRepasse: 'Fechado'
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
      diagnostico: 'Disfunção lombo-pélvica associada a radiculopatia L5 leve e déficit de estabilidade de core.',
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
      diagnostico: 'Pós-operatório tardio de reconstrução de LCA com déficit de força de quadríceps (-25%).',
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
          procedimentos: ['Cinesioterapia', 'Eletroestimulação (FES)'],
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
      planoPilates: { nome: 'Pilates 2x/semana', fixo: 'Ter/Qui 09:00', creditosReposicao: 2, expiraReposicao: '20/12/2026' },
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
      diagnostico: 'Tendinopatia patelar insercional bilateral fase reativa.',
      pacoteFisio: { nome: 'Pacote 10 sessões Esportiva', usadas: 4, total: 10, validade: '10/02/2027' },
      planoPilates: { nome: 'Pilates 1x/semana', fixo: 'Qui 18:00', creditosReposicao: 0, expiraReposicao: '—' },
      orientacoes: [
        'Isometria em cadeira extensora 60°: 5×45s pré-treino',
        'Reduzir volume de saltos em 30% por 14 dias'
      ],
      evolucoes: []
    }
  ],

  sessions: [
    {
      id: 's1',
      data: '10/12/2026',
      diaSemana: 'Qui',
      horaInicio: '08:00',
      horaFim: '08:50',
      modalidade: 'fisioterapia',
      titulo: 'Sessão Ortopedia 1:1',
      profissional: 'Dra. Camila Nogueira',
      sala: 'Box 1',
      capacidade: 1,
      status: 'Em atendimento',
      participantes: [
        { patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Pacote 8/10', presenca: 'Em atendimento', alertaPacote: true }
      ]
    },
    {
      id: 's2',
      data: '10/12/2026',
      diaSemana: 'Qui',
      horaInicio: '09:00',
      horaFim: '09:50',
      modalidade: 'pilates',
      titulo: 'Turma Pilates Clínico',
      profissional: 'Dra. Beatriz Alencar',
      sala: 'Estúdio Pilates',
      capacidade: 4,
      status: 'Na recepção',
      participantes: [
        { patientId: 1, nome: 'Mariana Costa Ribeiro', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Na recepção' },
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Reposição', presenca: 'Confirmado' }
      ]
    },
    {
      id: 's3',
      data: '10/12/2026',
      diaSemana: 'Qui',
      horaInicio: '10:00',
      horaFim: '10:50',
      modalidade: 'fisioterapia',
      titulo: 'Pós-Op Joelho (LCA)',
      profissional: 'Dr. Rafael Mendes',
      sala: 'Box 2',
      capacidade: 1,
      status: 'Aguardando',
      participantes: [
        { patientId: 2, nome: 'Eduardo Henrique Duarte', origem: 'Pacote 9/10', presenca: 'Aguardando', alertaPacote: true }
      ]
    },
    {
      id: 's4',
      data: '10/12/2026',
      diaSemana: 'Qui',
      horaInicio: '11:00',
      horaFim: '11:50',
      modalidade: 'pilates',
      titulo: 'Turma Pilates Aparelhos',
      profissional: 'Dra. Beatriz Alencar',
      sala: 'Estúdio Pilates',
      capacidade: 4,
      status: 'Aguardando',
      participantes: [
        { patientId: 3, nome: 'Fernanda Lemos Prado', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 99, nome: 'Carla Rezende (Visitante)', origem: 'Experimental', presenca: 'Aguardando' }
      ]
    },
    {
      id: 's5',
      data: '10/12/2026',
      diaSemana: 'Qui',
      horaInicio: '14:00',
      horaFim: '14:50',
      modalidade: 'fisioterapia',
      titulo: 'Avaliação Inicial Esportiva',
      profissional: 'Dra. Camila Nogueira',
      sala: 'Box 1',
      capacidade: 1,
      status: 'Aguardando',
      participantes: [
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Pacote 4/10', presenca: 'Confirmado' }
      ]
    },
    {
      id: 's6',
      data: '10/12/2026',
      diaSemana: 'Qui',
      horaInicio: '18:00',
      horaFim: '18:50',
      modalidade: 'pilates',
      titulo: 'Turma Pilates Noite',
      profissional: 'Dra. Beatriz Alencar',
      sala: 'Estúdio Pilates',
      capacidade: 4,
      status: 'Aguardando',
      participantes: [
        { patientId: 4, nome: 'Lucas Vieira Sampaio', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 98, nome: 'Patrícia Gomes', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 97, nome: 'Renato Silveira', origem: 'Fixo', presenca: 'Confirmado' },
        { patientId: 96, nome: 'Juliana Moura', origem: 'Reposição', presenca: 'Aguardando' }
      ]
    }
  ],

  payments: [
    {
      id: 'p1',
      paciente: 'Mariana Costa Ribeiro',
      descricao: 'Pilates Clínico 2x/semana — Dez/2026',
      modalidade: 'Pilates',
      vencimento: '10/12/2026',
      valor: 380.0,
      status: 'Pendente',
      forma: 'Pix',
      txid: 'FISIO202612001',
      recibo: 'REC-2026-0412',
      pixCode: '00020126580014BR.GOV.BCB.PIX0136fisiocore-clinica@pix.com.br5204000053039865406380.005802BR5918FISIOCORE CLINICA6009SOROCABA62170513FISIO2026120016304A9B2'
    },
    {
      id: 'p2',
      paciente: 'Eduardo Henrique Duarte',
      descricao: 'Renovação Pacote 10 sessões Pós-Op',
      modalidade: 'Fisioterapia',
      vencimento: '12/12/2026',
      valor: 1650.0,
      status: 'Pendente',
      forma: 'Pix',
      txid: 'FISIO202612002',
      recibo: 'REC-2026-0413',
      pixCode: '00020126580014BR.GOV.BCB.PIX0136fisiocore-clinica@pix.com.br52040000530398654071650.005802BR5918FISIOCORE CLINICA6009SOROCABA62170513FISIO2026120026304C4F1'
    },
    {
      id: 'p3',
      paciente: 'Fernanda Lemos Prado',
      descricao: 'Pilates 2x/semana — Dez/2026',
      modalidade: 'Pilates',
      vencimento: '05/12/2026',
      valor: 380.0,
      status: 'Pago',
      forma: 'Pix Asaas',
      txid: 'FISIO202612003',
      recibo: 'REC-2026-0409',
      pixCode: '00020126580014BR.GOV.BCB.PIX0136fisiocore-clinica@pix.com.br5204000053039865406380.005802BR5918FISIOCORE CLINICA6009SOROCABA62170513FISIO202612003630411E8'
    },
    {
      id: 'p4',
      paciente: 'Lucas Vieira Sampaio',
      descricao: 'Pacote 10 sessões Fisio Esportiva (Parc. 2/2)',
      modalidade: 'Fisioterapia',
      vencimento: '08/12/2026',
      valor: 850.0,
      status: 'Pago',
      forma: 'Pix Asaas',
      txid: 'FISIO202612004',
      recibo: 'REC-2026-0410',
      pixCode: '00020126580014BR.GOV.BCB.PIX0136fisiocore-clinica@pix.com.br5204000053039865406850.005802BR5918FISIOCORE CLINICA6009SOROCABA62170513FISIO202612004630488D0'
    }
  ],

  portalMakeupSlots: [
    { id: 'm1', data: 'Sex, 11 Dez', hora: '10:00', instrutora: 'Dra. Beatriz Alencar', vagasLivres: 1, sala: 'Estúdio Pilates' },
    { id: 'm2', data: 'Sáb, 12 Dez', hora: '09:00', instrutora: 'Dra. Beatriz Alencar', vagasLivres: 2, sala: 'Estúdio Pilates' },
    { id: 'm3', data: 'Seg, 14 Dez', hora: '17:00', instrutora: 'Dra. Camila Nogueira', vagasLivres: 1, sala: 'Estúdio Pilates' }
  ]
};
