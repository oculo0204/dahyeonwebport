interface TimelineItemProps {
  date: string;
  content: string;
  detail?: string;
}

/** Timeline Item — 날짜 · 점 · 내용, 아래에 보조 설명(선택, 97px 들여쓰기) */
export default function TimelineItem({ date, content, detail }: TimelineItemProps) {
  return (
    <div className="flex flex-col gap-ds-2xs">
      <div className="flex items-center gap-ds-xs text-body-lg font-light text-text-primary max-md:flex-col max-md:items-start max-md:gap-0">
        <span className="whitespace-nowrap">{date}</span>
        <span aria-hidden="true" className="size-[2px] shrink-0 rounded-full bg-text-primary max-md:hidden" />
        <span>{content}</span>
      </div>
      {detail && <p className="pl-[97px] text-body-md font-light text-text-muted max-md:pl-0">{detail}</p>}
    </div>
  );
}
