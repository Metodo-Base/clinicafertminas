import { 
  Dna, 
  UserPlus, 
  Baby, 
  Microscope, 
  Heart, 
  Stethoscope, 
  CloudRain, 
  CalendarCheck 
} from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Início', href: '#inicio' },
  { name: 'Tratamentos', href: '#tratamentos' },
  { name: 'Sobre', href: '#sobre' },
  { name: 'Equipe', href: '#equipe' },
  { name: 'Blog', href: '#blog' },
  { name: 'Dúvidas', href: '#faq' },
  { name: 'Contato', href: '#contato' },
];

export const PAIN_POINTS = [
  "Tentativas sem sucesso",
  "Abortos de repetição",
  "Endometriose",
  "Baixa reserva ovariana",
  "Alterações no espermograma",
  "Idade reprodutiva avançada",
  "Dúvidas sobre fertilização in vitro (Fiv) ou inseminação",
  "Desejo de preservar a fertilidade"
];

export const TREATMENTS = [
  {
    icon: Dna,
    title: "Fertilização in vitro (Fiv)",
    description: "Tratamento em que óvulos e espermatozoides são unidos em laboratório, com acompanhamento especializado em todas as etapas."
  },
  {
    icon: UserPlus,
    title: "Inseminação Intrauterina",
    description: "Procedimento indicado em casos selecionados, no qual o sêmen preparado é inserido diretamente no útero no período fértil."
  },
  {
    icon: Microscope,
    title: "Investigação da infertilidade feminina",
    description: "Avaliação completa para identificar fatores hormonais, ovulatórios, uterinos, tubários, endometriose e reserva ovariana."
  },
  {
    icon: Stethoscope,
    title: "Infertilidade masculina",
    description: "Avaliação urológica e reprodutiva para investigar alterações no espermograma, varicocele, fatores hormonais e outras causas masculinas."
  },
  {
    icon: Baby,
    title: "Congelamento de óvulos, embriões e sêmen",
    description: "Preservação da fertilidade com congelamento de óvulos, embriões ou amostra seminal, conforme indicação e planejamento reprodutivo."
  },
  {
    icon: Dna,
    title: "Análise genética embrionária",
    description: "Avaliação genética de embriões, incluindo PGT-A, PGT-M, usado para identificar mutações específicas associadas a doenças hereditárias graves, e PGT-SR, quando indicada dentro do planejamento de reprodução assistida."
  },
  {
    icon: Heart,
    title: "Endometriose e fertilidade",
    description: "Acompanhamento para mulheres com endometriose que desejam engravidar ou entender como a condição pode impactar a fertilidade."
  },
  {
    icon: CalendarCheck,
    title: "Avaliação da fertilidade",
    description: "Exames e consulta especializada para quem deseja entender sua saúde reprodutiva antes ou durante as tentativas de gravidez."
  },
  {
    icon: Heart,
    title: "Acompanhamento individualizado",
    description: "Cada caso é analisado com cuidado para construir um plano de tratamento compatível com a história e os objetivos do paciente."
  }
];

export const JOURNEY_STEPS = [
  {
    title: "Primeira avaliação",
    description: "Entendemos sua história, tentativas anteriores, exames e objetivos."
  },
  {
    title: "Investigação personalizada",
    description: "Solicitamos ou analisamos exames para identificar possíveis causas da dificuldade de engravidar."
  },
  {
    title: "Definição do plano de cuidado",
    description: "Com base no diagnóstico, indicamos as possibilidades de tratamento mais adequadas para o caso."
  },
  {
    title: "Acompanhamento do tratamento",
    description: "A equipe acompanha cada etapa com orientação, clareza e cuidado."
  },
  {
    title: "Próximos passos",
    description: "Você recebe direcionamento individualizado para seguir com segurança na sua jornada."
  }
];

export const DIFFERENTIALS = [
  "Atendimento humano e individualizado",
  "Estrutura moderna em Muriaé/MG",
  "Tratamentos para infertilidade feminina e masculina",
  "Tecnologia aplicada à reprodução assistida",
  "Clareza em todas as etapas",
  "Acompanhamento ético e transparente",
  "Cuidado para mulheres, homens e casais",
  "Ambiente pensado para acolher"
];

export const EDUCATIONAL_TOPICS = [
  {
    title: "Você sabe quantos óvulos ainda tem?",
    tip: "A reserva ovariana diminui com o tempo. Conhecer seu estoque é o primeiro passo para o planejamento reprodutivo."
  },
  {
    title: "Quando procurar ajuda para engravidar?",
    tip: "Geralmente após 12 meses de tentativas, ou 6 meses para mulheres acima de 35 anos."
  },
  {
    title: "Endometriose pode dificultar a gravidez?",
    tip: "Sim, mas existem diversos caminhos para quem tem endometriose e deseja engravidar."
  },
  {
    title: "O homem também precisa investigar a fertilidade?",
    tip: "Fatores masculinos contribuem em cerca de 40% a 50% dos casos de dificuldade reprodutiva."
  }
];

