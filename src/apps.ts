import blinkmateWindow from './assets/images/blinkmate/break-window.webp';
import blinkmateIcon from './assets/images/icons/blinkmate.webp';
import blinkmateClosedIcon from './assets/images/icons/blinkmate-closed.webp';
import joinableIcon from './assets/images/icons/joinable.webp';
import klaviIcon from './assets/images/icons/klavi.webp';
import macawayIcon from './assets/images/icons/macaway.webp';
import promptbarIcon from './assets/images/icons/promptbar.webp';
import joinableCompanies from './assets/images/joinable/companies.webp';
import klaviSong from './assets/images/klavi/song.webp';
import macawayPanel from './assets/images/macaway/panel.webp';
import promptbarWindow from './assets/images/promptbar/window.webp';
import { Project } from './types';

export type AppId =
  | 'macaway'
  | 'blinkmate'
  | 'promptbar'
  | 'joinable'
  | 'klavi';

export type PlatformIconId = 'apple' | 'android' | 'web';

export interface Platform {
  icon: PlatformIconId;
  label: string;
}

const mac: Platform = { icon: 'apple', label: 'Mac' };

export interface App {
  id: AppId;
  name: string;
  tagline: string;
  platforms: Platform[];
  icon: string;
  /** Shown for a split second now and then, so the icon looks like it blinks. */
  blinkIcon?: string;
  /** Cut at the window's edges. The card adds the corners and the shadow. */
  preview: string;
  action: {
    /** One or two words, for the small button on a card. */
    shortLabel: string;
    /** For the main button on the app's own page. */
    label: string;
    href: string;
  };
  project: Project;
}

export interface AppGroup {
  title: string;
  apps: App[];
}

const macaway: App = {
  id: 'macaway',
  name: 'MacAway',
  tagline: 'Locks your Mac when you walk away.',
  platforms: [mac],
  icon: macawayIcon,
  preview: macawayPanel,
  action: {
    shortLabel: 'Get',
    label: 'Try it free',
    // The site, not the zip file: the file name changes with every release.
    href: 'https://macaway.app/',
  },
  project: Project.MacAway,
};

const blinkmate: App = {
  id: 'blinkmate',
  name: 'BlinkMate',
  tagline: 'Reminds you to rest your eyes.',
  platforms: [mac],
  icon: blinkmateIcon,
  blinkIcon: blinkmateClosedIcon,
  preview: blinkmateWindow,
  action: {
    shortLabel: 'Get',
    label: 'Mac App Store',
    href: 'https://apps.apple.com/app/blinkmate/id6756325660',
  },
  project: Project.BlinkMate,
};

const promptbar: App = {
  id: 'promptbar',
  name: 'PromptBar',
  tagline: 'Keeps your AI prompts in the menu bar.',
  platforms: [mac],
  icon: promptbarIcon,
  preview: promptbarWindow,
  action: {
    shortLabel: 'Get',
    label: 'Mac App Store',
    href: 'https://apps.apple.com/app/promptbar-menu-bar-prompts/id6799008305',
  },
  project: Project.PromptBar,
};

const joinable: App = {
  id: 'joinable',
  name: 'Joinable',
  tagline: 'Jobs at the best tech companies near you.',
  platforms: [{ icon: 'web', label: 'Web' }],
  icon: joinableIcon,
  preview: joinableCompanies,
  action: {
    shortLabel: 'Open',
    label: 'Open Joinable',
    href: 'https://joinable.work/',
  },
  project: Project.Joinable,
};

const klavi: App = {
  id: 'klavi',
  name: 'Klavi',
  tagline: 'Learn piano the fun way.',
  // Add iPhone, iPad and Mac when the App Store version is out.
  platforms: [{ icon: 'android', label: 'Android' }],
  icon: klaviIcon,
  preview: klaviSong,
  action: {
    shortLabel: 'Get',
    label: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.robertbrada.piano',
  },
  project: Project.Klavi,
};

export const appGroups: AppGroup[] = [
  { title: 'For your Mac', apps: [macaway, blinkmate, promptbar] },
  { title: 'Web and mobile', apps: [joinable, klavi] },
];

export const apps: App[] = appGroups.flatMap((group) => group.apps);

export function getAppByProject(project: Project): App | undefined {
  return apps.find((app) => app.project === project);
}
