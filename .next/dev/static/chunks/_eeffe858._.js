(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/mock-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Contas padrão para demo
__turbopack_context__.s([
    "ADMIN_STATS",
    ()=>ADMIN_STATS,
    "ALUNOS",
    ()=>ALUNOS,
    "ALUNO_DISCIPLINAS",
    ()=>ALUNO_DISCIPLINAS,
    "ALUNO_HORARIO",
    ()=>ALUNO_HORARIO,
    "ANOS_LECTIVOS",
    ()=>ANOS_LECTIVOS,
    "AVISOS",
    ()=>AVISOS,
    "COMPARATIVO_TRIMESTRES",
    ()=>COMPARATIVO_TRIMESTRES,
    "CONFIGURACOES",
    ()=>CONFIGURACOES,
    "CURSOS",
    ()=>CURSOS,
    "DEMO_ACCOUNTS",
    ()=>DEMO_ACCOUNTS,
    "DEPARTAMENTOS",
    ()=>DEPARTAMENTOS,
    "DESEMPENHO_DISCIPLINAS",
    ()=>DESEMPENHO_DISCIPLINAS,
    "DISCIPLINAS",
    ()=>DISCIPLINAS,
    "DISTRIBUICAO_CURSOS",
    ()=>DISTRIBUICAO_CURSOS,
    "ENCARREGADOS",
    ()=>ENCARREGADOS,
    "EVOLUCAO_MATRICULAS",
    ()=>EVOLUCAO_MATRICULAS,
    "EVOLUCAO_NOTAS",
    ()=>EVOLUCAO_NOTAS,
    "HISTORICO_NOTAS",
    ()=>HISTORICO_NOTAS,
    "MENSAGENS",
    ()=>MENSAGENS,
    "NOTAS_PENDENTES",
    ()=>NOTAS_PENDENTES,
    "PROFESSORES",
    ()=>PROFESSORES,
    "PROFESSOR_TURMAS",
    ()=>PROFESSOR_TURMAS,
    "RELATORIOS_DISPONIVEIS",
    ()=>RELATORIOS_DISPONIVEIS,
    "TRIMESTRES",
    ()=>TRIMESTRES,
    "TURMAS",
    ()=>TURMAS,
    "TURMA_ALUNOS",
    ()=>TURMA_ALUNOS
]);
const DEMO_ACCOUNTS = {
    aluno: {
        id: "ALU001",
        numeroAluno: "2024001234",
        password: "aluno123",
        nome: "João Manuel da Silva",
        email: "joao.silva@aluno.ipmayombe.ao",
        curso: "Informática de Gestão",
        cursoId: "CUR001",
        turma: "IG-3A",
        turmaId: "TUR001",
        ano: 3,
        dataNascimento: "2003-05-15",
        genero: "Masculino",
        telefone: "+244 923 456 789",
        endereco: "Bairro Maianga, Luanda",
        encarregado: {
            nome: "Maria da Silva",
            telefone: "+244 912 345 678",
            email: "maria.silva@email.ao",
            parentesco: "Mãe"
        },
        foto: "/african-student-male-portrait.jpg",
        dataMatricula: "2022-02-15",
        estado: "Activo"
    },
    professor: {
        id: "PROF001",
        email: "maria.santos@ipmayombe.ao",
        password: "prof123",
        nome: "Profª. Maria dos Santos",
        departamento: "Ciências e Tecnologia",
        departamentoId: "DEP001",
        disciplinas: [
            {
                id: "DIS001",
                nome: "Programação Web",
                turmas: [
                    "IG-3A",
                    "IG-3B"
                ]
            },
            {
                id: "DIS002",
                nome: "Base de Dados",
                turmas: [
                    "IG-2A",
                    "IG-2B"
                ]
            },
            {
                id: "DIS003",
                nome: "Sistemas Operativos",
                turmas: [
                    "EI-3A"
                ]
            }
        ],
        telefone: "+244 934 567 890",
        formacao: "Mestrado em Engenharia Informática",
        dataContratacao: "2018-09-01",
        estado: "Activo",
        foto: "/african-woman-professor-portrait.jpg"
    },
    admin: {
        id: "ADM001",
        email: "admin@ipmayombe.ao",
        password: "admin123",
        nome: "António Ferreira",
        cargo: "Administrador do Sistema",
        telefone: "+244 945 678 901",
        foto: "/african-man-administrator-portrait.jpg",
        permissoes: [
            "all"
        ]
    }
};
const ANOS_LECTIVOS = [
    {
        id: "AL001",
        nome: "2024/2025",
        inicio: "2024-09-01",
        fim: "2025-07-31",
        estado: "Activo"
    },
    {
        id: "AL002",
        nome: "2023/2024",
        inicio: "2023-09-01",
        fim: "2024-07-31",
        estado: "Encerrado"
    },
    {
        id: "AL003",
        nome: "2022/2023",
        inicio: "2022-09-01",
        fim: "2023-07-31",
        estado: "Encerrado"
    }
];
const TRIMESTRES = [
    {
        id: "TRI001",
        nome: "1º Trimestre",
        anoLectivoId: "AL001",
        inicio: "2024-09-01",
        fim: "2024-12-15",
        estado: "Encerrado"
    },
    {
        id: "TRI002",
        nome: "2º Trimestre",
        anoLectivoId: "AL001",
        inicio: "2025-01-06",
        fim: "2025-04-05",
        estado: "Activo"
    },
    {
        id: "TRI003",
        nome: "3º Trimestre",
        anoLectivoId: "AL001",
        inicio: "2025-04-21",
        fim: "2025-07-15",
        estado: "Pendente"
    }
];
const DEPARTAMENTOS = [
    {
        id: "DEP001",
        nome: "Ciências e Tecnologia",
        coordenador: "Prof. Manuel Gomes",
        totalProfessores: 18
    },
    {
        id: "DEP002",
        nome: "Ciências Exactas",
        coordenador: "Profª. Ana Costa",
        totalProfessores: 12
    },
    {
        id: "DEP003",
        nome: "Ciências Sociais e Humanas",
        coordenador: "Prof. David Sousa",
        totalProfessores: 15
    },
    {
        id: "DEP004",
        nome: "Saúde",
        coordenador: "Profª. Teresa Almeida",
        totalProfessores: 10
    },
    {
        id: "DEP005",
        nome: "Artes e Ofícios",
        coordenador: "Prof. Carlos Mendes",
        totalProfessores: 13
    }
];
const CURSOS = [
    {
        id: "CUR001",
        nome: "Informática de Gestão",
        sigla: "IG",
        departamentoId: "DEP001",
        duracao: 4,
        totalAlunos: 245,
        totalTurmas: 8,
        coordenador: "Prof. Manuel Gomes",
        estado: "Activo"
    },
    {
        id: "CUR002",
        nome: "Engenharia Informática",
        sigla: "EI",
        departamentoId: "DEP001",
        duracao: 4,
        totalAlunos: 198,
        totalTurmas: 7,
        coordenador: "Profª. Maria Santos",
        estado: "Activo"
    },
    {
        id: "CUR003",
        nome: "Contabilidade e Gestão",
        sigla: "CG",
        departamentoId: "DEP003",
        duracao: 4,
        totalAlunos: 312,
        totalTurmas: 10,
        coordenador: "Prof. António Silva",
        estado: "Activo"
    },
    {
        id: "CUR004",
        nome: "Enfermagem",
        sigla: "ENF",
        departamentoId: "DEP004",
        duracao: 4,
        totalAlunos: 178,
        totalTurmas: 6,
        coordenador: "Profª. Ana Costa",
        estado: "Activo"
    },
    {
        id: "CUR005",
        nome: "Electricidade",
        sigla: "ELE",
        departamentoId: "DEP005",
        duracao: 3,
        totalAlunos: 156,
        totalTurmas: 5,
        coordenador: "Prof. Carlos Mendes",
        estado: "Activo"
    },
    {
        id: "CUR006",
        nome: "Mecânica Auto",
        sigla: "MA",
        departamentoId: "DEP005",
        duracao: 3,
        totalAlunos: 158,
        totalTurmas: 5,
        coordenador: "Prof. Pedro Alves",
        estado: "Activo"
    }
];
const DISCIPLINAS = [
    {
        id: "DIS001",
        nome: "Programação Web",
        sigla: "PW",
        cursoId: "CUR001",
        ano: 3,
        cargaHoraria: 60,
        creditos: 5,
        tipo: "Nuclear"
    },
    {
        id: "DIS002",
        nome: "Base de Dados",
        sigla: "BD",
        cursoId: "CUR001",
        ano: 2,
        cargaHoraria: 60,
        creditos: 5,
        tipo: "Nuclear"
    },
    {
        id: "DIS003",
        nome: "Sistemas Operativos",
        sigla: "SO",
        cursoId: "CUR002",
        ano: 3,
        cargaHoraria: 45,
        creditos: 4,
        tipo: "Nuclear"
    },
    {
        id: "DIS004",
        nome: "Redes de Computadores",
        sigla: "RC",
        cursoId: "CUR001",
        ano: 3,
        cargaHoraria: 60,
        creditos: 5,
        tipo: "Nuclear"
    },
    {
        id: "DIS005",
        nome: "Matemática Aplicada",
        sigla: "MA",
        cursoId: "CUR001",
        ano: 1,
        cargaHoraria: 90,
        creditos: 6,
        tipo: "Complementar"
    },
    {
        id: "DIS006",
        nome: "Inglês Técnico",
        sigla: "IT",
        cursoId: "CUR001",
        ano: 2,
        cargaHoraria: 45,
        creditos: 3,
        tipo: "Complementar"
    },
    {
        id: "DIS007",
        nome: "Contabilidade Geral",
        sigla: "CG",
        cursoId: "CUR003",
        ano: 1,
        cargaHoraria: 60,
        creditos: 5,
        tipo: "Nuclear"
    },
    {
        id: "DIS008",
        nome: "Anatomia",
        sigla: "AN",
        cursoId: "CUR004",
        ano: 1,
        cargaHoraria: 90,
        creditos: 7,
        tipo: "Nuclear"
    }
];
const TURMAS = [
    {
        id: "TUR001",
        nome: "IG-3A",
        cursoId: "CUR001",
        ano: 3,
        turno: "Manhã",
        sala: "Sala 301",
        totalAlunos: 28,
        directordeTurma: "Profª. Maria Santos"
    },
    {
        id: "TUR002",
        nome: "IG-3B",
        cursoId: "CUR001",
        ano: 3,
        turno: "Tarde",
        sala: "Sala 302",
        totalAlunos: 26,
        directordeTurma: "Prof. Carlos Mendes"
    },
    {
        id: "TUR003",
        nome: "IG-2A",
        cursoId: "CUR001",
        ano: 2,
        turno: "Manhã",
        sala: "Sala 201",
        totalAlunos: 32,
        directordeTurma: "Prof. Manuel Gomes"
    },
    {
        id: "TUR004",
        nome: "IG-2B",
        cursoId: "CUR001",
        ano: 2,
        turno: "Tarde",
        sala: "Sala 202",
        totalAlunos: 30,
        directordeTurma: "Profª. Ana Costa"
    },
    {
        id: "TUR005",
        nome: "EI-3A",
        cursoId: "CUR002",
        ano: 3,
        turno: "Manhã",
        sala: "Lab 1",
        totalAlunos: 25,
        directordeTurma: "Prof. Pedro Alves"
    },
    {
        id: "TUR006",
        nome: "CG-1A",
        cursoId: "CUR003",
        ano: 1,
        turno: "Manhã",
        sala: "Sala 101",
        totalAlunos: 35,
        directordeTurma: "Prof. António Silva"
    }
];
const PROFESSORES = [
    {
        id: "PROF001",
        nome: "Maria dos Santos",
        email: "maria.santos@ipmayombe.ao",
        departamento: "Ciências e Tecnologia",
        disciplinas: [
            "Programação Web",
            "Base de Dados",
            "Sistemas Operativos"
        ],
        turmas: [
            "IG-3A",
            "IG-2B",
            "EI-3A"
        ],
        telefone: "+244 934 567 890",
        estado: "Activo",
        foto: "/african-woman-professor-portrait.jpg"
    },
    {
        id: "PROF002",
        nome: "Carlos Mendes",
        email: "carlos.mendes@ipmayombe.ao",
        departamento: "Ciências e Tecnologia",
        disciplinas: [
            "Electricidade Básica",
            "Circuitos Eléctricos"
        ],
        turmas: [
            "ELE-2A",
            "ELE-3A"
        ],
        telefone: "+244 935 678 901",
        estado: "Activo",
        foto: "/african-male-professor.png"
    },
    {
        id: "PROF003",
        nome: "Manuel Gomes",
        email: "manuel.gomes@ipmayombe.ao",
        departamento: "Ciências e Tecnologia",
        disciplinas: [
            "Algoritmos",
            "Estruturas de Dados"
        ],
        turmas: [
            "IG-1A",
            "IG-2A"
        ],
        telefone: "+244 936 789 012",
        estado: "Activo",
        foto: "/african-male-professor-2.jpg"
    },
    {
        id: "PROF004",
        nome: "Ana Costa",
        email: "ana.costa@ipmayombe.ao",
        departamento: "Ciências Exactas",
        disciplinas: [
            "Matemática Aplicada",
            "Estatística"
        ],
        turmas: [
            "IG-1A",
            "CG-1A",
            "EI-1A"
        ],
        telefone: "+244 937 890 123",
        estado: "Activo",
        foto: "/african-female-professor.jpg"
    },
    {
        id: "PROF005",
        nome: "Pedro Alves",
        email: "pedro.alves@ipmayombe.ao",
        departamento: "Ciências e Tecnologia",
        disciplinas: [
            "Redes de Computadores",
            "Segurança Informática"
        ],
        turmas: [
            "IG-3A",
            "EI-3A"
        ],
        telefone: "+244 938 901 234",
        estado: "Licença",
        foto: "/african-male-professor-3.jpg"
    },
    {
        id: "PROF006",
        nome: "Teresa Almeida",
        email: "teresa.almeida@ipmayombe.ao",
        departamento: "Saúde",
        disciplinas: [
            "Anatomia",
            "Fisiologia"
        ],
        turmas: [
            "ENF-1A",
            "ENF-2A"
        ],
        telefone: "+244 939 012 345",
        estado: "Activo",
        foto: "/african-female-professor-2.jpg"
    },
    {
        id: "PROF007",
        nome: "David Sousa",
        email: "david.sousa@ipmayombe.ao",
        departamento: "Ciências Sociais e Humanas",
        disciplinas: [
            "Inglês Técnico",
            "Comunicação Empresarial"
        ],
        turmas: [
            "IG-2A",
            "CG-2A"
        ],
        telefone: "+244 940 123 456",
        estado: "Activo",
        foto: "/african-male-professor-4.jpg"
    },
    {
        id: "PROF008",
        nome: "António Silva",
        email: "antonio.silva@ipmayombe.ao",
        departamento: "Ciências Sociais e Humanas",
        disciplinas: [
            "Contabilidade Geral",
            "Gestão Financeira"
        ],
        turmas: [
            "CG-1A",
            "CG-2A",
            "CG-3A"
        ],
        telefone: "+244 941 234 567",
        estado: "Activo",
        foto: "/african-male-professor-5.jpg"
    }
];
const ALUNOS = [
    {
        id: "ALU001",
        numero: "2024001234",
        nome: "João Manuel da Silva",
        email: "joao.silva@aluno.ipmayombe.ao",
        curso: "Informática de Gestão",
        turma: "IG-3A",
        ano: 3,
        estado: "Activo",
        media: 15.8,
        foto: "/african-student-male-portrait.jpg"
    },
    {
        id: "ALU002",
        numero: "2024001235",
        nome: "Ana Beatriz Ferreira",
        email: "ana.ferreira@aluno.ipmayombe.ao",
        curso: "Informática de Gestão",
        turma: "IG-3A",
        ano: 3,
        estado: "Activo",
        media: 14.2,
        foto: "/african-female-student.jpg"
    },
    {
        id: "ALU003",
        numero: "2024001236",
        nome: "Pedro Miguel Santos",
        email: "pedro.santos@aluno.ipmayombe.ao",
        curso: "Informática de Gestão",
        turma: "IG-3A",
        ano: 3,
        estado: "Activo",
        media: 12.5,
        foto: "/african-male-student-2.jpg"
    },
    {
        id: "ALU004",
        numero: "2024001237",
        nome: "Maria José Costa",
        email: "maria.costa@aluno.ipmayombe.ao",
        curso: "Informática de Gestão",
        turma: "IG-3A",
        ano: 3,
        estado: "Activo",
        media: 17.8,
        foto: "/african-female-student-2.jpg"
    },
    {
        id: "ALU005",
        numero: "2024001238",
        nome: "Carlos Eduardo Gomes",
        email: "carlos.gomes@aluno.ipmayombe.ao",
        curso: "Informática de Gestão",
        turma: "IG-3A",
        ano: 3,
        estado: "Activo",
        media: 9.2,
        foto: "/african-male-student-3.jpg"
    },
    {
        id: "ALU006",
        numero: "2024001239",
        nome: "Luísa Helena Martins",
        email: "luisa.martins@aluno.ipmayombe.ao",
        curso: "Engenharia Informática",
        turma: "EI-3A",
        ano: 3,
        estado: "Activo",
        media: 16.3,
        foto: "/african-female-student-3.jpg"
    },
    {
        id: "ALU007",
        numero: "2024001240",
        nome: "Ricardo António Sousa",
        email: "ricardo.sousa@aluno.ipmayombe.ao",
        curso: "Contabilidade e Gestão",
        turma: "CG-1A",
        ano: 1,
        estado: "Activo",
        media: 13.9,
        foto: "/african-male-student-4.jpg"
    },
    {
        id: "ALU008",
        numero: "2024001241",
        nome: "Sofia Margarida Alves",
        email: "sofia.alves@aluno.ipmayombe.ao",
        curso: "Enfermagem",
        turma: "ENF-1A",
        ano: 1,
        estado: "Activo",
        media: 15.1,
        foto: "/african-female-student-4.jpg"
    },
    {
        id: "ALU009",
        numero: "2024001242",
        nome: "Fernando José Lima",
        email: "fernando.lima@aluno.ipmayombe.ao",
        curso: "Electricidade",
        turma: "ELE-2A",
        ano: 2,
        estado: "Inactivo",
        media: 11.4,
        foto: "/african-male-student-5.jpg"
    },
    {
        id: "ALU010",
        numero: "2024001243",
        nome: "Catarina Isabel Rocha",
        email: "catarina.rocha@aluno.ipmayombe.ao",
        curso: "Mecânica Auto",
        turma: "MA-1A",
        ano: 1,
        estado: "Activo",
        media: 14.7,
        foto: "/african-female-student-5.jpg"
    }
];
const ENCARREGADOS = [
    {
        id: "ENC001",
        nome: "Maria da Silva",
        email: "maria.silva@email.ao",
        telefone: "+244 912 345 678",
        alunoId: "ALU001",
        parentesco: "Mãe"
    },
    {
        id: "ENC002",
        nome: "José Ferreira",
        email: "jose.ferreira@email.ao",
        telefone: "+244 913 456 789",
        alunoId: "ALU002",
        parentesco: "Pai"
    },
    {
        id: "ENC003",
        nome: "Ana Santos",
        email: "ana.santos@email.ao",
        telefone: "+244 914 567 890",
        alunoId: "ALU003",
        parentesco: "Mãe"
    },
    {
        id: "ENC004",
        nome: "Manuel Costa",
        email: "manuel.costa@email.ao",
        telefone: "+244 915 678 901",
        alunoId: "ALU004",
        parentesco: "Pai"
    },
    {
        id: "ENC005",
        nome: "Teresa Gomes",
        email: "teresa.gomes@email.ao",
        telefone: "+244 916 789 012",
        alunoId: "ALU005",
        parentesco: "Mãe"
    }
];
const NOTAS_PENDENTES = [
    {
        id: "NOT001",
        alunoId: "ALU001",
        alunoNome: "João Manuel da Silva",
        disciplinaId: "DIS001",
        disciplinaNome: "Programação Web",
        turma: "IG-3A",
        trimestre: "2º Trimestre",
        p1: 16,
        p2: 18,
        trabalho: 17,
        exame: null,
        media: null,
        estado: "Pendente",
        professorId: "PROF001",
        professorNome: "Profª. Maria Santos",
        dataLancamento: "2025-02-10",
        observacoes: ""
    },
    {
        id: "NOT002",
        alunoId: "ALU002",
        alunoNome: "Ana Beatriz Ferreira",
        disciplinaId: "DIS001",
        disciplinaNome: "Programação Web",
        turma: "IG-3A",
        trimestre: "2º Trimestre",
        p1: 14,
        p2: 15,
        trabalho: 16,
        exame: null,
        media: null,
        estado: "Pendente",
        professorId: "PROF001",
        professorNome: "Profª. Maria Santos",
        dataLancamento: "2025-02-10",
        observacoes: ""
    },
    {
        id: "NOT003",
        alunoId: "ALU003",
        alunoNome: "Pedro Miguel Santos",
        disciplinaId: "DIS001",
        disciplinaNome: "Programação Web",
        turma: "IG-3A",
        trimestre: "2º Trimestre",
        p1: 12,
        p2: 10,
        trabalho: 13,
        exame: null,
        media: null,
        estado: "Pendente",
        professorId: "PROF001",
        professorNome: "Profª. Maria Santos",
        dataLancamento: "2025-02-10",
        observacoes: ""
    },
    {
        id: "NOT004",
        alunoId: "ALU004",
        alunoNome: "Maria José Costa",
        disciplinaId: "DIS002",
        disciplinaNome: "Base de Dados",
        turma: "IG-2B",
        trimestre: "2º Trimestre",
        p1: 18,
        p2: 19,
        trabalho: 18,
        exame: null,
        media: null,
        estado: "Aprovado",
        professorId: "PROF001",
        professorNome: "Profª. Maria Santos",
        dataLancamento: "2025-02-08",
        observacoes: "Excelente desempenho"
    },
    {
        id: "NOT005",
        alunoId: "ALU005",
        alunoNome: "Carlos Eduardo Gomes",
        disciplinaId: "DIS002",
        disciplinaNome: "Base de Dados",
        turma: "IG-2B",
        trimestre: "2º Trimestre",
        p1: 8,
        p2: 7,
        trabalho: 10,
        exame: null,
        media: null,
        estado: "Rejeitado",
        professorId: "PROF001",
        professorNome: "Profª. Maria Santos",
        dataLancamento: "2025-02-08",
        observacoes: "Verificar nota da P2 - possível erro"
    }
];
const ALUNO_DISCIPLINAS = [
    {
        id: 1,
        nome: "Programação Web",
        professor: "Profª. Maria dos Santos",
        notas: {
            p1: 16,
            p2: 18,
            trabalho: 17,
            exame: 15
        },
        media: 16.5,
        estado: "Aprovado",
        trimestre: "1º Trimestre"
    },
    {
        id: 2,
        nome: "Base de Dados",
        professor: "Prof. Carlos Mendes",
        notas: {
            p1: 14,
            p2: 15,
            trabalho: 16,
            exame: 14
        },
        media: 14.75,
        estado: "Aprovado",
        trimestre: "1º Trimestre"
    },
    {
        id: 3,
        nome: "Sistemas Operativos",
        professor: "Prof. Manuel Gomes",
        notas: {
            p1: 12,
            p2: 13,
            trabalho: 14,
            exame: null
        },
        media: null,
        estado: "Em curso",
        trimestre: "2º Trimestre"
    },
    {
        id: 4,
        nome: "Redes de Computadores",
        professor: "Prof. Pedro Alves",
        notas: {
            p1: 17,
            p2: 16,
            trabalho: 18,
            exame: 16
        },
        media: 16.75,
        estado: "Aprovado",
        trimestre: "1º Trimestre"
    },
    {
        id: 5,
        nome: "Matemática Aplicada",
        professor: "Profª. Ana Costa",
        notas: {
            p1: 10,
            p2: 11,
            trabalho: 12,
            exame: null
        },
        media: null,
        estado: "Em curso",
        trimestre: "2º Trimestre"
    },
    {
        id: 6,
        nome: "Inglês Técnico",
        professor: "Prof. David Sousa",
        notas: {
            p1: 15,
            p2: 16,
            trabalho: 17,
            exame: 15
        },
        media: 15.75,
        estado: "Aprovado",
        trimestre: "1º Trimestre"
    }
];
const HISTORICO_NOTAS = [
    {
        anoLectivo: "2022/2023",
        ano: 1,
        mediaAnual: 14.2,
        estado: "Aprovado",
        disciplinas: 8,
        aprovadas: 8
    },
    {
        anoLectivo: "2023/2024",
        ano: 2,
        mediaAnual: 15.1,
        estado: "Aprovado",
        disciplinas: 8,
        aprovadas: 8
    },
    {
        anoLectivo: "2024/2025",
        ano: 3,
        mediaAnual: null,
        estado: "Em curso",
        disciplinas: 6,
        aprovadas: 4
    }
];
const ALUNO_HORARIO = [
    {
        dia: "Segunda",
        horarios: [
            {
                hora: "08:00 - 10:00",
                disciplina: "Programação Web",
                sala: "Lab 1",
                professor: "Profª. Maria Santos"
            },
            {
                hora: "10:30 - 12:30",
                disciplina: "Base de Dados",
                sala: "Sala 205",
                professor: "Profª. Maria Santos"
            }
        ]
    },
    {
        dia: "Terça",
        horarios: [
            {
                hora: "08:00 - 10:00",
                disciplina: "Sistemas Operativos",
                sala: "Lab 2",
                professor: "Prof. Manuel Gomes"
            },
            {
                hora: "14:00 - 16:00",
                disciplina: "Redes de Computadores",
                sala: "Lab 3",
                professor: "Prof. Pedro Alves"
            }
        ]
    },
    {
        dia: "Quarta",
        horarios: [
            {
                hora: "08:00 - 10:00",
                disciplina: "Matemática Aplicada",
                sala: "Sala 101",
                professor: "Profª. Ana Costa"
            },
            {
                hora: "10:30 - 12:30",
                disciplina: "Inglês Técnico",
                sala: "Sala 102",
                professor: "Prof. David Sousa"
            }
        ]
    },
    {
        dia: "Quinta",
        horarios: [
            {
                hora: "08:00 - 10:00",
                disciplina: "Programação Web",
                sala: "Lab 1",
                professor: "Profª. Maria Santos"
            },
            {
                hora: "14:00 - 16:00",
                disciplina: "Base de Dados",
                sala: "Lab 2",
                professor: "Profª. Maria Santos"
            }
        ]
    },
    {
        dia: "Sexta",
        horarios: [
            {
                hora: "08:00 - 10:00",
                disciplina: "Sistemas Operativos",
                sala: "Lab 2",
                professor: "Prof. Manuel Gomes"
            },
            {
                hora: "10:30 - 12:30",
                disciplina: "Redes de Computadores",
                sala: "Lab 3",
                professor: "Prof. Pedro Alves"
            }
        ]
    }
];
const AVISOS = [
    {
        id: 1,
        titulo: "Exames do 2º Trimestre",
        descricao: "Os exames do 2º trimestre iniciam no dia 25 de Março. Consultem o calendário completo no portal académico.",
        data: "2025-03-01",
        tipo: "importante",
        destinatarios: "todos",
        autor: "Direcção Académica"
    },
    {
        id: 2,
        titulo: "Inscrição em Disciplinas",
        descricao: "O período de inscrição em disciplinas optativas para o 3º trimestre está aberto até 15 de Março.",
        data: "2025-02-28",
        tipo: "info",
        destinatarios: "alunos",
        autor: "Secretaria"
    },
    {
        id: 3,
        titulo: "Palestra de Empregabilidade",
        descricao: "Palestra sobre oportunidades de emprego no sector tecnológico angolano. Auditório Principal, 18h.",
        data: "2025-03-05",
        tipo: "evento",
        destinatarios: "alunos",
        autor: "Gabinete de Estágios"
    },
    {
        id: 4,
        titulo: "Reunião de Professores",
        descricao: "Reunião geral de professores no dia 10 de Março às 14h na Sala de Conferências.",
        data: "2025-03-02",
        tipo: "importante",
        destinatarios: "professores",
        autor: "Direcção"
    },
    {
        id: 5,
        titulo: "Manutenção do Sistema",
        descricao: "O sistema estará indisponível no domingo das 02h às 06h para manutenção programada.",
        data: "2025-03-01",
        tipo: "info",
        destinatarios: "todos",
        autor: "TI"
    }
];
const MENSAGENS = [
    {
        id: "MSG001",
        de: "Secretaria",
        deId: "SEC001",
        para: "Profª. Maria Santos",
        paraId: "PROF001",
        assunto: "Confirmação de Horário",
        mensagem: "Por favor confirme a disponibilidade para as aulas de reposição.",
        data: "2025-03-01",
        lida: false,
        tipo: "recebida"
    },
    {
        id: "MSG002",
        de: "Profª. Maria Santos",
        deId: "PROF001",
        para: "Admin",
        paraId: "ADM001",
        assunto: "Solicitação de Recursos",
        mensagem: "Solicito a instalação de software adicional no Lab 1.",
        data: "2025-02-28",
        lida: true,
        tipo: "enviada"
    },
    {
        id: "MSG003",
        de: "Admin",
        deId: "ADM001",
        para: "Profª. Maria Santos",
        paraId: "PROF001",
        assunto: "RE: Solicitação de Recursos",
        mensagem: "Pedido aprovado. A instalação será feita esta semana.",
        data: "2025-02-28",
        lida: true,
        tipo: "recebida"
    }
];
const PROFESSOR_TURMAS = [
    {
        id: 1,
        nome: "IG-3A",
        curso: "Informática de Gestão",
        ano: 3,
        disciplina: "Programação Web",
        totalAlunos: 28,
        mediaGeral: 14.5,
        notasPendentes: 3,
        notasAprovadas: 20,
        notasRejeitadas: 0
    },
    {
        id: 2,
        nome: "IG-2B",
        curso: "Informática de Gestão",
        ano: 2,
        disciplina: "Base de Dados",
        totalAlunos: 32,
        mediaGeral: 13.8,
        notasPendentes: 5,
        notasAprovadas: 25,
        notasRejeitadas: 2
    },
    {
        id: 3,
        nome: "EI-3A",
        curso: "Engenharia Informática",
        ano: 3,
        disciplina: "Sistemas Operativos",
        totalAlunos: 25,
        mediaGeral: 15.2,
        notasPendentes: 0,
        notasAprovadas: 25,
        notasRejeitadas: 0
    }
];
const TURMA_ALUNOS = [
    {
        id: 1,
        numero: "2024001234",
        nome: "João Manuel da Silva",
        p1: 16,
        p2: 18,
        trabalho: 17,
        exame: null,
        media: null,
        estado: "Pendente",
        foto: "/african-student-male-portrait.jpg"
    },
    {
        id: 2,
        numero: "2024001235",
        nome: "Ana Beatriz Ferreira",
        p1: 14,
        p2: 15,
        trabalho: 16,
        exame: null,
        media: null,
        estado: "Pendente",
        foto: "/african-female-student.jpg"
    },
    {
        id: 3,
        numero: "2024001236",
        nome: "Pedro Miguel Santos",
        p1: 12,
        p2: 10,
        trabalho: 13,
        exame: null,
        media: null,
        estado: "Pendente",
        foto: "/placeholder.svg?height=40&width=40"
    },
    {
        id: 4,
        numero: "2024001237",
        nome: "Maria José Costa",
        p1: 18,
        p2: 19,
        trabalho: 18,
        exame: 17,
        media: 18.0,
        estado: "Aprovado",
        foto: "/african-female-student-2.jpg"
    },
    {
        id: 5,
        numero: "2024001238",
        nome: "Carlos Eduardo Gomes",
        p1: 8,
        p2: 7,
        trabalho: 10,
        exame: null,
        media: null,
        estado: "Rascunho",
        foto: "/african-male-student-2.jpg"
    },
    {
        id: 6,
        numero: "2024001239",
        nome: "Luísa Helena Martins",
        p1: 15,
        p2: 16,
        trabalho: 14,
        exame: 15,
        media: 15.0,
        estado: "Aprovado",
        foto: "/african-female-student-3.jpg"
    },
    {
        id: 7,
        numero: "2024001240",
        nome: "Ricardo António Sousa",
        p1: 13,
        p2: 14,
        trabalho: 15,
        exame: 13,
        media: 13.75,
        estado: "Aprovado",
        foto: "/african-male-student-3.jpg"
    },
    {
        id: 8,
        numero: "2024001241",
        nome: "Sofia Margarida Alves",
        p1: 17,
        p2: 16,
        trabalho: 18,
        exame: 16,
        media: 16.75,
        estado: "Aprovado",
        foto: "/african-female-student-4.jpg"
    }
];
const ADMIN_STATS = {
    totalAlunos: 1247,
    alunosActivos: 1189,
    alunosInactivos: 58,
    totalProfessores: 68,
    professorActivos: 65,
    totalCursos: 12,
    totalTurmas: 45,
    totalDisciplinas: 87,
    taxaAprovacao: 87.3,
    mediaGeral: 14.2,
    notasLancadas: 4523,
    notasPendentes: 156,
    boletinsGerados: 1089
};
const CONFIGURACOES = {
    escola: {
        nome: "Instituto Politécnico do Mayombe",
        sigla: "IPM",
        endereco: "Buco Zau, Cabinda, Angola",
        telefone: "+244 222 123 456",
        email: "geral@ipmayombe.ao",
        website: "www.ipmayombe.ao",
        logo: "/placeholder.svg?height=100&width=100"
    },
    academico: {
        mediaMinima: 10,
        pesoP1: 20,
        pesoP2: 20,
        pesoTrabalho: 20,
        pesoExame: 40,
        notaMaxima: 20,
        notaMinima: 0,
        decimais: 2
    },
    sistema: {
        tema: "claro",
        idioma: "pt-AO",
        formatoData: "dd/MM/yyyy",
        moeda: "AOA"
    }
};
const EVOLUCAO_NOTAS = [
    {
        mes: "Set",
        media: 12.5,
        aprovados: 78,
        reprovados: 22
    },
    {
        mes: "Out",
        media: 13.2,
        aprovados: 82,
        reprovados: 18
    },
    {
        mes: "Nov",
        media: 14.1,
        aprovados: 85,
        reprovados: 15
    },
    {
        mes: "Dez",
        media: 14.8,
        aprovados: 87,
        reprovados: 13
    },
    {
        mes: "Jan",
        media: 15.5,
        aprovados: 89,
        reprovados: 11
    },
    {
        mes: "Fev",
        media: 15.2,
        aprovados: 88,
        reprovados: 12
    }
];
const EVOLUCAO_MATRICULAS = [
    {
        ano: "2020",
        alunos: 890,
        professores: 52
    },
    {
        ano: "2021",
        alunos: 1023,
        professores: 58
    },
    {
        ano: "2022",
        alunos: 1156,
        professores: 62
    },
    {
        ano: "2023",
        alunos: 1189,
        professores: 65
    },
    {
        ano: "2024",
        alunos: 1247,
        professores: 68
    }
];
const DISTRIBUICAO_CURSOS = [
    {
        nome: "Informática",
        sigla: "IG+EI",
        value: 443,
        fill: "rgb(var(--chart-1))"
    },
    {
        nome: "Contabilidade",
        sigla: "CG",
        value: 312,
        fill: "rgb(var(--chart-2))"
    },
    {
        nome: "Enfermagem",
        sigla: "ENF",
        value: 178,
        fill: "rgb(var(--chart-3))"
    },
    {
        nome: "Electricidade",
        sigla: "ELE",
        value: 156,
        fill: "rgb(var(--chart-4))"
    },
    {
        nome: "Mecânica",
        sigla: "MA",
        value: 158,
        fill: "rgb(var(--chart-5))"
    }
];
const DESEMPENHO_DISCIPLINAS = [
    {
        disciplina: "Prog. Web",
        media: 15.2,
        aprovados: 92
    },
    {
        disciplina: "Base Dados",
        media: 14.1,
        aprovados: 88
    },
    {
        disciplina: "Sist. Op.",
        media: 13.8,
        aprovados: 85
    },
    {
        disciplina: "Redes",
        media: 14.5,
        aprovados: 87
    },
    {
        disciplina: "Matemática",
        media: 12.3,
        aprovados: 76
    },
    {
        disciplina: "Inglês",
        media: 15.8,
        aprovados: 94
    }
];
const COMPARATIVO_TRIMESTRES = [
    {
        turma: "IG-3A",
        t1: 14.2,
        t2: 15.1,
        t3: null
    },
    {
        turma: "IG-3B",
        t1: 13.8,
        t2: 14.5,
        t3: null
    },
    {
        turma: "IG-2A",
        t1: 14.5,
        t2: 14.8,
        t3: null
    },
    {
        turma: "EI-3A",
        t1: 15.2,
        t2: 15.6,
        t3: null
    },
    {
        turma: "CG-1A",
        t1: 13.1,
        t2: 13.9,
        t3: null
    }
];
const RELATORIOS_DISPONIVEIS = [
    {
        id: "REL001",
        nome: "Aproveitamento Geral",
        tipo: "academico",
        descricao: "Relatório de aproveitamento geral por curso e turma"
    },
    {
        id: "REL002",
        nome: "Desempenho por Disciplina",
        tipo: "academico",
        descricao: "Análise de desempenho por disciplina"
    },
    {
        id: "REL003",
        nome: "Comparativo Trimestral",
        tipo: "academico",
        descricao: "Comparação de médias entre trimestres"
    },
    {
        id: "REL004",
        nome: "Alunos Aprovados/Reprovados",
        tipo: "academico",
        descricao: "Lista de alunos por estado de aprovação"
    },
    {
        id: "REL005",
        nome: "Estatísticas de Matrículas",
        tipo: "administrativo",
        descricao: "Evolução de matrículas por ano"
    },
    {
        id: "REL006",
        nome: "Relatório de Professores",
        tipo: "administrativo",
        descricao: "Carga horária e turmas por professor"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mock-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Check localStorage on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            const stored = localStorage.getItem("ipm_user");
            if (stored) {
                setUser(JSON.parse(stored));
            }
        }
    }["AuthProvider.useEffect"], []);
    const login = async (type, credentials)=>{
        // Simulate API delay
        await new Promise((resolve)=>setTimeout(resolve, 1000));
        let authenticated = false;
        let userData = null;
        if (type === "aluno") {
            const account = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_ACCOUNTS"].aluno;
            if (credentials.numeroAluno === account.numeroAluno && credentials.password === account.password) {
                authenticated = true;
                userData = {
                    type: "aluno",
                    nome: account.nome,
                    email: account.email,
                    numeroAluno: account.numeroAluno,
                    curso: account.curso,
                    turma: account.turma,
                    ano: account.ano,
                    foto: account.foto
                };
            }
        } else if (type === "professor") {
            const account = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_ACCOUNTS"].professor;
            if (credentials.email === account.email && credentials.password === account.password) {
                authenticated = true;
                userData = {
                    type: "professor",
                    nome: account.nome,
                    email: account.email,
                    departamento: account.departamento,
                    disciplinas: account.disciplinas,
                    foto: account.foto
                };
            }
        } else if (type === "admin") {
            const account = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_ACCOUNTS"].admin;
            if (credentials.email === account.email && credentials.password === account.password) {
                authenticated = true;
                userData = {
                    type: "admin",
                    nome: account.nome,
                    email: account.email,
                    cargo: account.cargo,
                    foto: account.foto
                };
            }
        }
        if (authenticated && userData) {
            setUser(userData);
            localStorage.setItem("ipm_user", JSON.stringify(userData));
        }
        return authenticated;
    };
    const logout = ()=>{
        setUser(null);
        localStorage.removeItem("ipm_user");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isAuthenticated: !!user,
            login,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/auth-context.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
_s(AuthProvider, "5s2qRsV95gTJBmaaTh11GoxYeGE=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/theme-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
'use client';
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/theme-provider.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
_c = ThemeProvider;
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: 'ADD_TOAST',
    UPDATE_TOAST: 'UPDATE_TOAST',
    DISMISS_TOAST: 'DISMISS_TOAST',
    REMOVE_TOAST: 'REMOVE_TOAST'
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: 'REMOVE_TOAST',
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case 'ADD_TOAST':
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case 'UPDATE_TOAST':
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case 'DISMISS_TOAST':
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case 'REMOVE_TOAST':
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: 'UPDATE_TOAST',
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: 'DISMISS_TOAST',
            toastId: id
        });
    dispatch({
        type: 'ADD_TOAST',
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: 'DISMISS_TOAST',
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastAction",
    ()=>ToastAction,
    "ToastClose",
    ()=>ToastClose,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastTitle",
    ()=>ToastTitle,
    "ToastViewport",
    ()=>ToastViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])('group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full', {
    variants: {
        variant: {
            default: 'border bg-background text-foreground',
            destructive: 'destructive group border-destructive bg-destructive text-destructive-foreground'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
const Toast = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = ({ className, variant, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600', className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/components/ui/toast.tsx",
            lineNumber: 86,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 77,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm opacity-90', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 107,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/toaster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/toast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function({ id, title, description, action, ...props }) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/toaster.tsx",
                                    lineNumber: 22,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/toaster.tsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ui/toaster.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/components/ui/toaster.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/components/ui/toaster.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/components/ui/toaster.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/toaster.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_eeffe858._.js.map