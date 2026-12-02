import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  Instagram, 
  MapPin, 
  Clock, 
  ChevronDown, 
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Heart,
  Baby,
  CalendarDays,
  FlaskConical,
  Activity,
  Sparkles,
  Microscope,
  Apple,
  Brain,
  BadgeCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  NAV_LINKS, 
  PAIN_POINTS, 
  TREATMENTS, 
  JOURNEY_STEPS, 
  DIFFERENTIALS, 
  EDUCATIONAL_TOPICS, 
  FAQ_DATA,
  BLOG_POSTS
} from './constants.ts';

const PHONE_DISPLAY = "(32) 3721-9594";
const PHONE_DIGITS = "553237219594";
// Mensagem que já aparece digitada quando o visitante abre o WhatsApp por um botão do site.
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da FertMinas e gostaria de agendar uma consulta.";
const WHATSAPP_URL = `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Mesmo ID usado no fbq('init') do index.html.
const META_PIXEL_ID = '1020719684438788';

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean;
    fbq?: (...args: unknown[]) => void;
  }
}

const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
  if (typeof window.gtag_report_conversion !== 'function') return;

  const link = event.currentTarget;
  const keepsPageOpen =
    link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

  if (keepsPageOpen) {
    window.gtag_report_conversion();
    return;
  }

  event.preventDefault();
  window.gtag_report_conversion(link.href);
};
const INSTAGRAM_URL = "https://www.instagram.com/clinicafertminas/";
const ADDRESS_LINE_1 = "R. Manoel Alves De Araújo Sobrinho, 23 - 2º andar";
const ADDRESS_LINE_2 = "Bloco 4 - Barra, Muriaé - MG, 36884-006";
const BUSINESS_HOURS = "Segunda a sexta, das 08:00 às 17:00";
const SITE_URL = "https://fertminasclinica.com.br";
const SITE_NAME = "FertMinas";
const DEFAULT_TITLE = "FertMinas | Reprodução Assistida, fertilização in vitro (Fiv) e Tratamentos em Muriaé";
const DEFAULT_DESCRIPTION = "Clínica FertMinas em Muriaé/MG. Reprodução assistida, fertilização in vitro (Fiv), inseminação, investigação da infertilidade feminina e masculina e cuidado humanizado.";
const DEFAULT_IMAGE = `${SITE_URL}/recepcao.webp`;
const LOGO_IMAGE = `${SITE_URL}/logo.webp`;
const MEDICAL_TOPICS = [
  'reprodução assistida',
  'fertilização in vitro',
  'fertilização in vitro (Fiv)',
  'inseminação intrauterina',
  'infertilidade feminina',
  'infertilidade masculina',
  'congelamento de óvulos',
  'congelamento de embriões',
  'congelamento seminal',
  'análise genética embrionária',
  'PGT-A',
  'PGT-M',
  'PGT-SR',
  'endometriose e fertilidade',
  'avaliação da fertilidade'
] as const;
const AREA_SERVED = [
  { '@type': 'City', name: 'Muriaé' },
  { '@type': 'AdministrativeArea', name: 'Zona da Mata Mineira' },
  { '@type': 'State', name: 'Minas Gerais' }
] as const;
type BlogPost = (typeof BLOG_POSTS)[number];
type TreatmentPage = (typeof TREATMENT_PAGES)[number];
type LegalModalKey = 'terms' | 'privacy';

const TREATMENT_PAGES = [
  {
    slug: "fertilizacao-in-vitro-fiv",
    title: "Fertilização in vitro (Fiv)",
    category: "Reprodução assistida",
    image: "/tratamentos/fiv.jpg",
    summary: "A fertilização in vitro (Fiv) une óvulos e espermatozoides em laboratório e pode ser indicada em diferentes cenários de infertilidade feminina, masculina ou combinada.",
    intro: "A fertilização in vitro é uma técnica de reprodução assistida em que os óvulos são coletados, fertilizados em laboratório e acompanhados até a formação de embriões. Depois, um embrião pode ser transferido para o útero ou congelado para uso futuro.",
    highlights: ["Avaliação individual antes da indicação", "Estimulação ovariana monitorada", "Fertilização e cultivo embrionário em laboratório", "Transferência embrionária planejada"],
    steps: ["Consulta, revisão de exames e definição do protocolo.", "Estimulação dos ovários com acompanhamento por ultrassom e exames.", "Coleta dos óvulos e preparo da amostra seminal.", "Fertilização em laboratório, cultivo dos embriões e definição da transferência."],
    indications: "Pode ser considerada em obstrução tubária, fator masculino importante, endometriose, idade reprodutiva avançada, baixa reserva ovariana, falha de tratamentos anteriores ou quando a avaliação médica identifica maior benefício com reprodução assistida.",
    sources: [
      { label: "Mayo Clinic: In vitro fertilization", url: "https://www.mayoclinic.org/tests-procedures/in-vitro-fertilization/about/pac-20384716" },
      { label: "ASRM: It takes more than one", url: "https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/it-takes-more-than-one/" }
    ]
  },
  {
    slug: "inseminacao-intrauterina",
    title: "Inseminação Intrauterina",
    category: "Tratamento de baixa complexidade",
    image: "/tratamentos/inseminacao.jpg",
    summary: "A inseminação intrauterina coloca o sêmen preparado diretamente no útero no período fértil, em casos cuidadosamente selecionados.",
    intro: "A inseminação intrauterina, também chamada de IUI, é uma alternativa menos complexa que a fertilização in vitro (Fiv). O procedimento busca aproximar espermatozoides preparados do momento da ovulação, aumentando a chance de encontro com o óvulo.",
    highlights: ["Procedimento ambulatorial", "Pode ser feito com ciclo natural ou estimulado", "Exige avaliação das trompas e do sêmen", "Indicação depende do diagnóstico"],
    steps: ["Avaliação inicial, exames hormonais, imagem e espermograma.", "Monitoramento da ovulação e, quando indicado, uso de medicação.", "Preparo laboratorial da amostra seminal.", "Depósito do sêmen preparado no útero em momento programado."],
    indications: "Pode ser considerada em infertilidade sem causa aparente, alterações leves do sêmen, dificuldades de relação sexual, uso de sêmen de doador ou alguns casos de disfunção ovulatória. Não costuma ser o melhor caminho quando há obstrução tubária bilateral ou fator masculino severo.",
    sources: [
      { label: "Mayo Clinic: Intrauterine insemination", url: "https://www.mayoclinic.org/tests-procedures/intrauterine-insemination/about/pac-20384722" },
      { label: "ASRM: Unexplained infertility guideline", url: "https://www.asrm.org/practice-guidance/practice-committee-documents/evidence-based-treatments-for-couples-with-unexplained-infertility-a-guideline-2020/" }
    ]
  },
  {
    slug: "investigacao-infertilidade-feminina",
    title: "Investigação da infertilidade feminina",
    category: "Diagnóstico reprodutivo",
    image: "/tratamentos/infertilidade feminina.jpg",
    summary: "A investigação busca entender ovulação, reserva ovariana, útero, trompas, endometriose e outros fatores que podem dificultar a gravidez.",
    intro: "Antes de escolher um tratamento, é essencial compreender o motivo da dificuldade para engravidar. A investigação feminina organiza sintomas, histórico, exames laboratoriais e imagem para chegar a um plano de cuidado coerente.",
    highlights: ["História clínica detalhada", "Avaliação da ovulação", "Reserva ovariana e idade reprodutiva", "Útero, trompas e suspeita de endometriose"],
    steps: ["Análise do tempo de tentativa, ciclos menstruais, cirurgias e histórico familiar.", "Solicitação ou revisão de exames hormonais e ultrassom.", "Avaliação de trompas e cavidade uterina quando indicada.", "Discussão das possibilidades: orientação, tratamento clínico, cirurgia ou reprodução assistida."],
    indications: "Recomenda-se avaliação após 12 meses de tentativas sem gravidez, ou após 6 meses quando a mulher tem 35 anos ou mais. A investigação pode começar antes em casos de ciclos irregulares, endometriose, abortos de repetição, baixa reserva ovariana ou alterações conhecidas.",
    sources: [
      { label: "OMS: Infertility fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/infertility" },
      { label: "ASRM: Fertility evaluation of infertile women", url: "https://integration.asrm.org/practice-guidance/practice-committee-documents/fertility-evaluation-of-infertile-women-a-committee-opinion-2021/" },
      { label: "ACOG: Evaluating infertility", url: "https://www.acog.org/womens-health/faqs/evaluating-infertility" }
    ]
  },
  {
    slug: "infertilidade-masculina",
    title: "Infertilidade masculina",
    category: "Urologia reprodutiva",
    image: "/tratamentos/infertilidade masculina.jpg",
    summary: "A avaliação masculina investiga espermograma, varicocele, hormônios, histórico urológico e fatores que podem afetar a produção dos espermatozoides.",
    intro: "A fertilidade masculina faz parte da investigação do casal. O espermograma é um exame inicial importante, mas a interpretação precisa considerar contexto clínico, histórico, exame físico e, em alguns casos, avaliação urológica especializada.",
    highlights: ["Espermograma bem interpretado", "Avaliação de varicocele e histórico testicular", "Investigação hormonal quando indicada", "Plano conjunto com a reprodução assistida"],
    steps: ["Revisão de histórico, medicações, cirurgias, infecções e hábitos.", "Espermograma e repetição quando necessário.", "Exame físico e investigação de varicocele ou alterações hormonais.", "Definição de conduta: tratamento clínico, cirurgia selecionada, IUI, fertilização in vitro (Fiv) ou ICSI."],
    indications: "Deve ser avaliada quando há dificuldade para engravidar, espermograma alterado, histórico de varicocele, trauma, cirurgia testicular, uso de anabolizantes, quimioterapia, radioterapia ou perdas gestacionais recorrentes.",
    sources: [
      { label: "AUA/ASRM: Male infertility guideline", url: "https://www.auanet.org/guidelines-and-quality/guidelines/male-infertility" },
      { label: "ASRM: Semen analysis for fertility assessment", url: "https://www.asrm.org/practice-guidance/coding-resources/coding/coding-andrology/semen-analysis-for-assessment-of-fertility/" }
    ]
  },
  {
    slug: "congelamento-de-ovulos",
    title: "Congelamento de óvulos, embriões e sêmen",
    category: "Preservação da fertilidade",
    image: "/tratamentos/congelamento de ovulos.jpg",
    summary: "Preservação da fertilidade com congelamento de óvulos, embriões ou amostra seminal, conforme indicação médica e planejamento reprodutivo.",
    intro: "A criopreservação pode envolver congelamento de óvulos, congelamento de embriões ou congelamento seminal. A escolha depende de idade, reserva ovariana, sêmen, plano familiar, tratamentos já realizados e objetivos de uso futuro.",
    highlights: ["Congelamento de óvulos", "Congelamento de embriões", "Congelamento seminal", "Preservação da fertilidade com orientação individual"],
    steps: ["Consulta e avaliação do objetivo reprodutivo.", "Definição entre congelamento de óvulos, embriões ou sêmen.", "Coleta e preparo em ambiente apropriado.", "Criopreservação, armazenamento e orientação sobre possibilidades futuras."],
    indications: "Pode ser considerado antes de tratamentos que reduzem fertilidade, em planejamento de maternidade ou paternidade futura, em tratamentos de fertilização in vitro com embriões excedentes, antes de vasectomia, cirurgias, quimioterapia, radioterapia ou quando há necessidade de preservar amostra seminal.",
    sources: [
      { label: "ASRM: Fertility preservation committee opinion", url: "https://www.asrm.org/practice-guidance/practice-committee-documents/fertility-preservation-in-patients-with-medical-indications-a-committee-opinion-2026/" },
      { label: "Johns Hopkins: Freezing eggs", url: "https://www.hopkinsmedicine.org/health/wellness-and-prevention/freezing-eggs-preserving-fertility-for-the-future" }
    ]
  },
  {
    slug: "analise-genetica-embrionaria",
    title: "Análise genética embrionária",
    category: "Genética reprodutiva",
    image: "/tratamentos/fiv.jpg",
    summary: "Avaliação genética de embriões, incluindo PGT-A, PGT-M e PGT-SR, quando indicada no planejamento de fertilização in vitro.",
    intro: "A análise genética embrionária é uma tecnologia complementar à fertilização in vitro. Ela pode ser considerada em situações específicas para avaliar embriões antes da transferência, sempre com indicação individualizada e aconselhamento adequado.",
    highlights: ["PGT-A para rastreio de aneuploidias", "PGT-M: usado para identificar mutações específicas associadas a doenças hereditárias graves, como fibrose cística, doença de Huntington, distrofia muscular de Duchenne e hemofilia", "PGT-SR para rearranjos estruturais", "Aconselhamento antes da decisão"],
    steps: ["Avaliação do histórico reprodutivo e familiar.", "Discussão sobre indicação, limites e tipo de teste.", "Biópsia embrionária em laboratório especializado quando indicada.", "Análise do resultado e definição compartilhada dos próximos passos."],
    indications: "Pode ser discutida em tratamentos de fertilização in vitro quando há idade materna avançada, perdas gestacionais recorrentes, alterações cromossômicas conhecidas, histórico genético familiar ou indicação médica individual.",
    sources: [
      { label: "ASRM: Preimplantation genetic testing for monogenic conditions", url: "https://www.asrm.org/practice-guidance/practice-committee-documents/indications-and-management-of-preimplantation-genetic-testing-for-monogenic-conditions-a-committee-opinion-2023/" },
      { label: "ESHRE: PGT Consortium", url: "https://www.eshre.eu/Data-collection-and-research/Consortia/PGT-Consortium" }
    ]
  },
  {
    slug: "endometriose-e-fertilidade",
    title: "Endometriose e fertilidade",
    category: "Endometriose",
    image: "/tratamentos/endometriose.jpg",
    summary: "O cuidado avalia sintomas, idade, reserva ovariana, extensão da doença e tempo de tentativa para decidir o melhor caminho.",
    intro: "Endometriose pode se relacionar com dor e infertilidade, mas o impacto varia muito. Algumas pacientes engravidam espontaneamente, enquanto outras precisam de tratamento clínico, cirurgia ou reprodução assistida.",
    highlights: ["Diagnóstico orientado por sintomas e imagem", "Proteção da reserva ovariana", "Estratégia alinhada ao desejo de engravidar", "Decisão individualizada sobre cirurgia e fertilização in vitro (Fiv)"],
    steps: ["Mapeamento de sintomas, tempo de tentativa e exames prévios.", "Avaliação de imagem e reserva ovariana.", "Discussão do objetivo principal: dor, gravidez ou ambos.", "Definição entre acompanhamento, cirurgia selecionada ou reprodução assistida."],
    indications: "É indicado procurar avaliação quando há cólica incapacitante, dor pélvica, dor nas relações, sintomas cíclicos intestinais ou urinários, endometrioma, infertilidade ou desejo de engravidar com diagnóstico prévio de endometriose.",
    sources: [
      { label: "ACOG: Endometriosis FAQ", url: "https://www.acog.org/womens-health/faqs/endometriosis" },
      { label: "ACOG: Diagnosis of endometriosis", url: "https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2026/03/diagnosis-of-endometriosis" }
    ]
  },
  {
    slug: "avaliacao-da-fertilidade",
    title: "Avaliação da fertilidade",
    category: "Planejamento reprodutivo",
    image: "/tratamentos/fertilidade.jpg",
    summary: "A avaliação organiza exames e histórico para entender reserva ovariana, ovulação, sêmen, idade e riscos antes ou durante as tentativas.",
    intro: "Avaliar a fertilidade não serve apenas para quem já recebeu diagnóstico de infertilidade. Também pode ajudar pessoas e casais que desejam planejar o futuro, antecipar riscos ou tomar decisões com mais clareza.",
    highlights: ["Consulta pré-concepcional", "Reserva ovariana e ciclos menstruais", "Espermograma quando aplicável", "Orientação de timing e próximos passos"],
    steps: ["Entendimento dos objetivos e do momento de vida.", "Revisão de histórico menstrual, ginecológico, urológico e familiar.", "Exames personalizados conforme idade e sintomas.", "Plano com orientação, seguimento ou encaminhamento para tratamento."],
    indications: "Pode ser útil antes de iniciar tentativas, após meses sem gravidez, antes de adiar maternidade ou paternidade, em ciclos irregulares, histórico de endometriose, perdas gestacionais ou dúvidas sobre reserva ovariana.",
    sources: [
      { label: "ACOG: Evaluating infertility", url: "https://www.acog.org/womens-health/faqs/evaluating-infertility" },
      { label: "ASRM: Fertility evaluation", url: "https://integration.asrm.org/practice-guidance/practice-committee-documents/fertility-evaluation-of-infertile-women-a-committee-opinion-2021/" }
    ]
  },
  {
    slug: "acompanhamento-individualizado",
    title: "Acompanhamento individualizado",
    category: "Cuidado contínuo",
    image: "/tratamentos/acompanhamento medico.jpg",
    summary: "O acompanhamento integra diagnóstico, tratamento, acolhimento e revisão de plano conforme a resposta de cada paciente.",
    intro: "Em reprodução humana, duas pessoas com o mesmo diagnóstico podem precisar de caminhos diferentes. O acompanhamento individualizado considera idade, exames, tempo de tentativa, sintomas, valores pessoais e resposta ao tratamento.",
    highlights: ["Plano construído com a paciente ou casal", "Revisão de exames e expectativas", "Ajustes conforme resposta ao tratamento", "Comunicação clara em cada etapa"],
    steps: ["Primeira conversa para entender história e prioridades.", "Organização da investigação e dos tratamentos possíveis.", "Definição compartilhada do próximo passo.", "Reavaliação contínua para ajustar condutas e expectativas."],
    indications: "É indicado para quem está iniciando a investigação, já fez tratamentos anteriores, tem múltiplos fatores envolvidos ou precisa de clareza para decidir entre acompanhamento, cirurgia, IUI, fertilização in vitro (Fiv) ou preservação da fertilidade.",
    sources: [
      { label: "ACOG: Treating infertility", url: "https://www.acog.org/womens-health/faqs/treating-infertility" },
      { label: "ASRM: Reproductive medicine patient education", url: "https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/it-takes-more-than-one/" }
    ]
  }
] as const;

function getLegacyBlogSlugFromHash() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  return hash.startsWith('#blog/') ? hash.replace('#blog/', '') : null;
}

function getLegacyTreatmentSlugFromHash() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  return hash.startsWith('#tratamentos/') ? hash.replace('#tratamentos/', '') : null;
}

function getRouteStateFromLocation() {
  if (typeof window === 'undefined') {
    return { blogSlug: null, treatmentSlug: null };
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const blogPrefix = '/blog/';
  const treatmentPrefix = '/tratamentos/';

  if (normalizedPath.startsWith(blogPrefix)) {
    return {
      blogSlug: decodeURIComponent(normalizedPath.replace(blogPrefix, '')),
      treatmentSlug: null
    };
  }

  if (normalizedPath.startsWith(treatmentPrefix)) {
    return {
      blogSlug: null,
      treatmentSlug: decodeURIComponent(normalizedPath.replace(treatmentPrefix, ''))
    };
  }

  return {
    blogSlug: getLegacyBlogSlugFromHash(),
    treatmentSlug: getLegacyTreatmentSlugFromHash()
  };
}

function replaceLegacyHashRoute() {
  if (typeof window === 'undefined') return;

  const blogSlug = getLegacyBlogSlugFromHash();
  const treatmentSlug = getLegacyTreatmentSlugFromHash();

  if (blogSlug) {
    window.history.replaceState(null, '', `/blog/${blogSlug}`);
  } else if (treatmentSlug) {
    window.history.replaceState(null, '', `/tratamentos/${treatmentSlug}`);
  }
}

function absoluteUrl(path: string) {
  return `${SITE_URL}${path}`;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

function setCanonical(url: string) {
  let element = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', url);
}

function setStructuredData(data: unknown) {
  const scriptId = 'fertminas-page-schema';
  let element = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!element) {
    element = document.createElement('script');
    element.id = scriptId;
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

function updatePageSeo(blogPost: BlogPost | null, treatmentPage: TreatmentPage | null) {
  if (typeof document === 'undefined') return;

  const isBlog = Boolean(blogPost);
  const isTreatment = Boolean(treatmentPage);
  const path = blogPost ? `/blog/${blogPost.slug}` : treatmentPage ? `/tratamentos/${treatmentPage.slug}` : '/';
  const title = blogPost
    ? `${blogPost.title} | Blog FertMinas`
    : treatmentPage
      ? `${treatmentPage.title} em Muriaé | FertMinas`
      : DEFAULT_TITLE;
  const description = blogPost?.summary ?? treatmentPage?.summary ?? DEFAULT_DESCRIPTION;
  const image = blogPost?.image ?? treatmentPage?.image ?? DEFAULT_IMAGE;
  const url = absoluteUrl(path);

  document.title = title;
  setCanonical(url);
  setMeta('name', 'description', description);
  setMeta('name', 'robots', 'index, follow, max-image-preview:large');
  setMeta('property', 'og:type', isBlog ? 'article' : 'website');
  setMeta('property', 'og:locale', 'pt_BR');
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:alt', `${title} - FertMinas em Muriaé`);
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:url', url);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'twitter:image', image);
  if (blogPost) {
    setMeta('property', 'article:section', blogPost.category);
    setMeta('property', 'article:modified_time', '2026-05-14T00:00:00-03:00');
  } else {
    removeMeta('property', 'article:section');
    removeMeta('property', 'article:modified_time');
  }

  const organization = {
    '@type': 'MedicalClinic',
    '@id': `${SITE_URL}/#clinic`,
    name: 'FertMinas',
    legalName: 'Fertminas Muriae Ltda.',
    url: SITE_URL,
    logo: LOGO_IMAGE,
    image: [DEFAULT_IMAGE, LOGO_IMAGE],
    telephone: `+${PHONE_DIGITS}`,
    taxID: '30.706.059/0001-60',
    priceRange: '$$',
    medicalSpecialty: 'Gynecologic',
    knowsAbout: MEDICAL_TOPICS,
    areaServed: AREA_SERVED,
    sameAs: [INSTAGRAM_URL],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${ADDRESS_LINE_1} - Bloco 4`,
      addressLocality: 'Muriaé',
      addressRegion: 'MG',
      postalCode: '36884-006',
      addressCountry: 'BR'
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${PHONE_DIGITS}`,
      contactType: 'appointments',
      areaServed: 'BR',
      availableLanguage: 'Portuguese'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tratamentos e avaliações em fertilidade',
      itemListElement: TREATMENT_PAGES.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: item.title,
          description: item.summary,
          url: absoluteUrl(`/tratamentos/${item.slug}`),
          provider: { '@id': `${SITE_URL}/#clinic` }
        }
      }))
    }
  };

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
    ...(blogPost ? [{ '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/#blog') }] : []),
    ...(treatmentPage ? [{ '@type': 'ListItem', position: 2, name: 'Tratamentos', item: absoluteUrl('/#tratamentos') }] : []),
    ...((blogPost || treatmentPage) ? [{ '@type': 'ListItem', position: 3, name: blogPost?.title ?? treatmentPage?.title, item: url }] : [])
  ];

  const pageSchema = blogPost
    ? {
        '@type': 'Article',
        headline: blogPost.title,
        description: blogPost.summary,
        image: blogPost.image,
        inLanguage: 'pt-BR',
        author: { '@id': `${SITE_URL}/#clinic` },
        publisher: { '@id': `${SITE_URL}/#clinic` },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url
        },
        articleSection: blogPost.category,
        datePublished: '2026-05-14',
        dateModified: '2026-05-14',
        about: blogPost.category,
        isPartOf: { '@id': `${SITE_URL}/#website` }
      }
    : treatmentPage
      ? {
          '@type': 'MedicalWebPage',
          name: treatmentPage.title,
          description: treatmentPage.summary,
          url,
          image: treatmentPage.image,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          primaryImageOfPage: treatmentPage.image,
          reviewedBy: { '@id': `${SITE_URL}/#clinic` },
          provider: { '@id': `${SITE_URL}/#clinic` },
          audience: {
            '@type': 'MedicalAudience',
            audienceType: 'Pacientes em investigação ou tratamento de fertilidade'
          },
          about: {
            '@type': 'MedicalProcedure',
            name: treatmentPage.title,
            description: treatmentPage.summary,
            medicalSpecialty: 'Gynecologic',
            provider: { '@id': `${SITE_URL}/#clinic` }
          }
        }
      : {
          '@type': 'WebPage',
          name: SITE_NAME,
          url: SITE_URL,
          '@id': `${SITE_URL}/#homepage`,
          inLanguage: 'pt-BR',
          description: DEFAULT_DESCRIPTION,
          primaryImageOfPage: DEFAULT_IMAGE,
          about: { '@id': `${SITE_URL}/#clinic` },
          publisher: { '@id': `${SITE_URL}/#clinic` },
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: { '@id': `${SITE_URL}/#clinic` }
        };

  const faqSchema = !isBlog && !isTreatment
    ? {
        '@type': 'FAQPage',
        mainEntity: FAQ_DATA.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      }
    : null;

  setStructuredData({
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${SITE_URL}/#clinic` }
      },
      pageSchema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      },
      ...(faqSchema ? [faqSchema] : [])
    ]
  });
}

