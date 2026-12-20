import UnderlineSvg from '@/assets/icons/underline-brush.svg?react';
import StarIcon from './StarIcon';

interface AboutHeadlineProps {
  before: string;
  highlight: string;
  /** 줄바꿈은 \n */
  after: string;
}

/** About Headline — 줄바꿈은 \n에서만(자동 줄바꿈 없음). H1 Light 문장 + Bold 강조어(위에 별 2개) + 둘째 줄 아래 붓 밑줄 */
export default function AboutHeadline({ before, highlight, after }: AboutHeadlineProps) {
  return (
    <div className="relative w-fit">
      <h2 className="text-h1 font-light whitespace-pre text-text-secondary max-md:whitespace-pre-line">
        {before}
        <span className="relative font-bold text-text-primary">
          <span aria-hidden="true" className="absolute -top-[12px] left-1/2 flex -translate-x-1/2 gap-[35px]">
            <StarIcon className="h-[12px] w-[11px]" />
            <StarIcon className="h-[12px] w-[11px]" />
          </span>
          {highlight}
        </span>
        {after}
      </h2>
      <UnderlineSvg
        aria-hidden="true"
        className="absolute top-[calc(100%+5px)] -left-[10px] h-[23px] w-[314px] text-text-accent opacity-80 max-md:h-[16px] max-md:w-[220px]"
      />
    </div>
  );
}
