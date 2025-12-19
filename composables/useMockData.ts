export const useMockData = () => {
  const mockData = {
    processes: [
      {
        id: '12345.678/2024-10',
        title: 'Licença Ambiental - IBAMA',
        status: 'intimacao',
        statusLabel: 'Intimação',
        deadline: '3 dias',
        updatedAt: 'há 2h',
        urgent: true,
        startedAt: '12/10/2024'
      },
      {
        id: '98765.432/2024-09',
        title: 'Registro de Marca - INPI',
        status: 'ativo',
        statusLabel: 'Em análise',
        startedAt: 'há 15 dias',
        updatedAt: 'há 1d',
        urgent: false
      },
      {
        id: '55555.111/2024-08',
        title: 'Alvará de Funcionamento - Prefeitura SP',
        status: 'aguardando',
        statusLabel: 'Aguardando',
        detail: 'Aguardando documentos',
        updatedAt: 'há 3h',
        urgent: false
      },
      {
        id: '77777.999/2024-07',
        title: 'Certidão Negativa - Receita Federal',
        status: 'concluido',
        statusLabel: 'Concluído',
        completedAt: 'há 2 dias',
        urgent: false
      }
    ],
    documents: [
      {
        id: 1,
        processId: '12345.678/2024-10',
        name: 'Petição Inicial.pdf',
        size: '2.4 MB',
        date: '01/11/2024'
      },
      {
        id: 2,
        processId: '12345.678/2024-10',
        name: 'Estudo de Impacto Ambiental.pdf',
        size: '15.8 MB',
        date: '01/11/2024'
      },
      {
        id: 3,
        processId: '12345.678/2024-10',
        name: 'Intimação - Complementação Documental.pdf',
        size: '1.1 MB',
        date: '09/11/2024',
        urgent: true
      }
    ],
    timeline: [
      {
        title: 'Nova Intimação',
        description: 'Solicitação de complementação de documentos',
        date: '09/11/2024 - 14:30',
        type: 'intimacao'
      },
      {
        title: 'Análise Técnica Iniciada',
        description: 'Processo encaminhado para setor técnico',
        date: '05/11/2024 - 10:15',
        type: 'movimento'
      },
      {
        title: 'Documentação Protocolada',
        description: 'Petição inicial recebida e validada',
        date: '01/11/2024 - 09:00',
        type: 'protocolo'
      }
    ]
  }

  return {
    mockData
  }
}
