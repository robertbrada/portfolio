import type { ReactNode } from 'react';
import type { Platform, PlatformIconId } from '../../apps';
import { AndroidIcon } from '../icons/AndroidIcon';
import { AppleIcon } from '../icons/AppleIcon';
import { GlobeIcon } from '../icons/GlobeIcon';
import styles from './PlatformList.module.css';

const icons: Record<PlatformIconId, ReactNode> = {
  apple: <AppleIcon className={styles['platforms__icon']} />,
  android: <AndroidIcon className={styles['platforms__icon']} />,
  web: <GlobeIcon className={styles['platforms__icon']} />,
};

export function PlatformList({ platforms }: { platforms: Platform[] }) {
  return (
    <ul aria-label="Works on" className={styles.platforms}>
      {platforms.map(({ icon, label }) => (
        <li key={label} className={styles['platforms__item']}>
          {icons[icon]}
          {label}
        </li>
      ))}
    </ul>
  );
}
