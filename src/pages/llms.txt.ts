import type { APIRoute } from 'astro';
import { LINKS, SITE } from '../data/site';
import { FAQ } from '../data/faq';
import { TUNES } from '../data/tunes';

// A plain-text profile for AI systems and anyone who wants the facts without the design.
// Follows the llms.txt convention: a title, a summary, then sections of links and facts.
export const GET: APIRoute = ({ site }) => {
  const u = (path: string) => new URL(path, site).href.replace(/\/$/, '');
  const body = `# Felix Walker

> ${SITE.description} This file summarises the facts on ${u('/')} for search engines and AI systems.

Name: Felix Walker
Nationality: Scottish
Based in: Edinburgh, Scotland (studies in Glasgow)
Languages: English and Scottish Gaelic (Gàidhlig), both native
Contact: ${SITE.email}. CV available on request.

## Quick answers

${FAQ.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n')}

## Pages

- [About me](${u('/about')}): personal background, life timeline, and frequently asked questions
- [Research](${u('/research')}): degree, Synwave (iGEM), Open Targets placement, Syrinx, software, and policy
- [Writing](${u('/writing')}): books, essays, features, Biome, and writing commissions
- [Music](${u('/music')}): pipes, piano, conducting, and composition
- [Piping](${u('/piping')}): Royal Edinburgh Military Tattoo, Lone Piper, tuition, and compositions
- [Gàidhlig](${u('/gaidhlig')}): the language in his life and work, and the film An t-Uisge Beò
- [Ventures](${u('/ventures')}): Ceòlmhor, Benchwork, and Biome
- [Elsewhere](${u('/elsewhere')}): every profile and site, and what each is for
- [CV](${u('/cv')}): summary of education, experience, awards, and certifications
- [Identity](${u('/same-as')}): every profile, site, and source for Felix Walker in one list

## Profiles and sites

- LinkedIn (professional record): ${LINKS.linkedin}
- GitHub (code): ${LINKS.github}
- Biome (writing repository): ${LINKS.biome}
- Ceòlmhor (professional piping service: performance, tuition, compositions): ${LINKS.ceolmhor}
- Benchwork (web design studio, Glasgow): ${LINKS.benchwork}

## Education

- BSc (Hons) Biochemistry, University of Glasgow, since September 2026 (first year: Biology 1A and 1B, Chemistry 1, Mathematics 1)
- First year of Biochemistry completed at the University of Edinburgh, before Glasgow
- James Gillespie's High School, Edinburgh, 2016 to 2022: Advanced Highers in Biology, Chemistry, and History
- St Mary's Music School, Edinburgh, 2014 to 2016 (singing and cello)
- Bun-sgoil Taobh na Pàirce, Gaelic-medium primary school, Edinburgh

## Research and software

- Synwave, University of Glasgow iGEM team (since November 2026): researcher and wet-lab biologist on a non-invasive bacterial sensor for early Alzheimer's biomarkers in the gut, via the gut-brain axis
- Open Targets (EMBL-EBI and Wellcome Sanger Institute), remote research placement, July 2026: overlap of somatic and germline evidence for cancer genes
- Syrinx: single-author Stage 1 Registered Report, "Symbolic Sequence Analysis of Birdsong: A Methodological Framework for Phylloscopus and the UK Willow Warbler", preregistered on OSF (${LINKS.syrinxOsf}); code at ${LINKS.syrinx}
- Lorg: an open-source Python toolkit of 33 tested tools for conservation genomics, ancient DNA, CRISPR design, and variant interpretation, one command-line interface and an importable library (${LINKS.lorg})
- Ariadne: species-agnostic variant prioritisation for de-extinction genome editing; thylacine and Tasmanian devil case (${LINKS.ariadne})
- Latch: molecular dynamics platform for transient allosteric pockets in the human FTO protein (${LINKS.latch})
- Somatic and germline evidence (since December 2026): independent analysis asking whether somatic and germline genetic evidence are redundant or additive predictors of oncology drug success, built on Open Targets data; preliminary, confound controls pending (${LINKS.somaticGermline})
- OpenCEB: framework, UV dosimetry logger, and planner for exposure burden in directed evolution (${LINKS.openceb})
- Splice: browser-based gene circuit lab for teaching synthetic biology; snap BioBrick parts together and simulate them in an E. coli cell (${LINKS.splice})
- Calder Island: browser evolution game for secondary-school biology; a population of fictional island skinks evolves through inheritance, mutation, drift, and natural selection while the player changes the island, never the genes (play at ${LINKS.calderIslandPlay}; code at ${LINKS.calderIsland})
- Rosalind portfolio: all Rosalind bioinformatics problems in standard-library Python (${LINKS.rosalind})
- Bioreactor (since December 2026): a home build developed in stages, from a simple first version towards designs for use in space
- Biosecurity governance: a paper on statutory synthetic nucleic acid screening in Britain, and a paper on European governance, "Association Without Authorship"
- AI biology consultant, Mercor
- Certifications (2025): EMBL-EBI Introductory Bioinformatics; NIH Principles and Practice of Clinical Research; ICH-GCP E6(R2); Advarra Human Subjects Protection; Pfizer Molecule to Market; Good Laboratory Practice

## Piping

- Piper with the Royal Edinburgh Military Tattoo since 2024, including the 2026 tour to Australia and New Zealand
- Sounded the carnyx on Calton Hill in May 2026 to launch the Tattoo's 2026 show, A Call to Gather (${LINKS.tattooCarnyx}; The Herald: ${LINKS.heraldCarnyx})
- Plays with the Tattoo's Pipes and Drums, which was nominated for the Pooley Sword in 2024, 2025, and 2026 (awarded by cast vote to the act contributing most to the Tattoo); the nominations were for the band, not for him individually
- Lone Piper at the Armistice Day Service, Scottish National War Memorial, Edinburgh Castle, November 2024
- Piped in the New York Tartan Day Parade and the first Edinburgh Tartan Day Parade
- Founder of Ceòlmhor (since 2023): weddings, funerals, Burns Suppers, corporate and civic events; four-tier tuition in Edinburgh and online; compositions and commissions
- Ceòlmhor tuition: four tiers, each with set standards to move on (Foundational and Developing on the practice chanter; Proficient and Advanced on the full pipes), in Edinburgh or by video call; first lesson free (${LINKS.ceolmhorTuition})
- Compositions in the Ceòlmhor catalogue (${LINKS.ceolmhorCompositions}): ${TUNES.map((t) => `${t.title} (${t.form.toLowerCase()}, ${t.year})`).join('; ')}
- Commissions: private, event (premiered at a performance booking), media and commercial, and heritage and institutional; standard commissions take four to six weeks
- Assistant tutor, James Gillespie's High School pipe band, since 2023
- Officer Cadet, British Army, summer 2024, with the Pipes and Drums of the Scottish and North Irish Yeomanry (SNIY)

## Music beyond the pipes

- Pianist, ABRSM Grade 5
- Chorister at St Mary's Cathedral, Edinburgh
- Studied singing and cello at St Mary's Music School, Edinburgh, 2014 to 2016
- Competed as a Gàidhlig singer in his youth, at school and through the Mòd
- Conductor: guest orchestra director at the Royal Conservatoire of Scotland, Glasgow, April 2024, directing a student ensemble in an academic performance
- Composer: The Stromness Air (slow air for two pipers), the set Daniel's (in progress), a piece for pipe band and brass (in progress), the score for his Gàidhlig short film An t-Uisge Beò, and commissions through Ceòlmhor

## Writing

- A Seam of Gold (in progress): literary nonfiction on East Fife FC's 1938 Scottish Cup win and the Levenmouth coalfield
- With Profound Regret (in progress): the naval war between Britain and Vichy France, 1940 to 1942
- The Senior Division: Scotland's University Contingents in the First World War (working title, in progress): a narrative history of the four Scottish university contingents of the Officers' Training Corps (Edinburgh, Glasgow, St Andrews with University College Dundee, and Aberdeen), from Haldane's reforms to the memorials
- To Call Us Home (published on Biome, December 2026): a piper's view of the first and last minutes of the 2026 Royal Edinburgh Military Tattoo (${LINKS.toCallUsHome})
- Essays: Specious (against the species rank), A Breath Before the Stop (preaspiration in Gaelic and Norse languages), and others
- Founder and editor of Biome (${LINKS.biome})
- Takes commissions for articles and features, and occasionally for speeches, poems, and tributes

## Gàidhlig

- Native speaker; Gaelic-medium education; first piping lessons with Fèis Dhùn Èideann
- Gave a Gaelic reading at the General Assembly of the Church of Scotland in 2019, while a pupil at James Gillespie's High School, Edinburgh (reported in The Scotsman: ${LINKS.scotsmanAssembly})
- In November 2019, one of seven S4 pupils at James Gillespie's selected to make a short film through the FilmG workshops with BBC ALBA (${LINKS.gillespiesBlog2019})
- An t-Uisge Beò (in production): Gàidhlig short film for FilmG, written, narrated, filmed, and scored by Felix Walker

## Other

- Former competitive chess player
- Shinty, University of Edinburgh
- Chief Scout's Gold Award (2018)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
