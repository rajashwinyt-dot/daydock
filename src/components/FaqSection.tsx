import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What do I need?',
    answer: 'Excel or Google Sheets.',
  },
  {
    question: 'Is it a mobile app?',
    answer: 'No, it is a spreadsheet template.',
  },
  {
    question: 'How do I get it?',
    answer: 'Download after payment.',
  },
  {
    question: 'Can I change categories?',
    answer: 'Yes.',
  },
];

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2, 3]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2
            id="faq-heading"
            className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-tight text-dock-text"
          >
            Frequently asked questions
          </h2>
        </div>

        <div className="divide-y divide-dock-border rounded-3xl bg-dock-surface border border-dock-border shadow-[0_8px_28px_-14px_rgba(29,10,60,0.08)] overflow-hidden">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndices.includes(index);
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={item.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                  className="flex w-full items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-left min-h-[56px] transition-colors duration-150 hover:bg-dock-surface-hover cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-dock-text">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-dock-accent transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={isOpen ? 'block px-6 sm:px-8 pb-6' : 'hidden'}
                >
                  <p className="text-base leading-relaxed text-dock-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
