import { getProjectSlug } from './routeMapping';
import { Project } from './types';

/** What search engines and link previews show for a page. */
export interface PageMeta {
  /** Comes after the site's address. Empty for the homepage. */
  path: string;
  title: string;
  description: string;
}

type ProjectMeta = Pick<PageMeta, 'title' | 'description'>;

const projectMeta: Record<Project, ProjectMeta> = {
  [Project.MacAway]: {
    title: 'MacAway: locks your Mac when you walk away',
    description:
      'A Mac app that locks your Mac when your iPhone, Apple Watch, AirPods or AirTag moves too far away. Designed and built by Robert Brada.',
  },
  [Project.BlinkMate]: {
    title: 'BlinkMate: eye break reminders for Mac',
    description:
      'A Mac menu bar app that reminds you to take short breaks and rest your eyes. Designed and built by Robert Brada.',
  },
  [Project.PromptBar]: {
    title: 'PromptBar: AI prompts in your Mac menu bar',
    description:
      'A Mac app that keeps your prompts for Claude and ChatGPT one shortcut away. Designed and built by Robert Brada.',
  },
  [Project.Joinable]: {
    title: 'Joinable: jobs at the best tech companies',
    description:
      'Open jobs at hand-picked tech companies, updated every day from their own hiring pages. Designed and built by Robert Brada.',
  },
  [Project.Klavi]: {
    title: 'Klavi: learn piano the fun way',
    description:
      'A piano app for beginners that hears every note you play. For iPhone, iPad, Mac and Android. Designed and built by Robert Brada.',
  },
  [Project.Observatory]: {
    title: 'Observatory: how decentralized a blockchain is',
    description:
      'An app that measures the decentralization of Cosmos blockchains with a global network of sensors. Robert Brada worked on it at RockawayX.',
  },
  [Project.SDP]: {
    title: 'Smart Delegation App: staking for large token holders',
    description:
      'A tool that helps blockchain foundations split their tokens among validators by their own rules. Robert Brada worked on it at RockawayX.',
  },
  [Project.StakeBar]: {
    title: 'StakeBar: simple staking on Cosmos',
    description:
      'An app that picks good validators for you, so staking on Cosmos takes less work. Designed and mostly built by Robert Brada at RockawayX.',
  },
  [Project.Eigen]: {
    title: 'EigenBeat: a live feed of EigenLayer',
    description:
      'A web app that shows what happens on EigenDA, a service on EigenLayer. Robert Brada built the frontend at RockawayX.',
  },
  [Project.Wormhole]: {
    title: 'Wormhole: fast USDC transfers between blockchains',
    description:
      'Software that provides liquidity for Wormhole Fast Transfers, so USDC moves between blockchains in about 30 seconds. Built at RockawayX.',
  },
  [Project.Mayan]: {
    title: 'Mayan Swap: a solver for cross-chain swaps',
    description:
      'Software that fills swaps between Solana and EVM blockchains on the Mayan bridge. Robert Brada worked on it at RockawayX.',
  },
  [Project.CrocoFinance]: {
    title: 'Croco Finance: impermanent loss on Uniswap',
    description:
      'An app that shows Uniswap users what they really earn. It won a prize at ETHOnline and a grant from Uniswap. Designed by Robert Brada.',
  },
  [Project.Trezor]: {
    title: 'Trezor Suite: the app for Trezor hardware wallets',
    description:
      'Robert Brada worked on Trezor Suite at SatoshiLabs as a frontend developer, mainly on Ethereum support and a better interface.',
  },
};

export const homePageMeta: PageMeta = {
  path: '',
  title: 'Robert Brada - Software engineer from Prague',
  description:
    'I work on ZKPassport at Aztec Labs. In my own time, I design and build apps: MacAway, BlinkMate, PromptBar, Joinable and Klavi.',
};

export function getProjectPageMeta(project: Project): PageMeta {
  const { title, description } = projectMeta[project];
  return {
    path: `projects/${getProjectSlug(project)}`,
    title: `${title} - Robert Brada`,
    description,
  };
}

export const projectPagesMeta: PageMeta[] =
  Object.values(Project).map(getProjectPageMeta);
