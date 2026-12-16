import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { trackLinkClicked, trackProjectOpened } from '../../analytics';
import { getProjectSlug } from '../../routeMapping';
import type { WorkItem, WorkLink } from '../../work';
import { ArrowUpRightIcon } from '../icons/ArrowUpRightIcon';
import styles from './WorkTile.module.css';

interface TileLinkProps {
  link: WorkLink;
  className: string;
  children: ReactNode;
}

function TileLink({ link, className, children }: TileLinkProps) {
  if (link.type === 'external') {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener"
        className={className}
        onClick={() => trackLinkClicked({ location: 'work', url: link.href })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: getProjectSlug(link.project) }}
      className={className}
      onClick={() => trackProjectOpened(link.project)}
    >
      {children}
    </Link>
  );
}

export function WorkTile({ item }: { item: WorkItem }) {
  return (
    <TileLink link={item.link} className={styles.tile}>
      <span className={styles['tile__frame']}>
        <img
          className={styles['tile__image']}
          src={item.image}
          alt=""
          loading="lazy"
        />
      </span>
      <span className={styles['tile__body']}>
        <span className={styles['tile__title']}>
          {item.title}
          {item.link.type === 'external' && (
            <>
              {/* Keeps the arrow on the same line as the last word. */}
              {'\u00a0'}
              <ArrowUpRightIcon className={styles['tile__arrow']} />
            </>
          )}
        </span>
        <span className={styles['tile__description']}>{item.description}</span>
      </span>
    </TileLink>
  );
}
