import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import { ErrorBoundary } from '@/components/error/boundary';
import { RouteErrorBoundary } from '@/components/error/route-error-boundary';
import EntryPortal from '@/pages/entry-portal';
import BuilderZone from '@/pages/builder-zone';
import MindZone from '@/pages/mind-zone';
import LiveAgent from '@/pages/live-agent';
import JourneyZone from '@/pages/journey-zone';
import ConnectZone from '@/pages/connect-zone';
import '@/index.css'
import { Toaster } from 'react-hot-toast'

// Handle module load failures (e.g., after deployment with stale chunks)
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  window.location.reload();
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <EntryPortal />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/builder",
    element: <BuilderZone />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/mind",
    element: <MindZone />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/agent",
    element: <LiveAgent />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/journey",
    element: <JourneyZone />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/connect",
    element: <ConnectZone />,
    errorElement: <RouteErrorBoundary />,
  },
]);

// Do not touch this code
createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
      <Toaster position="top-right" />
  </StrictMode>,
)
