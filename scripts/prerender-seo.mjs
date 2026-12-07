import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const distDir = join(rootDir, 'dist');
const siteUrl = 'https://fertminasclinica.com.br';
const siteName = 'FertMinas';
const defaultImage = `${siteUrl}/recepcao.webp`;
const logoImage = `${siteUrl}/logo.webp`;
const clinicId = `${siteUrl}/#clinic`;
const websiteId = `${siteUrl}/#website`;
const medicalTopics = [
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
];
const areaServed = [
  { '@type': 'City', name: 'Muriaé' },
  { '@type': 'AdministrativeArea', name: 'Zona da Mata Mineira' },
  { '@type': 'State', name: 'Minas Gerais' }
];

const treatments = [
  {
    slug: 'fertilizacao-in-vitro-fiv',
    title: 'Fertilização in vitro (Fiv) em Muriaé | FertMinas',
    description: 'Entenda como funciona a fertilização in vitro, quando pode ser indicada e como a FertMinas acompanha cada etapa do cuidado reprodutivo.',
    image: '/tratamentos/fiv.jpg'
  },
  {
    slug: 'inseminacao-intrauterina',
    title: 'Inseminação Intrauterina em Muriaé | FertMinas',
    description: 'Saiba quando a inseminação intrauterina pode ser considerada e quais avaliações ajudam a definir o melhor caminho para engravidar.',
    image: '/tratamentos/inseminacao.jpg'
  },
  {
    slug: 'investigacao-infertilidade-feminina',
    title: 'Investigação da Infertilidade Feminina em Muriaé | FertMinas',
    description: 'Conheça exames e fatores avaliados na investigação da infertilidade feminina, incluindo ovulação, reserva ovariana, útero, trompas e endometriose.',
    image: '/tratamentos/infertilidade feminina.jpg'
  },
  {
    slug: 'infertilidade-masculina',
    title: 'Infertilidade Masculina em Muriaé | FertMinas',
    description: 'Avaliação urológica e reprodutiva para investigar espermograma, varicocele, fatores hormonais e outras causas masculinas de infertilidade.',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'congelamento-de-ovulos',
    title: 'Congelamento de Óvulos, Embriões e Sêmen em Muriaé | FertMinas',
    description: 'Preservação da fertilidade com congelamento de óvulos, embriões ou amostra seminal, conforme indicação médica e planejamento reprodutivo.',
    image: '/tratamentos/congelamento de ovulos.jpg'
  },
  {
    slug: 'analise-genetica-embrionaria',
    title: 'Análise Genética Embrionária em Muriaé | FertMinas',
    description: 'Avaliação genética de embriões, incluindo PGT-A, PGT-M para doenças hereditárias monogênicas e PGT-SR, quando indicada no planejamento de fertilização in vitro.',
    image: '/tratamentos/fiv.jpg'
  },
  {
    slug: 'endometriose-e-fertilidade',
    title: 'Endometriose e Fertilidade em Muriaé | FertMinas',
    description: 'Entenda como a endometriose pode afetar a fertilidade e por que o cuidado precisa considerar sintomas, idade, reserva ovariana e objetivos.',
    image: '/tratamentos/endometriose.jpg'
  },
  {
    slug: 'avaliacao-da-fertilidade',
    title: 'Avaliação da Fertilidade em Muriaé | FertMinas',
    description: 'Avaliação especializada para entender saúde reprodutiva, exames, histórico e próximos passos antes ou durante as tentativas de gravidez.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'acompanhamento-individualizado',
    title: 'Acompanhamento Individualizado em Fertilidade | FertMinas',
    description: 'Cuidado contínuo para organizar investigação, tratamento, acolhimento e revisão do plano conforme a resposta de cada paciente.',
    image: '/tratamentos/acompanhamento medico.jpg'
  }
];

const posts = [
  {
    slug: 'fertilidade-masculina-espermograma',
    title: 'Entendendo a Fertilidade Masculina | Blog FertMinas',
    description: 'Entenda por que a avaliação masculina faz parte da investigação da fertilidade e qual é o papel do espermograma no cuidado reprodutivo.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
    category: 'Infertilidade masculina'
  },
  {
    slug: 'endometriose-e-gravidez',
    title: 'Endometriose: Como ela afeta a gravidez? | Blog FertMinas',
    description: 'Veja como a endometriose pode se relacionar com dor, inflamação, anatomia pélvica e fertilidade, e por que o plano precisa ser individualizado.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=900&q=80',
    category: 'Endometriose'
  },
  {
    slug: 'fiv-mitos-e-verdades',
    title: 'Mitos e verdades sobre a fertilização in vitro (Fiv) | Blog FertMinas',
    description: 'Conheça etapas da fertilização in vitro, indicações comuns e pontos que costumam gerar dúvidas antes do início do tratamento.',
    image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=80',
    category: 'Fertilização in vitro'
  }
];

