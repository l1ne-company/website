export type FieldId = 'cloud' | 'network' | 'cyber';
/** Colour tokens from src/styles/global.css that a panel can take as its ground. */
export type Colour = 'sky' | 'leaf' | 'yellow' | 'vermilion';
export type Lang = 'en' | 'pt';

/** Home page of each language: the language switch links one to the other. */
export const home: Record<Lang, string> = { en: '/', pt: '/pt/' };

export interface Field {
  id: FieldId;
  name: string;
  colour: Colour;
  question: string;
}

const colours: Record<FieldId, Colour> = { cloud: 'sky', network: 'leaf', cyber: 'yellow' };
const field = (id: FieldId, name: string, question: string): Field => ({ id, colour: colours[id], name, question });

/** Every string on the site, per language. Keep `direction.today` honest in both. */
export const copy = {
  en: {
    /** What the lab is, in one sentence. The default page description. */
    statement:
      'l1ne is a research lab from Brazil, with no funding. We study how computation runs, travels and is trusted, and turn the answers into software people use. All of it open source.',
    direction: {
      vision: 'Show the world what a Brazilian dream in technology looks like.',
      visionRest: 'A lab that started broke and built software the world runs on.',
      oneDay: 'A lab with its own machines, a team, and research that ships.',
      today: 'No money, no name, nothing shipped yet and a lot to learn. We work in public, so you can watch us get there.',
    },
    fields: [
      field('cloud', 'Cloud', 'How should computation run?'),
      field('network', 'Network', 'How should it travel?'),
      field('cyber', 'Cyber', 'How can it be trusted?'),
    ],
    ui: {
      skip: 'Skip to content',
      home: 'l1ne home',
      say: 'Independent research lab',
      sayRest: ' · no funding · Brazil',
      research: 'Research',
      cta: 'See the research',
      going: "Where we're going",
      today: 'Today',
      oneDay: 'One day',
      questions: 'Three questions about the internet.',
      place: 'l1ne · São Paulo, Brazil',
      independent: 'Independent. No funding. Open source.',
      best: 'Best viewed with any browser.',
      colours: 'The colours are sampled from paintings by Adelina Gomes, Fernando Diniz and Carlos Pertuis, artists of the',
      contact: 'contact',
      /** The language switch: it names the other language. */
      other: { label: 'PT', name: 'Versão em português' },
    },
  },
  pt: {
    statement:
      'l1ne é um laboratório de pesquisa do Brasil, sem financiamento. Estudamos como a computação roda, viaja e ganha confiança, e transformamos as respostas em software que as pessoas usam. Tudo open source.',
    direction: {
      vision: 'Mostrar ao mundo como é um sonho brasileiro em tecnologia.',
      visionRest: 'Um laboratório que começou sem dinheiro e construiu o software que faz o mundo rodar.',
      oneDay: 'Um laboratório com máquinas próprias, uma equipe e pesquisa que vira software.',
      today: 'Sem dinheiro, sem nome, nada lançado ainda e muito a aprender. Trabalhamos em público, para você acompanhar a gente chegar lá.',
    },
    fields: [
      field('cloud', 'Nuvem', 'Como a computação deve rodar?'),
      field('network', 'Rede', 'Como ela deve viajar?'),
      field('cyber', 'Ciber', 'Como confiar nela?'),
    ],
    ui: {
      skip: 'Pular para o conteúdo',
      home: 'Início da l1ne',
      say: 'Laboratório independente',
      sayRest: ' · sem verba · Brasil',
      research: 'Pesquisa',
      cta: 'Ver a pesquisa',
      going: 'Para onde vamos',
      today: 'Hoje',
      oneDay: 'Um dia',
      questions: 'Três perguntas sobre a internet.',
      place: 'l1ne · São Paulo, Brasil',
      independent: 'Independente. Sem financiamento. Open source.',
      best: 'Melhor visualizado em qualquer navegador.',
      colours: 'As cores foram tiradas de pinturas de Adelina Gomes, Fernando Diniz e Carlos Pertuis, artistas do',
      contact: 'contato',
      other: { label: 'EN', name: 'English version' },
    },
  },
} satisfies Record<Lang, unknown>;
