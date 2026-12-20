import type { ReactNode } from 'react';
import { AboutHeadline, Chip, SkillBar, TimelineItem } from '@/components/common';
import { siteConfig } from '@/config/site.config';
import type { Locale, TimelineEntry } from '@/types/locale.types';
import DecorationTitle from './DecorationTitle';

interface AboutSectionProps {
  t: Locale;
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-[45px] max-md:flex-col max-md:gap-ds-xs">
      <h3 className="w-[150px] shrink-0 text-body-lg font-bold text-text-accent max-md:w-auto">{label}</h3>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ul className="flex flex-col gap-[12px]">
      {items.map((item) => (
        <li key={item.date + item.content}>
          <TimelineItem {...item} />
        </li>
      ))}
    </ul>
  );
}

/** About — 1920×1390. 헤더 높이 102 + 시안 padding-top 180 = 282. 배경(사진·페이드·장식 타이틀) 위에 헤드라인·키워드(왼쪽)와 이력(오른쪽) */
export default function AboutSection({ t }: AboutSectionProps) {
  const s = t.about.sections;
  const information = [...s.information.lines, siteConfig.contact.phone, siteConfig.contact.email].filter(Boolean);

  return (
    <section
      id="about"
      className="relative h-[1390px] overflow-hidden max-xl:h-auto max-xl:pb-[200px] max-md:pb-[140px]">
      {/* 배경 레이어 */}
      {/* 양옆 300px은 투명하게 사라지게(마스크) — 1920보다 넓은 화면에서 배경 경계가 선으로 보이지 않게 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        {siteConfig.aboutPhotoUrl ? (
          <img src={siteConfig.aboutPhotoUrl} alt="" className="size-full object-cover opacity-60" />
        ) : (
          <div className="size-full bg-linear-to-br from-text-muted/25 to-bg-page opacity-60" />
        )}
        <div className="absolute inset-x-0 top-0 h-[300px] bg-linear-to-b from-bg-page to-transparent max-md:h-[160px]" />
        <div className="absolute inset-x-0 bottom-0 h-[300px] bg-linear-to-b from-transparent to-bg-page max-md:h-[160px]" />
      </div>
      <DecorationTitle
        text={t.about.decoration}
        className="top-[1013px] left-[64px] opacity-12 max-xl:top-auto max-xl:bottom-0 max-xl:left-ds-md"
      />

      <div className="relative flex gap-[clamp(40px,7vw,134px)] pt-[282px] pr-ds-lg pl-[clamp(40px,10.4vw,200px)] max-xl:flex-col max-xl:gap-ds-xl max-xl:px-ds-lg max-xl:pt-[180px] max-md:gap-ds-lg max-md:px-ds-md max-md:pt-[120px]">
        <div className="flex shrink-0 flex-col gap-ds-2xl max-xl:gap-ds-lg">
          <AboutHeadline {...t.about.headline} />
          <ul className="flex flex-col items-start gap-ds-sm pl-ds-xs max-xl:flex-row max-xl:flex-wrap max-xl:gap-ds-xs max-xl:pl-0">
            {t.about.keywords.map((keyword) => (
              <li key={keyword}>
                <Chip label={keyword} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-ds-xl pt-ds-xs max-md:gap-ds-lg">
          <InfoRow label={s.information.label}>
            <ul className="flex flex-col gap-[12px] text-body-lg font-light text-text-primary">
              {information.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </InfoRow>
          <InfoRow label={s.education.label}>
            <Timeline items={s.education.items} />
          </InfoRow>
          <InfoRow label={s.award.label}>
            <Timeline items={s.award.items} />
          </InfoRow>
          <InfoRow label={s.experience.label}>
            <Timeline items={s.experience.items} />
          </InfoRow>
          <InfoRow label={s.certificate.label}>
            <Timeline items={s.certificate.items} />
          </InfoRow>
          <InfoRow label={s.tool.label}>
            <ul className="flex flex-col gap-ds-sm">
              {siteConfig.skills.map((skill) => (
                <li key={skill.name}>
                  <SkillBar skill={skill.name} value={skill.value} />
                </li>
              ))}
            </ul>
          </InfoRow>
        </div>
      </div>
    </section>
  );
}
