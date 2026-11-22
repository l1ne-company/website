export type Status = 'design' | 'active' | 'early' | 'archived';
export type FieldId = 'cloud' | 'network' | 'cyber';

/** What the lab is, in one sentence. The default page description. */
export const statement =
  'L1NE is an independent research lab from Brazil. It has no funding, and it works on problems of the internet: cloud, network and cyber.';

/** Why the site looks the way it does. Two tones of display type; its hash lays the tile wall beside it. */
export const manifesto = {
  lead: 'Brazil taught us to build with what there is.',
  rest: 'A promenade from two colours of stone. A wall from one tile, turned four ways. A research lab from no funding.',
};

export interface Field {
  id: FieldId;
  name: string;
  question: string;
  note: string;
}

export const fields: Field[] = [
  {
    id: 'cloud',
    name: 'Cloud',
    question: 'How should computation run?',
    note: 'Thirty years of moving boxes around. We are working on the step after the box.',
  },
  {
    id: 'network',
    name: 'Network',
    question: 'How should it travel?',
    note: 'A runtime spread over many machines lives on its transport, so we are writing one from the RFCs.',
  },
  {
    id: 'cyber',
    name: 'Cyber',
    question: 'How can it be trusted?',
    note: 'We start with the supply chain: proving what was built, by whom, from which source.',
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
    state: 'Design v0.1 · parser',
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
    state: 'Wire format · RFC 9000 · TLS, connections and streams are stubs',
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
