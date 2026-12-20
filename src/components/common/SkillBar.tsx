interface SkillBarProps {
  skill: string;
  /** 0–100 */
  value: number;
}

/** Skill Bar — 이름(100) · 트랙 300×10 · 점수(70, 오른쪽 정렬). 자리가 모자라면 트랙이 줄어든다 */
export default function SkillBar({ skill, value }: SkillBarProps) {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div className="flex w-full max-w-[510px] items-center gap-ds-md text-body-sm font-light text-text-primary max-md:gap-ds-sm">
      <span className="w-[100px] shrink-0 max-md:w-[80px]">{skill}</span>
      <div
        role="meter"
        aria-label={skill}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="relative h-[10px] w-[300px] min-w-[100px] shrink overflow-hidden rounded-sm bg-bg-track max-md:w-auto max-md:flex-1">
        <div className="absolute inset-y-0 left-0 rounded-sm bg-bg-progress" style={{ width: `${percent}%` }} />
      </div>
      <span className="w-[70px] shrink-0 text-right max-md:w-[60px]">{percent}/100</span>
    </div>
  );
}
