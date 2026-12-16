import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import { initAnalytics } from './analytics';
import './index.css';

void initAnalytics();

// Create router instance with base path for GitHub Pages
const router = createRouter({
  routeTree,
  basepath: '/portfolio',
  scrollRestoration: true,
  scrollRestorationBehavior: 'instant',
});

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
