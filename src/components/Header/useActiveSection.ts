import { useEffect, useState } from 'react';

/** A section counts as open once it passes this part of the screen height. */
const READING_LINE = 0.35;

function findActiveSection(ids: readonly string[]): string | null {
  const { innerHeight, scrollY } = window;
  const { scrollHeight } = document.documentElement;

  // The last section can be too short to ever reach the reading line.
  const isScrolledToEnd =
    scrollY > 0 && innerHeight + scrollY >= scrollHeight - 2;
  if (isScrolledToEnd) {
    return ids[ids.length - 1] ?? null;
  }

  let active: string | null = null;
  for (const id of ids) {
    const section = document.getElementById(id);
    if (
      section &&
      section.getBoundingClientRect().top <= innerHeight * READING_LINE
    ) {
      active = id;
    }
  }
  return active;
}

/** Returns the id of the section being read. `ids` must keep the page order. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setActive(findActiveSection(ids));

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return active;
}
