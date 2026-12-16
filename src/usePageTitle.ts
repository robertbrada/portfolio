import { useEffect } from 'react';

/** Keeps the browser tab's title right when you move between pages. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
