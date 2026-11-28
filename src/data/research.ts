export type FieldId = 'cloud' | 'network' | 'cyber';
/** Colour tokens from src/styles/global.css that a panel can take as its ground. */
export type Colour = 'sky' | 'leaf' | 'yellow' | 'vermilion';

/** What the lab is, in one sentence. The default page description. */
export const statement =
  'l1ne is a research lab from Brazil, with no funding. We study how computation runs, travels and is trusted, and turn the answers into software people use. All of it open source.';

/** Where the lab is going, and where it is today. Keep `today` honest. */
export const direction = {
  vision: 'Show the world what a Brazilian dream in technology looks like.',
  visionRest: 'A lab that started broke and built software the world runs on.',
  oneDay: 'A lab with its own machines, a team, and research that ships.',
  today: 'No money, no name, nothing shipped yet and a lot to learn. We work in public, so you can watch us get there.',
};

export interface Field {
  id: FieldId;
  name: string;
  colour: Colour;
  question: string;
}

export const fields: Field[] = [
  {
    id: 'cloud',
    colour: 'sky',
    name: 'Cloud',
    question: 'How should computation run?',
  },
  {
    id: 'network',
    colour: 'leaf',
    name: 'Network',
    question: 'How should it travel?',
  },
  {
    id: 'cyber',
    colour: 'yellow',
    name: 'Cyber',
    question: 'How can it be trusted?',
  },
];
