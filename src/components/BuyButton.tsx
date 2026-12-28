import type {MouseEvent} from 'react';
import {ArrowRight} from 'lucide-react';
import {PAYMENT_LINK} from '../config';

interface BuyButtonProps {
  label: string;
  size?: 'compact' | 'default' | 'large';
  fullWidthMobile?: boolean;
  onPlaceholderClick?: () => void;
}

export function BuyButton({
  label,
  size = 'default',
  fullWidthMobile = false,
  onPlaceholderClick,
}: BuyButtonProps) {
  const isPlaceholder = PAYMENT_LINK === '[your payment link]';

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder && onPlaceholderClick) {
      event.preventDefault();
      onPlaceholderClick();
    }
  };

  const sizeClasses =
    size === 'compact'
      ? 'min-h-[44px] px-5 py-2.5 text-sm'
      : size === 'large'
        ? 'min-h-[56px] px-9 py-4 text-base sm:text-lg'
        : 'min-h-[52px] px-8 py-3.5 text-base';

  return (
    <a
      href={PAYMENT_LINK}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-dock-yellow font-display font-bold text-dock-yellow-ink whitespace-nowrap shrink-0 shadow-[0_2px_10px_-2px_rgba(29,10,60,0.14)] transition-all duration-150 ease-out hover:bg-dock-yellow-hover hover:-translate-y-0.5 active:translate-y-0 ${sizeClasses} ${
        fullWidthMobile ? 'w-full sm:w-auto' : ''
      }`}
    >
      <span>{label}</span>
      {size !== 'compact' && <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />}
    </a>
  );
}
