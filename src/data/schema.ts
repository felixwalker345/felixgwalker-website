import { TUNES } from './tunes';
import { LINKS, SITE } from './site';

// Site-wide structured data. One graph: the person, the site, the organisations
// he runs, and his main works, all cross-referenced by @id so search engines and
// AI systems can resolve them as one entity.
export function buildGraph(siteUrl: string) {
  const id = (frag: string) => `${siteUrl}/#${frag}`;
  const person = { '@id': id('person') };

  const works = [
    {
      '@type': 'ScholarlyArticle',
      '@id': id('syrinx-paper'),
      name: 'Symbolic Sequence Analysis of Birdsong: A Methodological Framework for Phylloscopus and the UK Willow Warbler',
      description: 'Stage 1 Registered Report applying genomic sequence analysis to birdsong, preregistered on OSF.',
      identifier: 'https://doi.org/10.17605/OSF.IO/QFSNM',
      url: LINKS.syrinxOsf,
      datePublished: '2026',
      author: person,
    },
    ...[
      ['Syrinx', 'A planned acoustic phylogenetics pipeline that treats birdsong as sequence data, now being rebuilt from the ground up as Syrinx 2.', LINKS.syrinx],
      ['Lorg', 'An installable Python toolkit of 33 tested tools for conservation genomics, ancient DNA, CRISPR design, and variant interpretation.', LINKS.lorg],
      ['Ariadne', 'A species-agnostic variant prioritisation framework for genome editing in de-extinction programmes.', LINKS.ariadne],
      ['Latch', 'A molecular dynamics platform for finding transient allosteric pockets in the human FTO protein.', LINKS.latch],
      ['Somatic and germline evidence', 'An analysis of whether somatic and germline genetic evidence are redundant or additive predictors of oncology drug success, built on Open Targets data.', LINKS.somaticGermline],
      ['OpenCEB', 'An open framework, UV dosimetry logger, and planning tool for cumulative exposure burden in directed evolution.', LINKS.openceb],
      ['Rosalind portfolio', 'Solutions to the Rosalind bioinformatics problems in standard-library Python.', LINKS.rosalind],
      ['Splice', 'A browser-based gene circuit lab for teaching synthetic biology, with a simulated E. coli cell.', LINKS.splice, 'JavaScript'],
      ['Calder Island', 'A browser evolution game for secondary-school biology, in which a population of island skinks evolves through inheritance, mutation, drift, and natural selection.', LINKS.calderIsland, 'TypeScript'],
    ].map(([name, description, url, programmingLanguage = 'Python']) => ({
      '@type': 'SoftwareSourceCode',
      name,
      description,
      codeRepository: url,
      programmingLanguage,
      author: person,
    })),
    {
      '@type': 'Article',
      headline: 'To Call Us Home',
      description: "A piper's view of the first and last minutes of the 2026 Royal Edinburgh Military Tattoo, A Call to Gather.",
      datePublished: '2026-12-10',
      url: LINKS.toCallUsHome,
      publisher: { '@type': 'Organization', name: 'Biome', url: LINKS.biome },
      author: person,
    },
    {
      '@type': 'Book',
      name: 'A Seam of Gold',
      description: "Literary nonfiction on East Fife FC's 1938 Scottish Cup win and the Levenmouth coalfield community behind it.",
      creativeWorkStatus: 'In progress',
      author: person,
    },
    {
      '@type': 'Book',
      name: 'With Profound Regret',
      description: 'The naval war between Britain and Vichy France, 1940 to 1942, told through four people who lived it.',
      creativeWorkStatus: 'In progress',
      author: person,
    },
    {
      '@type': 'Book',
      name: 'The Senior Division',
      alternativeHeadline: "Scotland's University Contingents in the First World War",
      description: "A narrative history of the four Scottish university contingents of the Officers' Training Corps in the First World War: Edinburgh, Glasgow, St Andrews with University College Dundee, and Aberdeen.",
      creativeWorkStatus: 'In progress',
      author: person,
    },
    ...TUNES.map((t) => ({
      '@type': 'MusicComposition',
      name: t.title,
      genre: t.form,
      dateCreated: String(t.year),
      description: `${t.form}. ${t.note}`,
      composer: person,
      url: LINKS.ceolmhorCompositions,
    })),
    {
      '@type': 'Movie',
      name: 'An t-Uisge Beò',
      inLanguage: 'gd',
      description: 'A Gàidhlig short film for FilmG, built on an original poem. Written, narrated, filmed, and scored by Felix Walker.',
      creativeWorkStatus: 'In production',
      author: person,
      director: person,
      musicBy: person,
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': id('person'),
        name: SITE.name,
        givenName: 'Felix',
        familyName: 'Walker',
        url: siteUrl,
        image: `${siteUrl}${SITE.photo}`,
        email: `mailto:${SITE.email}`,
        description: SITE.description,
        jobTitle: ['Biologist', 'Writer', 'Musician'],
        homeLocation: { '@type': 'Place', name: 'Edinburgh, Scotland' },
        knowsLanguage: [
          { '@type': 'Language', name: 'English', alternateName: 'en' },
          { '@type': 'Language', name: 'Scottish Gaelic', alternateName: 'gd' },
        ],
        affiliation: [
          { '@type': 'CollegeOrUniversity', name: 'University of Glasgow', url: LINKS.glasgow },
          { '@type': 'Organization', name: 'Synwave, University of Glasgow iGEM team' },
        ],
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'University of Edinburgh' },
          { '@type': 'HighSchool', name: "James Gillespie's High School" },
          { '@type': 'School', name: "St Mary's Music School" },
          { '@type': 'ElementarySchool', name: 'Bun-sgoil Taobh na Pàirce' },
        ],
        hasOccupation: [
          { '@type': 'Occupation', name: 'Highland piper', occupationLocation: { '@type': 'Place', name: 'Scotland' } },
          { '@type': 'Occupation', name: 'AI biology consultant' },
        ],
        performerIn: {
          '@type': 'Event',
          name: 'Royal Edinburgh Military Tattoo',
          location: { '@type': 'Place', name: 'Edinburgh Castle Esplanade' },
          url: LINKS.tattoo,
        },
        award: [
          'Lone Piper, Armistice Day Service, Scottish National War Memorial (2024)',
          "Chief Scout's Gold Award (2018)",
        ],
        knowsAbout: [
          'Biochemistry', 'Genomics', 'Bioinformatics', 'Computational biology', 'Ancient DNA',
          'De-extinction', 'CRISPR', 'Biosecurity', 'Great Highland Bagpipe', 'Piano', 'Conducting', 'Music composition', 'Choral singing', 'Gaelic song', 'Scottish Gaelic', 'Scottish history', 'Chess',
        ],
        sameAs: [
          LINKS.linkedin,
          LINKS.github,
          LINKS.biome,
          LINKS.ceolmhor,
          `${LINKS.ceolmhor}/about.html`,
          LINKS.benchwork,
          LINKS.syrinxOsf,
        ],
      },
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: siteUrl,
        name: SITE.name,
        inLanguage: 'en-GB',
        about: person,
        publisher: person,
      },
      {
        '@type': 'Organization',
        '@id': id('ceolmhor'),
        name: 'Ceòlmhor',
        url: LINKS.ceolmhor,
        description: 'Highland bagpipe performance and compositions, based in Edinburgh.',
        founder: person,
      },
      {
        '@type': 'Organization',
        '@id': id('biome'),
        name: 'Biome',
        url: LINKS.biome,
        description: 'The home of Felix Walker’s writing: biology deep dives, essays, and books.',
        founder: person,
      },
      {
        '@type': 'Organization',
        '@id': id('benchwork'),
        name: 'Benchwork',
        url: LINKS.benchwork,
        description: 'A web design studio based in Glasgow.',
        founder: person,
      },
      ...works,
    ],
  };
}
