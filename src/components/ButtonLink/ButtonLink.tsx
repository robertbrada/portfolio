import cx from 'clsx';
import { trackLinkClicked, type LinkLocation } from '../../analytics';
import { ArrowUpRightIcon } from '../icons/ArrowUpRightIcon';
import styles from './ButtonLink.module.css';

interface ButtonLinkProps {
  href: string;
  label: string;
  /** Read out by screen readers when the label alone is not clear. */
  ariaLabel?: string;
  location: LinkLocation;
  /** `soft` is for lists, where a row of dark buttons would be too loud. */
  variant?: 'solid' | 'soft';
}

/** Always opens another website, which is what the arrow says. */
export function ButtonLink({
  href,
  label,
  ariaLabel,
  location,
  variant = 'solid',
}: ButtonLinkProps) {
  return (
    <a
      className={cx(
        styles['button-link'],
        variant === 'soft' && styles['button-link--soft']
      )}
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={ariaLabel}
      onClick={() => trackLinkClicked({ location, url: href, label })}
    >
      {label}
      <ArrowUpRightIcon className={styles['button-link__icon']} />
    </a>
  );
}
