import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {CONTACT_EMAIL} from '../config';

export interface HomePageLinkItem {
  path: string;
  label: string;
  summary: string;
  priceLabel?: string;
}

interface HomePageProps {
  pages: HomePageLinkItem[];
}

export function HomePage({pages}: HomePageProps) {
  return (
    <div className="min-h-screen bg-dock-bg text-dock-text flex flex-col">
      <header className="border-b border-dock-border bg-dock-surface/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 h-16">
          <Link
            to="/"
            className="font-display text-xl font-extrabold tracking-tight text-dock-text whitespace-nowrap shrink-0"
          >
            Paper and Pixels
          </Link>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-sm font-medium text-dock-muted hover:text-dock-purple transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-tight text-dock-text">
              Paper and Pixels
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-dock-muted">
              Simple digital downloads and templates. Explore each product below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className="group flex flex-col justify-between rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-8 shadow-[0_10px_30px_-16px_rgba(29,10,60,0.12)] transition-all duration-150 hover:-translate-y-0.5 hover:border-dock-yellow hover:shadow-[0_16px_36px_-18px_rgba(29,10,60,0.18)]"
              >
                <div>
                  <p className="text-xs font-mono text-dock-subtle mb-3">
                    {page.path}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-dock-text">
                    {page.label}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-dock-muted">
                    {page.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-dock-border/80">
                  {page.priceLabel ? (
                    <span className="font-display text-base font-bold text-dock-accent tabular-nums">
                      {page.priceLabel}
                    </span>
                  ) : (
                    <span className="text-sm text-dock-muted">Open page</span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-dock-text group-hover:text-dock-purple transition-colors">
                    Visit
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-dock-border bg-dock-bg-deep py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-8 text-sm text-dock-muted">
          <span>
            Questions? Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-dock-purple underline underline-offset-4 hover:text-dock-accent transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </span>
          <span className="text-dock-subtle">© 2026 Paper and Pixels</span>
        </div>
      </footer>
    </div>
  );
}