function escapeAttribute(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStaticLinks(items, basePath) {
  return items
    .map((item) => `          <li><a href="${basePath}/${item.slug}">${escapeHtml(item.title.replace(/ \| FertMinas$/, ''))}</a></li>`)
    .join('\n');
}

function renderNoscriptContent(page) {
  return `<noscript id="seo-static-content">
      <main>
        <h1>${escapeHtml(page.title)}</h1>
        <p>${escapeHtml(page.description)}</p>
        <p>Quando buscar o tratamento? A OMS define infertilidade após 12 meses ou mais de relações regulares sem proteção. Para mulheres com 35 anos ou mais, a avaliação costuma ser antecipada para 6 meses por causa do tempo reprodutivo.</p>
        <p>Primeira consulta online: opção útil para pacientes de outras cidades organizarem história, exames e próximos passos antes de uma vinda presencial.</p>
        <p>FertMinas é uma clínica de medicina reprodutiva e reprodução assistida em Muriaé/MG. Endereço: R. Manoel Alves De Araújo Sobrinho, 23 - 2º andar - Bloco 4, Barra, Muriaé - MG, 36884-006. Telefone e WhatsApp: +55 32 3721-9594.</p>
        <h2>Tratamentos</h2>
        <ul>
${renderStaticLinks(treatments, '/tratamentos')}
        </ul>
        <h2>Blog</h2>
        <ul>
${renderStaticLinks(posts, '/blog')}
        </ul>
        <p>As informações deste site são educativas e não substituem consulta médica, diagnóstico, prescrição ou acompanhamento individualizado.</p>
      </main>
    </noscript>`;
}

function replaceOrInsertMeta(html, selector, tag) {
  if (selector.test(html)) {
    return html.replace(selector, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function applyMeta(html, page) {
  const url = `${siteUrl}${page.path}`;
  const title = escapeAttribute(page.title);
  const description = escapeAttribute(page.description);
  const image = escapeAttribute(page.image || defaultImage);

  let output = html
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${description}" />`);

  output = replaceOrInsertMeta(output, /<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${url}" />`);
  output = replaceOrInsertMeta(output, /<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${url}" />`);
  output = replaceOrInsertMeta(output, /<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${title}" />`);
  output = replaceOrInsertMeta(output, /<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${description}" />`);
  output = replaceOrInsertMeta(output, /<meta property="og:image" content=".*?" \/>/s, `<meta property="og:image" content="${image}" />`);
  output = replaceOrInsertMeta(output, /<meta property="og:image:alt" content=".*?" \/>/s, `<meta property="og:image:alt" content="${title} - FertMinas em Muriaé" />`);
  output = replaceOrInsertMeta(output, /<meta property="og:locale" content=".*?" \/>/s, '<meta property="og:locale" content="pt_BR" />');
  output = replaceOrInsertMeta(output, /<meta property="og:site_name" content=".*?" \/>/s, `<meta property="og:site_name" content="${siteName}" />`);
  output = replaceOrInsertMeta(output, /<meta name="twitter:url" content=".*?" \/>/s, `<meta name="twitter:url" content="${url}" />`);
  output = replaceOrInsertMeta(output, /<meta name="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${title}" />`);
  output = replaceOrInsertMeta(output, /<meta name="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${description}" />`);
  output = replaceOrInsertMeta(output, /<meta name="twitter:image" content=".*?" \/>/s, `<meta name="twitter:image" content="${image}" />`);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': clinicId,
        name: siteName,
        legalName: 'Fertminas Muriae Ltda.',
        url: siteUrl,
        logo: logoImage,
        image: [defaultImage, logoImage],
        telephone: '+553237219594',
        taxID: '30.706.059/0001-60',
        priceRange: '$$',
        medicalSpecialty: 'Gynecologic',
        knowsAbout: medicalTopics,
        areaServed,
        sameAs: ['https://www.instagram.com/clinicafertminas/'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'R. Manoel Alves De Araújo Sobrinho, 23 - 2º andar - Bloco 4',
          addressLocality: 'Muriaé',
          addressRegion: 'MG',
          postalCode: '36884-006',
          addressCountry: 'BR'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -21.1345,
          longitude: -42.3664
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:00'
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+553237219594',
          contactType: 'appointments',
          areaServed: 'BR',
          availableLanguage: 'Portuguese'
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Tratamentos e avaliações em fertilidade',
          itemListElement: treatments.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalProcedure',
              name: item.title,
              description: item.description,
              url: `${siteUrl}/tratamentos/${item.slug}`,
              provider: { '@id': clinicId }
            }
          }))
        }
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: siteName,
        url: siteUrl,
        inLanguage: 'pt-BR',
        publisher: { '@id': clinicId }
      },
      page.schema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: page.breadcrumb
      }
    ]
  };

  output = output
    .replace(/\s*<script id="fertminas-page-schema" type="application\/ld\+json">.*?<\/script>\s*/s, '\n')
    .replace(/\s*<script id="fertminas-prerender-schema" type="application\/ld\+json">.*?<\/script>\s*/s, '\n');

  output = output.replace(
    /<noscript id="seo-static-content">[\s\S]*?<\/noscript>/,
    () => renderNoscriptContent(page)
  );

  return output.replace(
    '</head>',
    () => `    <script id="fertminas-page-schema" type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`
  );
}

