import { appGroups } from '../../apps';
import { AppCard } from '../AppCard';
import { SectionTitle } from '../SectionTitle';
import styles from './AppsSection.module.css';

export function AppsSection() {
  return (
    <section id="apps">
      <SectionTitle
        title="Apps"
        text="My own products. I design, build and look after all of them."
      />
      {appGroups.map((group) => (
        <div key={group.title} className={styles.group}>
          <h3 className={styles['group__title']}>{group.title}</h3>
          <div className={styles['group__apps']}>
            {group.apps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
