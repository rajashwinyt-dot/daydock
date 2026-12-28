import {useState} from 'react';
import {Link} from 'react-router-dom';
import {FileSpreadsheet, X} from 'lucide-react';
import {BuyButton} from '../components/BuyButton';
import {FaqSection} from '../components/FaqSection';
import {
  AutoStatusVisual,
  CapacityVisual,
  CategoryChartVisual,
  DashboardStripVisual,
  NextSevenDaysVisual,
  PriorityLevelsVisual,
  UpNextVisual,
} from '../components/FeatureVisuals';
import {CONTACT_EMAIL, COVER_IMAGE_PATH} from '../config';

const STEPS = [
  {
    number: '01',
    title: 'Add your tasks',
    description:
      'Enter each task with a category, priority level, and due date in Excel or Google Sheets.',
  },
  {
    number: '02',
    title: 'Tick them off when done',
    description:
      'Check off completed tasks as you finish them—no formulas to touch or move around.',
  },
  {
    number: '03',
    title: 'Watch the dashboard update itself',
    description:
      'Totals, completion rate, Up Next, days left, and category charts recalculate automatically.',
  },
];

export function DayDockPage() {
  const [imageError, setImageError] = useState(false);
  const [showLinkNotice, setShowLinkNotice] = useState(false);

  const handlePlaceholderClick = () => {
    setShowLinkNotice(true);
  };

  return (
    <div id="top" className="min-h-screen bg-dock-bg text-dock-text flex flex-col">
      {/* Header: strict 3-zone single-row contract */}
      <header className="sticky top-0 z-40 bg-dock-surface/90 backdrop-blur-sm border-b border-dock-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-5 sm:px-8 h-16">
          <Link
            to="/"
            className="font-display text-xl font-extrabold tracking-tight text-dock-text whitespace-nowrap shrink-0"
          >
            Paper and Pixels
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-dock-muted"
          >
            <a
              href="#features"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-dock-purple"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-dock-purple"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-dock-purple"
            >
              FAQ
            </a>
          </nav>

          <div className="shrink-0">
            <BuyButton
              label="Get for ₹99"
              size="compact"
              onPlaceholderClick={handlePlaceholderClick}
            />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. Hero */}
        <section
          aria-labelledby="hero-title"
          className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-5 text-center lg:text-left">
                <p className="text-sm font-medium text-dock-muted mb-4">
                  <span>Excel &amp; Google Sheets</span>
                  <span className="mx-2 text-dock-subtle" aria-hidden="true">·</span>
                  <span>Digital download</span>
                </p>

                <h1
                  id="hero-title"
                  className="font-display text-[clamp(2.75rem,5.8vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-dock-text"
                >
                  DayDock
                </h1>

                <p className="mt-3 font-display text-[clamp(1.375rem,2.6vw,2rem)] font-bold leading-snug text-dock-purple [text-wrap:balance]">
                  Your tasks, docked and sorted
                </p>

                <p className="mt-5 max-w-lg mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-dock-muted">
                  A clean to-do app template for students, working professionals,
                  and anyone who wants a simple way to organise daily tasks.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <BuyButton
                    label="Get DayDock for ₹99"
                    size="large"
                    fullWidthMobile
                    onPlaceholderClick={handlePlaceholderClick}
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-dock-border bg-[#1d0a3c] shadow-[0_24px_56px_-22px_rgba(29,10,60,0.30)]">
                  {imageError ? (
                    <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 p-8 text-center">
                      <FileSpreadsheet
                        className="h-12 w-12 text-dock-yellow"
                        aria-hidden="true"
                      />
                      <p className="font-display text-2xl font-bold text-white">
                        DayDock
                      </p>
                      <p className="text-sm text-[#d6cee9]">
                        To-Do App Template for Excel &amp; Google Sheets
                      </p>
                    </div>
                  ) : (
                    <img
                      src={COVER_IMAGE_PATH}
                      alt="DayDock to-do app template for Excel and Google Sheets featuring the dashboard totals, Up Next task list, category progress table, and workload chart"
                      width={1920}
                      height={1080}
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="block w-full h-auto object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Problem */}
        <section
          aria-labelledby="problem-heading"
          className="border-t border-dock-border py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
            <h2
              id="problem-heading"
              className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-tight text-dock-text"
            >
              Tasks scattered across notes, chats, and memory?
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-dock-muted max-w-2xl mx-auto">
              When deadlines sit in random notes, messages, and reminders, it is
              easy to miss what actually needs attention today. Whether you are
              juggling classes, work projects, or daily errands, DayDock gives
              every task one calm place inside Excel or Google Sheets—so nothing
              slips through the cracks and you never have to learn another
              complicated app.
            </p>
            <p className="mt-8 text-sm font-semibold text-dock-accent">
              <span>Notes</span>
              <span className="mx-2.5 text-dock-subtle" aria-hidden="true">·</span>
              <span>Chats</span>
              <span className="mx-2.5 text-dock-subtle" aria-hidden="true">·</span>
              <span>Memory</span>
              <span className="mx-2.5 text-dock-subtle" aria-hidden="true">→</span>
              <span className="text-dock-text">One organised spreadsheet</span>
            </p>
          </div>
        </section>

        {/* 3. Features */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="border-t border-dock-border py-16 sm:py-20 lg:py-24 scroll-mt-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2
                id="features-heading"
                className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-tight text-dock-text"
              >
                Everything inside DayDock
              </h2>
              <p className="mt-3 text-base sm:text-lg text-dock-muted leading-relaxed">
                Built to keep your day clear without unnecessary clutter or setup.
              </p>
            </div>

            {/* Balanced 6-column bento grid on desktop, 2 columns on tablet, 1 on phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6">
              {/* Feature 1: Dashboard */}
              <article className="sm:col-span-2 lg:col-span-4 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-8 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-dock-text">
                    Live overview dashboard
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-dock-muted max-w-xl">
                    See total, completed, open, due today, overdue, and your
                    completion rate at a glance every time you open the sheet.
                  </p>
                </div>
                <DashboardStripVisual />
              </article>

              {/* Feature 2: Up Next */}
              <article className="sm:col-span-1 lg:col-span-2 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-dock-text">
                    &ldquo;Up Next&rdquo; list
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dock-muted">
                    Highlights your 8 most urgent open tasks so you immediately
                    know what to tackle first.
                  </p>
                </div>
                <UpNextVisual />
              </article>

              {/* Feature 3: Automatic status & days left */}
              <article className="sm:col-span-1 lg:col-span-2 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-dock-text">
                    Automatic status and days left
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dock-muted">
                    Each task calculates its own status and days remaining from
                    its due date automatically.
                  </p>
                </div>
                <AutoStatusVisual />
              </article>

              {/* Feature 4: Priorities */}
              <article className="sm:col-span-1 lg:col-span-2 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-dock-text">
                    High, Medium, and Low priorities
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dock-muted">
                    Sort urgent work from lower-priority tasks clearly across
                    your entire list.
                  </p>
                </div>
                <PriorityLevelsVisual />
              </article>

              {/* Feature 6: Next 7 days */}
              <article className="sm:col-span-1 lg:col-span-2 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-dock-text">
                    Next 7 days view
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dock-muted">
                    Look ahead at every task due over the coming 7 days so your
                    week stays manageable.
                  </p>
                </div>
                <NextSevenDaysVisual />
              </article>

              {/* Feature 5: Editable categories & workload chart */}
              <article className="sm:col-span-2 lg:col-span-4 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-8 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-dock-text">
                    Editable categories and workload chart
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-dock-muted max-w-xl">
                    Rename categories to match your study, work, or home life.
                    Track progress by category alongside a clear workload chart
                    comparing open and done tasks.
                  </p>
                </div>
                <CategoryChartVisual />
              </article>

              {/* Feature 7: Room for 200 tasks */}
              <article className="sm:col-span-2 lg:col-span-2 rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-dock-text">
                    Room for 200 tasks
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dock-muted">
                    Built with generous space for up to 200 tasks in one clean,
                    responsive file.
                  </p>
                </div>
                <CapacityVisual />
              </article>
            </div>
          </div>
        </section>

        {/* 4. How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-heading"
          className="border-t border-dock-border py-16 sm:py-20 lg:py-24 scroll-mt-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2
                id="how-heading"
                className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-tight text-dock-text"
              >
                How it works
              </h2>
              <p className="mt-3 text-base sm:text-lg text-dock-muted">
                Three simple steps to go from cluttered notes to a clear plan.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((step) => (
                <li
                  key={step.number}
                  className="rounded-3xl bg-dock-surface border border-dock-border p-6 sm:p-8 shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] flex flex-col"
                >
                  <span className="font-display text-3xl font-extrabold tabular-nums text-dock-accent">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-dock-text">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-dock-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. FAQ */}
        <div className="border-t border-dock-border">
          <FaqSection />
        </div>

        {/* 6. Final Buy Section */}
        <section
          aria-labelledby="final-cta-heading"
          className="pb-16 sm:pb-24 pt-4"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="rounded-3xl bg-dock-surface border border-dock-border px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_14px_40px_-18px_rgba(29,10,60,0.12)]">
              <h2
                id="final-cta-heading"
                className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-tight text-dock-text"
              >
                Ready to get your tasks docked and sorted?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-dock-muted max-w-xl mx-auto">
                One simple template for Excel and Google Sheets. Digital
                download for ₹99.
              </p>
              <div className="mt-8 flex justify-center">
                <BuyButton
                  label="Get DayDock for ₹99"
                  size="large"
                  fullWidthMobile
                  onPlaceholderClick={handlePlaceholderClick}
                />
              </div>
              <p className="mt-5 text-sm text-dock-subtle">
                <span>Excel &amp; Google Sheets</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Digital download</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>₹99</span>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-dock-border bg-dock-bg-deep py-10">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 text-sm text-dock-muted text-center sm:text-left">
          <Link
            to="/"
            className="font-display text-base font-bold text-dock-text hover:text-dock-purple transition-colors"
          >
            Paper and Pixels
          </Link>
          <p>
            Questions? Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-dock-purple underline underline-offset-4 hover:text-dock-accent transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-dock-subtle">© 2026 Paper and Pixels</p>
        </div>
      </footer>

      {/* Dismissible notice shown only if placeholder payment link is clicked */}
      {showLinkNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 rounded-2xl bg-dock-surface border border-dock-yellow p-4 shadow-[0_14px_34px_-10px_rgba(29,10,60,0.22)] flex items-start justify-between gap-3"
        >
          <p className="text-sm text-dock-text leading-snug">
            Replace <code className="font-semibold text-dock-accent">[your payment link]</code>{' '}
            in <code className="text-dock-muted">src/config.ts</code> to send
            buyers to your checkout page.
          </p>
          <button
            type="button"
            onClick={() => setShowLinkNotice(false)}
            aria-label="Dismiss notice"
            className="shrink-0 rounded-lg p-1 text-dock-muted hover:text-dock-text cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