function writeRoute(path, html) {
  const routeDir = join(distDir, path);
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(join(routeDir, 'index.html'), html);
}

const baseHtml = readFileSync(join(distDir, 'index.html'), 'utf8');

for (const treatment of treatments) {
  const path = `/tratamentos/${treatment.slug}`;
  const html = applyMeta(baseHtml, {
    ...treatment,
    path,
    schema: {
      '@type': 'MedicalWebPage',
      name: treatment.title,
      description: treatment.description,
      url: `${siteUrl}${path}`,
      image: treatment.image,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': websiteId },
      provider: { '@id': clinicId },
      about: {
        '@type': 'MedicalProcedure',
        name: treatment.title,
        description: treatment.description,
        medicalSpecialty: 'Gynecologic',
        provider: { '@id': clinicId }
      }
    },
    breadcrumb: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Tratamentos', item: `${siteUrl}/#tratamentos` },
      { '@type': 'ListItem', position: 3, name: treatment.title, item: `${siteUrl}${path}` }
    ]
  });
  writeRoute(path.slice(1), html);
}

for (const post of posts) {
  const path = `/blog/${post.slug}`;
  const html = applyMeta(baseHtml, {
    ...post,
    path,
    schema: {
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      image: post.image,
      inLanguage: 'pt-BR',
      author: { '@id': clinicId },
      publisher: { '@id': clinicId },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${siteUrl}${path}`
      },
      articleSection: post.category,
      datePublished: '2026-05-14',
      dateModified: '2026-05-14',
      about: post.category,
      isPartOf: { '@id': websiteId }
    },
    breadcrumb: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/#blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${siteUrl}${path}` }
    ]
  });
  writeRoute(path.slice(1), html);
}

// Página de links da bio do Instagram: fora do Google (noindex) e sem schema da clínica.
{
  const linksUrl = `${siteUrl}/links`;
  const linksTitle = 'FertMinas | Links';
  const linksDescription = 'WhatsApp, site, avaliação e localização da FertMinas em Muriaé/MG.';
  const linksHtml = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${linksTitle}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${linksDescription}" />`)
    .replace(/<meta name="robots" content=".*?" \/>/s, '<meta name="robots" content="noindex, follow" />')
    .replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${linksUrl}" />`)
    .replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${linksUrl}" />`)
    .replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${linksTitle}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${linksDescription}" />`)
    .replace(/<meta name="twitter:url" content=".*?" \/>/s, `<meta name="twitter:url" content="${linksUrl}" />`)
    .replace(/<meta name="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${linksTitle}" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${linksDescription}" />`)
    .replace(/\s*<script id="fertminas-page-schema" type="application\/ld\+json">.*?<\/script>\s*/s, '\n')
    .replace(/<\/head>/, '    <link rel="preload" as="image" href="/links/fundo.webp" />\n  </head>')
    .replace(
      /<noscript id="seo-static-content">[\s\S]*?<\/noscript>/,
      () => `<noscript id="seo-static-content">
      <main>
        <h1>FertMinas - Links</h1>
        <ul>
          <li><a href="https://wa.me/553237219594">WhatsApp</a></li>
          <li><a href="/">Site da FertMinas</a></li>
          <li><a href="https://g.page/r/Ca82oEo0MIlTEAI/review">Avalie sua experiência</a></li>
          <li><a href="https://instagram.com/clinicafertminas">Instagram</a></li>
        </ul>
      </main>
    </noscript>`
    );
  writeRoute('links', linksHtml);
}

console.log(`SEO prerender generated ${treatments.length + posts.length + 1} route files.`);
