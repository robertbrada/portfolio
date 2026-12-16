import { trackLinkClicked } from '../../analytics';
import { ArrowUpRightIcon } from '../icons/ArrowUpRightIcon';
import styles from './Footer.module.css';

const profiles = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/robert-brada-252474112/',
  },
  { name: 'X', href: 'https://x.com/0xrbrada' },
  { name: 'GitHub', href: 'https://github.com/robertbrada' },
];

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles['footer__inner']}>
        <div>
          <h2 className={styles['footer__title']}>Contact</h2>
          <p className={styles['footer__text']}>
            Have an idea or a question? Send me a message on LinkedIn or X.
          </p>
        </div>
        <ul className={styles['footer__profiles']}>
          {profiles.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className={styles['footer__profile']}
                onClick={() =>
                  trackLinkClicked({
                    location: 'footer',
                    url: href,
                    label: name,
                  })
                }
              >
                {name}
                <ArrowUpRightIcon className={styles['footer__arrow']} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles['footer__note']}>
        © {new Date().getFullYear()} Robert Brada
      </p>
    </footer>
  );
}
