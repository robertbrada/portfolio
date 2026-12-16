import cx from 'clsx';
import type { App } from '../../apps';
import styles from './AppIcon.module.css';

interface AppIconProps {
  app: App;
  className?: string;
  canBlink?: boolean;
}

/** Decorative: the app name is always written next to it. */
export function AppIcon({ app, className, canBlink }: AppIconProps) {
  return (
    <span className={cx(styles['app-icon'], className)} aria-hidden="true">
      <img
        className={styles['app-icon__image']}
        src={app.icon}
        alt=""
        width={256}
        height={256}
        draggable={false}
      />
      {canBlink && app.blinkIcon && (
        <img
          className={cx(
            styles['app-icon__image'],
            styles['app-icon__image--blink']
          )}
          src={app.blinkIcon}
          alt=""
          width={256}
          height={256}
          draggable={false}
        />
      )}
    </span>
  );
}
