import { Link } from '@tanstack/react-router';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'framer-motion';
import { useRef, type PointerEvent } from 'react';
import { trackAppSelected } from '../../analytics';
import { apps, type App } from '../../apps';
import { getProjectSlug } from '../../routeMapping';
import { AppIcon } from '../AppIcon';
import styles from './Dock.module.css';

/** How far from the pointer, in pixels, icons still grow. */
const REACH = 140;
const MAX_SCALE = 1.45;
const SPRING = { mass: 0.1, stiffness: 180, damping: 14 };

interface DockItemProps {
  app: App;
  pointerX: MotionValue<number>;
}

function DockItem({ app, pointerX }: DockItemProps) {
  const ref = useRef<HTMLLIElement>(null);

  const distance = useTransform(pointerX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) {
      return Infinity;
    }
    return x - (bounds.left + bounds.width / 2);
  });
  const targetScale = useTransform(
    distance,
    [-REACH, 0, REACH],
    [1, MAX_SCALE, 1]
  );
  const scale = useSpring(targetScale, SPRING);

  return (
    <motion.li
      ref={ref}
      className={styles['dock__item']}
      style={{ '--dock-scale': scale } as MotionStyle}
    >
      <Link
        to="/projects/$slug"
        params={{ slug: getProjectSlug(app.project) }}
        className={styles['dock__link']}
        aria-label={app.name}
        onClick={() => trackAppSelected(app.id)}
      >
        <span className={styles['dock__label']} aria-hidden="true">
          {app.name}
        </span>
        <img className={styles['dock__glow']} src={app.icon} alt="" />
        <AppIcon app={app} className={styles['dock__icon']} canBlink />
      </Link>
    </motion.li>
  );
}

/** The macOS Dock, with my own apps in it. Icons grow as the mouse gets close. */
export function Dock() {
  const pointerX = useMotionValue(Infinity);
  const shouldReduceMotion = useReducedMotion();

  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || shouldReduceMotion) {
      return;
    }
    pointerX.set(event.clientX);
  };

  return (
    <nav aria-label="My apps">
      <ul
        className={styles['dock']}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => pointerX.set(Infinity)}
      >
        {apps.map((app) => (
          <DockItem key={app.id} app={app} pointerX={pointerX} />
        ))}
      </ul>
    </nav>
  );
}