export const FAQ_DATA = [
  {
    question: "Quando devo procurar uma clínica de fertilidade?",
    answer: "Em geral, recomenda-se buscar avaliação após 12 meses de tentativas sem sucesso. Para mulheres acima de 35 anos, esse prazo costuma ser reduzido para 6 meses. Casos como endometriose, abortos de repetição ou alterações conhecidas também merecem investigação."
  },
  {
    question: "A infertilidade também pode ser masculina?",
    answer: "Sim. Fatores masculinos podem estar presentes em parte dos casos de dificuldade para engravidar. Por isso, a avaliação do homem também é importante."
  },
  {
    question: "A fertilização in vitro (Fiv) é indicada para todos os casos?",
    answer: "Não. A Fertilização In Vitro pode ser indicada em determinadas situações, mas a escolha do tratamento depende da avaliação médica, exames e histórico do casal ou paciente."
  },
  {
    question: "Congelamento de óvulos, embriões ou sêmen é só para quem já tem problema de fertilidade?",
    answer: "Não necessariamente. A preservação da fertilidade pode envolver congelamento de óvulos, embriões ou amostra seminal, conforme idade, exames, objetivo reprodutivo e indicação médica."
  },
  {
    question: "A primeira consulta já define o tratamento?",
    answer: "Nem sempre. A primeira avaliação ajuda a entender o histórico e pode indicar exames complementares antes da definição do melhor caminho."
  },
  {
    question: "A FertMinas atende infertilidade masculina?",
    answer: "Sim. A clínica também atua na investigação da infertilidade masculina, incluindo avaliação urológica e fatores relacionados ao espermograma."
  }
];

