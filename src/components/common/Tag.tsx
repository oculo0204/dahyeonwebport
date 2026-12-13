interface TagProps {
  label: string;
}

/** Tag — 카드 안 태그. padding 10/15, radius full, 1px border/default, Label/M Medium */
export default function Tag({ label }: TagProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-border-default px-ds-sm py-ds-xs text-label-md font-medium whitespace-nowrap text-text-secondary">
      {label}
    </span>
  );
}
