import type { ReactNode } from 'react';
import { Footer } from '../Footer';
import { Header, type SectionId } from '../Header';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  parentSection?: SectionId;
}

export function Layout({ children, parentSection }: LayoutProps) {
  return (
    <>
      <Header parentSection={parentSection} />
      <main className={styles['layout__main']}>{children}</main>
      <Footer />
    </>
  );
}
