import { Link } from '@tanstack/react-router';
import cx from 'clsx';
import type { ReactNode } from 'react';
import { trackProjectOpened } from '../../analytics';
import { getProjectSlug } from '../../routeMapping';
import { Project } from '../../types';
import { workPlaces, type WorkPlace, type WorkPlaceId } from '../../work';
import { AztecLogo } from '../logos/AztecLogo';
import { EthOnlineLogo } from '../logos/EthOnlineLogo';
import { RockawayLogo } from '../logos/RockawayLogo';
import { SatoshilabsLogo } from '../logos/SatoshilabsLogo';
import { SectionTitle } from '../SectionTitle';
import { WorkTile } from './WorkTile';
import styles from './WorkSection.module.css';

const logos: Record<WorkPlaceId, ReactNode> = {
  aztec: <AztecLogo className={styles['place__logo']} />,
  rockawayx: <RockawayLogo className={styles['place__logo']} />,
  ethonline: (
    <>
      <EthOnlineLogo
        className={cx(styles['place__logo'], styles['place__logo--mark'])}
      />
      ETHOnline
    </>
  ),
  satoshilabs: (
    <SatoshilabsLogo
      className={cx(styles['place__logo'], styles['place__logo--large'])}
    />
  ),
};

function ProjectLink({ project }: { project: Project }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: getProjectSlug(project) }}
      className={styles['place__link']}
      onClick={() => trackProjectOpened(project)}
    >
      {project}
    </Link>
  );
}

function Place({ place }: { place: WorkPlace }) {
  return (
    <li
      className={cx(styles.place, place.isCurrent && styles['place--current'])}
    >
      <div className={styles['place__info']}>
        <h3 className={styles['place__name']}>
          <span aria-hidden className={styles['place__brand']}>
            {logos[place.id]}
          </span>
          <span className="sr-only">{place.name}</span>
        </h3>
        <p className={styles['place__role']}>{place.role}</p>
        <p className={styles['place__period']}>{place.period}</p>
      </div>
      <div>
        <div className={styles['place__items']}>
          {place.items.map((item) => (
            <WorkTile key={item.title} item={item} />
          ))}
        </div>
        {place.id === 'rockawayx' && (
          <p className={styles['place__note']}>
            Our team also built software that moves money between blockchains
            for <ProjectLink project={Project.Mayan} /> and{' '}
            <ProjectLink project={Project.Wormhole} />.
          </p>
        )}
      </div>
    </li>
  );
}

export function WorkSection() {
  return (
    <section id="work" className={styles.work}>
      <SectionTitle
        title="Work"
        text="Wallets, data tools and identity. What I’ve built with other teams since 2020."
      />
      <ol className={styles['work__places']}>
        {workPlaces.map((place) => (
          <Place key={place.id} place={place} />
        ))}
      </ol>
    </section>
  );
}
