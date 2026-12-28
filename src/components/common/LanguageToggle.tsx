import clsx from 'clsx';
import type { LocaleCode } from '@/types/locale.types';

interface LanguageToggleProps {
  locale: LocaleCode;
  onChange: (locale: LocaleCode) => void;
  labels: { ko: string; en: string; label: string };
}

/** 언어 전환 토글 — 디자인 미정. 디자인이 나오기 전까지 쓰는 최소한의 KO / EN */
export default function LanguageToggle({ locale, onChange, labels }: LanguageToggleProps) {
  const options: LocaleCode[] = ['ko', 'en'];

  return (
    <div role="group" aria-label={labels.label} className="flex items-center gap-ds-2xs text-label-md font-medium">
      {options.map((code, i) => (
        <span key={code} className="flex items-center gap-ds-2xs">
          {i > 0 && (
            <span aria-hidden="true" className="text-text-muted">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={locale === code}
            className={clsx(
              'cursor-pointer transition-colors duration-300',
              locale === code ? 'text-text-accent' : 'text-text-muted hover:text-text-primary',
            )}>
            {labels[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
