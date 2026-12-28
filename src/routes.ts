import type {ComponentType} from 'react';
import {DayDockPage} from './pages/DayDockPage';

export interface AppPageRoute {
  /** URL path under your domain (always start with "/"), e.g. "/daydoc" or "/xyz" */
  path: string;
  /** Short name shown on the home directory page */
  label: string;
  /** One-line description shown on the home directory page */
  summary: string;
  /** Optional price label displayed on the home directory card */
  priceLabel?: string;
  /** Browser tab <title> when this page is open */
  title: string;
  /** Meta description when this page is open */
  description: string;
  /** Set to false if you want the page reachable by direct URL only (hidden from "/") */
  showOnHome?: boolean;
  /** Page component rendered for this URL */
  component: ComponentType;
}

export interface RouteRedirect {
  from: string;
  to: string;
}

/**
 * Add any new page here:
 * 1. Create a component in src/pages/YourPage.tsx
 * 2. Import it above and add one object to PAGES with your desired path (e.g. path: '/xyz')
 */
export const PAGES: AppPageRoute[] = [
  {
    path: '/daydoc',
    label: 'DayDock',
    summary:
      'To-do app template for Excel and Google Sheets with an auto-updating dashboard, Up Next list, priorities, and workload chart.',
    priceLabel: '₹99',
    title: 'DayDock — Paper and Pixels',
    description:
      'DayDock is a simple to-do app template for Excel and Google Sheets. Digital download for ₹99.',
    showOnHome: true,
    component: DayDockPage,
  },
];

/**
 * Optional URL aliases that redirect straight to one of your pages.
 */
export const ROUTE_REDIRECTS: RouteRedirect[] = [
  {from: '/daydock', to: '/daydoc'},
];
