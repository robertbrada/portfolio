import { Link } from '@tanstack/react-router';
import cx from 'clsx';
import { trackProjectOpened } from '../../analytics';
import type { App } from '../../apps';
import { getProjectSlug } from '../../routeMapping';
import { AppIcon } from '../AppIcon';
import { ButtonLink } from '../ButtonLink';
import { PlatformList } from './PlatformList';
import styles from './AppCard.module.css';

/** The whole card opens the app's page here. The button goes to the app itself. */
export function AppCard({ app }: { app: App }) {
  return (
    <article className={styles.card}>
      <div
        className={cx(
          styles['card__preview'],
          styles[`card__preview--${app.id}`]
        )}
      >
        <div className={styles['card__window']}>
          <img
            className={styles['card__screenshot']}
            src={app.preview}
            alt=""
            loading="lazy"
          />
        </div>
      </div>
      <div className={styles['card__header']}>
        <AppIcon app={app} className={styles['card__icon']} />
        <div>
          <h4 className={styles['card__name']}>
            <Link
              to="/projects/$slug"
              params={{ slug: getProjectSlug(app.project) }}
              className={styles['card__link']}
              onClick={() => trackProjectOpened(app.project)}
            >
              {app.name}
            </Link>
          </h4>
          <p className={styles['card__tagline']}>{app.tagline}</p>
        </div>
      </div>
      <div className={styles['card__footer']}>
        <PlatformList platforms={app.platforms} />
        <div className={styles['card__action']}>
          <ButtonLink
            href={app.action.href}
            label={app.action.shortLabel}
            ariaLabel={`${app.action.shortLabel}: ${app.name}`}
            location="app"
            variant="soft"
          />
        </div>
      </div>
    </article>
  );
}
