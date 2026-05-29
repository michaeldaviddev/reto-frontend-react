import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
  {
    path: '/',
    lazy: () => import('./App'),
    children: [
      { index: true, lazy: () => import('../features/home/Home') },
      { path: 'plans', lazy: () => import('../features/plans/Plans') },
      { path: 'summary', lazy: () => import('../features/summary/Summary') },
    ],
  },
])
