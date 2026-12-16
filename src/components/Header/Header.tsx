import { Link, useLinkProps } from '@tanstack/react-router';
import cx from 'clsx';
import { useActiveSection } from './useActiveSection';
import styles from './Header.module.css';

export type SectionId = 'apps' | 'work' | 'contact';

interface Section {
  id: SectionId;
  label: string;
}

const sections: Section[] = [
  { id: 'apps', label: 'Apps' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];
const sectionIds = sections.map(({ id }) => id);

interface SectionLinkProps {
  section: Section;
  isActive: boolean;
}

function SectionLink({ section, isActive }: SectionLinkProps) {
  const linkProps = useLinkProps({ to: '/', hash: section.id });

  return (
    <a
      {...linkProps}
      className={cx(
        styles['header__link'],
        isActive && styles['header__link--active']
      )}
      // The router only sees one page here and would mark all the links.
      aria-current={isActive ? 'location' : undefined}
    >
      {section.label}
    </a>
  );
}

interface HeaderProps {
  /** The section a page belongs to, for pages outside the homepage. */
  parentSection?: SectionId;
}

export function Header({ parentSection }: HeaderProps) {
  const activeSection = useActiveSection(sectionIds) ?? parentSection;

  return (
    <header className={styles.header}>
      <div className={styles['header__inner']}>
        <Link to="/" className={styles['header__name']}>
          Robert Brada
        </Link>
        <nav aria-label="Main" className={styles['header__nav']}>
          {sections.map((section) => (
            <SectionLink
              key={section.id}
              section={section}
              isActive={section.id === activeSection}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}
