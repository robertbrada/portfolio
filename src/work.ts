import tokenSale from './assets/images/aztec/token-sale.webp';
import zkpassport from './assets/images/aztec/zkpassport.webp';
import crocoFinance from './assets/images/work/croco-finance.svg';
import eigenbeat from './assets/images/work/eigenbeat.svg';
import observatory from './assets/images/work/observatory.svg';
import smartDelegation from './assets/images/work/smart-delegation.svg';
import stakebar from './assets/images/work/stakebar.svg';
import trezorSuite from './assets/images/work/trezor-suite.svg';
import { Project } from './types';

/** Work either has its own page here or lives on another site. */
export type WorkLink =
  | { type: 'project'; project: Project }
  | { type: 'external'; href: string };

export interface WorkItem {
  title: string;
  description: string;
  /** The product's logo on its own colour. All of them are 480 x 300. */
  image: string;
  link: WorkLink;
}

export type WorkPlaceId = 'aztec' | 'rockawayx' | 'satoshilabs' | 'ethonline';

export interface WorkPlace {
  id: WorkPlaceId;
  name: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  items: WorkItem[];
}

export const workPlaces: WorkPlace[] = [
  {
    id: 'aztec',
    name: 'Aztec Labs',
    role: 'Senior software engineer',
    period: 'Since Aug 2025',
    isCurrent: true,
    items: [
      {
        title: 'ZKPassport',
        description:
          'Prove your age without showing your passport. I joined in Feb 2026.',
        image: zkpassport,
        link: { type: 'external', href: 'https://zkpassport.id/' },
      },
      {
        title: '$AZTEC token sale',
        description:
          'The first sale on Uniswap CCA. People placed 19,388 ETH in bids.',
        image: tokenSale,
        link: { type: 'external', href: 'https://sale.aztec.network/' },
      },
    ],
  },
  {
    id: 'rockawayx',
    name: 'RockawayX',
    role: 'Founding engineer of RockawayX Labs',
    period: 'Feb 2022 to Aug 2025',
    items: [
      {
        title: 'Observatory',
        description: 'Shows how decentralized a blockchain really is.',
        image: observatory,
        link: { type: 'project', project: Project.Observatory },
      },
      {
        title: 'Smart Delegation App',
        description: 'Helps large token holders decide where to stake.',
        image: smartDelegation,
        link: { type: 'project', project: Project.SDP },
      },
      {
        title: 'StakeBar',
        description: 'Simple staking that picks good validators for you.',
        image: stakebar,
        link: { type: 'project', project: Project.StakeBar },
      },
      {
        title: 'EigenBeat',
        description: 'A live feed of what happens on EigenLayer.',
        image: eigenbeat,
        link: { type: 'project', project: Project.Eigen },
      },
    ],
  },
  {
    id: 'ethonline',
    name: 'ETHOnline',
    role: 'Hackathon project',
    period: 'Oct 2020',
    items: [
      {
        title: 'Croco Finance',
        description:
          'Shows Uniswap users what they really earn. Won a prize and a grant.',
        image: crocoFinance,
        link: { type: 'project', project: Project.CrocoFinance },
      },
    ],
  },
  {
    id: 'satoshilabs',
    name: 'SatoshiLabs',
    role: 'Frontend developer',
    period: 'Aug 2020 to May 2021',
    items: [
      {
        title: 'Trezor Suite',
        description: 'The app people use with their Trezor hardware wallet.',
        image: trezorSuite,
        link: { type: 'project', project: Project.Trezor },
      },
    ],
  },
];
