import { Link } from '@tanstack/react-router';
import { Layout } from '../Layout';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <Layout>
      <div className={styles['not-found']}>
        <h1 className={styles['not-found__title']}>Page not found</h1>
        <p className={styles['not-found__text']}>
          This page doesn’t exist, or it has moved.
        </p>
        <Link to="/" className={styles['not-found__link']}>
          Go to the homepage
        </Link>
      </div>
    </Layout>
  );
}
