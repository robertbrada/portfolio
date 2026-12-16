import portrait from '../../assets/images/robert/portrait.webp';
import { trackLinkClicked } from '../../analytics';
import { Dock } from '../Dock';
import styles from './Hero.module.css';

const workplaces = {
  zkpassport: 'https://zkpassport.id/',
  aztec: 'https://aztec.network/',
};

export function Hero() {
  return (
    <section className={styles['hero']}>
      <img
        className={styles['hero__portrait']}
        src={portrait}
        alt="Robert Brada"
        width={480}
        height={480}
      />
      <h1 className={styles['hero__title']}>Hi, I’m Robert.</h1>
      <p className={styles['hero__text']}>
        I’m a software engineer from Prague. I work on{' '}
        <a
          href={workplaces.zkpassport}
          target="_blank"
          rel="noopener"
          onClick={() =>
            trackLinkClicked({ location: 'hero', url: workplaces.zkpassport })
          }
        >
          ZKPassport
        </a>{' '}
        at{' '}
        <a
          href={workplaces.aztec}
          target="_blank"
          rel="noopener"
          onClick={() =>
            trackLinkClicked({ location: 'hero', url: workplaces.aztec })
          }
        >
          Aztec Labs
        </a>
        . In my own time, I design and build these apps:
      </p>
      <div className={styles['hero__dock']}>
        <Dock />
      </div>
    </section>
  );
}
