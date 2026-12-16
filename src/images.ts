import crocoCrocosHorizontal from './assets/images/croco/crocos-horizontal.webp';
import crocoLanding2 from './assets/images/croco/landing-2.webp';
import crocoPoolsV3 from './assets/images/croco/pools-v3.webp';
import crocoSimulatorV3 from './assets/images/croco/simulator-v3.webp';
import crocoSimulator from './assets/images/croco/simulator.webp';
import eigenNewsfeed from './assets/images/eigen/newsfeed.webp';
import eigenOperatorFutureLight from './assets/images/eigen/operator-future-light.webp';
import eigenServiceDark from './assets/images/eigen/service-dark.webp';
import observatoryDashboardDark from './assets/images/observatory/dashboard-dark.webp';
import observatoryDashboardLight from './assets/images/observatory/dashboard-light.webp';
import observatoryValidatorsList from './assets/images/observatory/validators-list.webp';
import observatoryValidators from './assets/images/observatory/validators.webp';
import sdpChain from './assets/images/sdp/chain.webp';
import sdpGuide from './assets/images/sdp/guide.webp';
import sdpValidators from './assets/images/sdp/validators.webp';
import stakeCheers from './assets/images/stakebar/cheers.webp';
import stakeInput from './assets/images/stakebar/input.webp';
import stakeLandingBlue from './assets/images/stakebar/landing-blue.webp';
import stake1 from './assets/images/stakebar/ui-1.webp';
import trezorChart from './assets/images/trezor/chart.webp';
import trezorEthTx from './assets/images/trezor/eth-transaction.webp';
import trezorWallet from './assets/images/trezor/wallet.webp';
import mayanApp from './assets/images/mayan/mayan-app.webp';
import wormholeApp from './assets/images/wormhole/wormhole-app.webp';
import blinkmateMenu from './assets/images/blinkmate/menu.webp';
import blinkmateNotification from './assets/images/blinkmate/notification.webp';
import blinkmateWorkingHours from './assets/images/blinkmate/working-hours.webp';
import promptbarPanel from './assets/images/promptbar/panel.webp';
import promptbarTags from './assets/images/promptbar/tags.webp';
import promptbarClipboard from './assets/images/promptbar/clipboard.webp';
import macawayLanding from './assets/images/macaway/landing.webp';
import macawayModes from './assets/images/macaway/modes.webp';
import macawayHowItWorks from './assets/images/macaway/how-it-works.webp';
import joinableHome from './assets/images/joinable/home.webp';
import joinableCompanyList from './assets/images/joinable/company-list.webp';
import joinableStats from './assets/images/joinable/stats.webp';
import klaviTablet from './assets/images/klavi/tablet.webp';
import klaviLessons from './assets/images/klavi/lessons.webp';
import klaviNote from './assets/images/klavi/note.webp';
import { Project } from './types';

export interface ProjectImage {
  src: string;
  border?: boolean;
  description?: string;
}

const images: Record<Project, ProjectImage[]> = {
  [Project.Trezor]: [
    { src: trezorEthTx, border: true },
    { src: trezorChart, border: false },
    { src: trezorWallet, border: false },
  ],
  [Project.CrocoFinance]: [
    {
      src: crocoLanding2,
      border: true,
      description:
        'Landing page of Croco Finance with special Christmas design',
    },
    {
      src: crocoSimulator,
      border: true,
      description:
        'Simulator: on the left the user changes prices of assets in selected pool. On the right side he can see compare current and simulated states',
    },
    {
      src: crocoCrocosHorizontal,
      border: true,
      description: 'All croco avatars being shown on the web',
    },
    {
      src: crocoPoolsV3,
      border: true,
      description: 'Design of the newer version supporting Uniswap v3',
    },
    {
      src: crocoSimulatorV3,
      border: true,
      description: 'Simulator of the newer version supporting Uniswap v3',
    },
  ],
  [Project.Eigen]: [
    { src: eigenServiceDark, border: false },
    { src: eigenNewsfeed, border: true },
    {
      src: eigenOperatorFutureLight,
      border: true,
      description: 'This page shows the future vision for this product design ',
    },
  ],
  [Project.Observatory]: [
    { src: observatoryDashboardLight, border: false },
    { src: observatoryValidatorsList, border: false },
    { src: observatoryValidators, border: false },
    { src: observatoryDashboardDark, border: false },
  ],
  [Project.SDP]: [
    { src: sdpChain, border: true },
    { src: sdpValidators, border: true },
    { src: sdpGuide, border: true },
  ],
  [Project.StakeBar]: [
    { src: stakeLandingBlue, border: false },
    { src: stakeInput, border: false },
    { src: stakeCheers, border: false },
    { src: stake1, border: false },
  ],
  [Project.Wormhole]: [{ src: wormholeApp, border: false }],
  [Project.Mayan]: [{ src: mayanApp, border: false }],
  [Project.BlinkMate]: [
    {
      src: blinkmateMenu,
      border: false,
      description: 'Everything the app does fits in one menu bar dropdown',
    },
    {
      src: blinkmateNotification,
      border: false,
      description:
        'Three ways to be reminded: a menu bar icon change, a macOS notification, or a pop-up window',
    },
    {
      src: blinkmateWorkingHours,
      border: false,
      description: 'Reminders only show up during the hours you actually work',
    },
  ],
  [Project.PromptBar]: [
    {
      src: promptbarPanel,
      border: false,
      description: 'The panel opens over whatever app you are in',
    },
    {
      src: promptbarTags,
      border: false,
      description: 'Prompts are grouped by tags you make up yourself',
    },
    {
      src: promptbarClipboard,
      border: false,
      description:
        'A prompt can pull in whatever you last copied, so you paste one finished text',
    },
  ],
  [Project.MacAway]: [
    {
      src: macawayLanding,
      border: true,
      description: 'Landing page of macaway.app with the menu bar panel',
    },
    {
      src: macawayHowItWorks,
      border: true,
      description: 'The landing page explains the idea in three steps',
    },
    {
      src: macawayModes,
      border: true,
      description:
        'Two modes decide how soon the Mac locks: Normal waits longer, Strict locks sooner',
    },
  ],
  [Project.Joinable]: [
    {
      src: joinableHome,
      border: true,
      description: 'Pick your time zone and see who is hiring in your hours',
    },
    {
      src: joinableCompanyList,
      border: true,
      description: 'Every company on Joinable, sorted by what it does',
    },
    {
      src: joinableStats,
      border: true,
      description: 'All the open jobs in numbers',
    },
  ],
  [Project.Klavi]: [
    {
      src: klaviTablet,
      border: true,
      description: 'Playing Ode to Joy in Klavi',
    },
    {
      src: klaviLessons,
      border: false,
      description: 'Lessons are short steps on a path',
    },
    {
      src: klaviNote,
      border: false,
      description: 'One note at a time, with the key to press in yellow',
    },
  ],
};

export default images;
