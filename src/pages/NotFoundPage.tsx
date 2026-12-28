import {Link} from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-dock-bg text-dock-text flex items-center justify-center px-5 py-16">
      <div className="max-w-md w-full rounded-3xl bg-dock-surface border border-dock-border p-8 sm:p-10 text-center shadow-[0_12px_36px_-18px_rgba(29,10,60,0.12)]">
        <p className="font-display text-sm font-bold text-dock-accent mb-3">
          404
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-dock-text">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-dock-muted">
          No page is registered at this address. Check the URL or head back to
          the main directory.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-dock-yellow px-6 py-3 min-h-[48px] font-display text-sm font-bold text-dock-yellow-ink hover:bg-dock-yellow-hover transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Paper and Pixels</span>
          </Link>
          <Link
            to="/daydoc"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-dock-border bg-dock-surface px-6 py-3 min-h-[48px] font-display text-sm font-semibold text-dock-text hover:bg-dock-surface-hover transition-colors whitespace-nowrap"
          >
            Open DayDock
          </Link>
        </div>
      </div>
    </div>
  );
}
