export type Status = 'design' | 'active' | 'early' | 'archived';
export type FieldId = 'cloud' | 'network' | 'cyber';
/** Colour tokens from src/styles/global.css that a panel can take as its ground. */
export type Colour = 'sky' | 'leaf' | 'yellow' | 'vermilion';

/** What the lab is, in one sentence. The default page description. */
export const statement =
  'L1NE is an independent research lab from Brazil. It has no funding, and it works on problems of the internet: cloud, network and cyber.';

/** Closing line of the home page, in two tones of display type. */
export const manifesto = {
  lead: 'Brazil taught us to build with what there is.',
  rest: "A promenade from two colours of stone. A museum from a hospital's painting studio. A research lab from no funding.",
};

export interface Field {
  id: FieldId;
  name: string;
  colour: Colour;
  question: string;
  note: string;
}

export const fields: Field[] = [
  {
    id: 'cloud',
    colour: 'sky',
    name: 'Cloud',
    question: 'How should computation run?',
    note: 'For thirty years every layer has found a smarter way to move a box around. We work on the step after the box.',
  },
  {
    id: 'network',
    colour: 'leaf',
    name: 'Network',
    question: 'How should it travel?',
    note: 'A runtime spread over many machines lives on its transport. We are writing one from the RFCs to understand it.',
  },
  {
    id: 'cyber',
    colour: 'yellow',
    name: 'Cyber',
    question: 'How can it be trusted?',
    note: 'We start with the software supply chain: a signed record of who built a commit, and from which inputs.',
  },
];

export interface Program {
  id: string;
  field: FieldId;
  name: string;
  title: string;
  question: string;
  status: Status;
  state: string;
  stack: string;
  repo: string;
}

// Grounded in the public repositories of github.com/l1ne-company. Keep `state` honest:
// it says what exists today, not what is planned.
export const programs: Program[] = [
  {
    id: 'L1-01',
    field: 'cloud',
    name: 'l1ne',
    title: 'A language and an inverse hypervisor',
    question: 'Can a pool of machines act as one computer that runs functions, with the language, not a box, doing the isolation?',
    status: 'design',
    state: 'Design v0.1, not implemented · a parser exists',
    stack: 'Haskell',
    repo: 'https://github.com/l1ne-company/l1ne',
  },
  {
    id: 'L1-00',
    field: 'cloud',
    name: 'l1ne-poc',
    title: 'Containerless orchestration',
    question: 'What happens if workloads run as systemd units on NixOS, with a flake as the only source of truth?',
    status: 'archived',
    state: 'Proof of concept, archived',
    stack: 'Zig · Nix',
    repo: 'https://github.com/l1ne-company/l1ne-poc',
  },
  {
    id: 'L1-03',
    field: 'network',
    name: 'quic-zig',
    title: 'QUIC from the RFCs up',
    question: 'How small and explicit can a modern transport be when every allocation is visible?',
    status: 'early',
    state: 'Varints and packet headers work · frames, TLS, connections and streams are stubs',
    stack: 'Zig',
    repo: 'https://github.com/l1ne-company/quic-zig',
  },
  {
    id: 'L1-02',
    field: 'cyber',
    name: 'one-for-all',
    title: 'Never build twice',
    question: 'Can CI check a signed proof that a build happened instead of running it again?',
    status: 'active',
    state: 'Nix caching · signed build proofs · an MVP, not yet a security boundary',
    stack: 'Nix · Rust',
    repo: 'https://github.com/l1ne-company/one-for-all',
  },
];

/** The colour of an article: its program's field, or vermilion for retrospectives. */
export function colourOf(program: string): Colour {
  const field = programs.find((p) => p.name === program)?.field;
  return fields.find((f) => f.id === field)?.colour ?? 'vermilion';
}

/** Ground colour of each step of the ladder; `mark` is the gradient of the L1NE mark. */
export const ladderColours = ['forest', 'leaf', 'ochre', 'vermilion', 'mark'];

export const ladder = [
  { era: 'Bare metal', virtualizes: 'nothing', unit: 'the machine' },
  { era: 'Virtual machines', virtualizes: 'the hardware', unit: 'a VM image' },
  { era: 'Containers', virtualizes: 'the operating system', unit: 'a container image' },
  { era: 'Serverless', virtualizes: 'the server', unit: 'a function, shipped in a box' },
  { era: 'l1ne', virtualizes: 'computation itself', unit: 'a hash' },
];

export const principles = [
  { id: 'P1', title: 'Local by default, remote by policy', body: 'Ordinary calls run in-process. Work is distributed only when it is marked remote or a cost model says it pays.' },
  { id: 'P2', title: 'Effects are the only escape hatch', body: 'Network, storage, clock and GPU are reachable only through declared effects that a broker grants.' },
  { id: 'P3', title: 'Self-healing is re-dispatch', body: 'A task is a pure function of hashed inputs. When a worker dies, the task goes back in the queue.' },
  { id: 'P4', title: 'Scaling is a physical act', body: 'Rack a machine and point it at one seed node. It announces its cores and starts taking work.' },
  { id: 'P5', title: 'Locality-first scheduling', body: 'Moving computation is cheap; moving data is not. Work goes to where its code and data already live.' },
  { id: 'P6', title: 'Reproducible by construction', body: 'Builds are defined once, in Nix, and produce the same artifact on a laptop and in production.' },
];

// Ten colours sampled from paintings made in Nise da Silveira's studio. Shown as the swatch strip.
export const palette = [
  { name: 'vermilion', hex: '#f1602e', by: 'Adelina Gomes' },
  { name: 'ochre', hex: '#e09b1b', by: 'Adelina Gomes' },
  { name: 'yellow', hex: '#e1c71e', by: 'Adelina Gomes' },
  { name: 'paper', hex: '#e9c996', by: 'Adelina Gomes' },
  { name: 'leaf', hex: '#5b905a', by: 'Adelina Gomes' },
  { name: 'sky', hex: '#5da2ed', by: 'Fernando Diniz' },
  { name: 'forest', hex: '#254f2d', by: 'Fernando Diniz' },
  { name: 'ink', hex: '#111416', by: 'Fernando Diniz' },
  { name: 'periwinkle', hex: '#6689ce', by: 'Carlos Pertuis' },
  { name: 'plum', hex: '#5f5161', by: 'Carlos Pertuis' },
];
