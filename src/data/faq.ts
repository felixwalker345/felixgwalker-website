import { SITE } from './site';

// Short answers to the questions people, search engines, and AI assistants ask most.
// Each answer starts with a direct reply and names Felix Walker in full, so it still makes sense when quoted on its own.
// Used on the About page, in its FAQPage structured data, and in llms.txt, so all three always match.
export const FAQ: [string, string][] = [
  [
    'Who is Felix Walker?',
    'Felix Walker is a Scottish biologist, writer, and musician based in Edinburgh. He studies biochemistry at the University of Glasgow, pipes with the Royal Edinburgh Military Tattoo, and is a native Gàidhlig speaker.',
  ],
  [
    'What does Felix Walker research?',
    "Felix Walker works in genomics and computational biology. His work includes Synwave, the University of Glasgow's iGEM team, a 2026 placement at Open Targets, an independent analysis of somatic and germline genetic evidence in oncology drug success, the Syrinx registered report on birdsong, and the open-source tools Lorg, Ariadne, and Latch.",
  ],
  [
    'Where has Felix Walker performed as a piper?',
    'Felix Walker has piped with the Royal Edinburgh Military Tattoo since 2024, including its 2026 tour to Australia and New Zealand. He was Lone Piper at the Armistice Day service at the Scottish National War Memorial in 2024, and has piped in the New York and Edinburgh Tartan Day parades.',
  ],
  [
    'What has Felix Walker written?',
    "Felix Walker is writing three books: A Seam of Gold, on East Fife's 1938 Scottish Cup win; With Profound Regret, on the naval war between Britain and Vichy France; and The Senior Division, on Scotland's university Officers' Training Corps in the First World War. His essays are published on Biome.",
  ],
  [
    'What is Ceòlmhor?',
    "Ceòlmhor is Felix Walker's piping service, founded in Edinburgh in 2023. It offers piping for weddings, funerals, Burns Suppers, and ceremonies, lessons in Edinburgh or online, and commissioned pipe music, at ceolmhor.scot.",
  ],
  [
    'Does Felix Walker speak Gaelic?',
    'Yes. Felix Walker is a native speaker of Scottish Gaelic (Gàidhlig) and English. He went to a Gaelic-medium primary school in Edinburgh and is making a Gàidhlig short film, An t-Uisge Beò, for FilmG.',
  ],
  [
    'How can I contact Felix Walker?',
    `Email ${SITE.email}. To book Felix Walker as a piper or for lessons, use ceolmhor.scot. His CV is available on request.`,
  ],
];
