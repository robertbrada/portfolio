import { Link } from '@tanstack/react-router';
import { getAppByProject } from '../../apps';
import { getProjectPageMeta } from '../../pageMeta';
import type { Project } from '../../types';
import { usePageTitle } from '../../usePageTitle';
import { AppIcon } from '../AppIcon';
import { ButtonLink } from '../ButtonLink';
import { Content } from '../Content';
import { Layout } from '../Layout';
import styles from './ProjectPage.module.css';

export function ProjectPage({ project }: { project: Project }) {
  usePageTitle(getProjectPageMeta(project).title);
  const app = getAppByProject(project);
  const parentSection = app ? 'apps' : 'work';

  return (
    <Layout parentSection={parentSection}>
      <div className={styles.project}>
        <Link to="/" hash={parentSection} className={styles['project__back']}>
          <span aria-hidden="true">←</span> {app ? 'All apps' : 'All work'}
        </Link>
        <header className={styles['project__header']}>
          {app && <AppIcon app={app} className={styles['project__icon']} />}
          <h1 className={styles['project__title']}>{project}</h1>
          {app && (
            <div className={styles['project__action']}>
              <ButtonLink
                href={app.action.href}
                label={app.action.label}
                ariaLabel={`${app.action.label}: ${app.name}`}
                location="app"
              />
            </div>
          )}
        </header>
        <Content key={project} project={project} />
      </div>
    </Layout>
  );
}
