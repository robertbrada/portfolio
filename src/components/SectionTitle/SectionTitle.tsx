import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  title: string;
  text: string;
}

export function SectionTitle({ title, text }: SectionTitleProps) {
  return (
    <header className={styles['section-title']}>
      <h2 className={styles['section-title__title']}>{title}</h2>
      <p className={styles['section-title__text']}>{text}</p>
    </header>
  );
}