export const BLOG_POSTS = [
  {
    slug: "fertilidade-masculina-espermograma",
    title: "Entendendo a Fertilidade Masculina",
    category: "Infertilidade masculina",
    readTime: "2 min de leitura",
    summary: "Entenda por que a avaliação masculina faz parte da investigação da fertilidade e qual é o papel do espermograma no cuidado reprodutivo.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80",
    intro: "Quando a gravidez demora a acontecer, a investigação precisa olhar para o casal ou para a história reprodutiva completa. A fertilidade masculina pode participar de uma parcela importante dos casos, e o espermograma costuma ser o primeiro exame para orientar essa avaliação.",
    sections: [
      {
        heading: "Por que investigar o homem também?",
        body: "A dificuldade para engravidar não deve ser atribuída automaticamente à mulher. Alterações na produção, concentração, motilidade ou formato dos espermatozoides podem reduzir as chances de gravidez espontânea. Por isso, a avaliação masculina deve acontecer de forma integrada, com escuta clínica, exame físico quando indicado e análise seminal."
      },
      {
        heading: "O que o espermograma avalia",
        body: "O espermograma observa aspectos como volume, concentração de espermatozoides, motilidade e morfologia. Um resultado alterado não fecha sozinho um diagnóstico definitivo, mas ajuda o médico a decidir se são necessários novos exames, repetição da coleta, avaliação hormonal, investigação de varicocele ou encaminhamento urológico especializado."
      },
      {
        heading: "Hábitos e saúde geral importam",
        body: "Sono, tabagismo, álcool em excesso, uso de anabolizantes, algumas medicações, infecções, calor testicular, obesidade e doenças crônicas podem se relacionar com a saúde reprodutiva masculina. Nem todos os fatores são reversíveis, mas identificá-los permite um plano de cuidado mais claro."
      },
      {
        heading: "Quando procurar ajuda",
        body: "Em geral, recomenda-se investigação após 12 meses de tentativas sem gravidez, ou após 6 meses quando a parceira tem 35 anos ou mais. A avaliação pode ser antecipada se houver histórico de cirurgia testicular, varicocele, alterações hormonais, infecções, quimioterapia, radioterapia ou espermograma já alterado."
      }
    ],
    takeaway: "A avaliação masculina não é um detalhe: ela ajuda a evitar atrasos, melhora o planejamento e permite escolher o tratamento mais adequado para cada história.",
    sources: [
      { label: "AUA/ASRM Guideline: Diagnosis and treatment of infertility in men", url: "https://www.auanet.org/guidelines-and-quality/guidelines/male-infertility" },
      { label: "ASRM: Fertility evaluation of infertile women", url: "https://integration.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/diagnostic_evaluation_of_the_infertile_female.pdf" }
    ]
  },
  {
    slug: "endometriose-e-gravidez",
    title: "Endometriose: Como ela afeta a gravidez?",
    category: "Endometriose",
    readTime: "3 min de leitura",
    summary: "Veja como a endometriose pode se relacionar com dor, inflamação, anatomia pélvica e fertilidade, e por que o plano precisa ser individualizado.",
    image: "/tratamentos/endometriose.jpg",
    intro: "Endometriose é uma condição ginecológica que pode causar dor pélvica, cólicas intensas, dor nas relações e, em algumas pessoas, dificuldade para engravidar. O impacto na fertilidade varia muito: depende dos sintomas, da idade, da reserva ovariana, do tempo de tentativa e da extensão da doença.",
    sections: [
      {
        heading: "Como pode interferir na fertilidade",
        body: "A endometriose pode provocar inflamação pélvica, aderências, alterações nas trompas, cistos ovarianos chamados endometriomas e mudanças no ambiente onde óvulo, espermatozoide e embrião precisam funcionar. Mesmo assim, muitas mulheres com endometriose engravidam espontaneamente."
      },
      {
        heading: "Diagnóstico não deve esperar anos",
        body: "Dor menstrual incapacitante, dor pélvica persistente, dor nas relações, sintomas intestinais ou urinários cíclicos e infertilidade merecem avaliação. O diagnóstico pode envolver história clínica, exame físico e imagem especializada. A conduta não precisa ser igual para todas as pacientes."
      },
      {
        heading: "Tratamento depende do objetivo",
        body: "Quando o objetivo principal é controlar dor, podem ser considerados medicamentos hormonais e outras medidas clínicas. Quando a prioridade é engravidar, a estratégia muda: pode envolver tentativa programada, cirurgia em casos selecionados, inseminação ou fertilização in vitro, conforme idade, exames e histórico."
      },
      {
        heading: "Cirurgia nem sempre é o primeiro passo",
        body: "A cirurgia pode ajudar em situações específicas, principalmente quando há dor importante, alterações anatômicas ou lesões que precisam de abordagem. Mas operar antes de tentar engravidar ou antes da reprodução assistida deve ser uma decisão cuidadosa, porque também é preciso proteger a reserva ovariana."
      }
    ],
    takeaway: "Endometriose e fertilidade exigem equilíbrio entre controle dos sintomas, tempo reprodutivo e preservação da função ovariana. A melhor conduta nasce da avaliação individual.",
    sources: [
      { label: "ACOG: Endometriosis FAQ", url: "https://www.acog.org/womens-health/faqs/endometriosis" },
      { label: "ACOG: Diagnosis of Endometriosis", url: "https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2026/03/diagnosis-of-endometriosis" }
    ]
  },
  {
    slug: "fiv-mitos-e-verdades",
    title: "Mitos e verdades sobre a fertilização in vitro (Fiv)",
    category: "Fertilização in vitro",
    readTime: "3 min de leitura",
    summary: "Conheça etapas da fertilização in vitro, indicações comuns e pontos que costumam gerar dúvidas antes do início do tratamento.",
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=80",
    intro: "A fertilização in vitro (Fiv) é uma técnica de reprodução assistida em que óvulos e espermatozoides são preparados em laboratório para formar embriões. Apesar de ser um tratamento muito conhecido, ainda existem dúvidas e expectativas irreais em torno do processo.",
    sections: [
      {
        heading: "Mito: a fertilização in vitro (Fiv) é sempre a primeira opção",
        body: "Nem sempre. Alguns casos podem começar com investigação, orientação de tempo fértil, indução da ovulação, cirurgia ou inseminação intrauterina. A fertilização in vitro (Fiv) costuma ser considerada em situações como obstrução tubária, fator masculino importante, idade reprodutiva avançada, baixa reserva ovariana, endometriose em casos selecionados ou falha de tratamentos anteriores."
      },
      {
        heading: "Verdade: o tratamento tem etapas",
        body: "O processo pode incluir estimulação ovariana, acompanhamento por ultrassom e exames, coleta dos óvulos, preparo do sêmen, fertilização em laboratório, cultivo embrionário e transferência do embrião. Em algumas situações, os embriões são congelados para transferência em outro ciclo."
      },
      {
        heading: "Mito: a fertilização in vitro (Fiv) garante gravidez",
        body: "A fertilização in vitro (Fiv) aumenta possibilidades em muitos cenários, mas não garante resultado. As chances dependem de idade, reserva ovariana, qualidade dos gametas, causa da infertilidade, histórico clínico, saúde uterina e características dos embriões. Transparência sobre expectativas é parte essencial do cuidado."
      },
      {
        heading: "Verdade: transferência única pode ser mais segura",
        body: "Em muitos casos, diretrizes modernas favorecem transferir um embrião por vez para reduzir risco de gestação múltipla. Essa decisão depende de idade, prognóstico, qualidade embrionária e histórico do tratamento."
      }
    ],
    takeaway: "A fertilização in vitro (Fiv) é tecnologia, mas também é planejamento. Entender as etapas e limites do tratamento ajuda o paciente a decidir com mais serenidade.",
    sources: [
      { label: "ASRM: It takes more than one", url: "https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/it-takes-more-than-one/" },
      { label: "Mayo Clinic: In vitro fertilization", url: "https://www.mayoclinic.org/tests-procedures/in-vitro-fertilization/about/pac-20384716" }
    ]
  }
];