function TreatmentDetailPage({
  page,
  icon: Icon,
  onBack,
  onContact
}: {
  page: TreatmentPage;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  onBack: () => void;
  onContact: () => void;
}) {
  return (
    <main className="pt-28 lg:pt-36 bg-white">
      <section className="bg-slate-950 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-20">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-primary-light hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Voltar aos tratamentos
          </button>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_420px] gap-10 lg:gap-14 items-center">
            <div>
              <span className="block w-fit px-3 py-1 bg-white/10 text-primary-light text-xs font-bold rounded-full border border-white/15 tracking-widest mb-8">
                {page.category}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
                {page.title}
              </h1>
              <p className="mt-8 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl">
                {page.summary}
              </p>
            </div>
            <div className="rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-primary-dark/25">
              <img
                src={page.image}
                alt={page.title}
                className="w-full aspect-[4/3] lg:aspect-[5/6] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-12 py-12 lg:py-20">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12 items-start">
          <div className="min-w-0">
            <div className="bg-slate-50 border border-slate-100 rounded-[2rem] p-6 sm:p-8 mb-12">
              <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center mb-6">
                <Icon size={28} />
              </div>
              <p className="text-slate-700 text-lg leading-relaxed">
                {page.intro}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              {page.highlights.map((item) => (
                <div key={item} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <h2 className="font-display text-3xl font-bold text-slate-950 mb-6">
              Como costuma funcionar
            </h2>
            <div className="space-y-4 mb-12">
              {page.steps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-2xl border border-slate-100 p-5">
                  <div className="w-8 h-8 rounded-full bg-primary-light text-primary flex items-center justify-center font-black text-sm shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-slate-600 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-primary-light border border-primary/15 rounded-[2rem] p-6 sm:p-8 mb-12">
              <h2 className="text-[10px] font-black uppercase tracking-[0.24em] text-primary mb-3">
                Quando pode ser indicado
              </h2>
              <p className="text-primary-dark text-lg leading-relaxed">
                {page.indications}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2 className="font-display text-2xl font-bold text-slate-950 mb-4">
                Fontes consultadas
              </h2>
              <div className="space-y-3">
                {page.sources.map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-sm text-slate-500 hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} className="mt-0.5 shrink-0" />
                    <span>{source.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
            <h2 className="font-display text-xl font-bold text-slate-950 mb-3">
              Quer entender se faz sentido para você?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              O melhor tratamento depende de história, exames, idade, objetivos e avaliação médica.
            </p>
            <button
              onClick={onContact}
              className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              Agendar consulta
              <ArrowRight size={18} />
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}

function BlogArticlePage({ post, onBack, onContact }: { post: BlogPost; onBack: () => void; onContact: () => void }) {
  return (
    <main className="pt-28 lg:pt-36 bg-white">
      <article>
        <header className="bg-slate-50 border-b border-slate-100">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-12 py-12 lg:py-16">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-primary hover:text-primary-dark transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Voltar ao blog
            </button>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="px-3 py-1 bg-primary-light text-primary text-xs font-bold rounded-full border border-primary/15 tracking-widest">
                {post.category}
              </span>
              <span className="px-3 py-1 bg-white text-slate-500 text-xs font-bold rounded-full border border-slate-100 tracking-widest">
                {post.readTime}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-slate-950 leading-tight tracking-tight max-w-4xl">
              {post.title}
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
              {post.summary}
            </p>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-12 py-10 lg:py-16">
          <div className="rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/5 border border-slate-100 mb-12">
            <img
              src={post.image}
              alt={post.title}
              className="w-full aspect-[16/10] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid lg:grid-cols-[1fr_280px] gap-12 items-start">
            <div className="min-w-0">
              <p className="text-xl leading-relaxed text-slate-700 font-medium mb-10">
                {post.intro}
              </p>

              <div className="space-y-10">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-4">
                      {section.heading}
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>

              <div className="mt-12 bg-primary-light border border-primary/15 rounded-[2rem] p-6 sm:p-8">
                <h2 className="text-[10px] font-black uppercase tracking-[0.24em] text-primary mb-3">
                  Em resumo
                </h2>
                <p className="text-primary-dark font-display text-xl leading-relaxed">
                  {post.takeaway}
                </p>
              </div>

              <div className="mt-12 border-t border-slate-100 pt-8">
                <h2 className="font-display text-2xl font-bold text-slate-950 mb-4">
                  Fontes consultadas
                </h2>
                <div className="space-y-3">
                  {post.sources.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 text-sm text-slate-500 hover:text-primary transition-colors"
                    >
                      <ExternalLink size={16} className="mt-0.5 shrink-0" />
                      <span>{source.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
              <h2 className="font-display text-xl font-bold text-slate-950 mb-3">
                Precisa avaliar seu caso?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                O conteúdo é informativo e não substitui consulta. Uma avaliação individual ajuda a entender exames, histórico e próximos passos.
              </p>
              <button
                onClick={onContact}
                className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
              >
                Falar com a clínica
                <ArrowRight size={18} />
              </button>
            </aside>
          </div>
        </div>
      </article>
    </main>
  );
}

const LEGAL_CONTENT: Record<LegalModalKey, { title: string; updatedAt: string; description: string; sections: Array<{ heading: string; body: string }> }> = {
  terms: {
    title: "Termos de Uso",
    updatedAt: "Atualizado em 26 de maio de 2026",
    description: "Regras para navegação, conteúdo informativo e contato com a FertMinas.",
    sections: [
      {
        heading: "1. Identificação da responsável pelo site",
        body: "O site https://fertminasclinica.com.br é mantido por Fertminas Muriae Ltda., CNPJ 30.706.059/0001-60, com atendimento na R. Manoel Alves De Araújo Sobrinho, 23 - 2º andar - Bloco 4, Barra, Muriaé - MG, 36884-006, telefone/WhatsApp (32) 3721-9594."
      },
      {
        heading: "2. Aceitação e finalidade",
        body: "Ao navegar ou utilizar os canais disponibilizados no site, você declara ciência destes Termos. O site divulga informações institucionais, educativas e formas de contato relacionadas à reprodução assistida, preservação da fertilidade, avaliação e acompanhamento."
      },
      {
        heading: "3. Conteúdo médico",
        body: "O conteúdo é informativo e não substitui consulta, avaliação clínica, diagnóstico, prescrição ou acompanhamento individualizado. A indicação de exames e tratamentos depende da análise de profissional habilitado. O site não presta atendimento de urgência ou emergência."
      },
      {
        heading: "4. Agendamento, contato e consulta online",
        body: "Botões de contato, WhatsApp, formulários e a indicação de primeira consulta online facilitam solicitações iniciais. O envio de mensagem não confirma agendamento, não garante indicação de tratamento ou resultado e não constitui, por si só, relação médico-paciente."
      },
      {
        heading: "5. Responsabilidade do usuário",
        body: "Ao enviar informações, o usuário deve informar dados verdadeiros, atuais e próprios ou atuar com autorização adequada. Evite transmitir dados sensíveis desnecessários ou informações de terceiros sem autorização."
      },
      {
        heading: "6. Uso permitido e condutas proibidas",
        body: "É proibido utilizar o site para finalidades ilícitas, violar direitos, enviar conteúdo malicioso, tentar obter acesso não autorizado, interferir no funcionamento do site ou coletar informações de forma automatizada abusiva."
      },
      {
        heading: "7. Propriedade intelectual",
        body: "Textos, identidade visual, logotipos, fotografias, layout e demais conteúdos próprios da FertMinas são protegidos pela legislação aplicável. A consulta pessoal é permitida; reprodução, alteração ou uso comercial dependem de autorização, salvo hipóteses legais."
      },
      {
        heading: "8. Links e plataformas de terceiros",
        body: "O site pode direcionar para WhatsApp, Instagram e fontes externas de informação. Esses serviços possuem termos e políticas próprios; a FertMinas não controla seu funcionamento ou tratamento de dados fora de seus ambientes."
      },
      {
        heading: "9. Disponibilidade e atualização",
        body: "Buscamos manter informações corretas e acesso disponível, mas o site pode passar por alterações, manutenção ou indisponibilidades. Conteúdos, serviços e estes Termos podem ser atualizados para refletir mudanças operacionais, técnicas ou legais."
      },
      {
        heading: "10. Legislação e contato",
        body: "Estes Termos são regidos pela legislação brasileira. Dúvidas sobre o uso do site podem ser encaminhadas pelo telefone/WhatsApp (32) 3721-9594 ou presencialmente no endereço informado acima."
      }
    ]
  },
  privacy: {
    title: "Política de Privacidade",
    updatedAt: "Atualizada em 26 de maio de 2026",
    description: "Como a FertMinas trata dados pessoais nos canais digitais, em conformidade com a LGPD.",
    sections: [
      {
        heading: "1. Controladora e escopo",
        body: "A Fertminas Muriae Ltda., CNPJ 30.706.059/0001-60, é a controladora dos dados pessoais tratados por meio do site https://fertminasclinica.com.br e dos contatos iniciados a partir dele. Esta Política descreve o tratamento relacionado à navegação e ao atendimento inicial pelos canais indicados no site."
      },
      {
        heading: "2. Dados informados pelo usuário",
        body: "Ao solicitar contato ou agendamento, podem ser recebidos nome, e-mail, telefone/WhatsApp e o conteúdo da mensagem, além de dados necessários para responder à solicitação. Não é necessário criar conta para navegar pelo site."
      },
      {
        heading: "3. Dados pessoais sensíveis e de saúde",
        body: "Informações sobre saúde, fertilidade, histórico clínico e exames são dados sensíveis. Evite enviá-los em mensagens iniciais além do necessário. Quando o usuário voluntariamente os fornece para atendimento, o tratamento ocorre de modo restrito, confidencial e compatível com assistência ou tutela da saúde, quando aplicável."
      },
      {
        heading: "4. Finalidades",
        body: "Os dados podem ser utilizados para responder contatos, organizar solicitações de consulta presencial ou online, prestar orientações administrativas, confirmar informações, preservar a segurança dos canais, cumprir obrigações legais ou regulatórias e exercer direitos em procedimentos administrativos ou judiciais."
      },
      {
        heading: "5. Bases legais",
        body: "O tratamento é realizado conforme a Lei nº 13.709/2018 (LGPD), incluindo, conforme o caso, procedimentos preliminares solicitados pelo titular, cumprimento de obrigação legal ou regulatória, exercício regular de direitos, legítimo interesse em atividades administrativas compatíveis e tutela da saúde por profissionais ou serviços de saúde para dados sensíveis."
      },
      {
        heading: "6. Compartilhamento e operadores",
        body: "A FertMinas não vende dados pessoais. Dados podem ser acessados por profissionais e equipe autorizada ou compartilhados com provedores de tecnologia, hospedagem e comunicação necessários ao atendimento, sempre de modo compatível com a finalidade, ou com autoridades quando exigido por lei."
      },
      {
        heading: "7. Canais de terceiros",
        body: "Ao escolher contatar a clínica via WhatsApp ou acessar Instagram, o usuário também utiliza plataformas de terceiros, sujeitas às respectivas políticas de privacidade e práticas de transferência ou armazenamento de dados."
      },
      {
        heading: "8. Retenção e eliminação",
        body: "Os dados são mantidos pelo período necessário para atendimento da solicitação, continuidade do relacionamento, cumprimento de obrigações legais, regulatórias ou profissionais e defesa de direitos. Quando não houver fundamento para conservação, poderão ser eliminados ou anonimizados."
      },
      {
        heading: "9. Segurança",
        body: "São adotadas medidas técnicas e administrativas razoáveis para proteger dados contra acesso não autorizado, perda, alteração ou divulgação indevida. Ainda assim, nenhuma transmissão pela internet é integralmente isenta de riscos."
      },
      {
        heading: "10. Direitos do titular",
        body: "Nos termos da LGPD, o titular pode solicitar confirmação e acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados irregularmente, portabilidade quando aplicável, informação sobre compartilhamentos, revogação do consentimento e oposição nos casos cabíveis, além de peticionar perante a ANPD. Obrigações legais podem limitar algumas solicitações."
      },
      {
        heading: "11. Como exercer direitos",
        body: "Solicitações relacionadas a dados pessoais podem ser feitas pelo telefone/WhatsApp (32) 3721-9594 ou presencialmente na R. Manoel Alves De Araújo Sobrinho, 23 - 2º andar - Bloco 4, Barra, Muriaé - MG, 36884-006. Poderemos solicitar confirmação de identidade para proteger o titular."
      },
      {
        heading: "12. Crianças e adolescentes",
        body: "Quando o atendimento envolver criança ou adolescente, informações devem ser fornecidas pelo responsável legal ou com sua participação, observando o melhor interesse do menor e as regras aplicáveis."
      },
      {
        heading: "13. Atualizações desta Política",
        body: "Esta Política pode ser revisada para refletir alterações em canais, processos ou normas aplicáveis. A versão vigente e sua data de atualização estarão disponíveis neste modal."
      }
    ]
  }
};

function LegalModal({ type, onClose }: { type: LegalModalKey; onClose: () => void }) {
  const content = LEGAL_CONTENT[type];
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      aria-describedby="legal-modal-description"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="max-h-[86vh] w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-slate-100 p-6 sm:p-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-primary">{content.updatedAt}</p>
            <h2 id="legal-modal-title" className="mt-2 font-display text-3xl font-bold text-slate-950">
              {content.title}
            </h2>
            <p id="legal-modal-description" className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              {content.description}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-slate-50 p-3 text-slate-500 transition-colors hover:bg-primary hover:text-white"
            aria-label="Fechar modal"
          >
            <X size={20} />
          </button>
        </div>
        <div className="max-h-[62vh] overflow-y-auto p-6 sm:p-8">
          <div className="mb-8 rounded-2xl bg-primary-light p-5 text-sm leading-relaxed text-slate-700">
            <strong className="text-primary-dark">Fertminas Muriae Ltda.</strong><br />
            CNPJ: 30.706.059/0001-60
          </div>
          <div className="space-y-7">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="font-display text-xl font-bold text-slate-950">{section.heading}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>
          {type === 'privacy' && (
            <p className="mt-8 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-500">
              Referências: <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">Lei Geral de Proteção de Dados (LGPD)</a> e <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1/direito-dos-titulares" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">Direitos dos Titulares - ANPD</a>.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(() => getRouteStateFromLocation().blogSlug);
  const [activeTreatmentSlug, setActiveTreatmentSlug] = useState<string | null>(() => getRouteStateFromLocation().treatmentSlug);
  const [legalModal, setLegalModal] = useState<LegalModalKey | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormState({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    replaceLegacyHashRoute();
    const handleRouteChange = () => {
      const routeState = getRouteStateFromLocation();
      setActiveBlogSlug(routeState.blogSlug);
      setActiveTreatmentSlug(routeState.treatmentSlug);
    };
    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const activeBlogPost = BLOG_POSTS.find((post) => post.slug === activeBlogSlug) ?? null;
  const activeTreatmentIndex = TREATMENT_PAGES.findIndex((page) => page.slug === activeTreatmentSlug);
  const activeTreatmentPage = activeTreatmentIndex >= 0 ? TREATMENT_PAGES[activeTreatmentIndex] : null;
  const activeTreatment = activeTreatmentIndex >= 0 ? TREATMENTS[activeTreatmentIndex] : null;

  useEffect(() => {
    updatePageSeo(activeBlogPost, activeTreatmentPage);
  }, [activeBlogPost, activeTreatmentPage]);

  // Meta Pixel: o PageView do carregamento já é enviado pelo index.html.
  // Aqui enviamos um novo PageView quando a navegação interna troca de página.
  // Usa trackSingle porque o fbevents descarta um segundo fbq('track', 'PageView') na mesma carga,
  // e adia o envio para fora do clique que causou a navegação (o fbevents perde eventos disparados nele).
  const lastPixelPathRef = useRef(window.location.pathname);
  useEffect(() => {
    const path = window.location.pathname;
    if (path === lastPixelPathRef.current) return;
    lastPixelPathRef.current = path;
    const timer = window.setTimeout(() => window.fbq?.('trackSingle', META_PIXEL_ID, 'PageView'), 300);
    return () => window.clearTimeout(timer);
  }, [activeBlogPost, activeTreatmentPage]);

  const scrollTo = (id: string) => {
    const targetId = id.replace('#', '');
    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (activeBlogSlug || activeTreatmentSlug) {
      setActiveBlogSlug(null);
      setActiveTreatmentSlug(null);
      window.history.pushState(null, '', `/${id}`);
      window.setTimeout(scrollToTarget, 0);
    } else {
      scrollToTarget();
    }

    setIsMenuOpen(false);
  };

  const openBlogPost = (slug: string) => {
    setActiveBlogSlug(slug);
    setActiveTreatmentSlug(null);
    window.history.pushState(null, '', `/blog/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTreatmentPage = (slug: string) => {
    setActiveTreatmentSlug(slug);
    setActiveBlogSlug(null);
    window.history.pushState(null, '', `/tratamentos/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToBlog = () => {
    setActiveBlogSlug(null);
    window.history.pushState(null, '', '/#blog');
    window.setTimeout(() => {
      document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const backToTreatments = () => {
    setActiveTreatmentSlug(null);
    window.history.pushState(null, '', '/#tratamentos');
    window.setTimeout(() => {
      document.getElementById('tratamentos')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white selection:bg-primary/30">
      {/* Cabeçalho */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-primary/15 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 items-center justify-between flex">
          <div className="flex items-center cursor-pointer" onClick={() => scrollTo('#inicio')}>
            <div className="relative group">
              <div className="w-44 sm:w-52 h-14 flex items-center justify-start transition-transform group-hover:scale-[1.02]">
                <img
                  src="/logo.webp"
                  className="w-full h-full object-contain object-left"
                  alt="Logo FertMinas"
                />
              </div>
            </div>
            <div className="hidden">
              <span className="font-display font-bold text-2xl tracking-tighter text-primary-dark leading-none">
                FertMinas
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-black">
                Reprodução Humana
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <a 
              href={WHATSAPP_URL}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-dark text-white px-7 py-3 rounded-full text-sm font-semibold transition-all shadow-lg shadow-primary/15 hover:scale-105 active:scale-95"
            >
                Agendar consulta
            </a>
          </nav>

          <button 
            className="lg:hidden p-2 text-slate-700 hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Menu mobile */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t overflow-hidden shadow-xl"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollTo(link.href)}
                    className="text-left py-2 text-lg font-medium text-slate-700 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                <a 
                  href={WHATSAPP_URL}
                  onClick={handleWhatsAppClick}
                  className="bg-primary text-white text-center py-4 rounded-2xl text-lg font-semibold mt-2"
                >
                  Agendar consulta
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {activeTreatmentPage && activeTreatment ? (
        <TreatmentDetailPage
          page={activeTreatmentPage}
          icon={activeTreatment.icon}
          onBack={backToTreatments}
          onContact={() => scrollTo('#contato')}
        />
      ) : activeBlogPost ? (
        <BlogArticlePage
          post={activeBlogPost}
          onBack={backToBlog}
          onContact={() => scrollTo('#contato')}
        />
      ) : (
        <>
      {/* Banner principal */}
      <section id="inicio" className="relative pt-32 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx="80" cy="20" r="40" fill="url(#heroGrad)" />
            <defs>
              <radialGradient id="heroGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2765A2" stopOpacity="0.55" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 grid lg:grid-cols-[minmax(0,1.0fr)_minmax(520px,1.0fr)] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="min-w-0"
          >
            <div className="inline-block px-3 py-1 bg-primary-light text-primary text-xs font-bold rounded-full mb-8 border border-primary/15 tracking-widest">
              MURIAÉ / MG
            </div>
            <h1 className="font-display text-[40px] sm:text-[48px] lg:text-[72px] font-light leading-[1.05] tracking-tight text-slate-900 mb-8">
              Ciência, <span className="font-serif italic text-primary">acolhimento</span> e cuidado individualizado
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-lg leading-relaxed font-medium">
              Na FertMinas, unimos tecnologia de ponta e sensibilidade humana para transformar o sonho da família em realidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href={WHATSAPP_URL}
                onClick={handleWhatsAppClick}
                className="group flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-emerald-100"
              >
                <Phone size={20} />
                Agendar consulta
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => scrollTo('#tratamentos')}
                className="flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-600 px-8 py-5 rounded-2xl font-bold transition-all border-2 border-slate-200"
              >
                Ver Tratamentos
              </button>
            </div>

            <div className="mt-14 lg:mt-16 grid grid-cols-3 gap-4 sm:gap-8 lg:flex lg:gap-12 border-t border-slate-200 pt-8 lg:pt-10">
              {[
                { val: "+7", label: "Anos de Excelência" }
              ].map((stat, i) => (
                <div key={i} className="min-w-0">
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tighter">{stat.val}</div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-slate-400 font-bold mt-1 leading-tight break-words">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative isolate"
          >
            <div className="absolute inset-6 translate-x-5 translate-y-5 rounded-[2rem] lg:rounded-[3rem] bg-primary-light border border-primary/10" />
            <div className="relative z-10 overflow-hidden rounded-[2rem] lg:rounded-[3rem] shadow-[0_36px_90px_-24px_rgba(39,101,162,0.3)]">
              <img
                src="/hero.jpg"
                alt="Família segurando um bebê recém-nascido"
                className="w-full aspect-[5/6] sm:aspect-[5/6] lg:aspect-[5/6] object-cover object-[62%_45%]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/5 to-transparent" />
              <motion.svg
                viewBox="0 0 220 96"
                className="absolute right-4 top-4 w-36 sm:w-44 text-white/85 drop-shadow-xl"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M12 62C42 24 70 24 110 54S178 86 208 38"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2.2, delay: 0.7, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="208"
                  cy="38"
                  r="6"
                  fill="currentColor"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.svg>
              <div className="absolute left-5 right-5 bottom-5 rounded-2xl bg-white/88 p-5 shadow-xl backdrop-blur-md lg:left-6 lg:right-6 lg:bottom-6">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Heart size={24} fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-slate-950 leading-tight">Cuidado para cada sonho</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-1">Família, ciência e acolhimento</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dor e acolhimento */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Quando engravidar não acontece naturalmente, investigar é o primeiro passo
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Muitas pessoas passam meses ou anos tentando engravidar sem saber exatamente o motivo. 
              A infertilidade pode ter causas femininas, masculinas ou envolver fatores combinados. 
              Uma avaliação especializada é essencial para entender o cenário e indicar o caminho mais adequado.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PAIN_POINTS.map((point, i) => {
              const PointIcon = [Clock, Heart, Activity, FlaskConical][i % 4];

              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="w-11 h-11 rounded-2xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <PointIcon size={20} />
                  </div>
                  <span className="text-slate-700 font-medium leading-snug">{point}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <a 
              href={WHATSAPP_URL}
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
            >
              Quero entender minhas possibilidades <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Quando buscar tratamento */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-10 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.28em] text-primary mb-5">
                <Clock size={16} />
                Quando buscar o tratamento?
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-slate-950 leading-[1.05] tracking-tight">
                O tempo de tentativa também é um sinal importante
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                Em geral, a avaliação com especialista em fertilidade é recomendada após <strong className="text-slate-900">12 meses de tentativas sem gravidez</strong>, quando a mulher tem menos de 35 anos.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Para mulheres com <strong className="text-slate-900">35 anos ou mais</strong>, esse prazo costuma ser reduzido para <strong className="text-slate-900">6 meses</strong>, porque o tempo reprodutivo passa a ter um peso maior na investigação e na escolha do tratamento.
              </p>
              <a
                href="https://www.who.int/news-room/fact-sheets/detail/infertility"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 rounded-2xl bg-primary-light px-4 py-3 text-sm font-semibold text-primary-dark hover:text-primary transition-colors"
              >
                <ExternalLink size={16} className="mt-0.5 shrink-0" />
                Fonte: a OMS define infertilidade após 12 meses ou mais de relações regulares sem proteção.
              </a>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7 }}
                className="relative overflow-hidden rounded-[2rem] border border-slate-100 shadow-2xl shadow-primary/10"
              >
                <img
                  src="/recepcao.webp"
                  alt="Recepção da Clínica FertMinas em Muriaé"
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                <motion.svg
                  viewBox="0 0 180 90"
                  className="absolute right-4 top-4 w-32 text-white/80"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M8 74C36 36 58 36 90 58C122 80 144 78 172 20"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: 'easeInOut' }}
                  />
                </motion.svg>
                <div className="absolute left-4 bottom-4 right-4 flex items-center gap-3 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
                  <div className="w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
                    <CalendarDays size={22} />
                  </div>
                  <p className="text-sm font-bold text-slate-800 leading-snug">
                    O momento certo de investigar ajuda a evitar atrasos no cuidado.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="mt-10 lg:mt-14 grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Menos de 35 anos',
                text: 'Procure avaliação após 12 meses de tentativas regulares sem gestação.'
              },
              {
                title: '35 anos ou mais',
                text: 'Procure avaliação após 6 meses de tentativas, para evitar atrasos na investigação.'
              },
              {
                title: 'Procure antes se houver sinais',
                text: 'Ciclos irregulares, endometriose, abortos de repetição, baixa reserva ovariana ou alterações no espermograma merecem atenção antecipada.'
              }
            ].map((item, index) => {
              const TimingIcon = [CalendarDays, Clock, Sparkles][index];

              return (
                <div key={item.title} className="bg-slate-50 border border-slate-100 rounded-[2rem] p-6 sm:p-8">
                  <div className="w-11 h-11 rounded-2xl bg-primary-light text-primary flex items-center justify-center mb-5">
                    <TimingIcon size={22} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-950 mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-primary/10"
            >
              Agendar consulta
              <ArrowRight size={20} />
            </a>
            <button
              type="button"
              onClick={() => scrollTo('#tratamentos')}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-600 px-8 py-5 rounded-2xl font-bold transition-all border border-slate-200"
            >
              Conhecer tratamentos
            </button>
          </div>
        </div>
      </section>

      {/* Primeira consulta online */}
      <section className="py-16 lg:py-24 bg-primary-light/45">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_420px] gap-10 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.28em] text-primary mb-5">
                <Phone size={16} />
                Primeira consulta online
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-slate-950 leading-[1.05] tracking-tight mb-6">
                Para quem não é de Muriaé, o primeiro passo também pode acontecer à distância
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mb-8">
                A primeira consulta online ajuda a organizar história, exames, dúvidas e próximos passos antes de uma vinda presencial. É uma opção útil para pacientes de outras cidades que desejam entender se precisam investigar fertilidade, preservar gametas ou planejar um tratamento.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: CalendarDays, title: 'Organização inicial', text: 'Revisão da história e dos exames já disponíveis.' },
                  { icon: Microscope, title: 'Plano de investigação', text: 'Orientação sobre quais exames podem fazer sentido.' },
                  { icon: MapPin, title: 'Menos deslocamentos', text: 'Mais clareza antes de se deslocar até a clínica.' }
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl bg-white p-5 border border-primary/10">
                    <item.icon size={22} className="text-primary mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <a
                href={WHATSAPP_URL}
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-primary/15"
              >
                Agendar primeira consulta online
                <ArrowRight size={20} />
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[2.5rem] border border-primary/15" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/15">
                <img
                  src="/atendimento.webp"
                  alt="Atendimento FertMinas para primeira consulta online"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute left-5 right-5 bottom-5 rounded-2xl bg-white/90 p-5 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
                      <Sparkles size={22} />
                    </div>
                    <p className="text-sm font-bold text-slate-800 leading-snug">
                      Comece com orientação, mesmo antes de vir presencialmente.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tratamentos */}
      <section id="tratamentos" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
            <div className="max-w-xl">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Nossos Tratamentos</h2>
              <h2 className="font-display text-5xl lg:text-6xl font-light text-slate-900 leading-[1.1] tracking-tight">
                Soluções avançadas em <span className="font-serif italic text-primary">reprodução</span>
              </h2>
            </div>
            <a 
              href={WHATSAPP_URL}
              onClick={handleWhatsAppClick}
              className="bg-slate-50 border border-slate-200 text-slate-600 font-bold px-10 py-5 rounded-2xl hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
            >
              Agendar consulta
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TREATMENTS.map((treatment, i) => (
              <motion.a
                key={TREATMENT_PAGES[i]?.slug ?? treatment.title}
                href={`/tratamentos/${TREATMENT_PAGES[i].slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  openTreatmentPage(TREATMENT_PAGES[i].slug);
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative overflow-hidden p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col hover:border-primary/20 hover:bg-primary-light/50 focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all duration-500"
              >
                <motion.svg
                  viewBox="0 0 120 120"
                  className="absolute -right-8 -top-8 w-28 h-28 text-primary/10 group-hover:text-primary/20 transition-colors"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="38"
                    stroke="currentColor"
                    strokeWidth="8"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.06 }}
                  />
                </motion.svg>
                <div className="relative z-10 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                  <treatment.icon size={24} />
                </div>
                <h3 className="relative z-10 font-display text-xl font-bold text-slate-900 mb-4 tracking-tight leading-snug">
                  {treatment.title}
                </h3>
                <p className="relative z-10 text-slate-500 text-sm leading-relaxed mb-8">
                  {treatment.description}
                </p>
                <div className="relative z-10 mt-auto pt-4 border-t border-slate-200 group-hover:border-primary/15 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-primary transition-colors flex items-center gap-2">
                    Saiba mais <ArrowRight size={14} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre a clínica */}
      <section id="sobre" className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(0,206,209,0.15),transparent)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1 max-w-md mx-auto lg:max-w-none">
            <div className="rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl relative aspect-[4/5] lg:aspect-auto">
              <img 
                src="/clinica.jpg" 
                alt="Clínica por dentro" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>
            <div className="relative -mt-16 mx-5 lg:mx-0 lg:absolute lg:-bottom-6 lg:-right-10 bg-primary p-6 lg:p-8 rounded-2xl lg:rounded-3xl shadow-2xl max-w-none lg:max-w-xs">
              <p className="italic font-display text-lg lg:text-xl leading-snug">
                "Um lugar planejado para acolher histórias e realizar sonhos com excelência médica."
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Conheça a clínica</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mt-2 mb-8 leading-tight">
              Um lugar para realizar sonhos com segurança, ciência e acolhimento
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              A FertMinas nasceu para oferecer cuidado especializado em reprodução humana assistida em Muriaé e região. 
              Com uma estrutura moderna e atendimento humanizado, a clínica acompanha pacientes desde a investigação inicial até a definição do tratamento mais adequado.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Ambiente moderno",
                "Tecnologia e Ciência",
                "Atendimento Humano",
                "Conduta Ética",
                "Planos Individuais",
                "Investigação Completa"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-medium text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a 
                href={WHATSAPP_URL}
                onClick={handleWhatsAppClick}
                className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-primary hover:text-white transition-all shadow-xl shadow-black/20"
              >
                Conheça a nossa estrutura <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Jornada do paciente */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-6">
              Como funciona o acompanhamento na FertMinas
            </h2>
            <p className="text-slate-500">Passo a passo transparente para quem deseja construir uma família.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
            
            {JOURNEY_STEPS.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center text-primary font-display text-2xl font-bold shadow-lg mb-6 shrink-0 z-10">
                  {i + 1}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={() => scrollTo('#contato')}
              className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-3xl font-bold transition-all shadow-2xl shadow-primary/30"
            >
              Agendar consulta
            </button>
          </div>
        </div>
      </section>

      {/* Equipe médica */}
      <section id="equipe" className="py-24 bg-primary-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Equipe Técnica</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mt-2 mb-8">
              Equipe especializada em reprodução humana
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              A FertMinas conta com profissionais preparados para oferecer um atendimento técnico, ético e acolhedor em reprodução assistida. Nossa abordagem une o rigor científico à sensibilidade necessária para cada caso.
            </p>
            
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-primary/5 border border-primary/10">
              <h3 className="text-primary font-bold mb-4 uppercase text-xs tracking-widest">Responsável Técnico</h3>
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-slate-200 rounded-[100%] overflow-hidden shrink-0">
                  <img 
                    src="/Dr-Victor-Silvestre-Soares-Fanni.jpg" 
                    alt="Victor S. Soares Fanni" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-slate-900">Victor S. Soares Fanni</h4>
                  <p className="text-slate-600 font-medium text-sm">Urologia - RQE Nº: 25436</p>
                  <p className="text-slate-400 text-xs mt-1">CRM-MG 54743</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 mt-4 rounded-3xl shadow-xl shadow-primary/5 border border-primary/10">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-slate-200 rounded-[100%] overflow-hidden shrink-0">
                  <img 
                    src="/Dra-Daiane-Pesso.jpg" 
                    alt="Daiane Pesso" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-slate-900">Daiane Pesso</h4>
                  <p className="text-slate-600 font-medium text-sm">Ginecologia e Obstetrícia - RQE Nº: 46001</p>
                  <p className="text-slate-400 text-xs mt-1">Reprodução Assistida - RQE Nº: 53165</p>
                  <p className="text-slate-400 text-xs mt-1">CRM-MG 67707</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 mt-4 rounded-3xl shadow-xl shadow-primary/5 border border-primary/10">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-slate-200 rounded-[100%] overflow-hidden shrink-0">
                  <img 
                    src="/Dr-Luiz-Claudio-Lacerda.jpg" 
                    alt="Luiz Cláudio Lacerda" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-slate-900">Luiz Cláudio Lacerda</h4>
                  <p className="text-slate-600 font-medium text-sm">Ginecologia e Obstetrícia - RQE Nº: 28490</p>
                  <p className="text-slate-400 text-xs mt-1">CRM-MG 32098</p>
                </div>
              </div>
            </div>
            
          </div>

          <div className="grid grid-cols-2 gap-4">
            {DIFFERENTIALS.map((diff, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3 group hover:border-primary/50 transition-colors">
                <CheckCircle2 size={24} className="text-primary" />
                <span className="text-sm font-semibold text-slate-800 leading-tight">{diff}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 lg:mt-20 pt-14 border-t border-primary/15">
          <div className="max-w-3xl mb-10 lg:mb-14">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Cuidado integrado</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-3 mb-5">
              Equipe multidisciplinar especializada
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Profissionais de diferentes áreas ajudam a oferecer suporte completo durante a investigação, o tratamento e o cuidado emocional e nutricional.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                role: 'Biomédica',
                name: 'Tamyres Souza Garcia Alvim Ranzato',
                credential: 'CRBM-MG/26265',
                image: '/equipe/tamyres-biomedica.jpg',
                icon: Microscope
              },
              {
                role: 'Enfermeira',
                name: 'Lucila do Bem David',
                credential: 'COREN-MG/233567',
                image: '/equipe/Lucila-enfermeira.jpg',
                icon: Activity
              },
              {
                role: 'Nutricionista',
                name: 'Carolina Lima Furlani Baliere',
                credential: 'CRN-MG/18152',
                image: '/equipe/Carolina-nutricionista.jpg',
                icon: Apple
              },
              {
                role: 'Psicóloga',
                name: 'Ana Luísa Calzolari de Castro',
                credential: 'CRP 4/11.683',
                image: '/equipe/Ana Luisa-psicologia.jpg',
                icon: Brain
              }
            ].map((professional, index) => {
              const ProfessionalIcon = professional.icon;

              return (
                <motion.article
                  key={professional.role}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden border-b border-slate-100 bg-slate-50">
                    <img
                      src={professional.image}
                      alt={`${professional.name}, ${professional.role.toLowerCase()} da FertMinas`}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-6">
                    <div className="inline-flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                      <ProfessionalIcon size={15} />
                      {professional.role}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-4">
                      {professional.name}
                    </h3>
                    <div className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                      <BadgeCheck size={17} className="text-primary shrink-0 mt-0.5" />
                      <span>{professional.credential}</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conteúdo educativo */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl font-bold text-slate-900">Informação também faz parte do cuidado</h2>
              <p className="text-slate-500 mt-4 leading-relaxed">Entender as causas e as possibilidades da reprodução humana ajuda a dar o primeiro passo com mais tranquilidade.</p>
            </div>
            <a 
              href={INSTAGRAM_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary font-bold border-b border-primary pb-1 group"
            >
              Siga no Instagram <Instagram size={18} className="group-hover:rotate-12 transition-transform" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EDUCATIONAL_TOPICS.map((topic, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-slate-50 p-8 rounded-3xl flex flex-col justify-between border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-xl transition-all h-full"
              >
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-4">{topic.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">{topic.tip}</p>
                </div>
                <button 
                  onClick={() => scrollTo('#contato')}
                  className="flex items-center gap-2 text-primary text-sm font-bold mt-auto"
                >
                  Conversar com especialista <ArrowRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria de fotos da clínica */}
      <section className="py-24 bg-white overflow-hidden hidden lg:block">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid grid-cols-12 gap-4 h-[700px]">
            <div className="col-span-8 h-full rounded-[3rem] overflow-hidden group relative">
              <img 
                src="/recepcao.webp" 
                alt="Recepção da Clínica" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
                <p className="text-white font-medium">Ambiente acolhedor e tecnológico</p>
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-4">
              <div className="h-1/2 rounded-[3rem] overflow-hidden group">
                <img 
                  src="/atendimento.webp" 
                  alt="Sala de Atendimento" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="h-1/2 rounded-[3rem] overflow-hidden group">
                <img 
                  src="/corredor.webp" 
                  alt="Corredor da Clínica" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Educação e Saúde</h2>
              <h2 className="font-display text-5xl font-light text-slate-900 leading-tight">
                Blog FertMinas: <span className="font-serif italic text-primary">conhecimento</span> para sua jornada
              </h2>
            </div>
            <p className="text-slate-500 max-w-sm text-sm font-medium">
              Acompanhe nossos artigos sobre fertilidade, tratamentos e bem-estar reprodutivo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, i) => (
              <motion.a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  openBlogPost(post.slug);
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all duration-500"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary">
                      {post.category}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow">
                    {post.summary}
                  </p>
                  <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-primary group-hover:gap-4 transition-all text-left">
                    Leia mais <ArrowRight size={16} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-slate-900">Dúvidas Frequentes</h2>
            <p className="text-slate-500 mt-4">Respostas para as principais perguntas sobre tratamentos e fertilidade.</p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-bold text-slate-800 pr-4">{faq.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-primary transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="p-6 pt-0 text-slate-600 border-t border-slate-50 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chamada final */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-primary rounded-[3rem] p-8 lg:p-20 relative overflow-hidden text-center text-white">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">Cada história merece um cuidado único</h2>
              <p className="text-lg text-primary-light mb-10 leading-relaxed">
                Se você está tentando engravidar, tem dúvidas sobre sua fertilidade ou deseja conhecer as possibilidades da reprodução assistida, a FertMinas pode te ajudar a dar o próximo passo com segurança.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href={WHATSAPP_URL}
                  onClick={handleWhatsAppClick}
                  className="bg-white text-primary hover:bg-primary-dark hover:text-white px-10 py-5 rounded-3xl font-bold transition-all shadow-2xl shadow-black/20 text-lg"
                >
                  Agendar consulta
                </a>
                <button 
                  onClick={() => scrollTo('#contato')}
                  className="bg-primary-dark/30 hover:bg-primary-dark/50 text-white px-10 py-5 rounded-3xl font-bold transition-all border border-white/20 text-lg"
                >
                  Ver localização
                </button>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full rotate-12 lg:scale-150 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
        </div>
      </section>

      {/* Contato e formulário */}
      <section id="contato" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Fale Conosco</h2>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-slate-900 leading-[1.05] tracking-tight mb-10 lg:mb-12">
                Estamos aqui para <span className="font-serif italic text-primary">ouvir</span> sua história
              </h2>

              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Muriaé, MG</h4>
                    <p className="text-slate-500 leading-relaxed max-w-xs">
                      {ADDRESS_LINE_1}<br />{ADDRESS_LINE_2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Atendimento Direto</h4>
                    <p className="text-slate-500 leading-relaxed">
                      <a href={`tel:+${PHONE_DIGITS}`} className="hover:text-primary transition-colors">{PHONE_DISPLAY}</a><br />
                      <a href={WHATSAPP_URL} onClick={handleWhatsAppClick} className="text-primary font-black text-xs uppercase tracking-widest mt-2 inline-block border-b-2 border-primary/15 hover:border-primary transition-all">WhatsApp Direto</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Horário de Funcionamento</h4>
                    <p className="text-slate-500 leading-relaxed">
                      {BUSINESS_HOURS}<br />
                      <span className="text-slate-400">Sábado e domingo, fechado</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 lg:mt-16 p-6 sm:p-8 lg:p-10 bg-primary-light/60 rounded-[2rem] lg:rounded-[2.5rem] border border-primary/15 flex gap-4 sm:gap-6 items-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Heart size={24} fill="currentColor" />
                </div>
                <p className="text-primary-dark text-sm italic font-serif leading-relaxed">
                  "Nosso compromisso é caminhar ao seu lado em cada etapa rumo à realização do seu sonho."
                </p>
              </div>
            </div>

            <div className="relative min-w-0">
              <div className="hidden sm:block absolute -inset-4 bg-slate-50 rounded-[3rem] -z-10" />
              <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-[2rem] lg:rounded-[3rem] shadow-2xl shadow-primary/5 border border-slate-100">
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-8 tracking-tight">Envie uma mensagem</h3>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nome Completo</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleFormChange}
                        placeholder="Como deseja ser chamado?"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 sm:px-6 py-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">E-mail</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleFormChange}
                        placeholder="seu@email.com"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 sm:px-6 py-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Telefone / WhatsApp</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleFormChange}
                      placeholder="(32) 99999-9999"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 sm:px-6 py-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Sua Mensagem</label>
                    <textarea 
                      name="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={handleFormChange}
                      placeholder="Em que podemos ajudar?"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 sm:px-6 py-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800 resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-5 rounded-2xl font-bold transition-all shadow-xl flex items-center justify-center gap-3 ${
                      submitStatus === 'success' 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-primary hover:bg-primary-dark text-white shadow-primary/15'
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : submitStatus === 'success' ? (
                      <>
                        <CheckCircle2 size={24} />
                        Mensagem Enviada!
                      </>
                    ) : (
                      <>
                        Enviar Mensagem
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-light/70 rounded-full blur-3xl -z-20" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-light/70 rounded-full blur-3xl -z-20" />
            </div>
          </div>
        </div>
      </section>

        </>
      )}

      {/* Rodapé */}
      <footer className="bg-white border-t border-slate-100 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 border-b border-slate-50 pb-10 mb-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 items-start">
            <div className="col-span-1">
              <div className="flex items-center mb-8">
                <div className="w-40 h-12 flex items-center justify-start">
                  <img
                    src="/logo.webp"
                    className="w-full h-full object-contain object-left"
                    alt="Logo FertMinas"
                  />
                </div>
                <div className="hidden">
                  <span className="font-display font-bold text-xl tracking-tighter text-primary-dark leading-none">FertMinas</span>
                  <span className="text-[8px] uppercase tracking-[0.2em] text-primary font-bold">Produção Humana</span>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                Excelência médica, tecnologia de ponta e acolhimento humano para realizar o sonho da paternidade e maternidade.
              </p>
              <div className="flex gap-4">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram FertMinas" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href={`tel:+${PHONE_DIGITS}`} aria-label={`Ligar para FertMinas ${PHONE_DISPLAY}`} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                  <Phone size={20} />
                </a>
              </div>
            </div>

            <div className="text-left">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 mb-8 border-l-2 border-primary pl-4 leading-none">Tratamentos</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><button onClick={() => scrollTo('#tratamentos')} className="block text-left hover:text-primary transition-colors">Fertilização In Vitro</button></li>
                <li><button onClick={() => scrollTo('#tratamentos')} className="block text-left hover:text-primary transition-colors">Inseminação Intrauterina</button></li>
                <li><button onClick={() => scrollTo('#tratamentos')} className="block text-left hover:text-primary transition-colors">Congelamento de Óvulos, Embriões e Sêmen</button></li>
                <li><button onClick={() => scrollTo('#tratamentos')} className="block text-left hover:text-primary transition-colors">Análise Genética Embrionária</button></li>
                <li><button onClick={() => scrollTo('#tratamentos')} className="block text-left hover:text-primary transition-colors">Investigação de Infertilidade</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 mb-8 border-l-2 border-primary pl-4 leading-none">Institucional</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><button onClick={() => scrollTo('#sobre')} className="hover:text-primary transition-colors">A Clínica</button></li>
                <li><button onClick={() => scrollTo('#equipe')} className="hover:text-primary transition-colors">Equipe Médica</button></li>
                <li><button onClick={() => scrollTo('#faq')} className="hover:text-primary transition-colors">Dúvidas Frequentes</button></li>
                <li><button onClick={() => scrollTo('#contato')} className="hover:text-primary transition-colors">Localização</button></li>
              </ul>
            </div>

            <div className="bg-primary-dark p-8 rounded-[2rem] text-white self-start">
              <h4 className="text-lg font-bold mb-2">Diretor Técnico</h4>
              <div className="text-primary-light font-bold mb-4">Victor S. Soares Fanni</div>
              <div className="space-y-1 text-[10px] uppercase tracking-widest text-primary-light/60 font-bold">
                <p>CRM-MG 54743</p>
                <p>Urologia - RQE Nº 25436</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.1em] sm:tracking-[0.1em]">
              Clínica FertMinas © 2026 - CNPJ: 30.706.059/0001-60
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 md:justify-start">
              <button type="button" aria-haspopup="dialog" onClick={() => setLegalModal('terms')} className="rounded-full border border-slate-200 px-4 py-2 transition-colors hover:border-primary/20 hover:bg-primary-light hover:text-primary">
                Termos de Uso
              </button>
              <button type="button" aria-haspopup="dialog" onClick={() => setLegalModal('privacy')} className="rounded-full border border-slate-200 px-4 py-2 transition-colors hover:border-primary/20 hover:bg-primary-light hover:text-primary">
                Política de Privacidade
              </button>
            </div>
          </div>
          <div className="text-[10px] text-center md:text-right text-slate-400 italic max-w-xl leading-relaxed font-serif">
            As informações deste site têm caráter informativo e não substituem uma consulta médica.<br />A indicação de tratamentos depende de avaliação individualizada.
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {legalModal && (
          <LegalModal
            type={legalModal}
            onClose={() => setLegalModal(null)}
          />
        )}
      </AnimatePresence>

      {/* Botão flutuante do WhatsApp */}
      <a 
        href={WHATSAPP_URL}
        onClick={handleWhatsAppClick}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="absolute -inset-2 bg-green-500/20 rounded-full blur-xl group-hover:bg-green-500/30 transition-all animate-pulse" />
        <div className="relative bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:scale-110 active:scale-95 transition-all">
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
        </div>
      </a>

      {/* Barra fixa de contato (mobile) */}
      <div className="hidden">
        <a 
          href={WHATSAPP_URL}
          onClick={handleWhatsAppClick}
          className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-2xl font-bold transition-all shadow-lg shadow-primary/20 active:scale-95"
        >
          <Phone size={20} /> Agendar Avaliação
        </a>
      </div>
    </div>
  );
}
