import { siteConfig } from '@/config/site.config';
import type { Locale } from '@/types/locale.types';

interface ContactSectionProps {
  t: Locale;
}

/** Contact — 첫 화면처럼 화면 한 장 높이(메뉴로 이동하면 맨 위에 딱 맞고 별도 Contact로). 디자인 없음. 토큰·스타일만 맞춘 최소 레이아웃(디자인이 나오면 교체) */
export default function ContactSection({ t }: ContactSectionProps) {
  const { email } = siteConfig.contact;

  return (
    <section
      id="contact"
      className="flex min-h-svh flex-col items-center justify-center gap-ds-lg pt-[102px] pb-ds-2xl text-center max-xl:pt-[82px] max-md:gap-ds-md max-md:px-ds-md max-md:pt-[60px]">
      <h2 className="font-display text-hero-title text-text-accent text-shadow-glow">{t.contact.title}</h2>
      <p className="text-body-lg font-light text-text-secondary">{t.contact.description}</p>
      {email && (
        <a
          href={`mailto:${email}`}
          className="text-h2 font-semibold text-text-primary transition-colors duration-300 hover:text-text-accent">
          <span className="sr-only">{t.contact.emailLabel}: </span>
          {email}
        </a>
      )}
      {siteConfig.links.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-ds-md">
          {siteConfig.links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="text-body-lg font-medium text-text-secondary transition-colors duration-300 hover:text-text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
