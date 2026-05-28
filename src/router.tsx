import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
  {
    path: '/',
    lazy: () => import('./App'),
    children: [
      { index: true, lazy: () => import('./pages/Home') },
      { path: 'plans', lazy: () => import('./pages/Plans') },
      { path: 'summary', lazy: () => import('./pages/Summary') },
    ],
  },
])